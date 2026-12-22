// Replay the actual A5 permutation certificates, no search.
const I='01234';
const mul=(p,q)=>[...q].map(b=>p[Number(b)]).join('');
const inv=p=>[...I].map(b=>p.indexOf(b)).join('');
function power(p,e){if(e<0)return power(inv(p),-e);let a=I;for(let j=0;j<e;j++)a=mul(a,p);return a;}
function step(a,z,i,k){
 const conj=j=>mul(mul(inv(z[j]),a[j]),z[j]);
 const w=power(mul(conj(i),conj(i+1)),k);
 z[i]=mul(z[i],w);z[i+1]=mul(z[i+1],w);
}
function comm(a,z){for(const [i,k] of [[0,1],[1,1],[0,-1],[1,-1]])step(a,z,i,k);}
const rows=[
 ['12340 13042 32410|01234 01234 01234|40123 20413 43102|34012 42301 20341|23401 34120 14023',1],
 ['12340 20413 24103|23401 42301 13420|34012 34120 40312|40123 13042 32041|01234 01234 01234',4],
 ['02143 10243 32104|02314 41203 14023|01234 01234 01234|01423 30214 24310',2]
];
const assert=b=>{if(!b)throw Error('certificate mismatch');};
for(const [table,hit] of rows){
 const orbit=table.split('|'),a=orbit[0].split(' '),z=a.slice(),gen=[I],seen=new Set(gen),hits=[];
 for(let j=0;j<orbit.length;j++){
  assert(z.join(' ')===orbit[j]);if(z.every(p=>p===I))hits.push(j);comm(a,z);
 }
 assert(z.join(' ')===orbit[0] && hits.join(',')===String(hit));
 for(let j=0;j<gen.length;j++)for(const p of a){
   const x=mul(gen[j],p); if(!seen.has(x)){seen.add(x);gen.push(x);}
 }
 assert(gen.length===60);
}
console.log('PASS: three exact actual finite-state orbits and A5 generation');
