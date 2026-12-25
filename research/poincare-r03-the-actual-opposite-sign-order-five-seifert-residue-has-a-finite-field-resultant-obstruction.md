# The actual opposite-sign order-five Seifert residue has a finite-field resultant obstruction

Keep the [actual order-five nonexceptional Seifert residue](poincare-r03-an-actual-order-five-nonexceptional-opposite-can-collapse-only-in-a-marked-seifert-residue.md) and its [genuine marked base triangle](poincare-r03-the-actual-order-five-seifert-residue-has-the-standard-marked-triangle-quotient-on-its-two-projected-generators.md) with actual simply connected original. In the **opposite-sign mixed** type of the short-relation register, take \(B\) to name the old order-three projected generator and \(D\) the other (the original old ordered pair is \(b,d\)). The marked order-two word is \(U=B^\epsilon D^{-\epsilon}\), \(\epsilon=\pm1\), and the actual base presentation is \(\langle B,U\mid B^3,U^2,(UB)^j\rangle=\Delta(2,3,j)\) on these projected elements, \(j\ge6\). Set
\[
 M(W)=W^8-2W^6+5W^5-7W^4+5W^3-2W^2+1,\quad
 R_j=|\operatorname{Res}(M(W),W^{2j}-1)|.
\]
If \(R_j\) has a prime divisor other than \(5,19\), the actual common two-slope quotient has a nontrivial two-by-two projective action over a finite field, with the actual lens generator of exact order five. This excludes a simply connected original in the indicated type.

The test applies whenever \(j\) has a divisor between \(3\) and \(1000\), inclusive; in particular to every \(6\le j\le1000\). It also applies for every sufficiently large \(j\): there are only finitely many integers for which the resultant has all its prime divisors in \(\{5,19\}\), by the unit equation theorem. We do not give an effective maximum of those exceptional integers here. No implication about an original is made from failure of this sufficient test. The direct and same-sign mixed types, studied by [the separate marked icosahedral screen](poincare-r03-the-actual-order-five-seifert-opposite-has-a-marked-icosahedral-divisibility-screen.md), are not excluded by the present theorem.

## 1. The actual marked matrix equations

