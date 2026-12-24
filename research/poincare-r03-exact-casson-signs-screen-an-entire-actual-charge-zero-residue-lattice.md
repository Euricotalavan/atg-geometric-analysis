# Exact Casson signs screen an entire actual charge-zero residue lattice

Keep the first actual marked charge-zero row \((0,0,1,0,+)\) and its [single-phase exact Casson comparison](poincare-r03-exact-casson-signs-force-dense-image-at-one-formerly-eligible-actual-charge-zero-phase.md). In the **signed binary substitution** coordinates every phase
\[
                      (m,n)=(-1+840u,\ 120v),\qquad (u,v)\in\mathbb Z^2
\]
has the same two finite-image irreducible conjugacy classes, both nondegenerate. Their local Casson signs agree exactly when \(u=0\) **or** \(v\ne0\). In those cases the actual filled manifold has an honest dense \(SU(2)\) character and infinite group. At \(v=0,\ u\ne0\) the local finite signs are opposite; this test does not assert finiteness or absence of additional characters there. No other residue class or marked row is screened here.

## 1. Fix the actual tuple, bases and rank-one motions

The verified binary-cover sieve assigns every lattice point to the same first-row residue \((839,0)\bmod(840,120)\): exactly one binary icosahedral quotient kernel. This phase register uses the actual signed references of the [oriented ribbon theorem](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md). The same actual \((x,y,t,r,s)\) tuple and its outer conjugate from the single-phase theorem represent every lattice point. Indeed the evaluated true first cuff \(C_*=ca\) has order six, its conjugate \(W_*=ac\) has the same order, and the second cuff \(a^{-1}\) has order ten. The four natural boundary equalities, and the conjugation by the evaluated \(W_*^{-m}\) taking the old \(Q\) frame to the actual determinant frame, are unchanged throughout this lattice. Thus the same two original characters at each individually marked phase are distinct by their actual \(x\)-traces and exhaust that phase’s nontrivial finite-image sector. This is not a claim of one fixed group across the surgeries.

In either tuple the orbit derivative \(K_A\), normal row \({\cal R}\), complement \(U\), and normal lifts \(E\) used in the single-phase theorem are constant over the lattice. In particular the last two old \(Q\)-blocks of \({\cal R}\) still jointly span the target. The actual meridian word derivative is
\[
                  F(u,v)=F(0,0)+uF_1+vF_2,\qquad
                  {\rm rank}\,F_1\le1,\quad {\rm rank}\,F_2\le1 .
\]
To see this without assuming a polynomial degree from sample values, right-trivialize all derivatives. For a word \(g\) whose value is noncentral of order dividing \(h\), the derivative of \(g^{h k}\) at the fixed tuple is \(h k\,P_g Dg\) for every integer \(k\). Here \(P_g\) is the projection onto the one-dimensional adjoint fixed axis, since the sum of the \(h\) adjoint powers is \(hP_g\). For negative powers this follows from the inverse rule at the identity value; products with different constant prefix and suffix paths contribute only fixed adjoint matrices. Factor every shifted power in the true based meridian words into its original fixed power and such an identity-valued extra power. No nonlinear cross term occurs in the first derivative of a product. All first-phase powers come from \(W_*,C_*\) or their inverses. They use a single derivative functional, up to fixed output vectors, since \(C_* = a^{-1}W_* a\), and differentiating conjugates of the *identity-valued* extra powers cancels the derivatives of conjugating paths. The second phase uses only the identity-valued extra powers of \(a\) and its inverse, also one derivative functional. The third meridian \(p_0\) is fixed. Thus these are rank-one updates even after stacking every genuine meridian row and applying a fixed choice of \(U\).

A determinant under a rank-one addition is affine in that parameter, by alternating multilinearity in the columns. Consequently \(D_i(u,v)=\det[F(u,v)U,E]\) for mode \(i\) is a bilinear polynomial in \(1,u,v,uv\) whose four corner evaluations determine it. Here and below the derivatives are scaled by the same positive factor used in the original exact replay. The true cut-sphere relation gives \({\cal R}F=0\) and the orbit identity gives \(F K_A=0\) at every tuple; equivalently one can check those affine identities at the interpolation corners. This formula does not assume \(F\) already has rank six. Nonzero \(D_i\), proved below for every integer point, supplies precisely that rank and makes \({\cal R}\) the actual oriented normal derivative by the unchanged old-column criterion.

## 2. Exact interpolation and complete integer sign test

Put \(\phi=(1+\sqrt5)/2\). The four corner replay below, with exactly the same pivots in each mode, yields
\[
\begin{aligned}
 P(u,v):=D_0/64&=(-27+19\phi)+(5040-1680\phi)u+(-336+432\phi)v
                           +(107520-80640\phi)uv,\\
 Q(u,v):=D_1/64&=(11+8\phi)+(1680-3360\phi)u+(528-96\phi)v
                           +(-53760-26880\phi)uv .
\end{aligned}
\]
In modes 0 and 1 respectively the two orientation corrections stay \((8,16\phi)\) and \((-8,-32+16\phi)\). Both correction products are positive, so the relative local sign comparison is exactly that of \(P,Q\).

