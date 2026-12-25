
function ck(t,s){if(!t)throw Error(s);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function v(w,a){const z=[0,0];for(const x of w)z[a.names[x>>1]-1]+=(x&1?-1:1)*a.signs[x>>1];return z;}
const d=(u,v)=>u[0]*v[1]-u[1]*v[0];
function shape(a) {
 const N=new Map,signs={},names=a.names.map((u,j)=>{if(!N.has(u)){N.set(u,N.size+1);signs[u]=a.signs[j];}return N.get(u);});
 ck(N.size===2,"both actual retained disk labels occur");const sg=a.signs.map((u,j)=>u*signs[a.names[j]]);
 const arcs=a.arcs.map(([x,y,k])=>[x,y,N.get(k)]);
 const keep=[a.E,a.R,a.F,a.byDart,a.cusp,a.S,arcs,a.tree,a.circle,a.match,names,sg];
 return {key:JSON.stringify(keep),norm:{...a,names,signs:sg,arcs}};
}
function quotient(g,filter){
 const out={};
 for(const [o,W]of Object.entries(g)){
  const D=new Map,bad={};let pass=0,tot=0,noRank=0;
  for(const a of W){
    ck(a.F.map(D=>D.length).join()==="8,2,2","actual distinguished octagon and two labelled bigons");
    const e=a.cusp.map(z=>v(z,a));ck(e[0].every((x,i)=>x+e[1][i]+e[2][i]===0),"three physical coherently directed cuffs");
    const c=gcd(...e[0]);tot++;
    if(filter&&c!==1){bad[c]=(bad[c]??0)+1;continue;}
    pass++;if(!d(e[1],e[2]))noRank++;
    const f=shape(a),o0=D.get(f.key);if(o0)o0.mult++;else D.set(f.key,{rec:a,norm:f.norm,mult:1});
  }
  const p=[...D.values()],hist={};for(const t of p)hist[t.mult]=(hist[t.mult]??0)+1;
  out[o]={pass,tot,noRank,hist,bad,p};
 }
 return out;
}


const N=quotient(ns,false),W=quotient(ws,false),stats={};
for(const m of ["012","021"]){
 const A=N[m],B=W[m],n={};for(const h of B.p){
   const v0=h.rec.cusp.map(x=>v(x,h.rec));
   ck(gcd(...v0[1])===1&&gcd(...v0[2])===1,"genuine primitive conjugate wide bigons");
   const sign=v0[1].every((u,i)=>u===v0[2][i])?"+":"-";
   ck(sign==="+"||v0[1].every((u,i)=>u+v0[2][i]===0),"actual agreeing or opposite directed wide bigons");
   h.sign=sign;n[sign]=(n[sign]??0)+h.mult;
 }
 stats[m]={n:A.tot,N:A.p.length,nMult:A.hist,w:B.tot,W:B.p.length,wMult:B.hist,sign:n};
 ck(A.tot===1408&&A.p.length===176&&B.tot===112&&n["+"]===8&&n["-"]===104,"exact genuine old remaining wide boundary-star selection");
}
return {N,W,stats};

})();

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

 const ij=[[0,1],[0,2],[1,2]],quad=ij.map(([i,j])=>det(apply([0,1,2].map(k=>k===i||k===j?1:0)))-d0-delta[i]-delta[j]);
 for(const p of [-2,1,3])for(const q of [-3,2])for(const r of [0,4]){
   ck(det(apply([p,q,r]))===d0+delta[0]*p+delta[1]*q+delta[2]*r+quad[0]*p*q+quad[1]*p*r+quad[2]*q*r,"actual full rank-one-twist quadratic determinant");
 }
 return {contacts,M,delta,quad,d0,cc,records,cutContour:cyc.map(i=>he[i].from),A0,rest,A,B,L,words};
}

function bez(a,b){
 if(b===0)return [Math.abs(a),Math.sign(a),0];
 const q=Math.trunc(a/b),[g,u,v]=bez(b,a-q*b);
 return [g,v,u-q*v];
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
 return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};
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

