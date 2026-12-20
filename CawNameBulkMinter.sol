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

/// @title CawNameBulkMinter
/// @notice Bulk-mint CAW names on QL1 in one signature.
///         Only the deployer (owner) can call bulkMint.
///         Pulls the total CAW cost from the caller, mints each name via the
///         official minter, forwards each NFT to the caller, skips failures
///         (taken / invalid names) and refunds the CAW for skipped names.
contract CawNameBulkMinter {
    address public immutable owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "only owner");
        _;
    }
    IERC20 public constant CAW = IERC20(0xd2140E16aDf37194036865E90BbCA1139b739d0D);
    ICawNameMinter public constant MINTER = ICawNameMinter(0xFC2f8743E3b09a6c973B114c3a082433e974eD9f);
    ICawName public constant CAWNAME = ICawName(0x864f08Af11F6DC2c0De42562e4664d4f033D393f);

    uint256 private _locked = 1;

    event Minted(address indexed to, string name, uint256 tokenId);
    event Skipped(address indexed to, string name);
    event BatchDone(address indexed to, uint256 minted, uint256 skipped, uint256 refunded);

    modifier nonReentrant() {
        require(_locked == 1, "reentrancy");
        _locked = 2;
        _;
        _locked = 1;
    }

    /// @notice CAW burn cost for a name of the given byte length (18 decimals).
    function costForLength(uint256 len) public pure returns (uint256) {
        if (len == 1) return 1_000_000_000_000 ether;
        if (len == 2) return 240_000_000_000 ether;
        if (len == 3) return 60_000_000_000 ether;
        if (len == 4) return 6_000_000_000 ether;
        if (len == 5) return 200_000_000 ether;
        if (len == 6) return 20_000_000 ether;
        if (len == 7) return 10_000_000 ether;
        return 1_000_000 ether; // 8+
    }

    function quote(string[] calldata names) public pure returns (uint256 total) {
        for (uint256 i = 0; i < names.length; i++) {
            total += costForLength(bytes(names[i]).length);
        }
    }

    /// @notice Mint many names in one transaction. Caller must approve this
    ///         contract for at least quote(names) CAW first.
    ///         QL1 block gas limit is 10M and one mint costs ~241k gas, so
    ///         keep batches at ~20 names (max ~30) per call.
    function bulkMint(string[] calldata names) external onlyOwner nonReentrant {
        require(names.length > 0, "empty");
        uint256 total = quote(names);
        require(CAW.transferFrom(msg.sender, address(this), total), "CAW pull failed");
        require(CAW.approve(address(MINTER), total), "approve failed");

        uint256 minted = 0;
        uint256 skipped = 0;
        uint256 spent = 0;

        for (uint256 i = 0; i < names.length; i++) {
            uint256 before = CAWNAME.totalSupply();
            try MINTER.mint(names[i]) {
                uint256 afterSupply = CAWNAME.totalSupply();
                if (afterSupply == before + 1) {
                    CAWNAME.transferFrom(address(this), msg.sender, afterSupply);
                    minted++;
                    spent += costForLength(bytes(names[i]).length);
                    emit Minted(msg.sender, names[i], afterSupply);
                } else {
                    skipped++;
                    emit Skipped(msg.sender, names[i]);
                }
            } catch {
                skipped++;
                emit Skipped(msg.sender, names[i]);
            }
        }

        // Clear leftover allowance and refund CAW for skipped names.
        CAW.approve(address(MINTER), 0);
        uint256 refund = total - spent;
        if (refund > 0) {
            require(CAW.transfer(msg.sender, refund), "refund failed");
        }
        emit BatchDone(msg.sender, minted, skipped, refund);
    }

    /// @notice Accept safe-minted NFTs from the minter.
    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        return 0x150b7a02;
    }
}
