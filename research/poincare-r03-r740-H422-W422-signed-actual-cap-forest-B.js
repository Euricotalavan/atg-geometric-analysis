
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};


let reps=[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,2,4,5],[1,2,4,5],[0,1,4,6],[0,2,4,6],[1,2,4,6],[0,4,5,6],[4,5,6,7]];
function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}

const nd=x=>x<24?x/3|0:8+((x-24)>>1),R=[0,0,1,1,2,2,4,4,1,0,3,3,3,5,5,5],tag="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
if(rho.some((x,i)=>R[nd(i)]!==R[nd(x)])||tau.some((x,i)=>(R[nd(i)]^1)!==R[nd(x)]))throw "M1 color";
let calls=0,forest=0,fit=0,proper=0,trace=[],out=[],cache=new Map;
function solve(z){
 let cc=calls,ff=forest,tt=fit,pp=proper,Q=Array.from({length:40},(_,i)=>i<24?3*z.order[i/3|0]+mod(i%3-z.off[i/3|0],3):i),I=Array(40);Q.forEach((x,i)=>I[x]=i);
 let m=Array(24),direct=[],paths=[],dt=Array(24).fill(-1),Dset=new Set;
 for(let i=0;i<24;i++){let w=tau[I[i]],j=w<24?Q[w]:Q[tau[w^1]];m[i]=j;if(w<24){dt[i]=j;if(i<j){let a=HF[i],b=HF[j],k=Math.min(a,b)*10+Math.max(a,b);if(a===b||Dset.has(k)){trace.push([z.i,0,0,0,0]);return}Dset.add(k);direct.push({a:i,b:j,faces:[HF[I[i]],HF[I[j]]]})}}else if(i<j)paths.push({a:i,b:j,kind:I[i]<12?0:I[i]<18?1:2,faces:[HF[I[i]],HF[w]]})}
 if(m.map((x,i)=>tag[x+(dt[i]>=0?24:0)]).join("")!==z.key)throw "phase key";
 proper++;
 let DL=Array.from({length:10},()=>[]);for(let {a,b}of direct){DL[HF[a]].push([HF[b],HS[a],HS[b]]);DL[HF[b]].push([HF[a],HS[b],HS[a]])}
 let seenD=new Set;
 for(let root=0;root<10;root++)if(!seenD.has(root)&&DL[root].length){let M=new Map([[root,[0,0]]]),queue=[root],used=new Set([0]),ok=true;for(let v of queue){let [f,k]=M.get(v);for(let [w,l,r]of DL[v]){let [g,j]=opp(f,mod(k+l,4)),p=[g,mod(j-r,4)];if(M.has(w)){if(M.get(w).join()!==p.join())ok=false}else if(used.has(g))ok=false;else{M.set(w,p);used.add(g);queue.push(w)}}}if(!ok){trace.push([z.i,1,0,0,0]);return}queue.forEach(v=>seenD.add(v))}

 function cp(s){return {P:s.P.map(x=>x&&x.slice()),N:new Map(s.N),O:new Map(s.O),n:s.n}}
 const slot=(s,i)=>{let p=s.P[HF[i]];return p?[p[0],mod(p[1]+HS[i],4)]:null},next=(s,i)=>{let a=slot(s,i);return a?opp(...a):null};
 function put(s,c,f,k){if(s.P[c])return s.P[c][0]===f&&s.P[c][1]===k?0:-1;if(s.N.has(f)||s.P.some(x=>x&&x[0]===f))return -1;s.P[c]=[f,k];s.n=Math.max(s.n,1+(f/6|0));return 1}
 function setSlot(s,i,a){return put(s,HF[i],a[0],mod(a[1]-HS[i],4))}
 function bind(s,i,j,x){if(x<24)return -1;let y=x^1;if(s.O.has(i)&&s.O.get(i)!==x||s.O.has(j)&&s.O.get(j)!==y)return -1;for(let[u,v]of s.O)if(v===x&&u!==i||v===y&&u!==j)return -1;let flag=s.O.has(i)?0:1;s.O.set(i,x);s.O.set(j,y);return flag}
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
   for(let [f,p]of s.P.entries())if(p)for(let x of F[f]){let y=faceSlot(next(s,x));if(y===null)continue;if(x<24&&y<24&&dt[x]!==y)return null;if(x>=24&&y>=24&&[...s.O.values()].some(t=>t===x||t===y))return null;if(x>=24&&y<24&&dt[y]>=0)return null}
   let ready=[];for(let {a,b}of paths){let x=next(s,a),y=next(s,b);if(x&&y&&!s.O.has(a)&&!s.N.has(x[0])&&!s.N.has(y[0]))ready.push({a,b,x,y})}
   return ready
  }
 }
 function graphOK(s){let rays=new Map,edges=new Map,adj=new Map;
   function add(f,k,g,l){k=mod(k,4);l=mod(l,4);let a=4*f+k,b=4*g+l,u=V(f,k),v=V(g,l);if(a===b||rays.has(a)&&rays.get(a)!==b||rays.has(b)&&rays.get(b)!==a)return false;rays.set(a,b);rays.set(b,a);let e=Math.min(u,v)+","+Math.max(u,v),p=Math.min(a,b)+","+Math.max(a,b);if(edges.has(e))return edges.get(e)===p;edges.set(e,p);if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);adj.get(v).push(u);return adj.get(u).length<=3&&adj.get(v).length<=3}
   for(let i=0;i<40;i++){let a=slot(s,i),b=slot(s,rho[i]);if(a&&b&&!add(a[0],a[1]+1,b[0],b[1]))return false}
   for(let [f,[g,k]]of s.N)if(f<g)for(let i=0;i<4;i++)if(!add(f,i,g,k-i))return false;
   let seen=new Set;for(let i of adj.keys())if(!seen.has(i)){let q=[i];seen.add(i);for(let u of q)for(let v of adj.get(u))if(!seen.has(v)){seen.add(v);q.push(v)}let loop=q.some(u=>adj.get(u).includes(u));if(q.length>(loop?2:8)||q.every(u=>adj.get(u).length===3)&&q.length!==(loop?2:8))return false;if(loop||q.length<3)continue;
     let vs=q.slice().sort((a,b)=>a-b),key=vs.map(x=>adj.get(x).map(y=>vs.indexOf(y)).sort().join('')).join('/');if(cache.has(key)){if(!cache.get(key))return false;continue}
     let pos=new Map;function emb(j,mask){if(j===vs.length)return true;let u=vs[j];for(let t=0;t<8;t++){if(j===0&&t!==0||mask&(1<<t))continue;if(adj.get(u).some(v=>pos.has(v)&&![1,2,4].includes(pos.get(v)^t)))continue;pos.set(u,t);if(emb(j+1,mask|1<<t))return true;pos.delete(u)}return false}
     let ok=emb(0,0);cache.set(key,ok);if(!ok)return false
   }return true
 }
 function forestOK(s){let E=[],PS=[];
  for(let {a,b,faces}of direct){let x=slot(s,a);if(x)E.push({faces,edges:[[20+(x[0]/6|0),R[nd(a)]],[20+(x[0]/6|0),R[nd(b)]]]})}
  for(let {a,b,kind,faces}of paths){let x=next(s,a),y=next(s,b);if(!x||!y)continue;let v;if(s.O.has(a)&&s.O.has(b))v=R[nd(s.O.get(a))];else if(s.N.has(x[0])&&s.N.get(x[0])[0]===y[0])v=100+60*Math.min(x[0],y[0])+Math.max(x[0],y[0]);else continue;let p=20+(x[0]/6|0),q=20+(y[0]/6|0);PS.push({kind,faces,edges:[[p,R[nd(a)]],[p,v],[q,v],[q,R[nd(b)]]]})}
  function f(es){let G=new Map;for(let [u,v]of es){if(!G.has(u))G.set(u,[]);if(!G.has(v))G.set(v,[]);G.get(u).push(v);G.get(v).push(u)}let seen=new Set,co=0;for(let u of G.keys())if(!seen.has(u)){co++;let q=[u];seen.add(u);for(let x of q)for(let y of G.get(x))if(!seen.has(y)){seen.add(y);q.push(y)}}return es.length===G.size-co}
  for(let e of E)for(let p of PS)if(p.kind&&f(e.edges.concat(p.edges)))return true;
  for(let a of PS)if(a.kind===1)for(let b of PS)if(b.kind===2&&f(a.edges.concat(b.edges)))return true;
  for(let c=0;c<4;c++){let e=E.filter(x=>!x.faces.includes(c)),p=PS.filter(x=>x.kind===0&&!x.faces.includes(c));if(e.length===2&&p.length===1&&f(e[0].edges.concat(e[1].edges,p[0].edges)))return true}
  return false
 }
 function recurse(s){calls++;if(calls>(input.maxcalls??1e8))throw "bound";let q=close(s);if(q===null)return;if(forestOK(s)){forest++;return}if(!graphOK(s))return;
  if(q.length){let {a,b,x,y}=q.at(-1);if(x[0]!==y[0]){let t=cp(s),k=mod(x[1]+y[1]+1,4);t.N.set(x[0],[y[0],k]);t.N.set(y[0],[x[0],k]);recurse(t)}for(let i=39;i>=24;i--){let t=cp(s);if(bind(t,a,b,i)>=0)recurse(t)}return}
  if(s.P.every(Boolean)){fit++;out.push([z.i,s.P,[...s.N].filter(([a,[b]])=>a<b),[...s.O].sort((a,b)=>a[0]-b[0])]);return}
  let f=-1,best=-1;for(let c=9;c>=0;c--)if(!s.P[c]){let score=100*DL[c].length+F[c].reduce((a,i)=>a+(i<24&&s.P[HF[m[i]]]?3:i>=24&&[...s.O.values()].includes(i)?4:0),0);if(score>best){f=c;best=score}}
  for(let g=0;g<=s.n;g++)for(let k=0;k<(g===s.n?1:6);k++)for(let j=0;j<(g===s.n?1:4);j++){let t=cp(s);if(put(t,f,6*g+k,j)>=0)recurse(t)}
 }
 recurse({P:Array(10).fill(null),N:new Map,O:new Map,n:0});trace.push([z.i,proper-pp,calls-cc,forest-ff,fit-tt])
}
let error=null;for(let z of input.reps){try{solve(z)}catch(e){error=String(e);break}}
return{trace,counts:{calls,proper,forest,fit},out,error};
