
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=input.A.F,NS=F.length,L=input.A.n,WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=input.A.rho,tau=input.A.tau;let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
const opp=(f,k)=>{let u=C[f%6][k],v=C[f%6][(k+1)%4];for(let g=0;g<6;g++)if(g!==f%6){let q=C[g].indexOf(v);if(q>=0&&C[g][(q+1)%4]===u)return[6*(f/6|0)+g,q]}throw "other side"};
let reps=[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,2,4,5],[1,2,4,5],[0,1,4,6],[0,2,4,6],[1,2,4,6],[0,4,5,6],[4,5,6,7]];
function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}

const nd=i=>input.A.owner[i],R=input.A.role;
if(rho.some((x,i)=>R[nd(i)]!==R[nd(x)])||tau.some((x,i)=>(R[nd(i)]^1)!==R[nd(x)]))throw "M1 color";
let calls=0,forest=0,fit=0,proper=0,trace=[],out=[],cache=new Map;
let AO=Array(L);for(let q of F)for(let j=0;j<2;j++){AO[q[j]]=q[j+2];AO[q[j+2]]=q[j]}let AH=Array.from({length:20},(_,i)=>{let x=AO[i];while(x>=20)x=AO[x^1];return x});
function solve(z){

 let cc=calls,ff=forest,tt=fit,pp=proper,m=z.m,dt=z.len.map((x,i)=>x===0?m[i]:-1),direct=[],paths=[],Dset=new Set;
 for(let i=0;i<20;i++){let j=m[i];if(i>=j)continue;if(z.len[i]===0){let a=HF[i],b=HF[j],k=Math.min(a,b)*NS+Math.max(a,b);if(a===b||Dset.has(k)){trace.push([z.i,0,0,0,0]);return}Dset.add(k);direct.push({a:i,b:j})}else paths.push({a:i,b:j})}
 if(m.map((x,i)=>String.fromCharCode(65+x+(dt[i]>=0?0:20))).join("")!==z.key||direct.length+paths.length!==10)throw "phase key";
 proper++;
 let labels=Array(L).fill(-1),nc=0;for(let i=0;i<20;i++)if(labels[i]<0){let x=i;do{labels[x]=nc;let y=AH[x];labels[y]=nc;x=m[y]}while(x!==i);nc++}
 for(let i=20;i<L;i++){let x=AO[i],U=new Set;while(x>=20&&!U.has(x)){U.add(x);x=AO[x^1]}if(x<20)labels[i]=labels[x]}
 let DL=Array.from({length:NS},()=>[]);for(let {a,b}of direct){DL[HF[a]].push([HF[b],HS[a],HS[b]]);DL[HF[b]].push([HF[a],HS[b],HS[a]])}
 let seenD=new Set;
 for(let root=0;root<NS;root++)if(!seenD.has(root)&&DL[root].length){let M=new Map([[root,[0,0]]]),queue=[root],used=new Set([0]),ok=true;for(let v of queue){let [f,k]=M.get(v);for(let [w,l,r]of DL[v]){let [g,j]=opp(f,mod(k+l,4)),p=[g,mod(j-r,4)];if(M.has(w)){if(M.get(w).join()!==p.join())ok=false}else if(used.has(g))ok=false;else{M.set(w,p);used.add(g);queue.push(w)}}}if(!ok){trace.push([z.i,1,0,0,0]);return}queue.forEach(v=>seenD.add(v))}

 function cp(s){return {P:s.P.map(x=>x&&x.slice()),N:new Map(s.N),O:new Map(s.O),n:s.n}}
 const slot=(s,i)=>{let p=s.P[HF[i]];return p?[p[0],mod(p[1]+HS[i],4)]:null},next=(s,i)=>{let a=slot(s,i);return a?opp(...a):null};
 function put(s,c,f,k){if(s.P[c])return s.P[c][0]===f&&s.P[c][1]===k?0:-1;if(s.N.has(f)||s.P.some(x=>x&&x[0]===f))return -1;s.P[c]=[f,k];s.n=Math.max(s.n,1+(f/6|0));return 1}
 function setSlot(s,i,a){return put(s,HF[i],a[0],mod(a[1]-HS[i],4))}
 function bind(s,i,j,x){if(x<20)return -1;let y=x^1;if(s.O.has(i)&&s.O.get(i)!==x||s.O.has(j)&&s.O.get(j)!==y)return -1;for(let[u,v]of s.O)if(v===x&&u!==i||v===y&&u!==j)return -1;let flag=s.O.has(i)?0:1;s.O.set(i,x);s.O.set(j,y);return flag}
 function close(s){
  for(;;){
   let changed=false,Fm=new Map;for(let[f,p]of s.P.entries())if(p)Fm.set(p[0],f);
   function faceSlot(a){let c=Fm.get(a[0]);return c===undefined?null:F[c][mod(a[1]-s.P[c][1],4)]}
   function act(t){if(t<0)return false;if(t)changed=true;return true}
   for(let {a,b} of direct){let x=next(s,a),y=next(s,b);if(x&&!act(setSlot(s,b,x))||y&&!act(setSlot(s,a,y)))return null}
   if(changed)continue;
   for(let {a,b}of paths)for(let [i,j]of [[a,b],[b,a]]){
    let x=next(s,i);if(x){let v=faceSlot(x);if(v!==null&&!act(bind(s,i,j,v)))return null;if(s.N.has(x[0])){if(s.O.has(i))return null;let [g,k]=s.N.get(x[0]),t=opp(g,mod(k-x[1]-1,4));if(!act(setSlot(s,j,t)))return null}
     if(s.O.has(i)&&!act(setSlot(s,s.O.get(i),x)))return null
    }
    if(s.O.has(i)){let y=next(s,s.O.get(i));if(y&&!act(setSlot(s,i,y)))return null}
   }
   if(changed)continue;
   for(let [f,p]of s.P.entries())if(p)for(let x of F[f]){let y=faceSlot(next(s,x));if(y===null)continue;if(x<20&&y<20&&dt[x]!==y)return null;if(x>=20&&y>=20&&[...s.O.values()].some(t=>t===x||t===y))return null;if(x>=20&&y<20&&dt[y]>=0)return null}
   let ready=[];for(let {a,b}of paths){let x=next(s,a),y=next(s,b);if(x&&y&&!s.O.has(a)&&!s.N.has(x[0])&&!s.N.has(y[0]))ready.push({a,b,x,y})}
   return ready
  }
 }
 function graphOK(s){let rays=new Map,edges=new Map,adj=new Map;
   function add(f,k,g,l){k=mod(k,4);l=mod(l,4);let a=4*f+k,b=4*g+l,u=V(f,k),v=V(g,l);if(a===b||rays.has(a)&&rays.get(a)!==b||rays.has(b)&&rays.get(b)!==a)return false;rays.set(a,b);rays.set(b,a);let e=Math.min(u,v)+","+Math.max(u,v),p=Math.min(a,b)+","+Math.max(a,b);if(edges.has(e))return edges.get(e)===p;edges.set(e,p);if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);adj.get(v).push(u);return adj.get(u).length<=3&&adj.get(v).length<=3}
   for(let i=0;i<L;i++){let a=slot(s,i),b=slot(s,rho[i]);if(a&&b&&!add(a[0],a[1]+1,b[0],b[1]))return false}
   for(let [f,[g,k]]of s.N)if(f<g)for(let i=0;i<4;i++)if(!add(f,i,g,k-i))return false;
   let seen=new Set;for(let i of adj.keys())if(!seen.has(i)){let q=[i];seen.add(i);for(let u of q)for(let v of adj.get(u))if(!seen.has(v)){seen.add(v);q.push(v)}let loop=q.some(u=>adj.get(u).includes(u));if(q.length>(loop?2:8)||q.every(u=>adj.get(u).length===3)&&q.length!==(loop?2:8))return false;if(loop||q.length<3)continue;
     let vs=q.slice().sort((a,b)=>a-b),key=vs.map(x=>adj.get(x).map(y=>vs.indexOf(y)).sort().join('')).join('/');if(cache.has(key)){if(!cache.get(key))return false;continue}
     let pos=new Map;function emb(j,mask){if(j===vs.length)return true;let u=vs[j];for(let t=0;t<8;t++){if(j===0&&t!==0||mask&(1<<t))continue;if(adj.get(u).some(v=>pos.has(v)&&![1,2,4].includes(pos.get(v)^t)))continue;pos.set(u,t);if(emb(j+1,mask|1<<t))return true;pos.delete(u)}return false}
     let ok=emb(0,0);cache.set(key,ok);if(!ok)return false
   }return true
 }


  function recurse(s){calls++;if(calls>(input.maxcalls??1e8))throw "bound";let q=close(s);if(q===null)return;if(!graphOK(s))return;
  if(q.length){let {a,b,x,y}=q.at(-1);if(x[0]!==y[0]){let t=cp(s),k=[0,1,2,3].find(h=>mod(h-x[1]-1,4)===y[1]);t.N.set(x[0],[y[0],k]);t.N.set(y[0],[x[0],k]);recurse(t)}for(let i=L-1;i>=20;i--){let t=cp(s);if(bind(t,a,b,i)>=0)recurse(t)}return}
  if(s.P.every(Boolean)){fit++;out.push([z.i,s.P,[...s.N].filter(([a,[b]])=>a<b),[...s.O].sort((a,b)=>a[0]-b[0])]);return}
  let f=-1,best=-1;for(let c=NS-1;c>=0;c--)if(!s.P[c]){let score=100*DL[c].length+F[c].reduce((a,i)=>a+(i<20&&s.P[HF[m[i]]]?3:i>=20&&[...s.O.values()].includes(i)?4:0),0);if(score>best){f=c;best=score}}
  for(let g=0;g<=s.n;g++)for(let k=0;k<(g===s.n?1:6);k++)for(let j=0;j<(g===s.n?1:4);j++){let t=cp(s);if(put(t,f,6*g+k,j)>=0)recurse(t)}
 }
 recurse({P:Array(NS).fill(null),N:new Map,O:new Map,n:0});trace.push([z.i,proper-pp,calls-cc,forest-ff,fit-tt])
}
let error=null;for(let z of input.reps){try{solve(z)}catch(e){error=String(e);break}}
return{trace,counts:{calls,proper,forest,fit},out,error};
