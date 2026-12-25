"use strict";
// Replay four exact actual relative controls and their independently rebuilt marked references.
const {ns, ws} = require("./poincare-r03-full-theta-paired-chronology-endpoint-exports.js");
const result = (() => {

const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const ords=["012","021"];const out={};
function ck(t,s){if(!t)throw Error(s);}
function isos(a,b){
 const inv=[];a.R.forEach((t,i)=>inv[t]=i);
 const list=[];
 for(const p of perms)for(let x=0;x<2;x++)for(let y=0;y<2;y++){
   const f=b.E.map((_,d)=>4*p[d>>2]+(d%4<2?2+((d&1)^x):((d&1)^y)));
   if(!b.E.every((u,d)=>a.E[f[d]]===f[u]))continue;
   const r=b.R.every((u,d)=>a.R[f[d]]===f[u])?1:b.R.every((u,d)=>inv[f[d]]===f[u])?-1:0;
   if(!r)continue;
   const g=f.map((d,i)=>r===1?d:a.E[d]);
   const cuspMap=b.F.map(F=>{
      const k=a.F.findIndex(D=>D.includes(g[F[0]]));ck(k>=0&&F.every(i=>a.F[k].includes(g[i])),"true cuff cycle");
      const A=a.F[k],j=A.indexOf(g[F[0]]);ck(F.every((i,l)=>g[i]===A[(j+r*l+A.length)%A.length]),"actual directed side orientation");return k;
   });
   ck(new Set(cuspMap).size===3,"actual cuff perm");
   list.push({f,g,r,cuspMap});
 }
 return list;
}
function v(w, k){
 const t=[0,0];
 for(const x of w){t[k.names[x>>1]-1]+=(x&1?-1:1)*k.signs[x>>1];}
 return t;
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function prim(A,B){const x=[0,1].map(i=>[A[1][i],A[2][i]]).concat([0,1].map(i=>[B[1][i],B[2][i]]));
 let g=0;for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)g=gcd(g,x[i][0]*x[j][1]-x[j][0]*x[i][1]);return g===1;
}
function data(a,b,p){
 const R=[];
 b.byDart.forEach((v,d)=>R[p.g[d]]=(p.r===1?v:v.slice().reverse()));
 const L=a.F.map(F=>F.flatMap(d=>a.byDart[d].concat(R[d].map(x=>x+16))));
 const side=[], pos=[];
 L.forEach((X,k)=>X.forEach((x,i)=>{ck(side[x]==null,"unique real rung endpoint");side[x]=k;pos[x]=i;}));
 const av=a.cusp.map(X=>v(X,a)), bv=[]; b.cusp.forEach((X,k)=>{bv[p.cuspMap[k]]=v(X,b).map(t=>p.r*t);});
 for(const A of [av,bv])ck([0,1].every(k=>A.reduce((s,v)=>s+v[k],0)===0),"true signed cuff homology");
 const aa=a.arcs,bb=b.arcs.map(([x,y,z])=>[x+16,y+16,z]);
 function returnSides(ab, arcs){
  const [x,y]=ab,c=side[x];if(c!==side[y])return null;
  const l=Math.min(pos[x],pos[y]), r=Math.max(pos[x],pos[y]);
  const v=e=>side[e]!==c?side[e]:l<pos[e]&&pos[e]<r?c:3;
  const P=[0,1,2,3];function f(j){while(P[j]!==j)j=P[j];return j;}
  for(const a of arcs)if(a!==ab)P[f(v(a[0]))]=f(v(a[1]));
  ck(f(c)!==f(3)&&new Set(P.map((_,i)=>f(i))).size===2,"real cut side components");
  return e=>f(v(e));
 }
 const ra=aa.map(e=>returnSides(e,aa)), rb=bb.map(e=>returnSides(e,bb));let n=0,checks=0;const ret=Array.from({length:3},()=>[0,0,0]);
 aa.forEach((A,i)=>bb.forEach((B,j)=>{const r=ra[i],s=rb[j],u=r?r(B[0])!==r(B[1]):null,w=s?s(A[0])!==s(A[1]):null;
     if(u!==null&&w!==null){ck(u===w,"two true return sides give same odd parity");checks++;}
     if(u===true||w===true){n++;ret[A[2]][B[2]]++;}}));
 return {n,checks,ret,ok:prim(av,bv)};
}

function setup(a,b,p){
 const list=[];b.byDart.forEach((v,d)=>list[p.g[d]]=p.r===1?v:v.slice().reverse());
 const L=a.F.map(D=>D.flatMap(d=>a.byDart[d].concat(list[d].map(x=>x+16))));
 const orient=(X,offset)=>X.arcs.map(([x,y,k])=>{
   const outgoing=z=>(z&1)===(X.signs[z>>1]===1?0:1);
   ck(outgoing(x)!==outgoing(y),"one actual outgoing and one incoming endpoint");
   return outgoing(x)?[x+offset,y+offset,k]:[y+offset,x+offset,k];
 });
 const A=orient(a,0), B=orient(b,16);
 const bt=b.tree.map(x=>x+16);
 const T=[0,2].map(i=>B.find(e=>e.includes(bt[i])&&e.slice(0,2).includes(bt[i+1])));
 ck(T.every(Boolean)&&T[0]!==T[1],"actual two retained B seam choices");
 const R=a.R,fb=p.f[2],epsb=fb%4===0?1:-1;
 ck(fb%4<2,"second local b maps to actual selected a");
 const M=[[1,0,0],[0,0,0],[0,0,0]];
 a.names.forEach((k,i)=>M[k][0]+=a.signs[i]);
 b.names.forEach((k,i)=>M[0][k]+=-p.r*epsb*b.signs[i]);
 const cc=L.map(V=>{
   const u=[0,0,0],v=[0,0,0];const set=new Set(V);
   A.forEach(([x,y,k])=>u[k]+=Number(set.has(x))-Number(set.has(y)));
   B.forEach(([x,y,k])=>v[k]+=Number(set.has(y))-Number(set.has(x)));
   return [u,v];
 });
 ck([0,1].every(k=>[0,1,2].every(j=>cc.every(t=>t[k][0]===0)&&cc.reduce((s,z)=>s+z[k][j],0)===0)),"all three true oriented cuff vectors");
 return {L,A,B,T,M,cc};
}
function control(a,b,p,alt=false){
 const {L,A,B,T,M,cc}=setup(a,b,p);
 const he=[],S=new Map, incident=new Map;let nextV=40, contacts=0;
 function hd(from,to,kind,name,sgn,edge){
   const i=he.length;he.push({from,to,kind,name,sgn,edge,twin:-1});return i;
 }
 function pair(from,to,kind,name,sgn,edge){
   const i=hd(from,to,kind,name,sgn,edge),j=hd(to,from,kind,name,-sgn,edge);
   he[i].twin=j; he[j].twin=i;return [i,j];
 }
 L.forEach(C=>C.forEach((v,k)=>S.set(v,hd(v,C[(k+1)%C.length],"rim",0,0))));
 for(const [x,y,k] of A){const [u,v]=pair(x,y,"A",k,1,x);incident.set(x,u);incident.set(y,v);}
 let F=[];const seen=new Set;
 for(const [i,z] of he.entries())if(!seen.has(i)){
   const C=[];let j=i;
   do{
     ck(!seen.has(j),"actual narrow face successor");
     seen.add(j);C.push(j);
     const o=he[j];j=o.kind==="rim"&&incident.has(o.to)?incident.get(o.to):S.get(o.to);
     ck(j!=null,"actual proper endpoint");
   }while(j!==i);
   F.push(C);
 }
 ck(F.length===5,"true narrow disk-face count");
 function twinIn(i){const h={};F.forEach((C,j)=>C.forEach(k=>{h[k]=j;}));return h;}
 function path(Ba){
   const [x,y,name]=Ba,loc=twinIn(0),start=loc[S.get(x)],goal=loc[S.get(y)];
   ck(start!=null&&goal!=null,"prescribed physical initial B seam endpoints");
   const Q=[start],prev=new Map([[start,null]]);
   for(let k=0;k<Q.length;k++){const u=Q[k];if(u===goal)break;
      for(const i of (alt?F[u].slice().reverse():F[u])){
        const h=he[i];if(h.kind!=="A")continue;
        const v=loc[h.twin];ck(v!=null,"two live sides of true A segment");
        if(!prev.has(v)){prev.set(v,[u,i]);Q.push(v);}
      }}
   ck(prev.has(goal),"connected actual cut face adjacency");
   const J=[goal],E=[];while(J[0]!==start){const [u,i]=prev.get(J[0]);J.unshift(u);E.unshift(i);}
   const V=[x],record=[];
   for(const i of E){
     const g=he[i], j=g.twin, o=he[j], z=nextV++;
     M[g.name][name]+=g.sgn;contacts++;V.push(z);
     const [a,c]=pair(g.from,z,"A",g.name,g.sgn,g.edge),[b,d]=pair(z,g.to,"A",g.name,g.sgn,g.edge);
     function rep(f,old,two){const q=f.indexOf(old);ck(q>=0&&f.indexOf(old,q+1)<0,"one actual marked face-edge subdivision");f.splice(q,1,...two);}
     rep(F[loc[i]],i,[a,b]); rep(F[loc[j]],j,[d,c]);record.push({z,A:g.name,sgn:g.sgn,edge:g.edge});
   }
   V.push(y);
   for(let k=0;k<J.length;k++){
     const u=J[k],Q=F[u],x0=V[k],y0=V[k+1];
     const part=(x,y)=>{
       const p=Q.findIndex(i=>he[i].from===x),q=Q.findIndex(i=>he[i].from===y);
       ck(p>=0&&q>=0&&p!==q,"actual disk chord endpoint");
       ck(Q.filter(i=>he[i].from===x).length===1&&Q.filter(i=>he[i].from===y).length===1,"marked face occurrence of each true seam port");
       return p<q?Q.slice(p,q):Q.slice(p).concat(Q.slice(0,q));
     };
     const [i,j]=pair(x0,y0,"B",name,1);
     F[u]=part(x0,y0).concat(j);F.push(part(y0,x0).concat(i));
   }
   return {Ba,J,record};
 }
 const records=(alt?T.slice().reverse():T).map(path), nxt={}, prev={};
 F.forEach(C=>C.forEach((i,k)=>{nxt[i]=C[(k+1)%C.length];prev[i]=C[(k+C.length-1)%C.length];}));
 const boundary=Object.keys(nxt).map(Number).filter(i=>he[i].kind!=="A");
 const cyc=[],ip={};let j=boundary[0];
 do{
   ck(ip[j]==null,"one final physical seam-cut disk contour");
   ip[j]=cyc.length;cyc.push(j);
   let k=nxt[j],guard=0;
   while(he[k].kind==="A"){k=nxt[he[k].twin];ck(++guard<10,"actual disk boundary vertex wedge");}
   j=k;
 }while(j!==boundary[0]);
 ck(cyc.length===boundary.length,"true B tree cut disk has one contour");
 const epos={};cyc.forEach((h,i)=>{const v=he[h].from; if(!epos[v])epos[v]=[];epos[v].push(i);});
 function apos(h){const i=prev[h];ck(he[i].kind!=="A"&&ip[i]!=null,"true cut A endpoint wedge on boundary");return (ip[i]+1)%cyc.length;}
 const A0=Object.keys(nxt).map(Number).filter(i=>he[i].kind==="A"&&he[i].sgn===1).map(i=>[apos(i),apos(he[i].twin),he[i].name,he[i].edge]);
 const rest=B.filter(b=>!T.includes(b)).map(([x,y,k])=>{
   ck(epos[x].length===1&&epos[y].length===1,"true remaining B endpoint in cut disk");return [epos[x][0],epos[y][0],k];
 });
 function signed([x,y],[u,v]){
   const L=cyc.length, d=k=>(k-x+L)%L;
   ck(new Set([x,y,u,v]).size===4,"distinct true disk chords");
   const a=d(u)<d(y),b=d(v)<d(y);
   return a===b?0:a?-1:1;
 }
 for(const U of [A0,rest])for(const [i,a] of U.entries())for(const b of U.slice(i+1)){
   if(new Set([...a.slice(0,2),...b.slice(0,2)]).size===4)ck(!signed(a,b),"each actual cut family is disjoint");
 }
 const words=new Map(records.map(o=>[o.Ba[0],o.record.map(t=>[t.edge,t.sgn])]));
 for(const [h,b] of B.filter(t=>!T.includes(t)).entries()){
   const bb=rest[h],hits=[];
   for(const a of A0){const d=signed(a,bb);if(!d)continue;
     M[a[2]][bb[2]]+=d;contacts++;
     const L=cyc.length,ord=u=>(u-bb[0]+L)%L,span=ord(bb[1]);
     const k=a.slice(0,2).filter(u=>ord(u)<span);ck(k.length===1,"one exact first crossed arc port");
     hits.push([ord(k[0]),a[3],d]);
   }
   hits.sort((a,b)=>a[0]-b[0]);ck(new Set(hits.map(z=>z[0])).size===hits.length,"distinct ordered actual B chord crossings");
   words.set(b[0],hits.map(z=>z.slice(1)));
 }
 const det=Z=>Z[0][0]*(Z[1][1]*Z[2][2]-Z[1][2]*Z[2][1])-Z[0][1]*(Z[1][0]*Z[2][2]-Z[1][2]*Z[2][0])+Z[0][2]*(Z[1][0]*Z[2][1]-Z[1][1]*Z[2][0]);
 const apply=nn=>M.map((row,i)=>row.map((v,j)=>v+cc.reduce((s,[u,w],k)=>s+nn[k]*u[i]*w[j],0)));
 const d0=det(M), delta=[0,1,2].map(k=>det(apply([0,1,2].map(j=>j===k?1:0)))-d0);

 for(const p of [-2,1,3])for(const q of [-3,2])for(const r of [0,4]){
   ck(det(apply([p,q,r]))===d0+delta[0]*p+delta[1]*q+delta[2]*r,"actual J01- determinant affine");
 }
 return {contacts,M,delta,d0,cc,records,cutContour:cyc.map(i=>he[i].from),A0,rest,A,B,L,words};
}

function bez(a,b){
 if(b===0)return [Math.abs(a),Math.sign(a),0];
 const q=Math.trunc(a/b),[g,u,v]=bez(b,a-q*b);
 return [g,v,u-q*v];
}
function lower(q,ret) {
 const {d0,delta,cc,M}=q;ck(delta[0]===0,"e not affecting actual determinant");
 const d=[delta[1],delta[2]];
 if(!d.some(Boolean))return Math.abs(d0)===1?{lo:0,flat:true}:{lo:Infinity,flat:true};
 const [g,u,v]=bez(d[0],d[1]);ck(u*d[0]+v*d[1]===g&&g>0,"actual determinant phase gcd");
 const t0=[d[1]/g,-d[0]/g], out=[], solutions=[];
 for(const e of [-1,1])if((e-d0)%g===0){
   const start=[u*(e-d0)/g,v*(e-d0)/g];
   const lines=[1,2].flatMap(i=>[1,2].map(j=>{
    const m=cc[1][0][i]*cc[1][1][j],n=cc[2][0][i]*cc[2][1][j];
    return [M[i][j]+m*start[0]+n*start[1],m*t0[0]+n*t0[1],ret[i][j]];
   }));
   for(const k0 of [0,1]){
    const z=lines.map(([a,b,c])=>{
      const A=a+b*k0,B=2*b,R=c+((A-c)%2===0?0:1);
      return [A,B,R];
    });
    let LL=-Infinity,HH=Infinity;for(const [a,b,rr] of z){
      if(rr>13||!b&&Math.abs(a)>13){LL=1;HH=0;break;}
      if(b){const x=(-13-a)/b,y=(13-a)/b;LL=Math.max(LL,Math.ceil(Math.min(x,y)));HH=Math.min(HH,Math.floor(Math.max(x,y)));}
    }
    ck(LL>HH||(Number.isFinite(LL)&&Number.isFinite(HH)),"genuine one-dimensional finite bigon phase interval");
    for(let l=LL;l<=HH;l++)if(z.reduce((s,[a,b,rr])=>s+Math.max(Math.abs(a+l*b),rr),0)<=13){
       const k=2*l+k0;solutions.push([start[0]+k*t0[0],start[1]+k*t0[1]]);
    }
    const opts=[0];
    for(const [a,b,r] of z)if(b)for(const d of [-r,r]){const y=(d-a)/b;opts.push(Math.floor(y),Math.ceil(y));}
    for(const l of opts){const lo=z.reduce((s,[a,b,r])=>s+Math.max(Math.abs(a+l*b),r),0),k=2*l+k0;
      if(!out.length||lo<out[0].lo){out[0]={lo,k,e,k12:[start[0]+k*t0[0],start[1]+k*t0[1]],lines};}
    }
   }
 }
 ck(new Set(solutions.map(x=>x.join())).size===solutions.length,"distinct labelled true bigon phase tuples");
 return {...(out[0]??{lo:Infinity}),solutions};
}


function polygon(a,q){
 const {L,A,B,words}=q;
 const ta=[0,2].map(i=>A.find(e=>e.slice(0,2).includes(a.tree[i])&&e.slice(0,2).includes(a.tree[i+1])));
 ck(ta.every(Boolean)&&ta[0]!==ta[1],"two true narrow spanning seams");
 const small=new Map, edgeLetter=new Map, seam=new Map,power=new Map,which=new Map,bd=[];
 ta.forEach(([x,y],i)=>{
   const j=i+1, p=100+2*i,r=p+1;small.set(x,[p,x]);small.set(y,[y,r]);
   edgeLetter.set(x,j);seam.set(p,[r,j]);seam.set(r,[p,-j]);
 });
 L.forEach((C,k)=>{
   const D=C.flatMap(v=>small.get(v)??[v]);bd.push(D);
   C.forEach(v=>{
     which.set(v,k);const i=D.indexOf(v),z=D.slice(i).concat(D.slice(0,i));
     power.set(v,z.filter(t=>seam.has(t)).map(t=>seam.get(t)[1]));
   });
 });
 const next=new Map;bd.forEach(C=>C.forEach((v,i)=>next.set(v,C[(i+1)%C.length])));
 const N=next.size+4, pos=new Map, port=new Map;
 let t=bd[0][0],prevIsRim=true;
 for(let i=0;i<N;i++){
   if(prevIsRim&&seam.has(t)){const [u,p]=seam.get(t);ck(!port.has(p),"each true seam side appears once");port.set(p,i);t=u;prevIsRim=false;}
   else{ck(!pos.has(t),"one physical rim interval on offset cut tile");pos.set(t,i);t=next.get(t);prevIsRim=true;}
 }
 ck(t===bd[0][0]&&prevIsRim&&pos.size===next.size&&port.size===4,"one true cut disk");
 function cs(k){return (k+N)%N}
 function signed(a,u,v){
   const [x,y]=a, d=k=>cs(k-x);
   if(u===v)return 0;
   ck(new Set([x,y,u,v]).size===4,"distinct chord and marked ports");
   const U=d(u)<d(y),V=d(v)<d(y);
   return U===V?0:U?-1:1;
 }
 const ac=A.map(([x,y,i])=>[pos.get(x),pos.get(y),i]);
 for(const [i,aa] of ac.entries())for(const bb of ac.slice(i+1))ck(!signed(aa,bb[0],bb[1]),"actual A chord system");
 const F=[];
 for(const [x,y,i] of B){
   const cc=which.get(x),dd=which.get(y),p=power.get(x),r=power.get(y);
   ck(p.length>=1&&p.length<=2&&r.length>=1&&r.length<=2,"physical two-seam peripheral port walks");
   const z=words.get(x).filter(([edge])=>edgeLetter.has(edge)).map(([edge,sign])=>edgeLetter.get(edge)*sign);
   F.push({x,y,i,cc,dd,p,r,z});
 }
 const h=L.map(C=>A.reduce((s,u)=>s+u.slice(0,2).filter(t=>C.includes(t)).length,0));
 function series(w,a,n){
   const W=n<0?a.slice().reverse().map(x=>-x):a;
   for(let j=0;j<Math.abs(n);j++)add(w,W);
 }
 function add(w,a){
   for(const p of a)if(w.length&&w.at(-1)===-p)w.pop();else w.push(p);
 }
 function word(f,nn){
   const z=[];series(z,f.p,-nn[f.cc]);add(z,f.z);series(z,f.r,nn[f.dd]);return z;
 }
 const coord={};
 function turn(u,v){
   const key=u+","+v;if(coord[key]!==undefined)return coord[key];
   const mat=[0,0,0],cnt=[0,0,0];
   for(const a of ac){const d=signed(a,u,v);mat[a[2]]+=d;cnt[a[2]]+=Math.abs(d);}
   return coord[key]=[mat,cnt];
 }
 function evaluate(nn){
   const M=Array.from({length:3},()=>[0,0,0]),Q=Array.from({length:3},()=>[0,0,0]);let contacts=0;
   for(const f of F){
     const w=word(f,nn);let from=pos.get(f.x);
     for(const [j,k] of w.concat(0).entries()){
       const to=k?port.get(k):pos.get(f.y),[m,o]=turn(from,to);
       for(const i of [1,2]){M[i][f.i]+=m[i];Q[i][f.i]+=o[i];contacts+=o[i];}
       if(k)from=port.get(-k);
     }
   }
   return {contacts,M,Q};
 }
 const c0=F.find(f=>f.cc===0&&f.dd!==0)||F.find(f=>f.cc!==0&&f.dd===0);
 ck(c0!==undefined&&h[0]>0,"one true B seam from e and genuine A e ends");
 const hh=[];
 for(const w of new Set(F.flatMap(f=>[f.x,f.y]))) {
   const p=power.get(w);let n=0;
   for(let j=0;j<p.length;j++){
     ck(p[j]!==-p[(j+1)%p.length],"true e and other cuff words cyclically reduced");
     const [m,o]=turn(port.get(-p[j]),port.get(p[(j+1)%p.length]));
     n+=o[1]+o[2];
   }
   const cu=which.get(w);ck(n>0&&n<=h[cu]&&(n-h[cu])%2===0,"positive physical cuff period after same-interval return cancellation");
   if(hh[cu]==null)hh[cu]=n;else ck(hh[cu]===n,"same real cuff period at all starting marks");
 }
 function bound(nn){
   const w=word(c0,[0,nn[1],nn[2]]);
   return Math.ceil(w.length/(c0.cc===0?c0.p.length:c0.r.length))+1+Math.floor(13/hh[0]);
 }

 function trace(nn){
   return F.map(f=>{
     const path=word(f,nn),hits=[];let from=pos.get(f.x);
     for(const k of path.concat(0)){
       const to=k?port.get(k):pos.get(f.y),dist=i=>(i-from+N)%N,fin=dist(to),h=[];
       for(const a of ac){const d=signed(a,from,to);if(!d)continue;
         const P=a.slice(0,2).map(dist).filter(t=>t<fin);
         ck(P.length===1&&P[0]>0,"unique true chronological A port in each B tile");
         h.push([P[0],d*(1+a[2])]);
       }
       h.sort((a,b)=>a[0]-b[0]);
       ck(new Set(h.map(t=>t[0])).size===h.length,"no tied old chronological A ports");
       hits.push(...h.map(t=>t[1]));if(k)from=port.get(-k);
     }
     return {x:f.x,y:f.y,i:f.i,hits};
   });
 }
 return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0,N,pos,port,ac,signed};
}


function realBwords(pol,nn,q,b,p){
 const traces=pol.trace(nn),G=new Map(traces.map(t=>[t.x,t]));
 const eps=p.f[2]%4===0?1:-1;
 ck(p.f[2]%4<2,"actual common selected a meets these exact N connector rungs");
 const out=[];
 for(const i of [1,2]){
   const arcs=traces.filter(t=>t.i===i),used=new Set,W=[];
   ck(arcs.length>0,"each actual B retained rim has a true arc in S");
   let t=arcs[0];
   do{
     ck(t&&t.i===i&&!used.has(t),"old arcs follow the single actual embedded B meridian");
     used.add(t);W.push(...t.hits);
     const y=t.y-16,j=y>>1;
     ck(y>=0&&b.names[j]===i,"actual opposite retained curve marks its own transverse N rung");
     W.push(-p.r*eps*b.signs[j]);
     t=G.get(16+(y^1));
   }while(t!==arcs[0]);
   ck(used.size===arcs.length,"whole actual B rim assembled");
   out.push(W);
   const ex=[1,2,3].map(u=>W.reduce((s,t)=>s+(t===u)-(t===-u),0));
   ck(ex.every((x,j)=>x===q.M[j][i]+q.cc.reduce((s,[u,v],k)=>s+nn[k]*u[j]*v[i],0)),"whole actual signed B exponent matrix");
 }
 return out;
}
const iv=w=>w.slice().reverse().map(k=>-k);
function fre(w){const a=[];for(const x of w){if(a.length&&a.at(-1)===-x)a.pop();else a.push(x);}return a;}
function cy(w){const a=fre(w);let l=0,r=a.length;while(l<r-1&&a[l]===-a[r-1]){l++;r--;}return a.slice(l,r);}
function doAuto(w,M){return fre(w.flatMap(x=>x>0?M[x-1]:iv(M[-x-1])));}
const auto=[];
for(const a of [-3,-2,-1,1,2,3]){
 const flags=[-3,-2,-1,1,2,3].filter(t=>Math.abs(t)!==Math.abs(a));
 for(let m=1;m<(1<<flags.length);m++){
   const X=new Set(flags.filter((_,j)=>(m>>j)&1));
   const make=a=>[1,2,3].map(y=>Math.abs(a)===y?[y]:[...(X.has(-y)?[-a]:[]),y,...(X.has(y)?[a]:[])]);
   const A=make(a),B=make(-a);
   ck([1,2,3].every(i=>doAuto(A[i-1],B).join()===String(i)&&doAuto(B[i-1],A).join()===String(i)),"explicit inverse for every elementary multiplier move");
   auto.push({A,a,m});
 }
}
function proper(w){return new Set(w.map(x=>Math.abs(x))).size<3;}
const canon=w=>{const a=[w,iv(w)].flatMap(z=>z.map((_,i)=>z.slice(i).concat(z.slice(0,i)).join()));return a.sort()[0]??"";};
const memo=new Map;
function witness(w){
 const original=cy(w),key=original.join();if(memo.has(key))return memo.get(key);
 let t=original,h=[];
 while(!proper(t)){
   let N=t,b=-1;
   for(const [i,f] of auto.entries()){
     const v=cy(doAuto(t,f.A));
     if(v.length<N.length){N=v;b=i;}
   }
   if(b<0){memo.set(key,null);return null;}
   t=N;h.push(b);
 }
 ck(cy(h.reduce((w,i)=>doAuto(w,auto[i].A),original)).join()===t.join()||canon(cy(h.reduce((w,i)=>doAuto(w,auto[i].A),original)))===canon(t),"whole explicit automorphism witness");
 const out={t,h,original};memo.set(key,out);return out;
}

function chronology(a,b,p,q,pol,nn){
 const {N,pos,port,ac,signed}=pol;
 const goPort=new Map([...port].map(([h,j])=>[j,h]));
 const tile=new Map([["",[]]]);
 const ad=(u,v)=>rd(u.concat(v)), key=w=>w.join();
 const ArcA=ac.map(()=>[]),Bmap=new Map,sign=new Map;
 const original=pol.trace(nn);
 for(const [fno,f] of pol.F.entries()){
   const w=pol.word(f,nn), hits=[];let from=pos.get(f.x),prefix=[];
   for(const [j,k] of w.concat(0).entries()){
     const to=k?port.get(k):pos.get(f.y), dist=x=>(x-from+N)%N,fin=dist(to);
     const L=[];
     for(const [i,c] of ac.entries()){
       const e=signed(c,from,to);if(!e)continue;
       const P=c.slice(0,2).map(dist).filter(x=>x<fin);
       ck(P.length===1&&P[0]>0,"one genuine chronological A port along B");
       const id="S"+f.x+"."+j+"."+i;
       const beg=inv(prefix),end=ad(beg,w);
       let row=beg;tile.set(key(row),row);
       for(const h of w){row=ad(row,[h]);tile.set(key(row),row);}
       ck(key(row)===key(end),"lifted B endpoint");
       const tuple={id,beg:key(beg),end:key(end),x:pos.get(f.x),y:pos.get(f.y)};
       ArcA[i].push(tuple);L.push([P[0],id,(1+c[2])*e]);
       ck(!sign.has(id),"distinct physical S crossing");sign.set(id,e);
     }
     L.sort((x,y)=>x[0]-y[0]);hits.push(...L);
     if(k){from=port.get(-k);prefix.push(k);}
   }
   ck(original[fno].x===f.x&&eq(original[fno].hits,hits.map(x=>x[2])),"old exact B chronology holds literally");
   Bmap.set(f.x,{y:f.y,i:f.i,H:hits.map(x=>x[1])});
 }
 const mod=j=>(j+N)%N,addr=(u,j)=>u+"#"+j;
 const perimeter=new Map(),startSlot=pos.get(q.A[0][0]);let u="",j=startSlot,z=0,n=0;
 do{
   const ux=tile.get(u), h=goPort.get(j),v=h?key(ad(ux,[h])):null;
   if(h&&tile.has(v)){u=v;j=mod(port.get(-h)+1);n+=1;}
   else{ck(!perimeter.has(addr(u,j)),"no repeated outer contour slot");perimeter.set(addr(u,j),z++);j=mod(j+1);}
   ck(n<=2*tile.size&&z<=N*tile.size,"finite true tile-tree perimeter");
 }while(u!==""||j!==startSlot);
 ck(n===2*(tile.size-1)&&z===N*tile.size-2*(tile.size-1),"every actual gluing side spliced once in either direction");
 const Amap=new Map();
 for(const [i,[x,y,k]] of q.A.entries()){
   const fx=perimeter.get(addr("",pos.get(x))),fy=perimeter.get(addr("",pos.get(y)));
   ck(Number.isInteger(fx)&&Number.isInteger(fy),"true A endpoints on outer boundary");
   const d=s=>(s-fx+z)%z,fi=d(fy),HH=[];
   for(const hit of ArcA[i]){
     const l=perimeter.get(addr(hit.beg,hit.x)),r=perimeter.get(addr(hit.end,hit.y));
     ck(Number.isInteger(l)&&Number.isInteger(r),"both complete true B endpoints on the outer boundary");
     const u=d(l)<fi,v=d(r)<fi;
     ck(u!==v&&(u?-1:1)===sign.get(hit.id),"lift alternation and signed contact agree with original tile");
     HH.push([d(u?l:r),hit.id]);
   }
   HH.sort((u,v)=>u[0]-v[0]);
   ck(new Set(HH.map(t=>t[0])).size===HH.length,"distinct actual lifted B boundary endpoints, no tied chronology");
   Amap.set(x,{y,i:k,H:HH.map(t=>t[1])});
 }
 const add=(id,e)=>{ck(!sign.has(id)&&Math.abs(e)===1,"distinct signed N crossing");sign.set(id,e);return id;};
 const aSigns=a.names.map((_,j)=>add("A"+j,a.signs[j]));
 const eps=p.f[2]%4===0?1:-1;
 const bSigns=b.names.map((_,j)=>add("B"+j,-p.r*eps*b.signs[j]));
 const selected=[[],[]],lifted=[];
 b.byDart.forEach((v,d)=>lifted[p.g[d]]=p.r===1?v:v.slice().reverse());
 for(let side=0;side<2;side++){
   let v=0;do{
     const d=4*v+2*side,id="C"+v;
     if(side===0)add(id,a.R[4*v]===4*v+2?1:-1);
     selected[side].push(id,...(side===0?lifted[d].map(y=>bSigns[y>>1]):a.byDart[d].map(y=>aSigns[y>>1])));
     v=a.E[d]>>2;
   }while(v!==0);
   ck(selected[side].length===3+(side===0?b.names.length:a.names.length),"literal selected rim visits each N crossing and opposite rung");
 }
 function stitch(M,idList,offset,names,i){
   const seed=[...M].find(([,f])=>f.i===i)[0], L=[];let x=seed,seen=new Set();
   do{
     const {y,i:k,H}=M.get(x),j=(y-offset)>>1;
     ck(k===i&&names[j]===i&&!seen.has(x),"real retained disc rim follows own arcs and matching old rung");
     seen.add(x);L.push(...H,idList[j]);x=offset+((y-offset)^1);
   }while(x!==seed);
   ck(seen.size===[...M.values()].filter(f=>f.i===i).length,"whole genuine retained rim");
   return L;
 }
 const A=[selected[0],1,2].map((i,k)=>k===0?i:stitch(Amap,aSigns,0,a.names,k));
 const B=[selected[1],1,2].map((i,k)=>k===0?i:stitch(Bmap,bSigns,16,b.names,k));
 const ai=new Map,bi=new Map;A.forEach((r,i)=>r.forEach(x=>{ck(!ai.has(x),"unique A contact");ai.set(x,i);}));
 B.forEach((r,i)=>r.forEach(x=>{ck(!bi.has(x),"unique B contact");bi.set(x,i);}));
 ck(ai.size===sign.size&&bi.size===sign.size&&[...sign.keys()].every(x=>ai.has(x)&&bi.has(x)),"all full actual intersections paired");
 const V=pol.evaluate(nn),M=Array.from({length:3},()=>[0,0,0]),Q=Array.from({length:3},()=>[0,0,0]);
 for(const [u,e] of sign){M[ai.get(u)][bi.get(u)]+=e;Q[ai.get(u)][bi.get(u)]++;}
 ck(M.every((r,i)=>r.every((e,j)=>e===turnUpdate(q,nn,i,j))),"all actual signed A/B intersections");
 ck([1,2].every(i=>[1,2].every(j=>Q[i][j]===V.Q[i][j])),"all four actual geometric S contact entries");
 const oldB=realBwords(pol,nn,q,b,p);
 ck(oldB.every((w,i)=>eq(w,B[i+1].map(id=>sign.get(id)*(1+ai.get(id))))),"full paired cycles recover previous B meridian words");
 const names=[...sign.keys()].sort(),vs=new Map(names.map((x,i)=>[x,i])),E=[],R=[];
 for(const [i,id] of names.entries()){
   const x=4*i,o=sign.get(id)===1?[x,x+2,x+1,x+3]:[x,x+3,x+1,x+2];
   for(let k=0;k<4;k++)R[o[k]]=o[(k+1)%4];
 }
 for(const [S,side] of [[A,0],[B,2]])for(const cycle of S){
   for(const [i,id] of cycle.entries()){
     const x=4*vs.get(id)+side,y=4*vs.get(cycle[(i+1)%cycle.length])+side+1;
     E[x]=y;E[y]=x;
   }
 }
 ck(E.length===R.length&&E.every((e,i)=>E[e]===i),"every actual directed disk arc joined with its reverse");
 const RI=[];R.forEach((x,i)=>RI[x]=i);
 function symmetry(orient,swap){
   const C=orient===1?R:RI;let n=0,c=0;
   for(let y=0;y<E.length;y++){
     if((y>>1&1)!==swap)continue;
     const f=[],g=[],todo=[[0,y]];let good=true,seen=0;
     for(let j=0;j<todo.length&&good;j++){
       const [u,v]=todo[j];
       if(f[u]===v)continue;
       if(f[u]!==undefined||g[v]!==undefined||(((u>>1)^(v>>1))&1)!==swap){good=false;break;}
       f[u]=v;g[v]=u;seen++;todo.push([E[u],E[v]],[R[u],C[v]]);
     }
     if(good){ck(seen===E.length,"connected full actual ribbon");n++;if(y!==0||orient!==1||swap!==0)c++;}
   }
   return [n,c];
 }
 const seen=new Set;let faces=0;
 for(let d=0;d<E.length;d++)if(!seen.has(d)){
   faces++;let b=d;do{ck(!seen.has(b),"full true face circuit");seen.add(b);b=R[E[b]];}while(b!==d);
 }
 return {A,B,E,R,M,Q,faces,tile:tile.size,sym:[symmetry(1,0),symmetry(-1,0),symmetry(1,1),symmetry(-1,1)]};
}


const out4={};
const turnUpdate=(q,nn,i,j)=>q.M[i][j]+q.cc.reduce((s,[u,v],k)=>s+nn[k]*u[i]*v[j],0);

function phaseDiff(q,w){const u=q.cc[1][0],a=q.cc[1][1],b=q.cc[2][1].map(x=>-x);
 const i=u.findIndex(Boolean),V=q.M[i].map((x,j)=>(w.M[i][j]-x)/u[i]),d=a[1]*b[2]-a[2]*b[1];
 ck(d!==0&&V.every(Number.isInteger)&&u.every((s,i)=>V.every((t,j)=>w.M[i][j]-q.M[i][j]===s*t)),"actual oriented reference difference");
 const x=(V[1]*b[2]-V[2]*b[1])/d,y=(a[1]*V[2]-a[2]*V[1])/d;ck(Number.isInteger(x)&&Number.isInteger(y),"actual ordered integral bigon shift");return [x,y];
}
const eq=(u,v)=>u.length===v.length&&u.every((x,i)=>x===v[i]);
const inv=a=>a.slice().reverse().map(x=>-x);
function rd(u){const v=[];for(const x of u)if(v.length&&v.at(-1)===-x)v.pop();else v.push(x);return v}
function translate(q,w,t,u){
 const [x,y]=phaseDiff(q,w),f=t.cutSeam,j=t.F.indexOf(f),g=u.F[j],start=f.cc===0;
 ck(f.x===g.x&&f.y===g.y,"same actual independently drawn e-connecting seam marks");
 const a=t.word(f,[0,x,y]),b=u.word(g,[0,0,0]),c=start?rd(b.concat(inv(a))):rd(inv(a).concat(b)),p=start?inv(f.p):f.r;
 const k=c.length/p.length;ck(Number.isSafeInteger(k),"actual e gauge length");
 const h=k===0?0:c.every((v,i)=>v===p[i%p.length])?k:-k, P=h<0?inv(p):p;
 ck(c.every((v,i)=>v===P[i%P.length]),"same true e cuff gauge in the actual free path groupoid");
 for(const [i,z] of t.F.entries()){
   const g=u.F[i];ck(z.x===g.x&&z.y===g.y&&z.i===g.i&&eq(t.word(z,[h,x,y]),u.word(g,[0,0,0])),"all true relative B classes agree, same e/c/d gauge");
 }
 return [h,x,y];
}
function report(m,n){
 const A=ns[m],B=ws[n],P=isos(A[0],B[0]);let raw=0,span=0,geompairs=0,surv=0,over=0,refdrop=0,bigons=0,maxN=0,maxBound=0,min=Infinity,tests=0;
 const jcounts={},gdist={},ldist={},ldistAll={},evenDist={},gauge={};let gaugeMoved=0;
 const weak={total:0,both:0,max:0,failed:0,byC:{},depth:{},book:null,failExample:null};let ex0=null,ex1=null;
 for(const a of A)for(const b of B)for(const p of P){
   const z=data(a,b,p);if(!z.ok||z.n>13)continue;
   const q=control(a,b,p);const need=lower(q,z.ret);if(!need.solutions.length)continue;
   bigons+=need.solutions.length;raw++;
   const pol=polygon(a,q),base=pol.evaluate([0,0,0]);ck(base.contacts<=q.contacts,"actual reference minimization");
   for(const i of [1,2])for(const j of [1,2])ck(base.M[i][j]===q.M[i][j],"physical B word extraction reference sign");
   refdrop+=Number(base.contacts<q.contacts);
   const qa=control(a,b,p,true),po=polygon(a,qa),dh=translate(q,qa,pol,po);
   gauge[dh[0]]=(gauge[dh[0]]??0)+1;gaugeMoved+=Number(dh.some(Boolean));
   let pmin=Infinity,pgood=0;
   for(const [nc,nd] of need.solutions){
     const bound=pol.bound([0,nc,nd]);ck(Number.isSafeInteger(bound)&&bound>=0&&bound<1000,"finite true e-coordinate bound");
     maxBound=Math.max(maxBound,bound);let ngood=0,gmin=Infinity;
     for(let e=-bound;e<=bound;e++){
       const nn=[e,nc,nd],v=pol.evaluate(nn);tests++;
       for(const i of [1,2])for(const j of [1,2]){
          ck(v.M[i][j]===turnUpdate(q,nn,i,j),"exact same signed relative phase");
          ck(v.Q[i][j]>=z.ret[i][j]&&v.Q[i][j]>=Math.abs(v.M[i][j])&&(v.Q[i][j]-v.M[i][j])%2===0,"exact signed and return guards");
       }
       gmin=Math.min(gmin,v.contacts);pmin=Math.min(pmin,v.contacts);
       if(v.contacts<=13){
         const jn=nn.map((x,i)=>x-dh[i]),alt=po.evaluate(jn);
         ck(alt.contacts===v.contacts&&[1,2].every(i=>[1,2].every(j=>alt.Q[i][j]===v.Q[i][j]&&alt.M[i][j]===v.M[i][j])),"same full physical contacts in independent true reference gauge");
         const bw=realBwords(pol,nn,q,b,p),aw=realBwords(po,jn,qa,b,p);
         ck(JSON.stringify(bw)===JSON.stringify(aw),"same two genuine ordered B words under independently rebuilt phase gauge");
         ck(bw.reduce((s,w)=>s+w.length,0)===v.contacts+b.names.length,"real B contacts partition between S chords and selected a rungs");
         const wit=bw.map(witness),good=wit.filter(Boolean);
         if(good.length){
           weak.total++;weak.both+=Number(good.length===2);
           const d=Math.min(...good.map(t=>t.h.length));weak.depth[d]=(weak.depth[d]??0)+1;
           if(d>weak.max){weak.max=d;weak.book={a:a.names,b:b.names,nn,contact:v.contacts,bw,witness:wit};}
         }else{weak.failed++;weak.failExample??={a:a.names,b:b.names,nn,contact:v.contacts,bw};}
         const k=v.contacts+":"+good.length;weak.byC[k]=(weak.byC[k]??0)+1;
         if(!ex0)ex0={namesA:a.names,namesB:b.names,phase:nn,ret:z.n,contacts:v.contacts,sign:v.M,count:v.Q};
         maxN=Math.max(maxN,Math.abs(e));ngood++;surv++;gdist[v.contacts]=(gdist[v.contacts]??0)+1;
       }
     }
     if(ngood){span++;pgood+=ngood;jcounts[ngood]=(jcounts[ngood]??0)+1;if(!ex1||ngood>ex1.ngood)ex1={namesA:a.names,namesB:b.names,nc,nd,ngood,gmin};}
     else over++;
     ldistAll[gmin]=(ldistAll[gmin]??0)+1;
   }
   if(pgood){geompairs++;ldist[pmin]=(ldist[pmin]??0)+1;}
   evenDist[pgood]=(evenDist[pgood]??0)+1;
   min=Math.min(min,pmin);
 }
 return {raw,span,geompairs,surv,over,refdrop,bigons,maxN,maxBound,min,tests,jcounts,gdist,ldist,ldistAll,evenDist,gauge,gaugeMoved,ex0,ex1,weak};
}

for(const m of ords)for(const n of ords){
  const A=ns[m],B=ws[n],P=isos(A[0],B[0]);
  loop:for(const a of A)for(const b of B)for(const p of P){
   const z=data(a,b,p);if(!z.ok||z.n>13)continue;
   const q=control(a,b,p);const need=lower(q,z.ret);if(!need.solutions.length)continue;
   const pol=polygon(a,q),qa=control(a,b,p,true),po=polygon(a,qa),dh=translate(q,qa,pol,po);
   for(const [nc,nd] of need.solutions){
     const bound=pol.bound([0,nc,nd]);
     for(let e=-bound;e<=bound;e++){
       const nn=[e,nc,nd],v=pol.evaluate(nn);
       if(v.contacts<=13){
          const C=chronology(a,b,p,q,pol,nn), D=chronology(a,b,p,qa,po,nn.map((x,i)=>x-dh[i]));
          ck(JSON.stringify(C)===JSON.stringify(D),"exact same complete paired chronology and ribbon across independent references");
          out4[m+":"+n]={nn,C};break loop;
       }
    }
  }
 }
}
const actual=Object.fromEntries(Object.entries(out4).map(([k,v])=>[k,{nn:v.nn,faces:v.C.faces,tile:v.C.tile,sym:v.C.sym,mat:v.C.M,C:v.C.A.map(w=>w.length),D:v.C.B.map(w=>w.length)}]));
const expected={"012:012":{"nn":[0,0,0],"faces":24,"tile":5,"sym":[[1,0],[0,0],[0,0],[0,0]],"mat":[[1,-1,0],[1,0,4],[3,-3,-1]],"C":[10,9,9],"D":[9,10,9]},"012:021":{"nn":[0,-1,0],"faces":24,"tile":2,"sym":[[1,0],[0,0],[0,0],[0,0]],"mat":[[1,1,0],[1,2,-4],[3,3,-1]],"C":[10,11,7],"D":[9,10,9]},"021:012":{"nn":[0,0,1],"faces":24,"tile":5,"sym":[[1,0],[0,0],[0,0],[0,0]],"mat":[[1,-1,0],[3,-3,1],[1,0,4]],"C":[10,9,9],"D":[9,10,9]},"021:021":{"nn":[0,1,0],"faces":24,"tile":2,"sym":[[1,0],[0,0],[0,0],[0,0]],"mat":[[1,-1,0],[3,-3,1],[1,0,-4]],"C":[10,7,11],"D":[9,10,9]}};
ck(JSON.stringify(actual)===JSON.stringify(expected),'four exact full chronology controls');
return actual;
})();
console.log(JSON.stringify(result, null, 2));
