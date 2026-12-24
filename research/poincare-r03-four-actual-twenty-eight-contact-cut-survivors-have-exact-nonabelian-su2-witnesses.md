# Four actual twenty-eight-contact cut survivors have exact nonabelian SU(2) witnesses

R496. Consider the four supplied genuine signed genus-three ribbon registers below, each of unsigned shape
\[
N=\begin{pmatrix}3&2&4\\3&5&2\\3&3&3\end{pmatrix}.
\]
Every original represented by one of these four exact registers admits a nonabelian \(SU(2)\) representation. The first two certificates use actual opposite relators and a six-factor free-group identity, with exact rational interval bounds on **all nine** imaginary relator coordinates. The last two are direct binary quaternion evaluations. The four registers passed the two actual cut tests and all selected connected-interface gates in independent checks of their supplied data. This is not an exhaustion of all 28-contact shapes or an existence, recognition or isotopy statement about arbitrary diagrams.

## 1. The four exact signed records and the two types of witness

The standalone below keeps the three original signed cyclic words, the three genuine opposite cyclic words, the signed matrix and the positive-scar rotations of the 56 actual labelled darts. The other scar orders are the reverse dictated by the point matches, not freely chosen. The check reconstructs both banks' scar cuts, the signed matrix, the actual Euler face count and the actual opposite two-contact complement components. The arc starting at a written letter ends at the signed mate of the next letter. Both systems provide genuine meridian relators when the other bank's actual disks are used for free generators. Thus it is legitimate to certify the first two rows using their **opposite** words and the two binary rows using their original words. No inference from an unordered set of free-word signs is used.

For records three and four assign the listed quaternions, with numerical pair \((a,b)\) encoding \((a+b\varphi)/2\) in the indicated one of the four coordinates, \(\varphi^2=\varphi+1\). Exact quaternion multiplication confirms all generators have norm one, each actual relator equals one, and the first two generators do not commute. The actual binary images have 120 elements, checked by exact closure. No abstract binary-polyhedral recognition is needed for these two representations.

For records one and two, write the actual opposite relators \(r_0,r_1,r_2\) in the given cyclic starts. Each row of the data \(F\) is an ordered list of triples \((j,\epsilon,w)\). Form the exact product of the six conjugated words \(w r_j^\epsilon w^{-1}\) in that order. The replay checks that it freely reduces to the empty word in the three actual generators. The conjugating words can be read from the real spanning tree in the marked six-scar graph, but literal free reduction makes the verification independent of that derivation.

## 2. Certify all nine coordinates rather than just a square subsystem

Identify \(SU(2)\) with the real unit quaternions. Use the rational Cayley coordinates
\[
   Q(v)=\frac{(1-|v|^2,\,2v)}{1+|v|^2},\qquad
   x=Q(s_0,0,0),\quad y=Q(s_1,s_2,0),\quad z=Q(s_3,s_4,s_5).
\]
Let \(B\) be the closed sup-norm box of radius \(10^{-8}\) about the corresponding written rational six-tuple \(C\). Define \(H(s)\) to be the six \(j,k\) quaternion coordinates of the three actual opposite relators evaluated at those generators. (Here \(j\) denotes the second imaginary quaternion basis unit, not a relator index.) The verifier constructs a rational candidate preconditioner \(A\), then independently bounds by outward exact interval arithmetic
\[
 c=\sup_{s\in B}\|I-A\,D H(s)\|_\infty,\qquad
 \eta=\|A H(C)\|_\infty .
\]
The reported uppers satisfy \(c<0.00371\) and \(\eta<1.53\cdot10^{-13}\) for both rows, so \(c<1\) and \(\eta+c10^{-8}<10^{-8}\). Thus \(s\mapsto s-AH(s)\) is a contraction of the closed box into itself, giving a fixed point \(s_*\). The bound \(c<1\) also forces \(A\) invertible, so \(H(s_*)=0\). The exact box check ensures \(s_0s_2\ne0\), so its first two actual generator images do not commute.

The box bounds show that the real part of every relator is positive throughout \(B\). At the solution of \(H=0\), each relator can therefore be written \(Q(u_i,0,0)\), where \(u_i\) is its first imaginary coordinate divided by one plus its real coordinate. Each of these actual \(u_i\)'s is in the fixed box \(|u_i|\le10^{-6}\) by strict evaluated bounds. They are not assumed zero from the square subsystem.

