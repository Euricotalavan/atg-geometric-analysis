
const x=[1,2,3,0], t=[0,3,-1,-1];
function inv(g){const z=Array(4).fill(-1);g.forEach((j,i)=>{if(j>=0){if(z[j]>=0)throw Error("not injective");z[j]=i;}});return z;}
const signed=[x,t,inv(x),inv(t)];
function verify(w,start){let q=start;for(const c of w){const g=signed["xtXT".indexOf(c)];q=g[q];if(q<0)return -1;}return q;}
function expect(ok,label){if(!ok)throw Error(label);}
for(const w of ["xxxx","t","xtx"])expect(verify(w,0)===0,"generator "+w);
for(const w of ["xxxx","txxxxT","txtXXX"])expect(verify(w,0)===0&&verify(w,1)===1,"pair generator "+w);
function tupleComponents(k){
 const pts=[];const make=p=>{if(p.length===k){pts.push(p);return;}for(let i=0;i<4;i++)if(!p.includes(i))make([...p,i]);};make([]);
 const seen=new Set(),ret=[];
 for(const p of pts){const key=p.join("");if(seen.has(key))continue;const q=[p];seen.add(key);
  for(let i=0;i<q.length;i++)for(const g of signed){const r=q[i].map(j=>g[j]);const h=r.join("");if(r.includes(-1)||seen.has(h))continue;seen.add(h);q.push(r);}
  const edges=q.reduce((n,r)=>n+[x,t].filter(g=>r.every(j=>g[j]>=0)).length,0);
  ret.push({start:key,vertices:q.length,edges,rank:edges-q.length+1});
 }
 return ret;
}
const two=tupleComponents(2),three=tupleComponents(3),four=tupleComponents(4);
expect(JSON.stringify(two.map(v=>[v.vertices,v.edges,v.rank]))===JSON.stringify([[8,10,3],[4,4,1]]),"pair graph");
for(const C of [three,four])expect(C.length===6&&C.every(v=>v.vertices===4&&v.edges===4&&v.rank===1),"distinct tuples");
console.log(JSON.stringify({two,three,four}));
