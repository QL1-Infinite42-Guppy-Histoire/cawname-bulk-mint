const fs=require('fs');
const RPC='https://evm-rpc-ql1.foxxone.one';
const CAWNAME='0x864f08Af11F6DC2c0De42562e4664d4f033D393f';
async function rpcBatch(calls){
  const res=await fetch(RPC,{method:'POST',headers:{'Content-Type':'application/json','User-Agent':'Mozilla/5.0'},body:JSON.stringify(calls)});
  return res.json();
}
(async()=>{
  const totalRes=await rpcBatch([{jsonrpc:'2.0',id:0,method:'eth_call',params:[{to:CAWNAME,data:'0x18160ddd'},'latest']}]);
  const total=parseInt(totalRes[0].result,16);
  console.log('total',total);
  const names=new Set();
  for(let s=0;s<total;s+=50){
    const calls=[];
    for(let i=s;i<Math.min(s+50,total);i++) calls.push({jsonrpc:'2.0',id:i,method:'eth_call',params:[{to:CAWNAME,data:'0x136dd963'+i.toString(16).padStart(64,'0')},'latest']});
    const out=await rpcBatch(calls);
    for(const r of out){
      if(!r.result) continue;
      const hex=r.result.slice(2);
      const len=parseInt(hex.slice(64,128),16);
      names.add(Buffer.from(hex.slice(128,128+len*2),'hex').toString());
    }
    if(s%1000===0) console.log(s,names.size);
  }
  const cands=JSON.parse(fs.readFileSync('/tmp/cands.json','utf8'));
  const free=cands.filter(c=>!names.has(c));
  const taken=cands.filter(c=>names.has(c));
  console.log('cands',cands.length,'free',free.length,'taken',taken.length,taken.slice(0,30));
  fs.writeFileSync('/tmp/free.json',JSON.stringify(free));
  fs.writeFileSync(__dirname+'/free-candidates.json',JSON.stringify(free));
  const cost6=free.filter(c=>c.length===6).length*20000000;
  const cost7=free.filter(c=>c.length===7).length*10000000;
  console.log('free6',free.filter(c=>c.length===6).length,'free7',free.filter(c=>c.length===7).length,'totalCAW',cost6+cost7);
})();
