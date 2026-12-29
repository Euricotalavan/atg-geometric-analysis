// Native-labelled M2 and same-oriented global mirror of M1. 
// Read input four stage-one A keys arrays, return exact canonical groups and every joined row count.
const canon=(()=>{const lists=[[2,2,3,7],[2,2,5,5],[2,3,4,5],[3,3,4,4]],out={};for(let d of lists){let key=d.join("-"),keys=input[key],base=[],v=[],rho=[],p=0;for(let i=0;i<4;i++){base.push(p);for(let j=0;j<d[i];j++){v.push(i);rho.push(p+(j+1)%d[i])}p+=d[i]}
let R=out[key]={rows:keys.length,groups:{}};for(let str of keys){let t=[...str].map(c=>c.charCodeAt(0)-97),seen=new Set(),F;for(let i=0;i<14;i++)if(!seen.has(i)){let c=[],x=i;do{seen.add(x);c.push(x);x=rho[t[x]]}while(x!==i);if(c.length===6)F=c}
let E=[0,1,2].map(i=>[F[i],F[i+3]]);
for(let m=1;m<16;m++){if(d.some((n,i)=>n>2&&!(m>>i&1)))continue;if(E.some(([a,b])=>((m>>v[a])&1)!==((m>>v[b])&1)))continue;
let sd=d.filter((n,i)=>m>>i&1),n=sd.length,dd=sd.concat(Array(8-n).fill(2)),b=[],r=0;for(let q of dd){b.push(r);r+=q}
let e=E.filter(([a,b])=>m>>v[a]&1),iMap=d.map((n,i)=>sd.length);let z=0;for(let i=0;i<4;i++)if(m>>i&1)iMap[i]=z++;
let V=e.map(pair=>pair.map(a=>[iMap[v[a]],a-base[v[a]]]));let best=null,bestS=null;
function sh(s){if(s.length===n){let k=V.map(pair=>pair.map(([i,j])=>b[i]+(j+s[i])%dd[i]).sort((a,b)=>a-b).join(",")).sort().join(";");if(best===null||k<best){best=k;bestS=s.slice()};return}for(let j=0;j<dd[s.length];j++)sh(s.concat(j))}sh([]);
let g=R.groups[dd.join(",")]||(R.groups[dd.join(",")]={});(g[best]||(g[best]=[])).push([str,m,bestS]);}}}return out;})();
const res=(()=>{const out={};for(let [l,R] of Object.entries(canon)){let rr=out[l]={};for(let [ds,G] of Object.entries(R.groups)){let d=ds.split(",").map(Number),rho=[],v=[],base=[],p=0;for(let i=0;i<8;i++){base.push(p);for(let j=0;j<d[i];j++){v.push(i);rho.push(p+(j+1)%d[i])}p+=d[i]}
let g=rr[ds]={};for(let [st,inputs] of Object.entries(G)){let pairs=st.split(";").map(s=>s.split(",").map(Number)),used=new Set(pairs.flat()),n=Math.max(...pairs.flat().map(s=>v[s]),...d.map((n,i)=>n>2?i:-1))+1;let q=g[st]={mult:inputs.length,masks:{},survivors:[]};for(let mask=0;mask<(1<<8);mask++){if(mask&1)continue;let z=0;for(let i=0;i<8;i++)if(mask>>i&1)z+=d[i];if(z!==11||pairs.some(([a,b])=>(mask>>v[a]&1)===(mask>>v[b]&1)))continue;
let ff=Array(8-n).fill(0).map((_,i)=>mask>>(i+n)&1);if(ff.some((x,i)=>i&&x<ff[i-1]))continue;
let a=[],b=[],tau=Array(22).fill(-1);for(let [x,y] of pairs){tau[x]=y;tau[y]=x}for(let x=0;x<22;x++)if(!used.has(x))((mask>>v[x]&1)?b:a).push(x)
let stats={all:0,connected:0,sphere:0,cap:{}};q.masks[mask]=stats;function rec(i){if(i<a.length){for(let j=0;j<b.length;j++)if(tau[b[j]]<0){let x=a[i],y=b[j];tau[x]=y;tau[y]=x;rec(i+1);tau[x]=tau[y]=-1}return}
stats.all++;let got=1,last=0;while(got!==last){last=got;for(let x=0;x<22;x++)if(got>>v[x]&1)got|=1<<v[tau[x]]}if(got!==255)return;stats.connected++;
let seen=0,c=[];for(let x=0;x<22;x++)if(!(seen>>x&1)){let j=x,n=0;do{seen|=1<<j;n++;j=rho[tau[j]]}while(j!==x);c.push(n)}c.sort((a,b)=>a-b);if(c.length===5){let k=c.join();stats.cap[k]=(stats.cap[k]||0)+1}if(c.join()!=="4,4,4,4,6")return;stats.sphere++;q.survivors.push([mask,tau.map(x=>String.fromCharCode(97+x)).join("")]);
}rec(0)}}}}return out;})();
let out={};
for(let [l,oo] of Object.entries(canon)){let d=l.split("-").map(Number),v=[],base=[],p=0;for(let i=0;i<4;i++){base.push(p);for(let j=0;j<d[i];j++)v.push(i);p+=d[i]}
let rr=out[l]={groups:{},raw:[]};for(let [ds,G] of Object.entries(oo.groups)){let dd=ds.split(",").map(Number),vv=[],rho=[],inv=[],bb=[],p=0;for(let i=0;i<8;i++){bb.push(p);for(let j=0;j<dd[i];j++){vv.push(i);rho.push(p+(j+1)%dd[i]);inv.push(p+(j+dd[i]-1)%dd[i])}p+=dd[i]}
for(let [pat,inputs] of Object.entries(G)){let q=rr.groups[ds+"|"+pat]={...res[l][ds][pat],tested:0,pass:0};for(let [key,m,s] of inputs){let t2=[...key].map(c=>c.charCodeAt(0)-97),map1=d.map((_,i)=>i).filter(i=>m>>i&1),back=[];for(let i=0;i<map1.length;i++)for(let j=0;j<d[map1[i]];j++)back[bb[i]+(j+s[i])%dd[i]]=base[map1[i]]+j;
let count=0;for(let [mask,key1] of q.survivors){q.tested++;let t=[...key1].map(c=>c.charCodeAt(0)-97),seen=new Set(),F;for(let i=0;i<22;i++)if(!seen.has(i)){let c=[],x=i;do{seen.add(x);c.push(x);x=rho[t[x]]}while(x!==i);if(c.length===6)F=c}
let es=[0,1,2].map(i=>[inv[F[i]],inv[F[i+3]]]),ok=true;for(let [a,b] of es){let aa=back[a],bb=back[b];if((aa===undefined)!==(bb===undefined)||(aa!==undefined&&t2[aa]!==bb)){ok=false;break}}if(ok)count++}
q.pass+=count;rr.raw.push([key,m,s,ds+"|"+pat,q.survivors.length,count]);
}}}}return out;