Use the true common quotient with its old order \(\Omega=(C_5*\pi_1(X_H))/\langle\!\langle a^qb a^{-1}d\rangle\!\rangle\). As in the preceding screen, for \(q=3\) the invertible change \(a'=a^2,b'=d,d'=b\) puts the word into \(q=2\), while just exchanging the possible old majority names. We use this change if needed. Kill the actual ordinary fibre in the supplied Seifert group; it gives precisely the genuine marked base group above, not an unspecified abstract triangle action. In either sign convention \(D^\eta=B^{-\epsilon}U\) with \(\eta=-\epsilon\). This element is either \(B^{-1}U=(UB)^{-1}\) or \(BU\), which is conjugate to \(UB\) in the group with \(U^2=1\). Thus the projected triangle presentation in the old pair is equivalently
\[
 B^3=1,\qquad (B^\epsilon D^{-\epsilon})^2=1,\qquad D^j=1 .
\]
Inverting the named order-three generator in the standard triangle leaves the third relation unchanged, as in the preceding proof. All signs here are relative to the old actual generators. We construct a projective action satisfying these relators and the true mixed relator.

Let \(\ell\ne5,19\) be a divisor of \(R_j\); work first in the algebraic closure of \(\mathbb F_\ell\). Since \(M\) is monic, the resultant identity (or the determinant of multiplication on its eight-dimensional companion module) gives a common root \(w\) of \(M(W)\) and \(W^{2j}-1\) in this field. We have \(w\ne0\) and \(w\ne\pm1\), since \(M(1)=1\) and \(M(-1)=-19\). Put \(v=w+w^{-1}\). Then
\[
 f(v)=0,\qquad f(V)=V^4-6V^2+5V-1,\qquad
 M(W)=W^4 f(W+W^{-1}) .
\]
There exists \(t\) satisfying the two equations
\[
 t^2-t-1=0,\qquad v^2-(t+t^{-1})v+t^2-2=0.
\]
Indeed \(t\ne0\) and using \(t^{-1}=t-1\) the second equation is \(r-st=0\) with \(r=v^2+v-1,\ s=2v-1\). The elementary identity \(r^2-rs-s^2=f(v)\) proves this if \(s\ne0\) by taking \(t=r/s\); if \(s=0\), also \(r=0\), so either root of \(t^2-t-1\) works. This also treats characteristic two without division by two.

Choose \(\alpha+\alpha^{-1}=t\) and put \(A=\operatorname{diag}(\alpha,\alpha^{-1})\). The quadratic identity for \(\alpha\) gives \(\alpha^3=t\alpha-t\), \(\alpha^4=\alpha-t\), and \(\alpha^5=-1\). Because \(\ell\ne5\), \(t\ne\pm2\): substituting \(2,-2\) into \(t^2-t-1\) gives \(1,5\), respectively. Thus \(\alpha\ne\alpha^{-1}\) (including characteristic two), and \(A\) has exact order five in the projective group.

Choose \(x,y\) to be the traces for the **old ordered** \(b,d\): set \((x,y)=(1,v)\) if \(B=b\) and \((v,1)\) if \(B=d\). Define
\[
 \begin{split}
 u&=(y-\alpha^{-1}x)/(\alpha-\alpha^{-1}),\qquad
 u'=(\alpha x-y)/(\alpha-\alpha^{-1}),\\
 C&=\begin{pmatrix}u&1\\ uu'-1&u'\end{pmatrix},\qquad
 D_0=A C^{-1} A^{-2}
   =\begin{pmatrix}\alpha^{-1}u'&-\alpha^3\\
                  -\alpha^{-3}(uu'-1)&\alpha u\end{pmatrix}.
 \end{split}
\]
Both determinants are one. These are the actual old \(b,d\) images, with traces \(x,y\), respectively. In particular the true word \(A^2 C A^{-1}D_0\) equals the identity **linearly**, by construction. Note that \(C,D_0\) are matrix symbols for the old pair, independent of which is the designated order-three \(B\).

Their product trace is
\[
 \begin{aligned}
 z&=\operatorname{tr}(CD_0)
 =t uu'-(t^3-3t)(uu'-1)\\
 &=t(x^2+y^2-txy)+t^3-3t=xy .
 \end{aligned}
\]
The second equality uses \(uu'=(txy-x^2-y^2)/(t^2-4)\), and the final equality uses exactly the quadratic equation for \(v\), since one of \(x,y\) is \(1\) and the other is \(v\). For determinant-one matrices, \(\operatorname{tr}(CD_0^{-1})=xy-z=0\), and the same is true for \(C^{-1}D_0\), or with the two names exchanged. This is the trace of the genuine opposite-sign \(U\) in either directed convention. Cayley–Hamilton gives \(U^2=-I\) linearly and hence \(U^2=1\) projectively. The matrix with trace \(1\) satisfies \(B^3=-I\), also by Cayley–Hamilton, including characteristic three. The other has distinct eigenvalues \(w,w^{-1}\) since \(w\ne\pm1\); it has projective \(j\)-th power one. Thus every real marked projected Seifert relator holds. There is no need to assume a lift of the entire original group to \(SL_2\): these explicit projective values define a homomorphism through the actual marked fibre-killed common quotient. All finitely many entries are algebraic over \(\mathbb F_\ell\), so lie in one finite extension of that field. The actual cyclic lens factor has its exhibited order-five element. This contradicts simply connectedness of the actual original, whose quotient this is.

## 2. Integer criterion and finiteness of possible exceptions

The monic reciprocal \(M\) is irreducible over \(\mathbb Q\). Its reduction modulo two is \(W^8+W^5+W^4+W^3+1\); the exact binary division test in Section 3 checks that none of the monic constant-one polynomials of degrees \(1,\ldots,4\) divides it. Any nontrivial factorization in degree eight would have a factor of degree at most four, necessarily with nonzero constant. This proves irreducibility over the binary field, hence over the rationals. Also \(f(-3)=11>0\) and \(f(-2)=-19<0\). There is a real root \(v_0\in(-3,-2)\), and the corresponding real root \(\theta\) of \(W+W^{-1}=v_0\) with \(\theta<-1\) is a root of \(M\). In particular no root of unity is a root of this irreducible polynomial. The value \(R_j\) is nonzero and is exactly
\[
             \left|\operatorname{Norm}_{\mathbb Q(\theta)/\mathbb Q}(\theta^{2j}-1)\right|.
\]
The integral algebraic number \(\theta\) is a unit, since its monic minimal polynomial has constant \(1\).

For completeness, take \(S\) to contain the archimedean places of \(\mathbb Q(\theta)\) and the finitely many prime ideals over \(5,19\). If all prime divisors of \(R_j\) are in that pair, the nonzero algebraic integer \(1-\theta^{2j}\) has no prime ideal divisor outside \(S\), because any such divisor would contribute its rational prime to the absolute norm. Hence both \(\theta^{2j}\) and \(1-\theta^{2j}\) are in the finite-rank group of \(S\)-units. Apply the two-variable unit equation theorem, for instance [Evertse–Schlickewei–Schmidt, *Linear equations in variables which lie in a multiplicative group*, Annals 155 (2002), Theorem 1.1](https://annals.math.princeton.edu/2002/155-3/p04), to
\[
              \theta^{2j}+(1-\theta^{2j})=1 .
\]
The two summands are nonzero, so the solutions are nondegenerate. They lie in the product of two finite-rank \(S\)-unit groups. Since \(|\theta|>1\), their first coordinates are all distinct for distinct positive \(j\). The theorem therefore gives only finitely many \(j\) with this prime support. This is finiteness, not an isolated computation claimed to bound their maximum.

Finally if \(k\mid j\) and \(R_k\) has an allowed prime divisor, the same common root of \(M\) and \(W^{2k}-1\) is a root of \(W^{2j}-1\). The same marked representation works, so it suffices to find one verified divisor \(k\).

## 3. Exact binary and integral replay

This standalone integer body checks irreducibility modulo two and computes the exact norm integers for \(1\le k\le1000\) using the monic companion matrix \(C_M\) of \(M\). The absolute determinant of \(C_M^{2k}-I\) is the absolute resultant, since the determinant is the product over the eight eigenvalues of the characteristic polynomial \(M\) with multiplicity. Bareiss elimination below uses exact integer pivots and checks every division. Remove the powers of \(5\) and \(19\) and test that the remainder exceeds one. The only two failures in this finite register are \(k=1,2\), outside the actual \(j\ge6\) range. No numerical roots or finite-field representation searches enter the verification.

~~~javascript
const bits=(1<<8)|(1<<5)|(1<<4)|(1<<3)|1;
const deg=x=>x?31-Math.clz32(x):-1;
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<(deg(a)-deg(b));return a;}
let binaryTests=0;
for(let d=1;d<=4;d++)for(let b=(1<<d)+1;b<1<<(d+1);b+=2){
 binaryTests++;if(rem(bits,b)===0)throw Error("binary factor");
}
const n=8, coeff=[1,0,-2,5,-7,5,-2,0,1].map(BigInt);
const I=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const C=I().map(r=>r.map(()=>0n));
for(let i=1;i<n;i++)C[i][i-1]=1n;
for(let i=0;i<n;i++)C[i][n-1]=-coeff[i];
const mul=(A,B)=>A.map(r=>Array.from({length:n},(_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
function det(A){
 A=A.map(r=>r.slice());let p=1n,sg=1n;
 for(let i=0;i<n-1;i++){
  if(A[i][i]===0n){let j=i+1;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;[A[i],A[j]]=[A[j],A[i]];sg=-sg;}
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
   const z=A[i][i]*A[j][k]-A[j][i]*A[i][k];
   if(z%p!==0n)throw Error("inexact Bareiss division");A[j][k]=z/p;
  }
  for(let j=i+1;j<n;j++)A[j][i]=0n;p=A[i][i];
 }
 return sg*A[n-1][n-1];
}
let P=I(),D=mul(C,C),bad=[],first=[];
for(let k=1;k<=1000;k++){
 P=mul(P,D);
 let z=det(P.map((r,i)=>r.map((x,j)=>x-BigInt(i===j))));
 if(z<0n)z=-z;if(z===0n)throw Error("zero resultant");
 while(z%5n===0n)z/=5n;while(z%19n===0n)z/=19n;
 if(z===1n)bad.push(k);if(k<=10)first.push(String(z));
}
if(binaryTests!==15||bad.join()!=="1,2")throw Error("register");
return {binaryTests,tested:1000,bad,first};
~~~
