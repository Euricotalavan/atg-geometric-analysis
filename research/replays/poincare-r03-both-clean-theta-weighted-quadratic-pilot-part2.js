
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
for(const k of ["012","021"]){
 const a=N[k],b=W[k],rank=(X,i,j)=>d(v(X.rec.cusp[i],X.rec),v(X.rec.cusp[j],X.rec))===0?1:2;
 ck(a.tot===1408&&a.p.length===176&&b.tot===3688&&b.p.length===922,"exact physical two clean old bank records");
 ck(a.p.every(t=>t.mult===8)&&b.p.every(t=>t.mult===4),"only genuine disk names and orientations quotient");
 stats[k]={N:a.p.length,W:b.p.length,N1:a.p.filter(t=>rank(t,1,2)===1).length,W1:b.p.filter(t=>rank(t,1,2)===1).length};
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

function coefC(Q){
 const P=Q.cc;
 const top=i=>P[i][0].slice(1),bottom=i=>P[i][1].slice(1);
 const du=gW(top(1),top(2)),dv=gW(bottom(1),bottom(2)),k=Q.M[0][0]*du*dv;
 ck(Q.cc.every(([u,v])=>u[0]===0&&v[0]===0)&&[0,1,2].every(i=>P.reduce((s,x)=>s+x[0][i],0)===0&&P.reduce((s,x)=>s+x[1][i],0)===0),"actual coherent three cuff vectors in original disk bases");
 ck(Math.abs(Q.M[0][0])===1||Math.abs(Q.M[0][0])===3,"actual three signed selected theta contacts");
 ck(Q.quad.every(x=>x===k),"true common signed mixed coefficient equals all actual unit quadratic interpolants");
 return {k,u:du===0?1:2,v:dv===0?1:2};
}
function phasesC(q,Z,B,H,co,all=false){
 const cost=(i,x)=>B.h[i]*Math.max(0,Math.abs(x)-B.D[i]),lim=(i,t)=>B.D[i]+Math.floor(t/B.h[i]),L=[0,1,2].map(i=>lim(i,13));
 const D=q.delta,k=co.k;
 const choose=(k? [0,1,2]:D.flatMap((x,i)=>x?[i]:[]));
 let t=choose.sort((i,j)=>L[j]-L[i]||i-j)[0]??0;
 const [i,j]=[0,1,2].filter(r=>r!==t),N=[0,0,0],out=[];
 let flat=0;
 function add(w){N[t]=w;
   H.det++;
   const s=rankW.reduce((a,i)=>a+rankW.reduce((b,j)=>b+guardW(turnUpdate(q,N,i,j),Z[i][j]),0),0);
   if(s<=13)out.push(N.slice());
 }
 for(let x=-L[i];x<=L[i];x++){
   N[i]=x;const r=13-cost(i,x);
   for(let y=-lim(j,r);y<=lim(j,r);y++){
     N[j]=y;const s=r-cost(j,y),U=lim(t,s);
     H.planar++;
     const C=D[t]+k*(x+y),R=q.d0+D[i]*x+D[j]*y+k*x*y;
     if(all){
       for(let w=-U;w<=U;w++)if(Math.abs(C*w+R)===1)add(w);
     }else if(C){
       for(const f of [-1,1]){const a=f-R;if(a%C===0&&Math.abs(a/C)<=U)add(a/C);}
     }else if(Math.abs(R)===1){
       flat++;for(let w=-U;w<=U;w++)add(w);
     }
   }
 }
 ck(!k||flat<=4,"at most four exact quadratic flat fibres across both determinant signs");
 ck(new Set(out.map(x=>x.join())).size===out.length,"true distinct weighted integral phases");
 if(flat)bW(H.flats,co.u+":"+co.v+":"+flat);
 return out;
}
function rankC(A){return gW(v(A.cusp[1],A),v(A.cusp[2],A))===0?1:2;}
function runBothClean(N,W,m,n,opt={}){
 const A=N[m].p,B=W[n].p,res=[];
 let list=opt.all?A.map((_,i)=>i):A.flatMap((z,i)=>rankC(z.rec)===1?[i]:[]);
 if(!opt.all)list.push(...A.flatMap((z,i)=>rankC(z.rec)===2?[i]:[]).slice(0,opt.rank2??4));list.sort((i,j)=>i-j);
 const H={list,raw:0,prim:0,ret:0,refs:0,planar:0,det:0,nec:0,nrefs:0,geoRefs:0,geo:0,weak:0,both:0,remain:0,ranks:{},filtered:{},flats:{},check:{},hist:{},byC:{},kappa:{},extrema:[0,0,0],proof:[]};
 for(const aI of list){
  const a=A[aI].rec,ar=rankC(a);
  for(const [bI,b0] of B.entries()){
   const b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);
   ck(is.length===2&&A[aI].mult*B[bI].mult===32,"both real ribbon maps and only renumbered retained physical disk copies");
   for(const [pI,p] of is.entries()){
     H.raw++;bW(H.ranks,rr);
     const V=data(a,b,p);
     if(!V.ok){H.prim++;bW(H.filtered,rr+":primitive");continue;}
     if(V.n>13){H.ret++;bW(H.filtered,rr+":return");continue;}
     H.refs++;bW(H.filtered,rr+":reference");
     const q=control(a,b,p),co=coefC(q),o=polygon(a,q),box=boxW(o);
     ck(co.u===ar&&co.v===br,"true reference rank in both ordered old marked banks");
     bW(H.kappa,co.k);
     const P=phasesC(q,V.ret,box,H,co);
     if((H.check[rr]??0)<16){
       bW(H.check,rr);
       const Q=phasesC(q,V.ret,box,{planar:0,det:0,flats:{}},co,true);
       ck(eq(P.map(x=>x.join()).sort(),Q.map(x=>x.join()).sort()),"independent direct exact weighted third-coordinate sweep control");
     }
     H.nec+=P.length;if(P.length)H.nrefs++;
     let ref2=null,has=false;
     for(const nn of P){
       const z=o.evaluate(nn),lower=box.D.reduce((s,d,i)=>s+Math.max(0,Math.abs(nn[i])-d)*box.h[i],0);
       ck(z.contacts>=lower&&rankW.every(i=>rankW.every(j=>z.M[i][j]===turnUpdate(q,nn,i,j)&&z.Q[i][j]>=V.ret[i][j]&&z.Q[i][j]>=Math.abs(z.M[i][j])&&(z.Q[i][j]-z.M[i][j])%2===0)),"actual cut test dominates exact weighted, return and signed constraints");
       if(z.contacts>13)continue;
       if(!ref2){
         const qa=control(a,b,p,true),oo=polygon(a,qa);ref2={qa,oo,G:shiftW(q,qa,o,oo)};
       }
       const {qa,oo,G}=ref2,h=nn.map((x,i)=>x-G[i]),q2=oo.evaluate(h);
       ck(eq(flatW(z.M),flatW(q2.M))&&eq(flatW(z.Q),flatW(q2.Q)),"true same simultaneous marked geometry in both physical charts");
       has=true;H.geo++;bW(H.hist,z.contacts);
       nn.forEach((x,i)=>H.extrema[i]=Math.max(H.extrema[i],Math.abs(x)));
       const ww=realBwords(o,nn,q,b,p),ww2=realBwords(oo,h,qa,b,p);
       ck(ww.every((w,i)=>eq(w,ww2[i]))&&ww.flat().length===z.contacts+b.names.length,"actual whole retained wide rim words in both references");
       const wit=ww.map(witness),c=wit.filter(Boolean).length;
       H.weak+=Number(c>0);H.both+=Number(c===2);H.remain+=Number(!c);bW(H.byC,z.contacts+":"+c);
       bW(H.filtered,rr+":phase");
       const phase={aI,bI,pI,nn,n:z.contacts,W:ww,wit,rank:rr};
       res.push(phase);
     }
     if(has)H.geoRefs++;
   }
  }
 }
 ck(H.raw===list.length*B.length*2&&H.raw===H.prim+H.ret+H.refs&&H.geo===H.weak+H.remain,"exact deliberately scoped old clean pair census");
 return {H,res};
}
const isOsC=isos;

