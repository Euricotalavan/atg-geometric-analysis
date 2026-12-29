
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};


let reps=[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,2,4,5],[1,2,4,5],[0,1,4,6],[0,2,4,6],[1,2,4,6],[0,4,5,6],[4,5,6,7]];
function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}
let stat={phase:0,proper:0,calls:0,fit:0,fail:0,timeout:0},pass=[],hist={},cache=new Map,phaseNo=0, limit=input.maxcalls??1e8;

const nd=i=>i<24?i/3|0:8+((i-24)>>1),role=Array(16).fill(-1);let comps=0;
for(let u=0;u<16;u++)if(role[u]<0){let q=[u];role[u]=2*comps;for(let v of q){for(let i=0;i<40;i++)if(nd(i)===v){let w=nd(tau[i]),r=role[v]^1;if(role[w]<0){role[w]=r;q.push(w)}else if(role[w]!==r)throw Error("M1 not bip")}}comps++}
if(comps!==3)throw Error("M1 comps");
let forestHist={},forestSample=[],cubeCache=new Map;

function phase(order,off,key){
 let Q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),m=Array(40);for(let i=0;i<40;i++)m[Q[i]]=Q[tau[i]];
 let mate=Array(24),dt=Array(24).fill(-1),direct=[],pairs=[],dset=new Set;
 for(let i=0;i<24;i++){let j=m[i];if(j<24){mate[i]=j;dt[i]=j;if(j>i){let a=HF[i],b=HF[j],key=Math.min(a,b)*10+Math.max(a,b);if(a===b||dset.has(key))return;dset.add(key);direct.push([i,j])}}else{mate[i]=m[j^1];if(i<mate[i])pairs.push([i,mate[i]])}}
 if(mate.map((x,i)=>"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"[x+(dt[i]>=0?24:0)]).join("")!==key)throw "phase key";
 stat.proper++; let hp=pairs.filter(([i,j])=>order.indexOf(i/3|0)>=4&&order.indexOf(j/3|0)>=4);
 function clone(s){return{P:s.P.slice(),rot:s.rot.slice(),U:s.U.slice(),N:s.N.slice(),r:s.r.slice(),ov:s.ov.slice(),own:s.own.slice(),n:s.n}}
 function put(s,c,f,r){if(s.P[c]>=0)return s.P[c]===f&&s.rot[c]===r?0:-1;if(s.U[f]>=0||s.N[f]>=0)return -1;s.P[c]=f;s.rot[c]=r;s.U[f]=c;s.n=Math.max(s.n,(f/6|0)+1);return 1}
 function side(s,i){if(s.P[HF[i]]<0)return null;return opp(s.P[HF[i]],mod(s.rot[HF[i]]+HS[i],4))}
 function match(s,i,f,a){let [g,b]=opp(f,a);return put(s,HF[i],g,mod(b-HS[i],4))}
 function selected(s,f,a){let c=s.U[f];return c<0?-1:F[c][mod(a-s.rot[c],4)]}
 function bind(s,i,j,x){if(x<24)return -1;let y=x^1;if(s.ov[i]>=0&&s.ov[i]!==x||s.ov[j]>=0&&s.ov[j]!==y||s.own[x]>=0&&s.own[x]!==i||s.own[y]>=0&&s.own[y]!==j)return -1;let changed=s.ov[i]<0;s.ov[i]=x;s.ov[j]=y;s.own[x]=i;s.own[y]=j;return +changed}
 function propagate(s){
  let change=1;while(change){change=0;
   for(let i=0;i<24;i++)if(dt[i]>=0){let a=side(s,i);if(a){let t=put(s,HF[dt[i]],a[0],mod(a[1]-HS[dt[i]],4));if(t<0)return null;change|=t}}
   for(let[i,j]of pairs)for(let[u,v]of [[i,j],[j,i]]){
     let a=side(s,u);
     if(a){let x=selected(s,...a);if(x>=0){let t=bind(s,u,v,x);if(t<0)return null;change|=t;}
      if(s.N[a[0]]>=0){if(s.ov[u]>=0)return null;let t=match(s,v,s.N[a[0]],mod(s.r[a[0]]-a[1]-1,4));if(t<0)return null;change|=t}
      if(s.ov[u]>=0){let x=s.ov[u],t=put(s,HF[x],a[0],mod(a[1]-HS[x],4));if(t<0)return null;change|=t}
     }
     if(s.ov[u]>=0){let a=side(s,s.ov[u]);if(a){let t=put(s,HF[u],a[0],mod(a[1]-HS[u],4));if(t<0)return null;change|=t}}
   }
   for(let c=0;c<10;c++)if(s.P[c]>=0)for(let u of F[c]){let a=side(s,u),v=selected(s,...a);if(v<0)continue;if(u<24&&v<24&&dt[u]!==v)return null;if(u>=24&&v>=24&&(s.own[u]>=0||s.own[v]>=0))return null;if(u>=24&&v<24&&dt[v]>=0)return null}
  }
  for(let[i,j]of pairs)if(s.ov[i]<0){let a=side(s,i),b=side(s,j);if(a&&b&&s.N[a[0]]<0&&s.N[b[0]]<0)return[i,j,a,b];}
  return [];
 }

 function partialPhys(s){
  let N=8*s.n, p=new Int16Array(N),size=new Int16Array(N).fill(1),loop=new Uint8Array(N),deg=new Uint8Array(N),ray=new Int16Array(240).fill(-1),edge=new Map;
  for(let i=0;i<N;i++)p[i]=i;
  function root(u){while(p[u]!==u)u=p[u];return u}
  function add(f,x,g,y){
   let u=V(f,x),v=V(g,y),a=4*f+mod(x,4),b=4*g+mod(y,4);
   if(a===b||ray[a]>=0&&ray[a]!==b||ray[b]>=0&&ray[b]!==a)return false;
   ray[a]=b;ray[b]=a;
   let K=Math.min(u,v)*80+Math.max(u,v),D=Math.min(a,b)*240+Math.max(a,b);
   if(edge.has(K))return edge.get(K)===D;
   edge.set(K,D);
   deg[u]++;deg[v]++;if(deg[u]>3||deg[v]>3)return false;
   let r=root(u),t=root(v);if(u===v)loop[r]=1;
   if(r!==t){p[t]=r;size[r]+=size[t];loop[r]|=loop[t]}
   if(size[r]>(loop[r]?2:8))return false;return true;
  }
  for(let i=0;i<40;i++){let j=rho[i],a=HF[i],b=HF[j];if(s.P[a]>=0&&s.P[b]>=0&&!add(s.P[a],s.rot[a]+HS[i]+1,s.P[b],s.rot[b]+HS[j]))return false}
  for(let f=0;f<60;f++)if(s.N[f]>f)for(let x=0;x<4;x++)if(!add(f,x,s.N[f],s.r[f]-x))return false;

  let G=Array.from({length:N},()=>[]),groups=new Map;
  for(let key of edge.keys()){let u=key/80|0,v=key%80;G[u].push(v);if(u!==v)G[v].push(u)}
  for(let i=0;i<N;i++)if(deg[i]){let r=root(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(i)}
  for(let[r,vs]of groups){if(loop[r])continue;if(vs.length<3)continue;if(vs.every(v=>deg[v]===3)&&vs.length!==8)return false;
   let key=vs.map(v=>G[v].map(w=>vs.indexOf(w)).sort((a,b)=>a-b).join('')).join('/');if(cubeCache.has(key)){if(!cubeCache.get(key))return false;continue;}
   let ord=vs.slice().sort((a,b)=>G[b].length-G[a].length||a-b),P=new Int8Array(N).fill(-1);
   function fit(i,bits){if(i===ord.length)return true;let v=ord[i];for(let c=0;c<8;c++){if(i===0&&c!==0||bits>>c&1)continue;if(G[v].some(w=>P[w]>=0&&![1,2,4].includes(P[w]^c)))continue;P[v]=c;if(fit(i+1,bits|1<<c))return true;P[v]=-1}return false}
   let ok=fit(0,0);cubeCache.set(key,ok);if(!ok)return false;
  }

  return true;
 }



 function forestWitness(s){
   let qi=Array(40);Q.forEach((x,i)=>qi[x]=i);
   function KN(slot){return s.P[HF[slot]]<0?null:-(s.P[HF[slot]]/6|0)-1}
   let paths=[];
   for(let[i,j]of pairs){let a=side(s,i),b=side(s,j);if(!a||!b)continue;
    let rs;if(s.ov[i]>=0&&s.ov[j]>=0){if(s.P[HF[s.ov[i]]]<0||s.P[HF[s.ov[j]]]<0)continue;rs=role[nd(s.ov[i])]}else if(s.N[a[0]]>=0&&s.N[a[0]]===b[0])rs=100+60*Math.min(a[0],b[0])+Math.max(a[0],b[0]);else continue;
    let ri=role[nd(i)],rj=role[nd(j)],ka=-(a[0]/6|0)-1,kb=-(b[0]/6|0)-1;if(ri===rj||ri===rs||rj===rs||ka===kb)continue;
    let v=qi[i],type=v<12?0:v<18?1:2,fi=HF[v],fj=HF[tau[v]];
    paths.push({ij:[i,j],type,faces:[fi,fj],edges:[[ka,ri],[ka,rs],[kb,rs],[kb,rj]]})
   }
   if(!paths.length)return null;
   let dirs=[];
   for(let[u,v]of direct){let kd=KN(u);if(kd===null)continue;let ru=role[nd(u)],rv=role[nd(v)];if(ru===rv)continue;dirs.push({uv:[u,v],faces:[HF[qi[u]],HF[qi[v]]],edges:[[kd,ru],[kd,rv]]})}
   function good(E){let p=new Map;function root(x){if(!p.has(x))p.set(x,x);while(p.get(x)!==x)x=p.get(x);return x}for(let[x,y]of E){let a=root(x),b=root(y);if(a===b)return false;p.set(a,b)}return true}
   for(let d of dirs)for(let h of paths)if(h.type!==0){let edges=[...d.edges,...h.edges];if(good(edges))return {kind:"DH",uv:d.uv,ij:h.ij,edges}}
   for(let h of paths)if(h.type===1)for(let k of paths)if(k.type===2){let edges=[...h.edges,...k.edges];if(good(edges))return {kind:"HH",ij:h.ij,ij2:k.ij,edges}}
   for(let omitted=0;omitted<4;omitted++){let ds=dirs.filter(d=>!d.faces.includes(omitted)),hs=paths.filter(h=>h.type===0&&!h.faces.includes(omitted));if(ds.length===2&&hs.length===1){let edges=[...ds[0].edges,...ds[1].edges,...hs[0].edges];if(good(edges))return {kind:"DDD",omitted,uv:ds[0].uv,uv2:ds[1].uv,ij:hs[0].ij,edges}}}
   return null;
 }
 function rec(s){
  if(++stat.calls>limit)throw Error("calls-limit");
  let q=propagate(s);if(!q)return;let w=forestWitness(s);if(w){stat.forestPrune=(stat.forestPrune||0)+1;let h=w.kind+':'+w.ij.map(x=>s.ov[x]>=0?1:0).join('');forestHist[h]=(forestHist[h]||0)+1;if(forestSample.length<8)forestSample.push({order:order.slice(),off:off.slice(),P:Array.from(s.P,(a,i)=>[a,s.rot[i]]),w});return;}if(!partialPhys(s))return;
  if(q.length){let [i,j,a,b]=q,[f,x]=a,[g,y]=b;
   if(f!==g&&s.U[f]<0&&s.U[g]<0){let S=clone(s);S.N[f]=g;S.N[g]=f;S.r[f]=S.r[g]=mod(x+y+1,4);rec(S)}
   for(let z=24;z<40;z++)if(s.own[z]<0){let S=clone(s);if(bind(S,i,j,z)>=0)rec(S)}return;
  }
  if(s.P.every(x=>x>=0)){let P=Array.from(s.P,(a,i)=>[a,s.rot[i]]),E=[],over=[];for(let f=0;f<60;f++)if(s.N[f]>f)E.push([f,s.N[f],s.r[f]]);for(let[i,j]of pairs){if(s.ov[i]>=0)over.push([i,j,s.ov[i],s.ov[j]]);else {let a=side(s,i),b=side(s,j);if(s.N[a[0]]!==b[0]||mod(s.r[a[0]]-a[1]-1,4)!==b[1])throw Error("unsatisfied");}}
    stat.fit++;hist[over.length]=(hist[over.length]||0)+1;pass.push({order:order.slice(),off:off.slice(),mate,dt,direct,P,E,over});return;
  }
  let c=-1, best=-1;
  for(let f=0;f<10;f++)if(s.P[f]<0){let z=0;for(let u of F[f])if(u<24&&s.P[HF[mate[u]]]>=0)z+=4;else if(u>=24&&s.own[u]>=0)z+=8;if(z>best){best=z;c=f}}
  for(let k=0;k<=s.n;k++)for(let a=0;a<(k===s.n?1:6);a++)for(let r=0;r<(k===s.n?1:4);r++){let S=clone(s);if(put(S,c,6*k+a,r)>=0)rec(S)}
 }
 rec({P:new Int8Array(10).fill(-1),rot:new Int8Array(10).fill(-1),U:new Int8Array(60).fill(-1),N:new Int8Array(60).fill(-1),r:new Int8Array(60).fill(-1),ov:new Int8Array(24).fill(-1),own:new Int8Array(40).fill(-1),n:0});
}

let aborted=null,done=[],partial=null,trace=[];
for(let z of input.reps){phaseNo=z.i;stat.phase++;try{let a=stat.proper,b=stat.calls,c=stat.forestPrune||0,d=stat.fit;phase(z.order,z.off,z.key);done.push(z.i);trace.push([z.i,stat.proper-a,stat.calls-b,(stat.forestPrune||0)-c,stat.fit-d])}catch(e){aborted=String(e);partial=z.i;break}}
return{stat,hist,aborted,phaseNo,done,partial,pass,role,forestHist,forestSample,trace};
