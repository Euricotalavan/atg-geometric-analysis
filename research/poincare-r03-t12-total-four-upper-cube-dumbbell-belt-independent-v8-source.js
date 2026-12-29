function run(){
const n=12, hh=(v,k,s)=>6*v+2*k+s,v=h=>h/6|0,k=h=>h%6>>1,s=h=>h&1;
const pp=(v,i,k,s)=>18*v+6*i+2*k+s,V=p=>p/18|0,I=p=>p%18/6|0,K=p=>p%6>>1,S=p=>p&1;
const L=Array.from({length:72},(_,i)=>i),neg=L.filter(h=>s(h)===0),pos=L.filter(h=>s(h)===1),P=[];
for(let w=0;w<n;w++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(let t=0;t<2;t++)P.push(pp(w,i,j,t));
let alpha=[],r0=[],r1=[],r2=[],rp=[];
const eps=w=>w<8?((w&1)+(w>>1&1)+(w>>2&1))%2:0;
function rot(r,a,w){if(eps(w))a.reverse();a.forEach((x,j)=>r[x]=a[(j+a.length-1)%a.length]);}
for(let w=0;w<n;w++){
 for(let i=0;i<3;i++)alpha[hh(w,i,1)]=w<8?hh(w^(1<<i),i,1):i===0?hh(w^1,0,1):hh(w,3-i,1);
 rot(r0,[0,1,2].map(i=>hh(w,i,0)),w);rot(r2,[0,1,2].map(i=>hh(w,i,1)),w);
 rot(r1,[hh(w,0,1),hh(w,2,0),hh(w,1,1),hh(w,0,0),hh(w,2,1),hh(w,1,0)],w);
 for(let i=0;i<3;i++){let j=(i+1)%3,l=(i+2)%3;rot(rp,[pp(w,i,j,1),pp(w,i,l,1),pp(w,i,j,0),pp(w,i,l,0)],w)}
}
function graph(H,a,r,vertex,N){
 const parent=Array.from({length:N},(_,j)=>j);function root(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x}
 function link(x,y){x=root(x);y=root(y);if(x!==y)parent[Math.max(x,y)]=Math.min(x,y)}
 for(const h of H)link(vertex(h),vertex(a[h]));
 const M=new Map,seenV=new Set(H.map(vertex));for(const j of seenV){let w=root(j);if(!M.has(w))M.set(w,{vs:[],es:[],fs:[]});M.get(w).vs.push(j)}
 for(const h of H)if(h<a[h])M.get(root(vertex(h))).es.push(h);
 const F=[],seen=new Set;for(const h of H)if(!seen.has(h)){let z=h,f=[];do{if(seen.has(z)||z===undefined)throw Error("rim");seen.add(z);f.push(z);z=r[a[z]]}while(z!==h);F.push(f);M.get(root(vertex(h))).fs.push(f)}
 const comps=[...M.values()].map(m=>({...m,g:(2-m.vs.length+m.es.length-m.fs.length)/2}));
 return {F,comps}
}
const hi=graph(pos,alpha,r2,v,n),corners=hi.F.map(f=>f.map(h=>{let a=alpha[h],b=r2[a];return hh(v(a),3-k(a)-k(b),0)}));
if(corners.flat().length!==36||new Set(corners.flat()).size!==36)throw Error("roster");
let squares=[],monos=[];corners.forEach((f,i)=>(f.length===4?squares:monos).push(i));
if(squares.length!==8||monos.length!==4)throw Error("length");
function pairs(a){if(!a.length)return [[]];let [j,...b]=a,ans=[];for(let k=0;k<b.length;k++)for(let t of pairs(b.filter((_,m)=>m!==k)))ans.push([[j,b[k]],...t]);return ans;}
function key(f){let p=f.indexOf(Math.min(...f));return f.slice(p).concat(f.slice(0,p)).join(",")}
function bip(m){const vals={};for(const a of m.vs)if(vals[a]===undefined){vals[a]=0;let q=[a];for(let p=0;p<q.length;p++){let w=q[p];for(let h of neg)if(v(h)===w){let z=v(alpha[h]);if(vals[z]===undefined){vals[z]=1-vals[w];q.push(z)}else if(vals[z]===vals[w])return false}}}return true}
function cube(m){if(m.vs.length!==8||m.g!==0||m.fs.length!==6||m.fs.some(f=>f.length!==4))return false;
 let adj=new Map(m.vs.map(w=>[w,neg.filter(h=>v(h)===w).map(h=>v(alpha[h]))]));
 if([...adj.values()].some(a=>new Set(a).size!==3))return false;
 // Each cube vertex has distance distribution 1,3,3,1 (the actual cube adjacency).
 for(const w of m.vs){let D=new Map([[w,0]]),q=[w];for(let z=0;z<q.length;z++)for(const u of adj.get(q[z]))if(!D.has(u)){D.set(u,D.get(q[z])+1);q.push(u)}
 let hist=[0,0,0,0];for(const d of D.values())hist[d]=(hist[d]||0)+1;if(hist.join(",")!=="1,3,3,1")return false}
 return true;
}
const hist={},flags=[],surv=[],preplanar=[],stats=Array(7).fill(0);
function test(A,B,phase){
 stats[0]++;let id=flags.length;flags.push(0);
 for(let z=0;z<4;z++){let [a,b]=A[z];for(let j=0;j<4;j++){let x=corners[a][j],y=corners[b][(phase[z]-j+4)%4];alpha[x]=y;alpha[y]=x;}}
 for(const [a,b] of B){let x=corners[a][0],y=corners[b][0];alpha[x]=y;alpha[y]=x}
 if(neg.some(h=>v(h)===v(alpha[h])))return;stats[1]++;flags[id]=1;
 let low=graph(neg,alpha,r0,v,n);
 if(low.comps.some(m=>!bip(m)))return;stats[2]++;flags[id]=2;
 let cc=low.comps.filter(cube);if(cc.length!==1||low.comps.some(m=>m!==cc[0]&&(m.vs.length>4||m.g<0||m.g>1)))return;stats[3]++;flags[id]=3;
 let mid=graph(L,alpha,r1,v,n);if(mid.comps.some(m=>m.fs.some(f=>f.length!==4)||m.g!==1+m.vs.length/4))return;stats[4]++;flags[id]=4;
 const ap=[];for(const h of L)if(h<alpha[h]){let g=alpha[h],i=k(h),j=k(g),f=eps(v(h))?[(i+1)%3,(i+2)%3]:[(i+2)%3,(i+1)%3],t=eps(v(g))?[(j+1)%3,(j+2)%3]:[(j+2)%3,(j+1)%3];for(let z=0;z<2;z++){let x=pp(v(h),f[z],i,s(h)),y=pp(v(g),t[1-z],j,s(g));ap[x]=y;ap[y]=x}}
 let phys=graph(P,ap,rp,p=>3*V(p)+I(p),36);
 const map=[low,mid,hi].map(G=>new Set(G.F.map(key))),used=[new Set,new Set,new Set];
 for(const f of phys.F){let D=f.map(x=>S(ap[x])+S(rp[ap[x]]));if(!D.every(d=>d===D[0]))return;let d=D[0],kk=key(f.map(p=>hh(V(p),K(p),S(p))));if(!map[d].has(kk)||used[d].has(kk))return;used[d].add(kk)}
 if(used.some((m,d)=>m.size!==map[d].size))return;stats[5]++;flags[id]=5;
 preplanar.push({id,A,B,phase,low:low.comps.map(m=>[m.vs,m.es.length,m.fs.length,m.g]),middle:mid.comps.map(m=>[m.vs,m.es.length,m.fs.length,m.g]),physical:phys.comps.map(m=>[m.vs,m.es.length,m.fs.length,m.g])});if(phys.comps.some(m=>m.g!==0))return;stats[6]++;flags[id]=6;
 let sig=low.comps.map(m=>[m.vs.length,m.g,m.fs.map(f=>f.length).sort((x,y)=>x-y)]).sort((x,y)=>x[0]-y[0]);let sk=JSON.stringify([sig,phys.comps.map(m=>[m.vs.length,m.fs.map(f=>f.length).sort((x,y)=>x-y)])]);hist[sk]=(hist[sk]||0)+1;
 surv.push({A,B,phase,low:low.F,mid:mid.F,hi:hi.F,physical:phys.F,physicalComponents:phys.comps.map(m=>m.vs),lowerComponents:low.comps.map(m=>({vs:m.vs,g:m.g})),negative:neg.map(h=>alpha[h])});
}
for(const A of pairs(squares))for(let p=0;p<256;p++){let phase=[p&3,p>>2&3,p>>4&3,p>>6&3];for(const B of pairs(monos))test(A,B,phase)}
return {corners,squares,monos,stats,flags:flags.join(""),hist,preplanar,surv}
}return run()