const bW=(h,k,n=1)=>h[k]=(h[k]??0)+n;
const gW=(a,b)=>a[0]*b[1]-a[1]*b[0];
const abW=w=>[1,2].map(t=>w.reduce((s,x)=>s+(x===t)-(x===-t),0));
const rankW=[1,2];
const flatW=M=>rankW.flatMap(i=>rankW.map(j=>M[i][j]));
const guardW=(a,b)=>Math.max(Math.abs(a),b)+(Math.abs(a-Math.max(Math.abs(a),b))%2);
function boxW(X){
 const D=[];
 for(const f of X.F){
   if(f.cc===f.dd)continue;
   const P=f.p,Q=f.r,p=P.length,q=Q.length,w=X.word(f,[0,0,0]).length,d=Math.abs(p*q)/gcd(p,q);
   ck(gW(abW(P),abW(Q))!==0&&[P,Q].every(v=>v.length>0&&v.every((x,i)=>x!==-v[(i+1)%v.length])),"actual independent and noncanceling periodic paths of distinct physical cuffs");
   const C=Math.ceil((w+d)/p),E=Math.ceil((w+d)/q);
   if(D[f.cc]==null||D[f.cc]>C)D[f.cc]=C;
   if(D[f.dd]==null||D[f.dd]>E)D[f.dd]=E;
 }
 ck(D.length===3&&D.filter(Number.isSafeInteger).length===3&&X.hh.length===3&&X.hh.filter(t=>t>0).length===3,"true cusp tree and all three genuine positive port-period weights");
 return {D,h:X.hh};
}
function phasesW(q,Z,B,H){
 const cost=(i,x)=>B.h[i]*Math.max(0,Math.abs(x)-B.D[i]),lim=(i,t)=>B.D[i]+Math.floor(t/B.h[i]);
 ck(q.quad.every(x=>x===0),"the actual three varying matrices share a right factor");
 let k=0;for(let i=1;i<3;i++)if(Math.abs(q.delta[i])>Math.abs(q.delta[k]))k=i;
 const [i,j]=[0,1,2].filter(t=>t!==k),out=[],nn=[0,0,0];
 const lo=(s,r)=>guardW(s,r);
 function add(t){
   nn[k]=t;
   H.box++;
   const g=rankW.reduce((s,i)=>s+rankW.reduce((d,j)=>d+lo(turnUpdate(q,nn,i,j),Z[i][j]),0),0);
   if(g<=13)out.push(nn.slice());
 }
 if(!q.delta[k]&&Math.abs(q.d0)!==1)return out;
 for(let x=-lim(i,13);x<=lim(i,13);x++){
   nn[i]=x;const s=13-cost(i,x);
   for(let y=-lim(j,s);y<=lim(j,s);y++){
     nn[j]=y;const u=s-cost(j,y),b=lim(k,u);
     if(q.delta[k]){
       const C=q.d0+q.delta[i]*x+q.delta[j]*y;
       for(const h of [-1,1]){
         const t=h-C;if(t%q.delta[k])continue;const w=t/q.delta[k];
         if(Math.abs(w)<=b)add(w);
       }
     }else for(let z=-b;z<=b;z++)add(z);
   }
 }
 ck(new Set(out.map(x=>x.join())).size===out.length,"complete distinct actual integer weighted box phases");
 return out;
}
function shiftW(q,p,o,t){
 const S=[];
 for(const [j,f] of o.F.entries()){
   const g=t.F[j];
   ck(f.x===g.x&&f.y===g.y&&f.i===g.i,"literal same physical B arc endpoints in both true references");
   if(f.cc===f.dd)continue;
   const A=abW(f.p).map(x=>-x),B=abW(f.r),U=abW(o.word(f,[0,0,0])),V=abW(t.word(g,[0,0,0])),
   W=V.map((x,i)=>x-U[i]),d=gW(A,B),x=gW(W,B)/d,y=gW(A,W)/d;
   ck(Math.abs(d)===1&&Number.isSafeInteger(x)&&Number.isSafeInteger(y),"actual independent marked pants H1 ending cuff phases");
   ck((S[f.cc]==null||S[f.cc]===x)&&(S[f.dd]==null||S[f.dd]===y),"actual source/target phase consistent at each incident cuff");
   S[f.cc]=x;S[f.dd]=y;
 }
 ck(S.length===3&&S.filter(Number.isSafeInteger).length===3,"all three exact real phase differences determined by genuine connecting tree");
 ck(o.F.every((f,i)=>eq(o.word(f,S),t.word(t.F[i],[0,0,0]))),"literal every signed relative B path in both independently drawn gauges");
 ck(rankW.every(i=>rankW.every(j=>turnUpdate(q,S,i,j)===p.M[i][j])),"independent actual full signed matrix phase calibration");
 return S;
}
function runW(N,W,m,n){
 const A=N[m].p,B=W[n].p,out=[];
 const H={raw:0,raww:0,prim:0,ret:0,refs:0,box:0,arithmetic:0,nec:0,geoRefs:0,geo:0,weak:0,both:0,remain:0,sign:{},gate:{},points:{},gauge:{},sideBox:{},Nrank:{},h:{},hist:{},byC:{},pos:null,neg:null,max:[]};
 for(const [aI,A0] of A.entries())for(const [bI,B0] of B.entries()){
  const a=A0.rec,b=B0.rec,is=isos(a,b),narrow=a.cusp.map(x=>v(x,a)),s=B0.sign==="+"?1:-1;
  ck(is.length===2&&A0.mult*B0.mult===32,"true retained disk labels and both genuine ribbon identifications");
  for(const [pI,p] of is.entries()){
   H.raw++;H.raww+=32;const V=data(a,b,p),rank=gW(narrow[1],narrow[2])===0?1:2;
   ck(V.ok===(gcd(...narrow[1].map((x,i)=>x-s*narrow[2][i]))===1),"actual primitive old cusp lattice mod genuine wide rank-one direction");
   if(!V.ok){H.prim++;bW(H.gate,B0.sign+":nonprimitive");continue;}
   if(V.n>13){H.ret++;bW(H.gate,B0.sign+":return");continue;}
   H.refs++;bW(H.gate,B0.sign+":refs");bW(H.Nrank,B0.sign+":"+rank);
   const q=control(a,b,p),o=polygon(a,q),box=boxW(o);
   bW(H.h,box.h.join());bW(H.sideBox,box.D.join());
   const P=phasesW(q,V.ret,box,H);
   if(!P.length)continue;H.arithmetic++;H.nec+=P.length;
   const qa=control(a,b,p,true),t=polygon(a,qa),G=shiftW(q,qa,o,t);bW(H.gauge,G.join());
   ck(eq(flatW(o.evaluate([0,0,0]).M),flatW(q.M)),"actual outside reference signs independently computed");
   let seen=false;
   for(const nn of P){
     const z=o.evaluate(nn),lower=box.D.reduce((s,d,i)=>s+Math.max(0,Math.abs(nn[i])-d)*box.h[i],0);
     ck(z.contacts>=lower&&rankW.every(i=>rankW.every(j=>z.M[i][j]===turnUpdate(q,nn,i,j)&&z.Q[i][j]>=V.ret[i][j]&&z.Q[i][j]>=Math.abs(z.M[i][j])&&(z.Q[i][j]-z.M[i][j])%2===0)),"actual contact independently dominates simultaneous weighted box and all true signed guards");
     if(z.contacts>13)continue;
     seen=true;H.geo++;bW(H.sign,B0.sign);bW(H.hist,z.contacts);bW(H.points,B0.sign+":"+rank);
     const dn=nn.map((x,i)=>x-G[i]),zz=t.evaluate(dn);
     ck(eq(flatW(z.M),flatW(zz.M))&&eq(flatW(z.Q),flatW(zz.Q)),"same genuine contact matrix in two actual gauges");
     const A=realBwords(o,nn,q,b,p),B=realBwords(t,dn,qa,b,p);
     ck(A.every((x,i)=>eq(x,B[i]))&&A[0].length+A[1].length===z.contacts+b.names.length,"same actual two whole B meridian words");
     const w=A.map(witness),k=w.filter(Boolean).length;H.weak+=Number(k>0);H.both+=Number(k===2);H.remain+=Number(k===0);bW(H.byC,z.contacts+":"+k);
     const u={aI,bI,pI,nn,n:z.contacts,M:z.M,Q:z.Q,W:A,wit:w,wideSign:B0.sign,narrowRank:rank};
     if(k)H.pos??=u;else H.neg??=u;
     if(!H.max.length||Math.max(...nn.map(Math.abs))>Math.max(...H.max.map(Math.abs)))H.max=nn;
     out.push(u);
   }
   if(seen)H.geoRefs++;
  }
 }
 ck(H.raw===9856&&H.raww===315392&&H.prim+H.ret+H.refs===H.raw&&H.geo===H.weak+H.remain,"exact specified genuine remaining wide star audit");
 return [H,out];
}
const outW={},allW={};for(const m of ["012","021"])for(const n of ["012","021"]){const [o,v]=runW(N,W,m,n);outW[m+":"+n]=o;allW[m+":"+n]=v;}

