const lower=man.lower,v=x=>x/3|0,k=x=>x%3,sl=(v,k)=>3*v+k,rev=(x,j,y)=>sl(v(y),(k(y)+3-(j-k(x)+3)%3)%3);
const caps=man.F.map(f=>f.map(e=>sl(v(e),(k(e)+2)%3))),I=caps.filter(a=>a.length===8).flat().sort((a,b)=>a-b);
const sk=a=>a.slice().sort((a,b)=>a-b).join(",");
let out=[];for(let r of rows){let m=Array(48).fill(-1);r.key.split(",").map(Number).forEach((x,i)=>m[I[i]]=x);
let h0=new Map,h1=new Map;for(let x of I)for(let j of [0,1,2].filter(j=>j!==k(x))){let s=3*x+j,e=sl(v(x),3-k(x)-j),w=lower[e],x1=rev(e,k(x),w),j1=k(rev(e,j,w));h0.set(s,3*x1+j1);let y=m[x];h1.set(s,3*y+k(rev(x,j,y)))}
let F=[],seen=new Set;for(let a of h0.keys())if(!seen.has(a)){let s=a,f=[];do{f.push(s);seen.add(s);s=h0.get(s);if(seen.has(s)||s===undefined)throw Error("h0");f.push(s);seen.add(s);s=h1.get(s);if(s===undefined)throw Error("h1")}while(s!==a);F.push(f)}
F.sort((a,b)=>sk(a).localeCompare(sk(b)));let owner=new Map(F.flatMap((f,i)=>f.map(s=>[s,i]))),edges=[];for(let x of I)if(x<m[x]){let p=[0,1,2].filter(j=>j!==k(x)).map(j=>owner.get(3*x+j)).sort((a,b)=>a-b);edges.push(p)}edges.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let cols=[];for(let w=0;w<(1<<F.length);w++)if((w>>F.findIndex(a=>sk(a)===r.id)&1)===0&&edges.every(([a,b])=>((w>>a)&1)!==((w>>b)&1)))cols.push(Array.from({length:F.length},(_,i)=>(w>>i)&1));if(cols.length>1)throw Error("gauge not unique");
out.push({key:r.key,native:F.map(sk),edges,bi:cols.length===1,col:cols[0]||null})
}return out;