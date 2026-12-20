const fs=require('fs');
const solc=require('/home/hatch/workspace/qom-nft/node_modules/solc');
const source=fs.readFileSync(__dirname+'/CawNameBulkMinter.sol','utf8');
const input={language:'Solidity',sources:{'CawNameBulkMinter.sol':{content:source}},
 settings:{evmVersion:'paris',optimizer:{enabled:true,runs:200},
 outputSelection:{'*':{'*':['abi','evm.bytecode.object','evm.deployedBytecode.object']}}}};
const out=JSON.parse(solc.compile(JSON.stringify(input)));
if(out.errors) for(const e of out.errors) console.log(e.severity,e.formattedMessage);
const c=out.contracts['CawNameBulkMinter.sol']['CawNameBulkMinter'];
fs.writeFileSync(__dirname+'/artifact.json',JSON.stringify({abi:c.abi,bytecode:'0x'+c.evm.bytecode.object,deployedBytecode:'0x'+c.evm.deployedBytecode.object},null,2));
console.log('solc',solc.version());
console.log('creation bytes',c.evm.bytecode.object.length/2,'deployed bytes',c.evm.deployedBytecode.object.length/2);
console.log('has PUSH0 (5f) in deployed?', /(^|[^0-9a-f])5f/.test(c.evm.deployedBytecode.object));