const wideTotals={"raw":9856,"raww":315392,"prim":1880,"ret":3904,"refs":4072,"geoRefs":432,"geo":1424,"weak":1024,"both":252,"remain":400};
const wideByTraversal={"012:012":[394893,2474,106769],"012:021":[390103,2466,105414],"021:012":[391623,2474,105942],"021:021":[396066,2464,106641]};
const wideDistribution={"sign":{"-":1184,"+":240},"gate":{"-:return":3680,"-:refs":3808,"+:nonprimitive":216,"+:return":224,"+:refs":264,"-:nonprimitive":1664},"points":{"-:2":1184,"+:2":240},"Nrank":{"-:2":3808,"+:2":244,"+:1":20},"hist":{"7":12,"8":20,"9":128,"10":80,"11":324,"12":260,"13":600},"byC":{"13:1":300,"11:1":164,"13:2":88,"12:1":144,"13:0":212,"10:1":52,"12:0":84,"11:0":100,"9:1":96,"10:2":24,"8:2":12,"11:2":60,"12:2":32,"9:2":32,"8:1":8,"10:0":4,"7:1":8,"7:2":4}};
function sameW(a,b){return Object.keys(a).length===Object.keys(b).length&&Object.entries(a).every(([k,x])=>b[k]===x);}
for(const [k,o] of Object.entries(outW)){
 ck(Object.entries(wideTotals).every(([t,x])=>o[t]===x),"exact total continuation, physical count and positive retained-B roster");
 ck(eq([o.box,o.arithmetic,o.nec],wideByTraversal[k]),"exact bounded affine enumeration in each genuine traversal reference");
 ck(Object.entries(wideDistribution).every(([t,v])=>sameW(v,o[t])),"exact signed rank and contact/witness histograms");
 ck(allW[k].length===1424&&allW[k].filter(t=>!t.wit.some(Boolean)).length===400,"keep the exact real unwitnessed phase roster");
}
return {stats,outW,allW};
