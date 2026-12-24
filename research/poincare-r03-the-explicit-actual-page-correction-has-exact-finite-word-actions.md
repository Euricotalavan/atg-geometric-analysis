# The explicit actual page correction has exact finite word actions

On a genuinely marked twice-bordered genus-one page with an actual root on its first rim and a genuine access \(\sigma\) to the other, use the oriented square chart below. It gives the complete **finite** free-word actions for the two separating twists of the [closed-form page-distance correction](poincare-r03-two-explicit-actual-page-twists-give-a-closed-form-distance-three-correction.md), including the exact rooted access deviation. No numerical output from a closed corrected opposite splitting is assumed. All the single-factor tables here come from actual rational polygon traces on this page, not just from abelian actions or from equality up to conjugacy.

## 1. Actual page chart and the outside separator

On the filled coordinate torus take the genuine disks to the squares of half-side \(\varepsilon=1/60\) about \(P=(0,0)\) and \(Q=(1/3,1/3)\), with root at \((\varepsilon,\varepsilon)\), access \(\sigma\) along the straight \(r\)-segment to the southwest Q corner, and based loops \(h,x\) given by the common path
\[
    (\varepsilon,\varepsilon)\ \to\ (1/6,1/2)\
     \to (7/12,7/12)\ \to (2/3,2/3),
\]
then one positive horizontal or vertical circuit and its translated reverse access. Let \(d\) be the actual clockwise \(Q\)-rim loop over \(\sigma\). The two handle loops enter their crossing by the southwest sector. Cutting the true page along the vertical grid seam, horizontal grid seam, and the additional \(P\)-to-\(Q\) straight arc from \((\varepsilon,\varepsilon/2)\) to \((1/3-\varepsilon/2,1/3-\varepsilon)\) gives a disk. Read \(h,x\) at increasing vertical- and horizontal-grid crossings, respectively; for the additional cut, sign its crossing by the surface orientation applied to its tangent followed by the path tangent. The word of the true \(Q\) clockwise rim is \(d\); uppercase denotes inverses. The genuine \(P\)-rim is
\[
                         C=d^{-1}E,\qquad E=x^{-1}h^{-1}xh .
\]
These exact based words are checked below. This model represents any actual twice-bordered page equipped with the indicated marking: align its actual properly embedded access, the complementary oriented thick handle rose based by its real southwest path, and the two actual rims, by cutting the remaining marked pants into polygons. A homological basis without this marking is not alone a substitute for the based chart.

The first separating curve \(e\) is the frontier enclosing the two actual cap disks, tied by the actual \(\sigma\) strip. Its handle-side boundary with that basing reads \(E\). Choose a right-handed twist convention in which crossing from the cap side into the actual handle side appends one positive \(E\) turn; using the opposite consistent convention for both twists gives the same distance conclusion. For any integer \(n\), \(T_e^n\) acts as conjugation by \(E^n\) on \(h,x\), fixes \(d\), and fixes the true access \(\sigma\). This follows directly in that two-sided collar: the root and both cap rims are outside the twist support and each based handle loop enters the handle region and returns.

## 2. Two literal shears and the other separator

For a periodic linear bump \(\rho\) with breakpoints \(1/6,1/4,5/12,1/2\), values \(0,1,1,0\), and zero on the rest of the period, use the true polygon maps
\[
        P_h(x_0,y_0)=(x_0+\rho(y_0),y_0),\qquad
        P_x(x_0,y_0)=(x_0,y_0+\rho(x_0)).
\]
The Q disk lies wholly in a stripe of value one, hence both maps fix it pointwise at time one; the P disk is outside the support. The intermediate maps use \(\tau\rho\) and realize genuine horizontal and vertical moves of the Q disk. The inverse shears subtract \(\rho\). For each factor the four entries below are the images of the three based generators and the actual deviation \(f(\sigma)\sigma^{-1}\), in that order:
\[
\begin{array}{c|rrrr}
P_h & Dhd & DxhDHd & DhdHd & Dh\\
P_x & xdXh & xdxDX & xdX & xd\\
P_h^{-1}&HdhDh&HdhxdHDh&Hdh&Hd\\
P_x^{-1}&Dh&Dxd&DXdxd&DX .
\end{array}
\]
Each fixes the true based \(C=DXHxh\). They are the words read by the exact rational crossings, not guesses from the homology of a point push. In particular the access deviations of a composition \(f\circ g\) compose as \(f(D_g)D_f\), because \(g(\sigma)=D_g\sigma\).

