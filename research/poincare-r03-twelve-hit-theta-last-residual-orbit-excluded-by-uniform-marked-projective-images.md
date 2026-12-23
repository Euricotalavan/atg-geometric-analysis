# The last nonunit theta orbit has a nontrivial projective image at every homology-sphere slope

Use the actual fourth orbit of the [marked four-orbit reduction](poincare-r03-twelve-hit-theta-reduces-to-four-actual-marked-third-filling-orbits.md): the first three true restorations are \(U:xy^2\), \(W:(-2,1)\), and \(V:(-3,4)\). The remaining actual boundary is \(W'\) in its true signed basis \((r,s)\). **No homology-sphere filling of this partial exterior is simply connected.** The proof gives a concrete projective complex representation for every actual final integral homology-sphere coefficient. It does not infer Seifert structure, knot type, or any exceptional filling classification.

## 1. Actual group and remaining slope line

The [true theta chart](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), §2, has the two torus commutators, the actual relation \(xv(xy)(uv)yu=uy(uv)(xy)vx\), and the actual opposite words
\[
 q=uy(uv)(xy)v,\quad p=xu^{-1}y^{-1}u^{-1},\qquad
 r=uy(uv)y,\quad s=ux^{-1}v^{-1}x^{-1}.
\]
After the two real primitive \(U,V\) fillings put \(x=X^{-2},y=X,u=Y^{-4},v=Y^3\). This gives the full marked group on \(X,Y\) with the actual \(b\) relation and the true remaining imposed \(W\)-relation \(q^{-2}p^{-1}=1\) (the \(W\)-basis is \((q,p^{-1})\)). The unused genuine \(W'\) pair is still \((r,s)\); in these actual core coordinates,
\[
 r=Y^{-4}XY^{-1}X,\qquad s=Y^{-4}X^2Y^{-3}X^2.
\]
The \(b\) relation abelianizes to zero, whereas the \(W\) relation gives \(3[X]-4[Y]=0\). Thus \(H_1=\mathbb Z[g]\) with \([X]=4g,[Y]=3g\), and \([r]=-7g,[s]=-5g\). Orient a true final homology-sphere slope \(r^m s^n\) by
\[
       7m+5n=1,\qquad (m,n)=(-2,3)+k(5,-7),\quad k\in\mathbb Z.
\]
In the same real peripheral group define
\[
              F=r^{-7}s^5,\qquad H=r^{-3}s^2.
\]
Their coefficient determinant is \(1\). The actual \(H\)-coordinate of this final meridian is
\[
                 D=\det((-7,5),(m,n))=24k-11 .
\]
In particular \(|D|\ge11\) for every integer \(k\).

## 2. An exact Laurent identity and a nontrivial image for every \(k\)

For a scalar parameter \(t\ne0\) set \(a=t,\ b=t^{-1}-t,\ c=t^{-2}-2\). Take determinant-one matrices \(A,B\) with these exact traces \(\operatorname{tr} A=a,\operatorname{tr} B=b,\operatorname{tr}(AB)=c\), and put \(X=B^3A,\ Y=B\). The exact identities in this trace specialization are
\[
 \text{both old commutators}=1,\quad
 xv(xy)(uv)yu\bigl(uy(uv)(xy)vx\bigr)^{-1}=1,\quad q^{-2}p^{-1}=1,
 \quad [r,s]=1,\quad F=1,\quad H=-t(1+AB).
\]
Here \(1\) denotes the identity matrix, including in the last sum. For clarity, under the actual substitution the two true peripheral words are \(r=B^{-1}AB^2A\) and \(s=B^{-1}AB^3A^2B^3A\). The identities can be checked by Laurent arithmetic in the ordered formal spanning list \(1,A,B,AB\). The needed right-multiplication rows are
\[
\begin{array}{c|cc}
 & \times A & \times B\\\hline
1&A&B\\
A&aA-1&AB\\
B&(c-ab)1+bA+aB-AB&bB-1\\
AB&-b1+cA+B&-A+bAB .
\end{array}
\]
These follow from Cayley–Hamilton (in particular \(A^{-1}=a1-A,\ B^{-1}=b1-B\)). No linear independence of the spanning list is required, and the attached exact code checks the actual old words directly, not just a transformed relator. The identity gives \(\operatorname{tr}H=-t(2+c)=-t^{-1}\), and \(H\) has determinant one since it is an actual matrix word.

For the above actual slope let \(d=|D|\) and choose
\[
                  t=-\frac{1}{2\cos(\pi/d)} .
\]
This is nonzero and \(|t|<1\) since \(d\ge11\). For completeness, actual matrices with the asserted traces always exist at this parameter, without a genericity assumption: take a root \(\lambda\) of \(\lambda+\lambda^{-1}=t\), which has \(\lambda\ne0\) and \(\lambda\ne\lambda^{-1}\) since \(t\ne\pm2\), and take
\[
 A=\operatorname{diag}(\lambda,\lambda^{-1}),\qquad
 B=\begin{pmatrix}u_0&1\\u_0v_0-1&v_0\end{pmatrix},\quad
 u_0=\frac{c-\lambda^{-1}b}{\lambda-\lambda^{-1}},\quad v_0=b-u_0 .
\]
Their determinants are one and direct trace evaluation gives \(a,b,c\). They therefore satisfy exactly the displayed word identities. The two eigenvalues of \(H\) are \(e^{i\pi/d},e^{-i\pi/d}\), since its trace is \(2\cos(\pi/d)\) and its determinant one. They are distinct. Its image in \(\mathrm{PSL}_2(\mathbb C)\) has exact order \(d\), as the ratio of eigenvalues has order \(d\). The actual final peripheral element equals \(F^jH^D\) for an integer \(j\) by the genuine peripheral basis change; its projective image is the identity whereas that of \(H\) is nontrivial. The representation therefore extends over the actual final solid torus, by that true meridian relation, and has nontrivial image. This proves the assertion for all integers \(k\), not only for special residue classes.

The explicit Laurent word check below uses only exact integer operations in the integral Laurent polynomial ring Z[t,t^-1].

```javascript

const Z=new Map(),I=new Map([[0,1n]]),a=new Map([[1,1n]]),b=new Map([[-1,1n],[1,-1n]]),c=new Map([[-2,1n],[0,-2n]]);
const ng=x=>new Map([...x].map(([k,v])=>[k,-v]));
const A=(...xs)=>{let W=new Map();for(const x of xs)for(let [k,v] of x){let z=(W.get(k)??0n)+v;if(z)W.set(k,z);else W.delete(k);}return W;};
const M=(...xs)=>xs.reduce((A,B)=>{let o=new Map();for(const[x,v]of A)for(const[y,w]of B){let z=(o.get(x+y)??0n)+v*w;if(z)o.set(x+y,z);else o.delete(x+y);}return o;},I);
const s=(p,q)=>A(p,ng(q)),d=(p,q)=>p.map((r,i)=>A(r,q[i])),unit=[I,Z,Z,Z],RA=[[Z,I,Z,Z],[ng(I),a,Z,Z],[s(c,M(a,b)),b,a,ng(I)],[ng(b),c,I,Z]],RB=[[Z,Z,I,Z],[Z,Z,Z,I],[ng(I),Z,b,Z],[Z,ng(I),Z,b]];
const mult=(v,k)=>{const B=Math.abs(k)===1?RA:RB,sc=Math.abs(k)===1?a:b,r=unit.map((_,i)=>A(...B.map((w,j)=>M(v[j],w[i]))));return k>0?r:d(v.map(x=>M(x,sc)),r.map(ng));};
function e(w){return w.reduce(mult,unit);}
function tr(p){return A(M(p[0],new Map([[0,2n]])),M(p[1],a),M(p[2],b),M(p[3],c));}
function p(Z){return [...Z].sort((a,b)=>a[0]-b[0]).map(([i,j])=>[i,String(j)]);}
const iv=w=>w.slice().reverse().map(x=>-x),pow=(w,n)=>Array.from({length:Math.abs(n)},()=>n<0?iv(w):w).flat();

const X=[2,2,2,1],Y=[2],x=pow(X,-2),y=X,u=pow(Y,-4),v=pow(Y,3);
const bl=[...x,...v,...x,...y,...u,...v,...y,...u],br=[...u,...y,...u,...v,...x,...y,...v,...x];
const q=[...u,...y,...u,...v,...x,...y,...v],p0=[...x,...iv(u),...iv(y),...iv(u)],
      r=[...u,...y,...u,...v,...y],s0=[...u,...iv(x),...iv(v),...iv(x)];
const rels=[
 [...x,...y,...iv(x),...iv(y)],[...u,...v,...iv(u),...iv(v)],
 [...bl,...iv(br)],[...pow(q,-2),...iv(p0)],
 [...r,...s0,...iv(r),...iv(s0)],[...pow(r,-7),...pow(s0,5)]];
const ee=rels.map(e),norm=f=>JSON.stringify(f.map(p));
if(ee.some(v=>norm(v)!==norm(unit)))throw "actual relation or F";
const h=e([...pow(r,-3),...pow(s0,2)]),want=new Map([[1,-1n]]);
if(norm(h)!==norm([want,Z,Z,want])||JSON.stringify(p(tr(h)))!==JSON.stringify([[-1,"-1"]]))throw "actual H";
console.log("All actual hard-orbit Laurent identities verified.");

```
