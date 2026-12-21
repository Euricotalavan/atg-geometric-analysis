// Finite F2 cycle balancing check; this is not a spectral or analytic proof.
const D=16,tags=[0,1,2,3],N=4*D**3,outer=c=>1<<(2*(c>>1)+(c&1));
const pages=Array.from({length:3},(_,i)=>{const out=[],bins=new Map;for(let p=0;p<D;p++)for(let q=0;q<D;q++)for(let k=0;k<D;k++){let word=tags.map((_,j)=>(j+3*i+p+2*q+k)%4);if((i+p+q+k)&1)word.reverse();for(const c of word){const idx=out.length;out.push({p,q,c});const key=(c*D+p)*D+q;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(idx)}}return{out,bins}});
const maps=Array.from({length:3},()=>Array(N).fill(-1));
for(const c of tags)for(let p0=0;p0<D;p0++)for(let p1=0;p1<D;p1++)for(let p2=0;p2<D;p2++){const ps=[p0,p1,p2],qs=ps.map(v=>outer(c)^v),ix=pages.map(({bins},i)=>bins.get((c*D+ps[i])*D+qs[(i+2)%3]).pop());if(ix.includes(undefined))throw Error('fiber');for(let i=0;i<3;i++)maps[i][ix[0]]=ix[i]}
if(pages.some(x=>[...x.bins.values()].some(v=>v.length))||maps.some(p=>new Set(p).size!==N||p.includes(-1))||maps[0].some((v,i)=>i!==v))throw Error('bijection');
let checked=0;
for(let j=0;j<N;j++){const s=pages.map(({out},i)=>out[maps[i][j]]);for(let i=0;i<3;i++){const h=s[(i+1)%3];if(s[i].c!==h.c||(s[i].p^h.q)!==outer(s[i].c))throw Error('coefficient');checked++}}
console.log({blocks:N,lanes:2*N,checked});