Now apply \(P_h\) four times, then \(P_x\), then \(P_h\) twice, in chronological order to the given curve. The resulting actual map as a composition is
\[
                                 \phi=P_h^2 P_x P_h^4 .
\]
The code applies those seven literal shears to the actual \(\sigma\) arc. It has 56 vertices after the indicated splitting and reads the same word \(DhDhhhxhDh\) as the true straight \(s\)-arc from \((0,0)\) toward \((19/3,4/3)\), truncated at the two actual squares, with its matching boundary connectors to the same root and same Q lip. No interpolation through any intermediate lifted puncture is used. Since both arcs are simple with the same actual endpoints and equal relative based class, their actual frontiers enclosing the two disks are isotopic. Thus \(f=\phi(e)\) is the second prescribed filling curve of the preceding correction, and the exact factor \(T_e^{130}T_f^{-130}\) is \(T_e^{130}\phi T_e^{-130}\phi^{-1}\). This provides directly the correction's finite action tokens and the prescribed appropriate power from the earlier geometric bound. In a genuine level some other page must use its own supplied physical chart and root; mere equality of homology coordinates would not prove that the resulting arcs are its marked accesses.

## 3. Exact rational replay

All arithmetic below is rational with BigInt numerators and denominators. It tests distinct crossings and rejects any original or subdivided path vertex lying on a cut, and any segment overlapping a cut. The allowed encounters with **cut endpoints** are in the interiors of the named boundary-walk segments, interpreted equivalently by a tiny inward perturbation of that boundary. These are actual cuts of the polygonal page, so the resulting signs are the standard free word read after gluing its disk.
~~~js

const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('den');if(b<0n){a=-a;b=-b;}let d=gcd(a,b);return [a/d,b/d];};
const n=(a)=>F(a),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]===0n?0:-1,cmp=(a,b)=>sg(sub(a,b));
const fl=a=>a[0]/a[1]-(a[0]<0n&&a[0]%a[1]!==0n?1n:0n),md=a=>sub(a,n(fl(a))),num=a=>Number(a[0])/Number(a[1]),bump=[F(1,6),F(1,4),F(5,12),F(1,2)],Z=n(0),O=n(1),ep=F(1,60),Q=F(1,3),Ep=sub(O,ep);
const addp=(p,q)=>[add(p[0],q[0]),add(p[1],q[1])],subp=(p,q)=>[sub(p[0],q[0]),sub(p[1],q[1])],sp=(p,t)=>[mul(p[0],t),mul(p[1],t)],det=(p,q)=>sub(mul(p[0],q[1]),mul(p[1],q[0]));
const between=(a,b,c)=>cmp(a,b)<0&&cmp(b,c)<0;
const rho=a=>{const z=md(a);return cmp(z,bump[0])<=0||cmp(z,bump[3])>=0?Z:cmp(z,bump[1])<0?div(sub(z,bump[0]),sub(bump[1],bump[0])):cmp(z,bump[2])<=0?O:div(sub(bump[3],z),sub(bump[3],bump[2]));};
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function subdiv(P,axis){let T=[P[0]];for(let i=1;i<P.length;i++){
 const p=P[i-1],q=P[i],v=subp(q,p),a=p[axis],b=q[axis],ts=[];
 if(sg(v[axis]))for(let k=fl(min(a,b));k<=fl(max(a,b));k++)for(const z of bump){const y=add(n(k),z);if(between(min(a,b),y,max(a,b)))ts.push(div(sub(y,a),v[axis]));}
 ts.sort(cmp); T.push(...ts.map(t=>addp(p,sp(v,t))),q);
}return T;}
const push=(P,s,dir=1)=>subdiv(P,1-s).map(p=>{const q=p.slice();q[s]=add(q[s],mul(n(dir),rho(p[1-s])));return q;});
const Pin=[ep,ep], Qsw=[sub(Q,ep),sub(Q,ep)], Qnw=[sub(Q,ep),add(Q,ep)], Qne=[add(Q,ep),add(Q,ep)], Qse=[add(Q,ep),sub(Q,ep)];
const DL=[ep,div(ep,n(2))], DR=[sub(Q,div(ep,n(2))),sub(Q,ep)],DV=subp(DR,DL);
const J=[F(1,6),F(1,2)],J2=[F(7,12),F(7,12)],P0=[F(2,3),F(2,3)],κ=[Pin,J,J2,P0],tether=[Pin,Qsw],rev=P=>P.slice().reverse(),shift=(P,u,v)=>P.map(p=>addp(p,[n(u),n(v)])),join=(...ps)=>[...ps[0],...ps.slice(1).flatMap(P=>P.slice(1))];
const H=join(κ,[P0,addp(P0,[O,Z])],shift(rev(κ),1,0)),X=join(κ,[P0,addp(P0,[Z,O])],shift(rev(κ),0,1));
const D=join(tether,[Qsw,Qnw,Qne,Qse,Qsw],rev(tether)), C=[Pin,[ep,neg(ep)],[neg(ep),neg(ep)],[neg(ep),ep],Pin];
const inv=s=>[...s].reverse().map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");const red=(...w)=>{let a=[];for(const c of w.join(""))if(a.at(-1)===inv(c))a.pop();else a.push(c);return a.join("");};
function read(P){let W="";for(let i=1;i<P.length;i++){
 const p=P[i-1],q=P[i],v=subp(q,p),hits=[];
 for(let ax=0;ax<2;ax++)if(sg(v[ax]))for(let k=fl(min(p[ax],q[ax]));k<=fl(max(p[ax],q[ax]));k++){
   const x=n(k);if(!between(min(p[ax],q[ax]),x,max(p[ax],q[ax])))continue;
   const t=div(sub(x,p[ax]),v[ax]),y=md(add(p[1-ax],mul(t,v[1-ax])));
   if(cmp(y,ep)>=0&&cmp(y,Ep)<=0)hits.push([t,sg(v[ax])>0?(ax===0?'h':'x'):(ax===0?'H':'X')]);
 }
 const e=det(v,DV);
 if(sg(e))for(let j=fl(min(p[0],q[0]))-1n;j<=fl(max(p[0],q[0]))+1n;j++)for(let k=fl(min(p[1],q[1]))-1n;k<=fl(max(p[1],q[1]))+1n;k++){
   const L=addp(DL,[n(j),n(k)]),w=subp(L,p),t=div(det(w,DV),e),b=div(det(w,v),e);
   if(between(Z,t,O)&&cmp(b,Z)>=0&&cmp(b,O)<=0)hits.push([t,sg(e)<0?'d':'D']);
 }
 hits.sort((a,b)=>cmp(a[0],b[0]));for(let j=1;j<hits.length;j++)if(cmp(hits[j-1][0],hits[j][0])===0)throw Error('nontypical joint hit');
 W+=hits.map(a=>a[1]).join('');
}return red(W);}


