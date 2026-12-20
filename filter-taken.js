// Enumerate all minted CawNames and filter digit+alpha candidates to free only.
const fs = require('fs');
const RPC = 'https://evm-rpc-ql1.foxxone.one';
const CAWNAME = '0x864f08Af11F6DC2c0De42562e4664d4f033D393f';
async function rpcBatch(calls) {
  const res = await fetch(RPC, { method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' }, body: JSON.stringify(calls) });
  return res.json();
}
(async () => {
  const totalRes = await rpcBatch([{ jsonrpc: '2.0', id: 0, method: 'eth_call', params: [{ to: CAWNAME, data: '0x18160ddd' }, 'latest'] }]);
  const total = parseInt(totalRes[0].result, 16);
  console.log('totalSupply', total);
  const names = new Set();
  for (let s = 0; s < total; s += 100) {
    const calls = [];
    for (let i = s; i < Math.min(s + 100, total); i++) calls.push({ jsonrpc: '2.0', id: i, method: 'eth_call', params: [{ to: CAWNAME, data: '0x136dd963' + i.toString(16).padStart(64, '0') }, 'latest'] });
    const out = await rpcBatch(calls);
    for (const r of out) {
      if (!r.result) continue;
      const hex = r.result.slice(2);
      const len = parseInt(hex.slice(64, 128), 16);
      names.add(Buffer.from(hex.slice(128, 128 + len * 2), 'hex').toString());
    }
    if (s % 1000 === 0) console.log(s, names.size);
  }
  console.log('enumerated names', names.size);
  const charset = [...new Set([...names].join(''))].sort().join('');
  console.log('charset in minted names:', charset);
  const digit = JSON.parse(fs.readFileSync(__dirname + '/free-candidates.json', 'utf8'));
  const alpha = JSON.parse(fs.readFileSync(__dirname + '/alpha-candidates.json', 'utf8'));
  const digitFree = digit.filter(c => !names.has(c));
  const alphaFree = alpha.filter(c => !names.has(c));
  const alphaTaken = alpha.filter(c => names.has(c));
  console.log('digit candidates', digit.length, 'still free', digitFree.length, 'newly taken', digit.length - digitFree.length);
  console.log('alpha candidates', alpha.length, 'free', alphaFree.length, 'taken', alphaTaken.length, alphaTaken.slice(0, 50));
  const merged = [...new Set([...digitFree, ...alphaFree])].sort();
  const byLen = l => merged.filter(c => c.length === l).length;
  const alphaByLen = l => alphaFree.filter(c => c.length === l).length;
  console.log('merged', merged.length, 'len6', byLen(6), 'len7', byLen(7));
  console.log('alpha free len6', alphaByLen(6), 'len7', alphaByLen(7));
  const totalCAW = byLen(6) * 20000000 + byLen(7) * 10000000;
  console.log('total CAW all merged', totalCAW);
  fs.writeFileSync(__dirname + '/free-candidates.json', JSON.stringify(merged));
  fs.writeFileSync('/tmp/merged-free.json', JSON.stringify(merged));
  fs.writeFileSync('/tmp/alpha-taken.json', JSON.stringify(alphaTaken));
})();
