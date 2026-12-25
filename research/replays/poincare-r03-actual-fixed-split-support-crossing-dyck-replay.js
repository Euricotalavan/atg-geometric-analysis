
'use strict';
const INV={x:'X',X:'x',y:'Y',Y:'y',z:'Z',Z:'z'};
const inv=w=>[...w].reverse().map(s=>INV[s]).join('');
function reduce(w) {const s=[];for(const e of w){if(!INV[e])throw Error('bad letter');if(s.at(-1)===INV[e])s.pop();else s.push(e);}return s.join('');}
const count=(w,L)=>[...w].filter(x=>L.includes(x)).length;
function graph(w) {
 let n=1; const edges=[];
 const cw=reduce(w+'y'+inv(w));
 for(const [input,out,k,z] of [['x','x',1,0],['X','X',1,0],['y','y',0,0],['Y','Y',0,0],['z',cw,0,1],['Z',inv(cw),0,-1]]){
  let u=0;
  for(let i=0;i<out.length;i++){
   const v=(i===out.length-1)?0:n++;
   edges.push({u,v,a:out[i],k:i===0?k:0,z:i===0?BigInt(z):0n,word:i===0?input:''});u=v;
  }
 }
 return {n,edges};
}
function solve(w,B) {
 if(!/^[xXyY]*$/.test(w) || !Number.isInteger(B) || B<0)throw Error('input');
 const {n,edges}=graph(w);const si=new Array(n).fill(null).map(()=>[]),so=si.map(()=>[]),
 ei=si.map(()=>[]),eo=si.map(()=>[]);
 for(const e of edges){ei[e.v].push(e);eo[e.u].push(e);}
 const cells=new Map(),queue=[];
 function insert(u,v,k,z,parts){
  if(k>B)return;
  const t=(u*n+v)*(B+1)+k;
  let a=cells.get(t);
  if(!a){a=[];cells.set(t,a);}
  if(a.length===2||a.some(s=>s.z===z))return;
  const s={u,v,k,z,parts};a.push(s);queue.push(s);si[v].push(s);so[u].push(s);
 }
 for(let u=0;u<n;u++)insert(u,u,0,0n,[]);
 for(let i=0;i<queue.length;i++){
  const t=queue[i];
  for(const l of ei[t.u])for(const r of eo[t.v])if(r.a===INV[l.a])
   insert(l.u,r.v,l.k+t.k+r.k,l.z+t.z+r.z,[l.word,t,r.word]);
  for(const s of si[t.u])insert(s.u,t.v,s.k+t.k,s.z+t.z,[s,t]);
  for(const s of so[t.v])insert(t.u,s.v,t.k+s.k,t.z+s.z,[t,s]);
 }
 const spectrum=[];
 for(let k=0;k<=B;k++)spectrum.push((cells.get(k)||[]).map(t=>t.z.toString()));
 const first=spectrum.findIndex(xs=>xs.some(s=>s!=='0'));
 let witness;
 if(first>=0){
  const z=cells.get(first).find(t=>t.z!==0n);const words=[];const walk=[z];
  while(walk.length){const t=walk.pop();if(typeof t==='string'){words.push(t);continue;}for(let i=t.parts.length-1;i>=0;i--)walk.push(t.parts[i]);}
  witness=words.join('');
  const im=[...witness].map(a=>a==='z'?reduce(w+'y'+inv(w)):a==='Z'?inv(reduce(w+'y'+inv(w))):a).join('');
  if(reduce(im)||count(witness,'xX')!==first||BigInt(count(witness,'z')-count(witness,'Z'))!==z.z)throw Error('bad witness');
 }
 return {n,B,steps:queue.length,first,spectrum,witness};
}
module.exports={solve,inv,reduce,count};
function run(){
 const words=['','x','xx','xxx','xyXy','xyXy'.repeat(2),'xyXy'.repeat(3),'xyXy'.repeat(4)];
 const expected=[[1,2,0],[5,67,2],[9,284,4],[13,765,6],[13,532,4],[29,3990,8],[45,12952,12],[61,29978,16]];
 return words.map((w,i)=>{
  const result=solve(w,2*count(reduce(w),'xX'));
  const actual=[result.n,result.steps,result.first];
  if(actual.join()!==expected[i].join())throw Error('pilot mismatch '+[w,actual]);
  for(let k=0;k<result.first;k++)
   if(JSON.stringify(result.spectrum[k])!==JSON.stringify(k%2?[]:['0']))throw Error('invalid cheaper cost '+[w,k]);
  if(!result.witness)throw Error('missing reproducible witness');
  return {w,...result};
 });
}
module.exports.run=run;
if (typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
