# The actual reciprocal cap spans have exact cyclic charges and a gcd gate

Use the genuine genus-three four-rim reciprocal chart of [the actual marked core filling](poincare-r03-global-genus-three-four-rim-core-filling-has-marked-cap-spans-and-a-finite-prime-side.md), §1, with original \(\pi_1(M)=1\). Keep the original exterior \(E\), its actual \(c\)-fill \(Y_A\#Y_B\), and the actual transverse old meridian \(\mu\) whose four successive spans give \(a_1 b_1 a_2 b_2\) in that capped group. On either true bank \(H\), orient the two actual panel cores \(u_1,u_2\) in the common slope direction and write
\[
       [u_1]=x e+y f,\qquad [u_2]=(x+1)e+y f,\qquad
       e=[u_2]-[u_1],
\]
for any integral completion \(e,f\) of the primitive actual signed difference. Then the actual cap homology is \(\mathbb Z/y\mathbb Z\), including the infinite group when \(y=0\). In the generator given by the **sum of the two actual old transverse span images**, those ordered images have charges
\[
                              (x+1,\,-x)\pmod{y}.
\]
On the other bank use \(z,w\) for the corresponding two coefficients. In particular if \(p=|y|>1\) and \(q=|w|>1\), the original simply connected branch requires
\[
            \gcd(p,\,2x+1)=1\quad\hbox{or}\quad
            \gcd(q,\,2z+1)=1.
\]
No cap is identified as standard, and vanishing of the gcd obstruction is not recognition of the original filling.

## 1. The charge comes from the same two actual sector spans

Register the true annular panels in cyclic order on the actual \(\partial W\), as in the marked core-filling theorem. On the selected bank \(H\), the two panel core circles are \(u_1,u_2\). The [actual signed panel calculation](poincare-r03-global-reciprocal-bielliptic-matching-has-actual-homology-and-disk-pair-tests.md), §1, gives the primitive difference \(e\), by the actual opposite nonseparating meridian and the primitive inclusion of the cut handlebody in its original side. The calculation is symmetric in the two banks. Its use here does not presume an involution or a longitudinal homology class in \(E\).

Take the two marked spans of the **same** oriented old \(\mu\) across these two panels, and close each by a path in the actual \(Q\) between its two rim endpoints. These two closing paths can be chosen as disjoint embedded proper arcs: first join the two named rims for the first panel, obtaining a pair-of-pants neighborhood of those rims and the arc; the complementary pair of pants contains the other two rims and gives the second arc. The precise endpoints can be moved along their own real collars. The resulting two loops \(v_1,v_2\) are embedded and disjoint in the genuine closed \(\partial H\). In the capped manifold their first homology images are exactly the indicated old sector-span images, since the actual \(Q\) closes to the cap sphere and a genuine annular span moves to the corresponding interior sector span there. In particular the choice of a closing path does not change either capped charge.

On \(\partial H\), \(u_i\) meets \(v_i\) in one point and misses the other \(v_j\). The two algebraic signs coincide: the true old \(\mu\) crosses every successive panel in the same transverse direction, the \(u_i\) directions are both \(c\), and the \(\partial H\)-orientation along these two actual panels is opposite to \(\partial W\) on both. Thus the four classes \(u_1,u_2,v_1,v_2\) have the unimodular symplectic matrix up to a common sign. It is an integral basis: the surface has genus two, and the determinant of the restricted form is one, so these four classes span a sublattice of index one.

Write \([v_i]=k_i e+r_i f\) in the actual \(H_1(H)\). Let \(C,D\) be the two-column matrices of the images of \(u_1,u_2\) and \(v_1,v_2\), respectively. The rows of the boundary surjection \((C,D)\) are isotropic for the dual intersection form, since they vanish on the meridian Lagrangian \(\ker[H_1(\partial H)\to H_1(H)]\). Equivalently \(C D^{\mathsf T}=D C^{\mathsf T}\); the common sign of the form cancels. The off-diagonal entry gives
\[
   y(k_1+k_2)=x r_1+(x+1)r_2=x(r_1+r_2)+r_2.
\]
The actual sector handles kill exactly \(u_1,u_2\) in first homology, so kill \(e\) and \(y f\), with no extra relation from the cap ball. Hence in the resulting cyclic group, including \(y=0\), \(r_2=-x(r_1+r_2)\) and \(r_1=(x+1)(r_1+r_2)\). The two \(v_i\) generate it because the displayed boundary basis surjects to \(H_1(H)\) and the other two generators are killed. Consequently their sum is a generator. This gives the asserted actual charges, with the ordered physical labels preserved. Changing \(f\) to \(\pm f+j e\) changes \(x\) only by a multiple of \(y\); if \(y=0\) it leaves \(x\) unchanged. Thus the residue and gcd statement are independent of the completion.

## 2. A simultaneous nonunit pair of differences is obstructed

For \(p,q>1\), project the actual capped free product to the free product of the two cyclic cap homology groups. Call their generators \(A,B\), chosen as in §1. The actual old meridian relation projects to
\[
          A^{x+1} B^{z+1} A^{-x} B^{-z}=1
\]
in \(C_p*C_q\); \(\pi_1(M)=1\) makes the quotient by this word trivial. In fact it is a further quotient of the actual group that kills the two slopes \(\mu,c\), not a replacement for the original filling itself.

Let \(d_A=\gcd(p,2x+1)\), \(d_B=\gcd(q,2z+1)\). If both exceed one, pass to the cyclic groups of these respective orders. There the two powers on each side coincide, and their exponent is a unit because their sum is one. In these new genuine generators \(a=A^{x+1}=A^{-x}\), \(b=B^{z+1}=B^{-z}\) the word is \((ab)^2\). Its quotient is nontrivial. For an elementary check, in \(\mathrm{SL}_2(\mathbb C)\) take \(U=\operatorname{diag}(\lambda,\lambda^{-1})\) with \(\lambda=e^{\pi i/d_A}\), and prescribe \(\operatorname{tr} V=2\cos(\pi/d_B)=T\). Choose \(V_{11}\) so that \((\lambda-\lambda^{-1})V_{11}+\lambda^{-1}T=0\), set \(V_{22}=T-V_{11}\), \(V_{12}=1\), \(V_{21}=V_{11}V_{22}-1\). Then \(V\) has determinant one and the required distinct eigenvalues, while \(\operatorname{tr}(UV)=0\) gives \((UV)^2=-I\). The projective classes of \(U,V\) have orders \(d_A,d_B\) and give a nontrivial representation of the quotient. This contradicts the actual trivial quotient and proves the gcd gate. In particular the two integral exchange divisibilities \(p\mid 2x+1\), \(q\mid 2z+1\) from the actual homology swap tests cannot both hold when both caps have nontrivial finite first homology. This does not force even one actual boundary swap.