For any \(s\in B\) and \(u\) in that three-box, keep the actual six conjugating words evaluated on \(x,y,z\), but replace each occurrence of a relator by \(Q(u_j,0,0)^\epsilon\). Let \(G(s,u)\) be the three imaginary coordinates of this ordered product. The true free identity gives \(G(s_*,u_*)=0\). Independently \(G(s,0)=0\) because each substituted relator is one. The replay computes a rational preconditioner \(A'\) and certifies \(\sup\|I-A'D_uG(s,u)\|_\infty<0.01535\) on the full \(s,u\) box in both rows. Fix \(s=s_*\). The map \(u\mapsto u-A'G(s_*,u)\) is strictly distance-contracting on this convex box, so the two fixed points \(0,u_*\) must agree. Thus the first imaginary coordinates vanish too and the actual unit relators are all one. This proves a genuine nonabelian \(SU(2)\) witness for each record, not a numerical approximation to a presentation.

## 3. Reproducible exact checks

Below every interval endpoint is an integer divided by \(10^{22}\). All products and inverses enclose the real answer by directed integer floor and ceiling, and forward interval differentiation uses the exact chain and product rules at both Cayley substitutions. Approximate matrix inverses only **propose** rational coefficients by rounding; no floating estimate is accepted as an inequality. The only acceptance checks are exact integer interval comparisons. The expected certificate first bounds \(c\) by \(37071234878292675216/10^{22}\) and \(2003089272343456459/10^{22}\), respectively, bounds \(\eta\) by \(473186129/10^{22}\) and \(1526839074/10^{22}\), and bounds the three-coordinate contraction by \(153447502192326707860/10^{22}\) and \(4632475846309555217/10^{22}\). Exact printed upper endpoints for the missing Cayley parameters are below \(7.47\cdot10^{-7}\). The final two returned values are 120, 120. All constants are written so the calculation can be checked standalone.

~~~js
function physical(R){
 const A="xyzXYZ", mate=[],rot=[],color=[],sign=[],which=[],slot=[],deg=Array(3).fill(0),lens=R.w.map(w=>w.length);let base=0;
 const N=Array(9).fill(0),M=Array(9).fill(0);
 for(let r=0;r<3;r++){
  const w=R.w[r];for(let i=0;i<w.length;i++){
   const k=base+i,j=A.indexOf(w[i])%3,s=A.indexOf(w[i])<3?1:-1;
   const a=2*k,b=2*(base+(i+w.length-1)%w.length)+1;
   mate[a]=b;mate[b]=a;color[a]=color[b]=r;sign[a]=s;sign[b]=s;which[a]=which[b]=j;slot[a]=slot[b]=k;
   N[3*r+j]++;M[3*r+j]+=s;deg[j]++;
  }
  base+=w.length;
 }
 if(N.join()!=="3,2,4,3,5,2,3,3,3"||M.join()!==R.M.join())throw Error("wrong signed chart");
 const V=R.J.flat();if(V.length!==28||new Set(V).size!==28)throw Error("chart size");
 for(let j=0;j<3;j++)for(const d of R.J[j])if(which[d]!==j||(d%2? -1:1)!==sign[d])throw Error("wrong matched positive spot");
 const BW=R.J.map(a=>a.map(d=>A[color[d]+(d%2?3:0)]).join(""));
 if(BW.join()!==R.bw.join())throw Error("wrong true opposite word");
 const inv=j=>(j+3)%6;
 const profile=w=>{const a=[...w].map(x=>A.indexOf(x));const e=a.map((x,i)=>[x,inv(a[(i+1)%a.length])]);if(e.some(([u,v])=>u===v))throw Error("same-spot arc");
  return Array.from({length:32},(_,m)=>e.reduce((s,[u,v])=>s+((m>>u^m>>v)&1),0));};
 for(const [bank,d] of [[R.w,deg],[R.bw,lens]]){
  const P=bank.map(profile);
  for(let m=1;m<32;m++){
   if(P.some(p=>p[m]<2))throw Error("individual cut");
   const need=Math.max(...d.map((d,j)=>((m>>j^m>>(j+3))&1)?d:0));
   if(P.reduce((s,p)=>s+p[m],0)<need)throw Error("combined cut");
  }
 }
 function faces(P,D){
  const next=[];
  for(const a of P)for(let i=0;i<a.length;i++){
   const d=a[i],e=a[(i+1)%a.length];next[d]=e;next[mate[e]]=mate[d];
  }
  const F=[];let f=0;for(const d of D)if(F[d]===undefined){let e=d;do{F[e]=f;e=next[e^1];if(e===undefined)throw Error("broken face");}while(e!==d);f++;}
  return [f,F];
 }
 const darts=Array.from({length:56},(_,i)=>i);
 if(faces(R.J,darts)[0]!==24)throw Error("needs spherical Euler");
 for(let r=0;r<3;r++){
  const P=R.J.map(a=>a.filter(d=>color[d]===r)),[f,F]=faces(P,darts.filter(d=>color[d]===r));
  if(f!==lens[r]-4)throw Error("single actual planar cut");
  for(let omit=0;omit<3;omit++)if(N[3*r+omit]===2){
   if(M[3*r+omit]!==0)throw Error("coherent pair");
   const G=Array.from({length:f},(_,i)=>i);
   for(let j=0;j<3;j++)if(j!==omit)for(let k=0;k<P[j].length;k++){
    const a=G[F[P[j][k]^1]],b=G[F[mate[P[j][(k+1)%P[j].length]]^1]];
    for(let x=0;x<f;x++)if(G[x]===b)G[x]=a;
   }
   if(new Set(G).size!==1)throw Error("disconnected interface");
  }
 }
 return true;
}
function quatProof(w,gens){
 const I=[2,0,0,0,0,0,0,0];const ix=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]],sg=[[1,1,1,1],[1,-1,1,-1],[1,-1,-1,1],[1,1,-1,-1]];
 function mul(a,b){const o=Array(8).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const k=2*ix[i][j],s=sg[i][j],u=a[2*i],v=a[2*i+1],x=b[2*j],y=b[2*j+1];
  o[k]+=s*(u*x+v*y);o[k+1]+=s*(u*y+v*x+v*y);
 }if(o.some(x=>x%2))throw Error("unexpected denominator");return o.map(x=>x/2);}
 const inv=q=>q.map((x,i)=>i<2?x:-x),g=[...gens,...gens.map(inv)];
 if(gens.some(x=>mul(x,inv(x)).join()!==I.join()))throw Error("unit norm");
 for(const r of w)if([...r].reduce((q,x)=>mul(q,g["xyzXYZ".indexOf(x)]),I).join()!==I.join())throw Error("inexact relator");
 if(mul(gens[0],gens[1]).join()===mul(gens[1],gens[0]).join())throw Error("abelian witness");
 const P=[I],S=new Set([I.join()]);for(let j=0;j<P.length;j++)for(const a of gens){const q=mul(P[j],a);if(!S.has(q.join())){S.add(q.join());P.push(q);if(P.length>120)throw Error("wrong image");}}
 if(P.length!==120)throw Error("expected exact binary image 120");return P.length;
}
function certify(R,factors,center,forceOmit=null){
 // Intervals are integer multiples of 10^-22, with directed rounding after every division.
 const D=10n**22n;const abs=x=>x<0n?-x:x;
 const floor=(a,b)=>{if(b<0n)return floor(-a,-b);if(!b)throw Error("zero divisor");const q=a/b;return a<0n&&a%b?q-1n:q;};
 const ceil=(a,b)=>-floor(-a,b);
 const exact=x=>[BigInt(x)*D,BigInt(x)*D], Z=exact(0),O=exact(1);
 const dec=s=>{s=String(s);let n=1n;if(s[0]==="-"){n=-1n;s=s.slice(1);}const [w,t=""]=s.split(".");if(t.length>22)throw Error("long written decimal");return n*(BigInt(w||0)*D+BigInt((t+"0".repeat(22)).slice(0,22)));};
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]];
 const sub=(a,b)=>add(a,neg(b));const min=a=>a.reduce((u,v)=>u<v?u:v),max=a=>a.reduce((u,v)=>u>v?u:v);
 const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [floor(min(p),D),ceil(max(p),D)];};
 const inv=a=>{if(a[0]<=0n&&a[1]>=0n)throw Error("zero in inverse");return [floor(D*D,a[1]),ceil(D*D,a[0])];};
 const div=(a,b)=>mul(a,inv(b));const mag=a=>max(a.map(abs));const mid=a=>Number(a[0]+a[1])/(2*Number(D));const fmt=a=>String(a)+"/10^22";
 const con=(a,n)=>[a,Array(n).fill(Z)],var0=(a,n,i)=>[a,Array.from({length:n},(_,j)=>i===j?O:Z)];
 const ad=(a,b)=>[add(a[0],b[0]),a[1].map((x,j)=>add(x,b[1][j]))];
 const ng=a=>[neg(a[0]),a[1].map(neg)];
 const mt=(a,b)=>[mul(a[0],b[0]),a[1].map((x,j)=>add(mul(x,b[0]),mul(a[0],b[1][j])))];
 const iv=a=>{const r=inv(a[0]);return [r,a[1].map(x=>neg(mul(mul(r,x),r)))];};
 const cross=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]], signs=[[1,1,1,1],[1,-1,1,-1],[1,-1,-1,1],[1,1,-1,-1]];
 function qmul(a,b,n){const r=Array(4).fill(con(Z,n));for(let i=0;i<4;i++)for(let j=0;j<4;j++){const k=cross[i][j],v=mt(a[i],b[j]);r[k]=ad(r[k],signs[i][j]>0?v:ng(v));}return r;}
 const qinv=a=>[a[0],...a.slice(1).map(ng)];
 const q1=n=>[con(O,n),...Array(3).fill(con(Z,n))];
 function cay(a,n){const O0=con(O,n),T=con(exact(2),n);let s=con(Z,n);for(const x of a)s=ad(s,mt(x,x));const d=iv(ad(O0,s));return [mt(ad(O0,ng(s)),d),...a.map(x=>mt(mt(T,x),d))];}
 function gen(x,n){
  const E=con(Z,n),G=[cay([x[0],E,E],n),cay([x[1],x[2],E],n),cay(x.slice(3),n)];
  return [...G,...G.map(qinv)];
 }
 const letters="xyzXYZ",rev=c=>letters[(letters.indexOf(c)+3)%6];
 const wi=s=>[...s].reverse().map(rev).join("");
 function word(w,g,n){return [...w].reduce((a,c)=>qmul(a,g[letters.indexOf(c)],n),q1(n));}
 const identity=factors.flatMap(([j,eps,w])=>[w,eps>0?R[j]:wi(R[j]),wi(w)]).join("");
 const stack=[];for(const c of identity){if(stack.at(-1)===rev(c))stack.pop();else stack.push(c);}
 if(stack.length)throw Error("no exact identity");
 function approximatelyInvert(a){
  const n=a.length,A=a.map((v,i)=>[...v.map(mid),...Array.from({length:n},(_,j)=>i===j?1:0)]);
  for(let i=0;i<n;i++){
   let k=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[k][i]))k=j;
   [A[i],A[k]]=[A[k],A[i]];const u=A[i][i];if(Math.abs(u)<1e-7)return null;
   A[i]=A[i].map(x=>x/u);
   for(let j=0;j<n;j++)if(j!==i){const h=A[j][i];A[j]=A[j].map((x,t)=>x-h*A[i][t]);}
  }
  return A.map(a=>a.slice(n).map(x=>{const v=dec(x.toFixed(12));return [v,v];}));
 }
 const matMul=(A,B)=>A.map(a=>B[0].map((_,k)=>a.reduce((u,x,j)=>add(u,mul(x,B[j][k])),Z)));
 const norm=A=>max(A.map(a=>a.reduce((s,x)=>s+mag(x),0n)));
 const err=(A,B)=>norm(matMul(A,B).map((a,i)=>a.map((x,j)=>sub(i===j?O:Z,x))));
 const rad=dec("0.00000001"),cent=center.map(dec),box=cent.map(x=>[x-rad,x+rad]);
 const bx=box.map((a,i)=>var0(a,6,i)),pt=cent.map((a,i)=>var0([a,a],6,i));
 const gr=gen(bx,6),gp=gen(pt,6);
 const rv=R.map(w=>word(w,gr,6)),rp=R.map(w=>word(w,gp,6));
 if(rv.some(q=>q[0][0][0]<=0n))throw Error("relator real part not positive");
 if([box[0],box[2]].some(x=>x[0]<=0n&&x[1]>=0n))throw Error("commuting generators not excluded");
 const urad=dec("0.000001"),S=[-urad,urad];
 const patterns=forceOmit?[forceOmit]:[0,1,2].flatMap(i=>[0,1,2].flatMap(j=>[0,1,2].map(k=>[i,j,k])));
 for(const omit of patterns){
  const H=rv.flatMap((q,i)=>q.slice(1).filter((_,j)=>j!==omit[i]));
  const p=rp.flatMap((q,i)=>q.slice(1).filter((_,j)=>j!==omit[i]));
  const C=approximatelyInvert(p.map(q=>q[1]));if(!C)continue;
  const c=err(C,H.map(q=>q[1]));
  const eta=norm(matMul(C,p.map(q=>[q[0]])));
  if(c>=D||eta+ceil(c*rad,D)>=rad)continue;
  const uBounds=rv.map((q,i)=>mag(div(q[1+omit[i]][0],add(O,q[0][0]))));
  if(uBounds.some(a=>a>=urad))continue;
  const frame=gen(box.map(a=>con(a,3)),3),nom=gen(cent.map(a=>con([a,a],3)),3);
  function idHyp(fr,U){
   const rel=omit.map((j,i)=>cay(Array.from({length:3},(_,k)=>k===j?U[i]:con(Z,3)),3));
   return factors.reduce((q,[j,eps,w])=>{const a=word(w,fr,3),b=eps>0?rel[j]:qinv(rel[j]);return qmul(q,qmul(qmul(a,b,3),qinv(a),3),3);},q1(3)).slice(1);
  }
  const K=idHyp(nom,[0,1,2].map(i=>var0(Z,3,i)));
  const E=approximatelyInvert(K.map(q=>q[1]));if(!E)continue;
  const V=idHyp(frame,[0,1,2].map(i=>var0(S,3,i)));
  const d=err(E,V.map(q=>q[1]));if(d>=D)continue;
  return {omit,c:fmt(c),eta:fmt(eta),radius:fmt(rad),uBound:uBounds.map(fmt),uRadius:fmt(urad),d:fmt(d),center};
 }
 return null;
}
const R=[{"w":["XYzyZxZxZ","XYzyXyZyxY","XyxYZyzXz"],"bw":["XyzYZxZxY","XyzyxyZYzY","xyZXzXzXY"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,34,42,25,55,10,51,14,37],[1,32,40,28,6,24,43,35,48,19],[4,22,45,15,50,11,54,7,29]]},{"w":["XZxZxZyzY","XYxyZyXyzY","XzXzyZYxy"],"bw":["XYxZxZYzy","xyzyXYzYZy","XZyxYXzXz"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,37,4,41,8,55,29,52,22],[12,28,54,24,15,35,46,19,49,32],[1,47,34,14,25,9,40,5,44]]},{"w":["XyxZZZxYz","XZyxzXyyyy","XYzYzXzxY"],"bw":["XYxyZYzxZ","xyZZXZyyyy","XyxzzYzXX"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,27,4,24,55,37,52,12,47],[2,22,39,43,13,53,36,34,32,30],[5,26,16,46,42,19,50,9,7]]},{"w":["XzYxZZZxy","XyyyyXzxyZ","XYxzXzYzY"],"bw":["XZxzYZyxY","XZZyxyyyyZ","xyXXXzYzz"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,45,6,42,37,55,32,14,27],[3,49,53,34,16,26,24,22,20,39],[2,30,11,9,7,44,35,52,48]]}];
const F=[[[0,-1,"XxzYXyxZxY"],[2,-1,"XzXzXY"],[1,1,"XyzYXYZYx"],[2,1,"XyzYZxZxzYX"],[1,-1,"XyzYZxZxYzY"],[0,1,""]],[[2,-1,"XxYZYXzXz"],[0,-1,"XxYZYXYzy"],[1,-1,"XYzYZy"],[2,1,"XYxZxyXYzx"],[1,1,"XYxZxZYX"],[0,1,""]]];
const C=[["-0.95179307799437","-0.73881200913519","0.60005572947495","-0.97381391631959","0.19166502261522","0.54971316099554"],["-0.95179307799455","-0.73881200913513","0.60005572947494","-0.97381391631979","0.19166502261533","-0.54971316099562"]];
const Q=[[[0,1,0,0,-1,0,1,-1],[0,0,0,0,0,0,2,0],[1,-1,0,1,-1,0,0,0]],[[0,1,0,0,-1,0,1,-1],[0,0,0,0,0,0,2,0],[1,-1,0,-1,-1,0,0,0]]];
const out=[];
for(let i=0;i<4;i++){
 if(!physical(R[i]))throw Error("wrong physical positive rotations");
 const a=i<2?certify(R[i].bw,F[i],C[i],[0,0,0]):quatProof(R[i].w,Q[i-2]);
 if(!a)throw Error("exact SU2 certificate did not pass");out.push(a);
}
console.log(out);
~~~
