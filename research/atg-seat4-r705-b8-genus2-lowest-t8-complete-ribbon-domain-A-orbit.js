// Read actual full A preplanar records. Reconstruct all signed dart mates from
// directed lower and upper rims, canonicalize rooted dart automata independently of B's vertex-frame BFS.
function run(r){
 const abc="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
 function fromfaces(f0,f2){const m=new Int8Array(48).fill(-1),v=x=>x/6|0,i=x=>x%6>>1,s=x=>x&1,h=(v,i,s)=>6*v+2*i+s;for(const f of [...f0,...f2])for(let k=0;k<f.length;k++){const a=f[k],b=f[(k+1)%f.length];m[a]=h(v(b),(i(b)+1)%3,s(b))}return m}
 function canon(m){let best=null;for(let d=0;d<48;d+=2)for(let dir of [1,2]){const num=new Int8Array(48).fill(-1),seq=[d];num[d]=0;const rot=x=>6*(x/6|0)+2*(((x%6>>1)+dir)%3)+(x&1);for(let k=0;k<seq.length;k++){const x=seq[k];for(const y of [rot(x),x^1,m[x]])if(num[y]<0){num[y]=seq.length;seq.push(y)}}if(seq.length!==48)throw Error('conn');const str=JSON.stringify(seq.map(x=>[num[rot(x)],num[x^1],num[m[x]]]));if(best===null||str<best)best=str}return best}
 const classes={},packed=[];
 for(const z of r.pre){const m=fromfaces(z.f0,z.f2),k=canon(m);if(m.some((a,x)=>m[a]!==x))throw Error("exact reconstruction");
  if(!classes[k])classes[k]={count:0,example:z.key,mate:Array.from(m),f0:z.f0,fm:z.fm,f2:z.f2,pf:z.pf,geo:z.geo};
  classes[k].count++;packed.push([z.key,Array.from(m,x=>abc[x]).join(''),Object.keys(classes).indexOf(k),z.geo])
 }
 return {classes,packed};
}
return run(r);