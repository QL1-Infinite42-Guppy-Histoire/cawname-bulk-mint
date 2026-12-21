// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);
}

interface ICawNameMinter {
    function mint(string calldata name) external;
}

interface ICawName {
    function totalSupply() external view returns (uint256);
    function transferFrom(address from, address to, uint256 tokenId) external;
}

/// @title CawNameBulkMinter v2
/// @notice Bulk-mint CAW names on QL1.
///         Only the deployer (owner), or an operator address the owner
///         explicitly sets (e.g. an ephemeral browser session key), can
///         call bulkMint. CAW is always pulled from the owner and NFTs
///         are always forwarded to the owner, so an operator can never
///         take the names or the CAW for itself; it can only spend up to
///         the CAW allowance the owner granted this contract.
///
///         Gas notes (measured 2026-12-21): QL1 block gas limit is
///         10,000,000 and one direct minter.mint() costs 241,054 gas, so
///         500 names in one transaction (~120M gas) is physically
///         impossible. This version minimises per-name overhead
///         (totalSupply read once, no per-name events) so one batch can
///         hold ~32 names; the tool then auto-sends batches back to back
///         via the session-key operator with no further wallet popups.
contract CawNameBulkMinter {
    address public immutable owner;
    address public operator;

    constructor(address operator_) {
        owner = msg.sender;
        operator = operator_;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "only owner");
        _;
    }

    modifier onlyOwnerOrOperator() {
        require(msg.sender == owner || msg.sender == operator, "only owner/operator");
        _;
    }

    IERC20 public constant CAW = IERC20(0xd2140E16aDf37194036865E90BbCA1139b739d0D);
    ICawNameMinter public constant MINTER = ICawNameMinter(0xFC2f8743E3b09a6c973B114c3a082433e974eD9f);
    ICawName public constant CAWNAME = ICawName(0x864f08Af11F6DC2c0De42562e4664d4f033D393f);

    uint256 private _locked = 1;

    event OperatorSet(address indexed operator);
    event BatchDone(address indexed to, uint256 minted, uint256 skipped, uint256 refunded);

    modifier nonReentrant() {
        require(_locked == 1, "reentrancy");
        _locked = 2;
        _;
        _locked = 1;
    }

    /// @notice Set (or clear, with address(0)) the session-key operator.
    function setOperator(address operator_) external onlyOwner {
        operator = operator_;
        emit OperatorSet(operator_);
    }

    /// @notice CAW burn cost for a name of the given byte length (18 decimals).
    function costForLength(uint256 len) public pure returns (uint256) {
        if (len == 7) return 10_000_000 ether;
        if (len == 6) return 20_000_000 ether;
        if (len == 5) return 200_000_000 ether;
        if (len == 4) return 6_000_000_000 ether;
        if (len == 3) return 60_000_000_000 ether;
        if (len == 2) return 240_000_000_000 ether;
        if (len == 1) return 1_000_000_000_000 ether;
        return 1_000_000 ether; // 8+
    }

    function quote(string[] calldata names) public pure returns (uint256 total) {
        for (uint256 i = 0; i < names.length; ) {
            total += costForLength(bytes(names[i]).length);
            unchecked { ++i; }
        }
    }

    /// @notice Mint many names in one transaction. The owner must approve
    ///         this contract for at least quote(names) CAW first.
    ///         Keep batches at ~32 names (QL1 block gas limit 10M).
    ///         Taken/invalid names are skipped and their CAW refunded.
    function bulkMint(string[] calldata names) external onlyOwnerOrOperator nonReentrant {
        uint256 len = names.length;
        require(len > 0, "empty");

        uint256[] memory costs = new uint256[](len);
        uint256 total = 0;
        for (uint256 i = 0; i < len; ) {
            uint256 c = costForLength(bytes(names[i]).length);
            costs[i] = c;
            total += c;
            unchecked { ++i; }
        }

        require(CAW.transferFrom(owner, address(this), total), "CAW pull failed");
        require(CAW.approve(address(MINTER), total), "approve failed");

        // Token ids are sequential; read supply once and track locally.
        uint256 nextId = CAWNAME.totalSupply();
        uint256 minted = 0;
        uint256 spent = 0;

        for (uint256 i = 0; i < len; ) {
            try MINTER.mint(names[i]) {
                unchecked { ++nextId; ++minted; }
                spent += costs[i];
                CAWNAME.transferFrom(address(this), owner, nextId);
            } catch {
                // skipped: taken or invalid name, CAW refunded below
            }
            unchecked { ++i; }
        }

        uint256 refund = total - spent;
        if (refund > 0) {
            CAW.approve(address(MINTER), 0);
            require(CAW.transfer(owner, refund), "refund failed");
        }
        emit BatchDone(owner, minted, len - minted, refund);
    }

    /// @notice Accept safe-minted NFTs from the minter.
    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        return 0x150b7a02;
    }
}