const pilot=runBothClean(N,W,"012","012",{rank2:4}),expectedC={"list":[0,1,2,3,14,41,64,65,98,99],"raw":18440,"prim":2496,"ret":3044,"refs":12900,"planar":816532,"det":342211,"nec":95320,"nrefs":9439,"geoRefs":536,"geo":700,"weak":262,"both":54,"remain":438,"ranks":{"2:2":7056,"2:1":320,"1:2":10584,"1:1":480},"filtered":{"2:2:reference":4408,"2:2:return":2072,"2:2:primitive":576,"2:1:reference":244,"2:2:phase":54,"2:1:phase":2,"2:1:return":76,"1:2:reference":8248,"1:2:return":896,"1:2:primitive":1440,"1:1:primitive":480,"1:2:phase":644},"flats":{"2:2:1":296,"2:2:2":402},"check":{"2:2":16,"2:1":16,"1:2":16},"hist":{"9":44,"10":48,"11":144,"12":120,"13":344},"byC":{"13:1":108,"11:2":14,"10:2":16,"13:2":14,"11:1":34,"13:0":222,"12:1":38,"12:2":10,"11:0":96,"12:0":72,"10:0":20,"9:1":16,"10:1":12,"9:0":28},"kappa":{"0":8492,"1":440,"2":112,"3":784,"4":114,"5":100,"6":184,"7":24,"9":82,"12":172,"15":160,"21":32,"-3":784,"-12":172,"-6":180,"-15":160,"-9":86,"-21":32,"-1":440,"-4":114,"-2":112,"-5":100,"-7":24},"extrema":[2,5,5]};
function compareC(a,b){
 if(typeof a!=="object"||a===null||typeof b!=="object"||b===null)return a===b;
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&compareC(a[k],b[k]));
}
ck(Object.entries(expectedC).every(([k,x])=>compareC(pilot.H[k],x)),"exact genuine both-clean bounded pilot and all declared distributions");
ck(pilot.res.length===700&&pilot.res.filter(q=>!q.wit.some(Boolean)).length===438,"all exact short labelled actual phases remain in the public array");
return {stats,pilot};
