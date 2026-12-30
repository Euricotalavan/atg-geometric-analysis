let lens=LENS,offs=[0, ...lens.slice(0,3).map((_,j)=>lens.slice(0,j+1).reduce((a,b)=>a+b,0))],pre="ABCD",place=[0,1,2,3],all=0,regs=new Map,depth=Array(4).fill(0);
function local(t){let n=lens[t],off=offs[t];if(n===2)return [{words:[[],[]],rot:{}}];let cat=I.find(x=>x.n===n);if(!cat)throw Error("local");return cat.rows.map(row=>{let W=[],k=0,m=n/2;for(let j=0;j<n;j++){let d=(j===0||j===n-1)?m-1:m;W.push(row.word.slice(k,k+d).map(z=>cat.E[z].split(":").map(x=>+x+off).join(":")));k+=d}if(k!==row.word.length)throw Error("length");return{words:W,rot:Object.fromEntries(cat.E.map((x,i)=>[x.split(":").map(z=>+z+off).join(":"),+row.rotation[i]]))}})}
let locals=lens.map((_,t)=>local(t));
function label(z){let t=offs.findLastIndex(q=>q<=z);return [t,z-offs[t]]}function act(z){let [t,j]=label(z);return j===0||j===lens[t]-1}function key(z,i){return z+":"+i}
function build(W,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [V,pre,off] of W.map((V,i)=>[V,"ABCD"[i],offs[i]]))for(let i=0;i<V.length;i++){let seq=[pre+i,...V[i],pre+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size!==4)throw Error("port");let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y)}
function startPath(P,R,rim,t){if(t===4){all++;let p=norm(P,R,rim),s=JSON.stringify(p);regs.set(s,(regs.get(s)||0)+1);return}for(let pat of locals[t])for(let mir of lens[t]===2?[0]:[0,1])rec(P,R,rim,t,0,pat,mir)}
function rec(P,R,rim,t,j,pat,mir){if(j===lens[t]){depth[t]++;startPath(P,R,rim,t+1);return}if(j===0){for(let p=0;p<rim.length;p++){let r=rim.slice();r.splice(p+1,0,pre[t]+"0");piece(P,R,r,t,j,pat,mir)}}else piece(P,R,rim,t,j,pat,mir)}
function piece(P,R,rim,t,j,pat,mir){let G=build(P,R,rim),i=offs[t]+j,req=new Set,opt=new Set;
for(let z=0;z<i;z++){if((z+i)%2===0)continue;let [a,h]=label(z);if(a===t){if(lens[t]===2||j===lens[t]-1&&h===0)continue;req.add(z)}else if(!act(z)||!act(i))req.add(z);else if((j===0&&(a+1)%4===t)||(j===lens[t]-1&&(t+1)%4===a))opt.add(z)}
let start=G.at.get(pre[t]+j),d=j===0?start.at(-1):start[0],sf=G.face[d];if(sf===G.outer)throw Error("outside");let sel=[],ch=G.fs.map(()=>[]),Bprior=pat.words[j].filter(x=>+x.split(":")[0]<i),bseq=[];
function done(p){let Q=P.map(x=>x.map(w=>w.slice())),O={...R},w=[];for(let s of sel){let [a,h]=label(s.z),x=s.z+":"+i;Q[a][h].splice(s.p,0,x);O[x]=s.bit;w.push(x)}Q[t].push(w);let r=rim.slice();if(j===lens[t]-1)r.splice(p+1,0,pre[t]+lens[t]);build(Q,O,r);rec(Q,O,r,t,j+1,pat,mir)}
function route(f,p){if(!req.size&&bseq.length===Bprior.length){if(j!==lens[t]-1)done(-1);else for(let d of G.fs[f]){let e=G.edges[d>>1];if(e.s!==-1||d&1)continue;let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;done(e.p)}}
for(let d of G.fs[f]){let e=G.edges[d>>1],z=e.s;if(!req.has(z)&&!opt.has(z))continue;let [a,h]=label(z),x=z+":"+i,bit=d&1;if(a===t){if(Bprior[bseq.length]!==x||bit!==(pat.rot[x]^mir))continue;let old=P[t][h].slice(0,e.p).filter(y=>+y.split(":")[0]>=offs[t]),want=pat.words[h].slice(0,pat.words[h].indexOf(x)).filter(y=>+y.split(":")[1]<i);if(old.join()!==want.join())continue}
let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;let m=req.delete(z);if(!m)opt.delete(z);sel.push({z,p:e.p,bit});ch[f].push([p,q]);if(a===t)bseq.push(x);let e2=d^1;route(G.face[e2],2*G.p[e2]+1);if(a===t)bseq.pop();ch[f].pop();sel.pop();(m?req:opt).add(z)}}
route(sf,2*G.p[d])}
function norm(P,R,rim){let os=[0,8,16,18],ns=[7,15,17,19],cap={};for(let [x,b] of Object.entries(R)){let [u,v]=x.split(":").map(Number);if(act(u)&&act(v)){let [i,k]=label(u),[j,l]=label(v),a=k===0?os[i]:ns[i],c=l===0?os[j]:ns[j];cap[[a,c].sort((x,y)=>x-y).join(":")]=b}}let r=rim.map(x=>{let t=pre.indexOf(x[0]),u=Number(x.slice(1));return pre[t]+(u===0?0:(t<2?8:2))});return{rim:r,R:Object.fromEntries(Object.keys(cap).sort().map(k=>[k,cap[k]]))}}
for(let pat of locals[0])startPath([pat.words,[],[],[]],pat.rot,["A0","A"+lens[0]],1);return {lens,depth,all,regs:[...regs.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([s,n])=>({row:JSON.parse(s),n}))}