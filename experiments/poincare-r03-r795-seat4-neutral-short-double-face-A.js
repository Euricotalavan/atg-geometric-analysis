function get(row){let offs=row.offs,pre=row.pre;
function build(W,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [V,prefix,off] of W.map((V,i)=>[V,pre[i],offs[i]]))for(let i=0;i<V.length;i++){let seq=[prefix+i,...V[i],prefix+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size!==4)throw Error("port");let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y)}

let G=build(row.P,row.Rall,row.rimall),rep=G.fs.map((_,i)=>i);function f(i){while(rep[i]!==i){rep[i]=rep[rep[i]];i=rep[i]}return i}function join(a,b){a=f(a);b=f(b);if(a!==b)rep[Math.max(a,b)]=Math.min(a,b)}
for(let e=0;e<G.edges.length;e++)if(![1,2].includes(G.edges[e].s))join(G.face[2*e],G.face[2*e+1]);
let comps=[...new Set(rep.map((_,i)=>f(i)))],outer=f(G.outer),tips=["B1","C1","D1"].map(v=>f(G.face[G.at.get(v)[0]])),W1=row.P[0][1].filter(k=>k.startsWith("1:2")),W2=row.P[0][2].filter(k=>k.startsWith("1:2")),mask=+(!!row.Rall[W1[0]])+2*(+!!row.Rall[W1[1]]);
if(comps.length!==3||W1.join()!==["1:2:0","1:2:1"].join()||W2.join()!==["1:2:1","1:2:0"].join()||![1,2].includes(mask))throw Error("shape");
let expect=mask===2?[[0,0],[1,0],[0,2],[0,2],[1,0],[0,0]]:[[0,0],[0,1],[2,0],[2,0],[0,1],[0,0]],map=new Map;
for(let i of [1,2]){let w=row.P[0][i],x=w.map((k,j)=>k.startsWith("1:2")?j:-1).filter(j=>j>=0);for(let [e,k] of G.edges.map((e,k)=>[e,k]).filter(([e])=>e.s===i)){let seg=e.p<=x[0]?0:e.p<=x[1]?1:2,cs=[f(G.face[2*k]),f(G.face[2*k+1])];for(let j=0;j<2;j++){let c=expect[3*(i-1)+seg][j];if(map.has(cs[j])&&map.get(cs[j])!==c)throw Error("side mismatch");map.set(cs[j],c)}}}
if(map.size!==3||new Set(map.values()).size!==3)throw Error("not bijective");return{mask,outer:map.get(outer),tips:tips.map(x=>map.get(x)),side:expect}}
return R.regs.map(x=>get(x.row));