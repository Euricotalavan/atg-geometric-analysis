const KEEP=[{"rim":[0,4,1,2,5,6,3,7],"m":31199},{"rim":[0,4,1,5,2,3,6,7],"m":15327},{"rim":[0,5,1,6,7,2,3,4],"m":29663},{"rim":[0,5,6,1,2,7,3,4],"m":31647}];
let lens=[3,3,2,2,2],offs=[0,3,6,8,10],pre="ABCDE",free=[true,true,false,false,false],canonical=[0,null,null,4,null,null,1,5,2,6,3,7],rimMap={"A0":0,"B0":4,"C0":1,"C2":5,"D0":2,"D2":6,"E0":3,"E2":7},depth=lens.map(()=>0),all=0,regs=new Map,full=[];
function label(z){let t=offs.findLastIndex(q=>q<=z);return[t,z-offs[t]]}function act(z){return canonical[z]!==null}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]]}
function local(t){if(lens[t]===2)return [{words:[[],[]],rot:{}}];let u=offs[t],x=u+":"+(u+1),y=(u+1)+":"+(u+2);return [0,1].flatMap(a=>[0,1].map(b=>({words:[[x],[y,x],[y]],rot:{[x]:a,[y]:b}})))}
let locals=lens.map((_,t)=>local(t)),allowed=new Set,subs=[17,19,51,55,119,127,255];
function relevant(mask){let m=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)if((mask>>i&1)&&(mask>>(j+4)&1))m|=1<<(i+4*j);return m}
if(VALID)for(let rr of VALID){let m=rr.masks.reduce((s,v,j)=>s|(v<<(4*j)),0);for(let sub of subs){let r=rr.rim.filter(x=>sub>>x&1);allowed.add(r.join()+":"+(m&relevant(sub)))}}
function norm(P,R,rim){let m=0;for(let key of Object.keys(R)){let[u,v]=key.split(":").map(Number),a=canonical[u],b=canonical[v];if(a!==null&&b!==null){if(a>=4)[a,b]=[b,a];m|=1<<(a+4*(b-4))}}return {rim:rim.map(x=>rimMap[x]),m}}
function prune(P,R,rim){let {rim:r,m}=norm(P,R,rim);if(!VALID)return r.filter(x=>x<4).every((x,i,a)=>!i||a[i-1]<x);return allowed.has(r.join()+":"+m)}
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
function startPath(P,R,rim,t){if(t===lens.length){all++;let p=norm(P,R,rim),s=JSON.stringify(p);regs.set(s,(regs.get(s)||0)+1);if(KEEP.some(z=>z.rim.join()===p.rim.join()&&z.m===p.m)){let eps=R['0:1']?1:-1,term=R['0:3']?-1:1;if(R['0:3']===undefined)throw Error('terminal absent');full.push(JSON.stringify({key:p,P,R:Object.entries(R).sort((a,b)=>a[0].localeCompare(b[0])),rim,eps,term}))}return}for(let pat of locals[t])for(let mir of [0])rec(P,R,rim,t,0,pat,mir)}
function rec(P,R,rim,t,j,pat,mir){if(!prune(P,R,rim))return;if(j===lens[t]){depth[t]++;startPath(P,R,rim,t+1);return}if(j===0){for(let p=0;p<rim.length;p++){let r=rim.slice();r.splice(p+1,0,pre[t]+"0");piece(P,R,r,t,j,pat,mir)}}else piece(P,R,rim,t,j,pat,mir)}
function piece(P,R,rim,t,j,pat,mir){let G=build(P,R,rim),i=offs[t]+j,req=new Set,opt=new Set;
for(let z=0;z<i;z++){if((z+i)%2===0)continue;let [a,h]=label(z);if(a===t){if(lens[t]===2)continue;req.add(z)}else if(!act(z)||!act(i))req.add(z);else opt.add(z)}
let start=G.at.get(pre[t]+j),d=j===0?start.at(-1):start[0],sf=G.face[d];if(sf===G.outer)throw Error("outside");let sel=[],ch=G.fs.map(()=>[]),Bprior=pat.words[j].filter(x=>+x.split(":")[0]<i),bseq=[];
function done(p){let Q=P.map(x=>x.map(w=>w.slice())),O={...R},w=[];for(let s of sel){let [a,h]=label(s.z),x=s.z+":"+i;Q[a][h].splice(s.p,0,x);O[x]=s.bit;w.push(x)}Q[t].push(w);let r=rim.slice();if(j===lens[t]-1&&!free[t])r.splice(p+1,0,pre[t]+lens[t]);build(Q,O,r);rec(Q,O,r,t,j+1,pat,mir)}
function route(f,p){if(!req.size&&bseq.length===Bprior.length){if(j!==lens[t]-1||free[t])done(-1);else for(let d of G.fs[f]){let e=G.edges[d>>1];if(e.s!==-1||d&1)continue;let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;done(e.p)}}
for(let d of G.fs[f]){let e=G.edges[d>>1],z=e.s;if(!req.has(z)&&!opt.has(z))continue;let [a,h]=label(z),x=z+":"+i,bit=d&1;if(a===t){if(Bprior[bseq.length]!==x||bit!==(pat.rot[x]^mir))continue;let old=P[t][h].slice(0,e.p).filter(y=>+y.split(":")[0]>=offs[t]),want=pat.words[h].slice(0,pat.words[h].indexOf(x)).filter(y=>+y.split(":")[1]<i);if(old.join()!==want.join())continue}
let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;let m=req.delete(z);if(!m)opt.delete(z);sel.push({z,p:e.p,bit});ch[f].push([p,q]);if(a===t)bseq.push(x);let e2=d^1;route(G.face[e2],2*G.p[e2]+1);if(a===t)bseq.pop();ch[f].pop();sel.pop();(m?req:opt).add(z)}}
route(sf,2*G.p[d])}

let initial=0;for(let pat of locals[0]){let P=[pat.words,[],[],[],[]],r=["A0"];try{build(P,pat.rot,r)}catch(e){if(String(e).includes("nonplanar")||String(e).includes("outside wrong"))continue;throw e}if(!prune(P,pat.rot,r))continue;initial++;startPath(P,pat.rot,r,1)}return{initial,depth,all,full:full.sort(),regs:[...regs.entries()].map(([s,n])=>({row:JSON.parse(s),n}))}