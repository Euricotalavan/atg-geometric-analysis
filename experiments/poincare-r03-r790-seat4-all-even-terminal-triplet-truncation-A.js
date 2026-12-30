let lens=[],offs=[],pre="",all=0,regs=new Map,depth=[],canonical=[],phase=[],free=[],rimMap={},names="ABCDEFGH",ct=[0,8,16,18],cp=[7,15,17,19],neg="",pos="",n=0;
for(let k=0;k<4;k++){let label=String.fromCharCode(65+k),m=k<2?8:2;
if(MASK&(1<<k)){
let t=lens.length,p=names[t],q=names[t+1];offs.push(n,n+3);lens.push(3,3);pre+=p+q;free.push(true,true);canonical.push(ct[k],null,null,cp[k],null,null);phase.push(k,null,null,k,null,null);rimMap[p+"0"]=label+"0";rimMap[q+"0"]=label+m;n+=6;
}else{let t=lens.length,p=names[t];offs.push(n);lens.push(2);pre+=p;free.push(false);canonical.push(ct[k],cp[k]);phase.push(k,k);rimMap[p+"0"]=label+"0";rimMap[p+"2"]=label+m;n+=2;}}
depth=Array(lens.length).fill(0);
function local(t){let u=offs[t],x=u+":"+(u+1),y=(u+1)+":"+(u+2);if(!free[t])return [{words:[[],[]],rot:{}}];return [0,1].flatMap(a=>[0,1].map(b=>({words:[[x],[y,x],[y]],rot:{[x]:a,[y]:b}})))}
let locals=lens.map((_,t)=>local(t));function label(z){let t=offs.findLastIndex(q=>q<=z);return[t,z-offs[t]]}function act(z){return canonical[z]!==null}function key(z,i){return z+":"+i}
const term=["A0","A8","B0","B8","C0","C2","D0","D2"],cpairs=[[7,8],[15,16],[17,18],[0,19]].map(p=>p.join(":")),valid=U===null?null:U.rows.filter(s=>s.split(":")[2]!=="00").map(s=>{let [r,m]=s.split(":");return {r:[...r].map(z=>term[+z]),m:parseInt(m,16)}});
function prune(P,R,rim){if(valid===null)return true;let present=rim.map(x=>rimMap[x]);if(present.some(x=>!x))throw Error("unmapped rim");let available=new Set;for(let t=0;t<P.length;t++)for(let j=0;j<P[t].length;j++){let z=canonical[offs[t]+j];if(z!==null)available.add(z)}let mask=0,known=0;for(let i=0;i<cpairs.length;i++){let [x,y]=cpairs[i].split(":").map(Number);if(available.has(x)&&available.has(y)){known|=1<<i;let a=canonical.indexOf(x),b=canonical.indexOf(y),k=[a,b].sort((u,v)=>u-v).join(":");if(Object.hasOwn(R,k))mask|=1<<i}}return valid.some(({r,m})=>((m&known)===mask)&&r.filter(x=>present.includes(x)).join()===present.join());}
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
function startPath(P,R,rim,t){if(t===lens.length){all++;let p=norm(P,R,rim),s=JSON.stringify(p);regs.set(s,(regs.get(s)||0)+1);return}for(let pat of locals[t])for(let mir of [0])rec(P,R,rim,t,0,pat,mir)}
function rec(P,R,rim,t,j,pat,mir){if(!prune(P,R,rim))return;if(j===lens[t]){depth[t]++;startPath(P,R,rim,t+1);return}if(j===0){for(let p=0;p<rim.length;p++){let r=rim.slice();r.splice(p+1,0,pre[t]+"0");piece(P,R,r,t,j,pat,mir)}}else piece(P,R,rim,t,j,pat,mir)}
function piece(P,R,rim,t,j,pat,mir){let G=build(P,R,rim),i=offs[t]+j,req=new Set,opt=new Set;
for(let z=0;z<i;z++){if((z+i)%2===0)continue;let [a,h]=label(z);if(a===t){if(lens[t]===2)continue;req.add(z)}else if(!act(z)||!act(i))req.add(z);else if((canonical[z]%2===1&&(phase[z]+1)%4===phase[i])||(canonical[i]%2===1&&(phase[i]+1)%4===phase[z]))opt.add(z)}
let start=G.at.get(pre[t]+j),d=j===0?start.at(-1):start[0],sf=G.face[d];if(sf===G.outer)throw Error("outside");let sel=[],ch=G.fs.map(()=>[]),Bprior=pat.words[j].filter(x=>+x.split(":")[0]<i),bseq=[];
function done(p){let Q=P.map(x=>x.map(w=>w.slice())),O={...R},w=[];for(let s of sel){let [a,h]=label(s.z),x=s.z+":"+i;Q[a][h].splice(s.p,0,x);O[x]=s.bit;w.push(x)}Q[t].push(w);let r=rim.slice();if(j===lens[t]-1&&!free[t])r.splice(p+1,0,pre[t]+lens[t]);build(Q,O,r);rec(Q,O,r,t,j+1,pat,mir)}
function route(f,p){if(!req.size&&bseq.length===Bprior.length){if(j!==lens[t]-1||free[t])done(-1);else for(let d of G.fs[f]){let e=G.edges[d>>1];if(e.s!==-1||d&1)continue;let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;done(e.p)}}
for(let d of G.fs[f]){let e=G.edges[d>>1],z=e.s;if(!req.has(z)&&!opt.has(z))continue;let [a,h]=label(z),x=z+":"+i,bit=d&1;if(a===t){if(Bprior[bseq.length]!==x||bit!==(pat.rot[x]^mir))continue;let old=P[t][h].slice(0,e.p).filter(y=>+y.split(":")[0]>=offs[t]),want=pat.words[h].slice(0,pat.words[h].indexOf(x)).filter(y=>+y.split(":")[1]<i);if(old.join()!==want.join())continue}
let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;let m=req.delete(z);if(!m)opt.delete(z);sel.push({z,p:e.p,bit});ch[f].push([p,q]);if(a===t)bseq.push(x);let e2=d^1;route(G.face[e2],2*G.p[e2]+1);if(a===t)bseq.pop();ch[f].pop();sel.pop();(m?req:opt).add(z)}}
route(sf,2*G.p[d])}
function norm(P,R,rim){let cap={};for(let [x,b] of Object.entries(R)){let [u,v]=x.split(":").map(Number);if(act(u)&&act(v)){let a=canonical[u],c=canonical[v];cap[[a,c].sort((x,y)=>x-y).join(":")]=b}}let r=rim.map(x=>rimMap[x]);return{rim:r,R:Object.fromEntries(Object.keys(cap).sort().map(k=>[k,cap[k]]))}}
let initial=0;for(let pat of locals[0]){let P=[pat.words,...lens.slice(1).map(()=>[])];try{build(P,pat.rot,[pre[0]+"0"])}catch(e){if(String(e).includes("nonplanar")||String(e).includes("outside wrong"))continue;throw e}if(pat.rot["0:1"]!==0)continue;initial++;startPath(P,pat.rot,[pre[0]+"0"],1)}
return{lens,initial,depth,all,regs:[...regs.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([s,n])=>({row:JSON.parse(s),n}))}