function pointOnCut(p){
 if(md(p[0])[0]===0n&&cmp(md(p[1]),ep)>=0&&cmp(md(p[1]),Ep)<=0)return true;
 if(md(p[1])[0]===0n&&cmp(md(p[0]),ep)>=0&&cmp(md(p[0]),Ep)<=0)return true;
 const q=[md(p[0]),md(p[1])],v=subp(q,DL);
 return sg(det(v,DV))===0&&cmp(q[0],DL[0])>=0&&cmp(q[0],DR[0])<=0;
}
function strictNoTangencies(P){
 for(const p of P)if(pointOnCut(p))throw Error("path vertex on a cut: "+p.map(num));
 for(let i=1;i<P.length;i++){
   const p=P[i-1],q=P[i],v=subp(q,p);
   for(let ax=0;ax<2;ax++)if(sg(v[ax])===0&&md(p[ax])[0]===0n){
     const j=1-ax,lo=min(p[j],q[j]),hi=max(p[j],q[j]);
     for(let k=fl(lo)-1n;k<=fl(hi);k++)if(cmp(hi,add(n(k),ep))>=0&&cmp(lo,add(n(k),Ep))<=0)throw Error("collinear grid segment");
   }
   if(sg(det(v,DV))===0){
     for(let j=fl(min(p[0],q[0]))-1n;j<=fl(max(p[0],q[0]))+1n;j++)for(let k=fl(min(p[1],q[1]))-1n;k<=fl(max(p[1],q[1]))+1n;k++){
       const L=addp(DL,[n(j),n(k)]),Rr=addp(DR,[n(j),n(k)]);
       if(sg(det(subp(p,L),DV))===0&&cmp(max(p[0],q[0]),L[0])>=0&&cmp(min(p[0],q[0]),Rr[0])<=0)throw Error("collinear slanted segment");
     }
   }
 }
 return P;
}
const strictRead=P=>read(strictNoTangencies(P));
const pS=[ep,mul(F(4,19),ep)],qS=[sub(F(19,3),ep),sub(F(4,3),mul(F(4,19),ep))],qT=addp(Qsw,[n(6),n(1)]);
const S=[Pin,pS,qS,qT];
const ls=[0,0,0,0,1,0,0];
let T=tether;for(const a of ls)T=push(T,a,1);
console.log([[H,X,D,C,tether].map(strictRead),...[[0,1],[1,1],[0,-1],[1,-1]].map(([s,d])=>[H,X,D,C,tether].map(P=>strictRead(push(P,s,d))))],strictRead(S),strictRead(T),T.length);

~~~