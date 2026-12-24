# Two genuine hyperbolic figure-eight caps forbid every honest original transfer

R495, seat 1. Every irreducible \(SU(2)\) representation of either actual figure-eight filling \(1/3,1/7\) is faithful. When these are the two actual marked lower caps of the two-contact zero target, **no** irreducible honest representation of the target kills the actual inverse core, at any winding pair. This is the \(+I\) longitude sector, separate from the odd projective sector.

## 1. A single faithful algebraic orbit contains every compact character

Write \(N\) for the true figure-eight exterior in the known \(S^3\) and \(\mu,\lambda\) for the genuine meridian and preferred longitude. The actual fillings \(N(\mu+j\lambda)\) for \(j=3,7\) are closed hyperbolic by [Thurston's direct figure-eight Dehn surgery theorem, Theorem 4.7, physical PDF p.72](https://library.slmath.org/nonmsri/gt3m/PDF/Thurston-gt3m.pdf#page=72): precisely neither primitive ordered pair \((1,3),(1,7)\) is on the list, even up to signs. This is the explicit pre-Perelman construction, not an invocation of arbitrary closed hyperbolization. Their actual groups are torsion-free, since finite-order isometries of \(\mathbb H^3\) have a fixed point and a manifold deck group acts freely. Each is a homology sphere, so the discrete faithful \(PSL_2(\mathbb C)\) holonomy lifts faithfully to \(SL_2(\mathbb C)\) by \(H^2(\pi_1;\mathbb F_2)=H^2(N(\mu+j\lambda);\mathbb F_2)=0\), using the actual hyperbolic universal cover. The lifted representation is irreducible: otherwise its nontrivial perfect image would lie in the solvable upper triangular group.

The genuine \(\mu\) normally generates the original knot group and still normally generates its true filled quotient. In the geometric representation it is therefore nontrivial, with infinite order and distinct eigenvalues by closed hyperbolicity. In every irreducible compact representation its value is noncentral, as a central normally generating image would give cyclic image. In either case choose one common peripheral eigenline and write \(M,L\) for its actual meridian and longitude eigenvalues. They satisfy \(M L^j=1\). The [exact multiplied Mathews relation](poincare-r03-every-irreducible-actual-homology-sphere-figure-eight-cap-has-infinite-order-longitude.md#1-verify-the-eigenvalue-relation-without-division-by-a-potentially-vanishing-term) is valid for both representations: its triangular normalization uses only irreducibility and distinct meridian eigenvalues, and its matrix multiplication is over \(\mathbb C\), not a unitary specialization. In particular
\[
                L+L^{-1}=M^4+M^{-4}-M^2-M^{-2}-2 .
\]
For the two true meridians the same literal Mathews matrices are determined by \(M\) and the parameter
\[
                  Z=\frac{(M^2-1)(1-L)}{L+M^2}.
\]
No exceptional branch is lost: the source's undivided equation \((L+M^2)Z=(M^2-1)(1-L)\) would, at \(L=-M^2\), give \(M^2=1\) or \(-1\). Then \(L=-M^2\) and \(M=L^{-j}\) force \(M=\pm1\), already excluded. The two upper and lower triangular meridian matrices with off-diagonal entries \(1,Z\) therefore give exact conjugate models over \(\mathbb Q(L)\), since \(M=L^{-j}\).

Put \(b=L+L^{-1}\). Let \(T_0(X)=2,\ T_1(X)=X,\ T_{m+1}(X)=X T_m(X)-T_{m-1}(X)\), so \(T_m(b)=L^m+L^{-m}\). The exact peripheral equation and \(M=L^{-j}\) yield
\[
         T_{2j}(b)^2-T_{2j}(b)-4-b=0,\qquad b\ne-2 .
\]
Here \(b=-2\) gives \(L=-1\), hence central meridian. The monic integral polynomial
\[
                  P_j(X)=\frac{T_{2j}(X)^2-T_{2j}(X)-4-X}{X+2}
\]
therefore vanishes at the geometric and every compact \(b\). The division is exact since \(T_{2j}(-2)=2\). The degree-11 \(P_3\) is irreducible mod \(2\); the degree-27 \(P_7\) is irreducible mod \(43\). For reproducibility the complete modular check is in §3.

Consequently every actual compact \(b\) is conjugate over \(\mathbb Q\) to the actual geometric \(b\). Extend this field embedding to the geometric \(\mathbb Q(L)\); its image of \(L\) is one of the two actual simultaneous longitude eigenvalues of the compact representation, as these are exactly the roots of \(s^2-bs+1\). Use that eigenline in the compact model; the meridian is then exactly \(M=L^{-j}\), not a separate choice. The exact \(Z\) formula and both meridian matrices show that the embedded geometric normal form is conjugate in \(SL_2(\mathbb C)\) to the actual compact representation. The entrywise field embedding retains faithfulness of the **filled** group: a nonidentity geometric word matrix differs from identity in an algebraic entry, and an injective field embedding cannot kill that difference. Thus all the actual irreducible \(SU(2)\) images here are torsion-free.

## 2. The actual two Weyl signs each require forbidden lower torsion

Suppose the actual two genuine Weyl lower slopes of the [two-contact zero-target register](poincare-r03-the-actual-longitude-zero-target-has-two-marked-lower-su2-cap-registers.md) are \(\mu+3\lambda\) and \(\mu+7\lambda\) on the actual figure-eight \(N\), in either order. This is a supplied geometric marking, not a hypothesis just on abstract filled groups. Any irreducible honest extension has one of these actual lower restrictions. Use the physical [two-direction inverse-core trace register](poincare-r03-the-actual-inverse-core-has-an-exact-two-sign-original-su2-trace-register.md). Its \(K=\rho(k)\) is the image of the actual lower co-core word, is outside the circle normalizer, and its intervening true connector image \(F\) belongs to the actual lower image: the connector letters \(h,x_1,x_2\) in either honest sign all evaluate to powers of the lower \(g=\rho(h)\). The same true endpoint factors are in \(T_g\), so can be absorbed into the allowable stable-letter coset for the identity test.

In the Weyl-plus case a transfer requires \(KFK\in T_g\). Then \((KF)^2=(KFK)F\in T_g\). If the square were noncentral, \(KF\) would commute with it and hence lie in its centralizer \(T_g\), contrary to \(K\notin T_g\). Square \(I\) forces \(KF=\pm I\), also impossible. The remaining square \(-I\) gives a nontrivial element of finite order in the genuine lower image \(K,F\in\rho(\pi_1(N(\mu+j\lambda)))\), forbidden by §1. In the Weyl-minus case a transfer requires \(KFK\) in the antidiagonal coset of the circle normalizer. Every such binary unitary matrix squares to \(-I\); again this would be torsion in the same actual lower image. These are the full two sign alternatives, and the central-\(h\) irreducible restriction was already excluded by the true rank-two lower register.

Therefore no honest irreducible zero-target representation can kill the true inverse core for any actual winding pair in this marked family. Equivalently no irreducible original representation on any reciprocal homology-sphere filling there can also kill its actual first-middle preferred longitude. This statement neither invokes nor derives the separate odd obstruction.

## 3. Exact modular verification

For the finite-field test, a monic degree-\(n\) polynomial \(f\) is irreducible over \(\mathbb F_p\) if \(X^{p^n}=X\bmod f\) and \(\gcd(f,X^{p^{n/r}}-X)=1\) for every prime \(r\mid n\). In fact the first test makes it a square-free product of irreducibles whose degrees divide \(n\), and the second removes every proper divisor degree. Here the respective only prime divisors are \(11\) and \(3\). The raw code generates the integer polynomials from the displayed recurrence and performs precisely those polynomial operations (coefficients are stored in ascending order).
~~~js
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a}
function plus(a,b,s=1){
  return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0)));
}
function prod(a,b){
  if(!a.length||!b.length)return [];
  const c=Array(a.length+b.length-1).fill(0);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
  return trim(c);
}
function tracePolynomial(j){
  let t0=[2], t1=[0,1];
  for(let k=2;k<=2*j;k++)[t0,t1]=[t1,plus(prod([0,1],t1),t0,-1)];
  const r=plus(plus(prod(t1,t1),t1,-1),[-4,-1]), q=Array(r.length-1).fill(0);
  for(let i=r.length-1;i>=1;i--){q[i-1]=r[i];r[i-1]-=2*r[i];r[i]=0}
  if(r.some(c=>c!==0))throw Error("integral factor");
  return q;
}
function test(j,p,n,proper){
  const c=x=>(x%p+p)%p, mod=a=>trim(a.map(c)), f=mod(tracePolynomial(j));
  if(f.length!==n+1||f.at(-1)!==1)throw Error("degree");
  function inv(x){for(let y=1;y<p;y++)if(c(x*y)===1)return y;throw Error("nonprime")}
  function rem(a,b){
    a=mod(a); const k=inv(b.at(-1));
    while(a.length>=b.length){
      const d=a.length-b.length, q=c(a.at(-1)*k);
      for(let i=0;i<b.length;i++)a[i+d]=c(a[i+d]-q*b[i]);
      trim(a);
    }
    return a;
  }
  function power(a,e){
    let b=[1]; while(e){
      if(e%2)b=rem(prod(b,a),f);
      e=Math.floor(e/2); if(e)a=rem(prod(a,a),f);
    }
    return b;
  }
  function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a}
  let b=[0,1], d=0;
  for(let k=1;k<=n;k++){
    b=power(b,p);
    if(k===proper)d=gcd(f,mod(plus(b,[0,1],-1))).length-1;
  }
  if(d!==0||mod(plus(b,[0,1],-1)).length)throw Error("Rabin fail");
  return [j,p,n,proper,d,b];
}
const out=[test(3,2,11,1),test(7,43,27,9)];
if(JSON.stringify(out)!=="[[3,2,11,1,0,[0,1]],[7,43,27,9,0,[0,1]]]")throw Error("output");
return out;
~~~