For clarity the entire lattice sign check uses only the following affine inequalities; the indicated slopes are with respect to \(u\).
\[
\begin{array}{c|r|r|c}
 &u=-1&u=1&\text{slope sign}\\\hline
 P(u,0)&-&+&+\\
 P(u,1)&+&-&-\\
 Q(u,-1)&-&+&+\\
 Q(u,0)&+&-&-
\end{array}
\]
At \(u=0\), \(P(0,-1),Q(0,-1)\) are negative and \(P(0,0),Q(0,0)\) positive. These exact inequalities also follow just by bounding \(1618/1000<\phi<1619/1000\), or by the integer-squared sign comparisons in the replay. The slope signs extend each table entry to its respective entire half-line \(u\le-1\) or \(u\ge1\). Affinity in \(v\) now shows that for \(u\ge1\), \(P\) is positive exactly for \(v\le0\), and \(Q\) positive exactly for \(v\le-1\). For \(u\le-1\) both tests reverse. For \(u=0\) both are positive exactly for \(v\ge0\). This avoids any sampling assertion about the full integer lattice; in particular neither determinant has a zero there.

By the actual determinant theorem both finite points are nondegenerate everywhere, with equal signs on precisely the stated subset. Whenever they agree, if they were the only irreducibles the half-signed Casson count would be odd. The [actual Mazur-type homology ball](poincare-r03-every-actual-charge-zero-reciprocal-phase-bounds-a-marked-mazur-type-homology-ball.md) gives even Casson invariant at every actual phase in the labelled grid, so there must be an additional irreducible. The sole kernel from the old periodic sieve exhausts finite nontrivial images. A further irreducible has infinite perfect image, hence dense in \(SU(2)\). Opposite signs only leave the parity test compatible with the two finite points.

## 3. Exact corner replay

Take the literal standalone JavaScript body from §3 of the [single-phase certificate](poincare-r03-exact-casson-signs-force-dense-image-at-one-formerly-eligible-actual-charge-zero-phase.md). Replace only its final `return [exact,outerExact];` with the following block. The original map of all 14,400 binary products and all original rank/sign assertions remain intact. The preserved output corners and the fixed old-block pivots are checked before interpolating.

~~~js
const proof=(z,m)=>{if(!z)throw Error(m);};
const fld=([a,b])=>[BigInt(a),BigInt(b)], plus=([a,b],[c,d])=>[a+c,b+d];
const minus=([a,b],[c,d])=>[a-c,b-d], times=([a,b],c)=>[a*c,b*c];
const phiSign=([a,b])=>{const x=2n*a+b,y=b, s=v=>v>0n?1:v<0n?-1:0;
 if(!x||!y||s(x)===s(y))return s(x)||s(y);
 return s(x*x-5n*y*y)*s(x);
};
const coords=[[0,0],[1,0],[0,1],[1,1]];
const expected=[
 [["-1728","1216"],["320832","-106304"],["-23232","28864"],["7180608","-5239616"]],
 [["704","512"],["108224","-214528"],["34496","-5632"],["-3298624","-1940992"]]
];
const polys=[];
for(const mode of [0,1]){
 const ref=mode?outerExact:exact;
 const row=coords.map(([u,v])=>determinants.compute({...fixedPhase,a:-1+840*u,b:120*v},mode));
 proof(row.every((r,i)=>!r.fail&&eq(r.dets[0],expected[mode][i])&&eq(r.dets.slice(1),ref.dets.slice(1))
   &&eq(r.tK,ref.tK)&&eq(r.tR,ref.tR)&&eq(r.oldRank,ref.oldRank)&&eq(r.ql,ref.ql)
   &&eq(r.traceX,ref.traceX)),"same actual frames and pivot guards at all four corners");
 const [a,b,c,d]=row.map(r=>fld(r.dets[0]));
 const z=[a,minus(b,a),minus(c,a),plus(minus(minus(d,b),c),a)];
 proof(z.flat().every(x=>x%64n===0n),"exact positive common factor");
 polys.push(z.map(([f,g])=>[f/64n,g/64n]));
}
const evalP=([a,b,c,d],u,v)=>plus(plus(a,times(b,u)),plus(times(c,v),times(d,u*v)));
const test=(poly,v,l,r,s)=>
 eq([phiSign(evalP(poly,-1n,v)),phiSign(evalP(poly,1n,v)),phiSign(plus(poly[1],times(poly[3],v)))],[l,r,s]);
proof(test(polys[0],0n,-1,1,1)&&test(polys[0],1n,1,-1,-1)
 &&test(polys[1],-1n,-1,1,1)&&test(polys[1],0n,1,-1,-1),"integer half-line signs");
proof(polys.every(p=>phiSign(evalP(p,0n,-1n))===-1&&phiSign(evalP(p,0n,0n))===1),"central-line signs");
return polys.map(p=>p.map(x=>x.map(String)));
~~~
