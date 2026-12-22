# Native simple power pairs with one exact side, at fixed genus

Let \(M=A\cup_\Sigma B\) be an actual genus-\(g\ge2\) splitting of an integral homology sphere, with its actual based maps \(\alpha:\pi_1\Sigma\to F_A\) and \(\beta:\pi_1\Sigma\to F_B\). Write \(\gamma_k F=[F,\gamma_{k-1}F]\), with \(\gamma_1F=F\). There exist genuine disjoint one-holed handle tori \(T_1,\ldots,T_g\subset\Sigma\), true marked geometric pairs \(u_i,v_i\) in these tori, and free bases \(x_i\) of \(F_A\) and \(y_i\) of \(F_B\), such that
\[
 \alpha(u_i)=1,\quad \alpha(v_i)=x_i,\qquad
 \beta(v_i)=1\bmod\gamma_3F_B,\quad \beta(u_i)=y_i\bmod\gamma_3F_B .
\]
Only actual A-disk twists are used on the surface; throughout they preserve the original \(\alpha\) as a based homomorphism. The \(y_i\) are one free basis, not independently chosen class-two representatives. Consequently, on each \(T_i\) one can choose a genuine simple slope with any coprime integer pair \(p_i,q_i\), including either sign, and get simultaneously
\[
                 \alpha(\lambda_i)=x_i^{p_i},\qquad
                 \beta(\lambda_i)=y_i^{q_i}\bmod\gamma_3F_B .
\]
In particular both specified exponents can exceed one. The claim concerns the original genus and actual marked curves, not a stabilization and not merely a word in the surface group. It does **not** give an exact B power or a retained annulus.

## 1. Actual A marking and the integral degree-three identity

Fix the basepoint on a small disk disjoint from all handles and from all twist supports below. Cut off that disk for the mapping-class formulas. Begin with standard actual A-meridians \(u_i\) and actual longitude duals \(v_i\) in pairwise disjoint one-holed handle tori; choose stems so the closed surface relation is \(\prod_i[u_i,v_i]=1\), with \([a,b]=aba^{-1}b^{-1}\). Write \(U_i=[u_i]\), \(V_i=[v_i]\), and orient to have \(U_i\cdot V_j=\delta_{ij}\). The class of an A-meridian twist's support circle is killed by the original \(\alpha\). Indeed a based transverse loop after the twist differs by inserting conjugates of that meridian at its hits with the twist annulus. The basepoint stays fixed and every such insertion is literally killed by \(\alpha\). Thus every such twist preserves \(\alpha\) as a based map, not just on first homology.

The meridian Lagrangians of \(A,B\) are complementary over \(\mathbb Z\), by Mayer–Vietoris and the homology sphere hypothesis. Hence \(\ker(\beta_{\rm ab})\) is the graph of an integer symmetric matrix over \(\langle V_i\rangle\), with values in \(\langle U_i\rangle\): the projection is an isomorphism and symmetry follows from its isotropy. This shear is realized by actual A-disk twists. Diagonal shears use \(u_j\); off-diagonal symmetric unit shears use a twist along an actual disk band sum in class \(U_j+U_k\), followed by inverse twists about \(u_j,u_k\), with sign reversed as needed. These are ordinary actual twists of meridian boundaries; the band is taken between two physical disjoint disks, and one can choose its orientation so the signed class is the sum. Move the whole geometric picture by the resulting homeomorphism, including the handle tori and based stems. Retain the names \(U_i,V_i,u_i,v_i\) for this new marking. We now have \(\beta_{\rm ab}(v_i)=0\) and \(f_i=\beta_{\rm ab}(u_i)\) is a lattice basis of \(H_B=H_1(F_B;\mathbb Z)\), while \(\alpha(v_i)=x_i\) remains the original true basis.

With \(c_i=[\beta(v_i)]\in\gamma_2F_B/\gamma_3F_B=\bigwedge^2H_B\), the actual boundary relation gives
\[
                              \sum_i[f_i,c_i]=0
               \quad\text{in degree three of the free Lie algebra.}                 \tag{1}
\]
For example, use the Magnus series in a free basis with first homology \(f_i\): \(\beta(u_i)\) begins with \(1+f_i\), \(\beta(v_i)\) begins with \(1+c_i\) and no degree-one term, and the degree-three term of their commutator is \(f_i c_i-c_i f_i\). This also fixes all signs and does not require any group basis equal to the actual words \(\beta(u_i)\).

There is one integral \(C\in\bigwedge^3\langle U_i\rangle\) whose coordinate contractions, transported through \(U_i\mapsto f_i\), are exactly the \(c_i\). To see it, the repeated multidegree \(i,i,j\) in (1) only sees \(c_i\)'s \(f_i\wedge f_j\)-coefficient, and \([f_i,[f_i,f_j]]\) has coefficient one at \(f_i f_i f_j\), so that coefficient vanishes. In a distinct triple \(i,j,k\), orient the three inner coefficients cyclically as \(c_{i;jk},c_{j;ki},c_{k;ij}\). Comparing the coefficients of \(f_i f_j f_k\) and its cyclic rotation in (1) makes all three equal. That common integer is precisely the \(U_i\wedge U_j\wedge U_k\) coefficient of \(C\), for \(i<j<k\). No division or rational Johnson class is needed.

## 2. Pure meridian Johnson corrections by actual disk twists

Use [Johnson's 1980 primary paper](https://nsalter.science.nd.edu/teaching/torelli/johnsontorelli.pdf): Lemmas 2A–2D and §3 (printed pp. 228–230) identify the first Torelli displacement on the class-two group and its equivariance under conjugation; Lemma 4B and its corollary (pp. 232–233) give the genus-one bounding-pair tensor. For the once-holed surface and our sign of intersection, a first Torelli tensor \(C\) displaces a based word of abelianization \(h\) by its contraction using \(h\cdot(\text{tensor factor})\), as Johnson's §3 specifies. Thus contraction on \(V_i\) with \(C\in\bigwedge^3\langle U_i\rangle\) gives the **negative** of the coordinate \(i\)-contraction; \(V_i\cdot U_i=-1\).

For distinct \(i,j,k\), realize \(U_i\wedge U_j\wedge U_k\) up to an adjustable overall sign as follows. A thin annulus about \(u_i\) and the genuine handle torus \(T_j\) join by a narrow band from one annulus cuff to \(\partial T_j\). The resulting genus-one two-boundary subsurface contains the actual \(u_j,v_j\); one of its cuffs is parallel to \(u_i\) and the other is its actual band sum with \(\partial T_j\). Both cuffs bound real A-disks: \(\partial T_j\) bounds the separating disk cutting off the \(j\)-th solid handle, and band summing it to a parallel copy of the \(i\)-th meridian gives the other cuff disk. The basepoint and its little disk are outside this genus-one region. The bounding-pair homeomorphism \(P\) given by the two opposite twists therefore consists of A-disk twists, and \(\tau(P)=\pm U_i\wedge U_j\wedge V_j\).

Take another actual A-disk twist \(T\) in class \(U_j+U_k\). It fixes all \(U\)'s, and sends \(V_j\) to \(V_j\pm(U_j+U_k)\) on homology. The actual Torelli element \(TPT^{-1}P^{-1}\) has first Johnson tensor
\[
             (T_*-1)\tau(P)=\pm U_i\wedge U_j\wedge U_k.
\]
All constituent homeomorphisms fix the marked basepoint and preserve \(\alpha\) exactly, by the curve-crossing argument in §1. Taking inverses, powers and products realizes the particular integral tensor \(C\). Apply this single actual homeomorphism to the entire marked picture. Its \(\beta\)-displacement on \(v_i\) is \(-c_i\), while on \(u_i\) it is zero since all \(U_i\) pair trivially with the tensor's factors. Thus in the new picture \(\beta(v_i)\in\gamma_3F_B\), as claimed, and all \(\alpha\) rows still hold. For \(g=2\) there are no distinct triples and (1) already gives \(c_i=0\), so this step needs no Torelli map.

## 3. Honest primitive B bases and the actual simple slopes

In any initial B free basis \(z_i\) with abelianizations \(f_i\), each current \(\beta(u_i)\) differs modulo \(\gamma_3F_B\) from \(z_i\) by an arbitrary central integral combination of basic commutators. All these corrections, simultaneously for the \(g\) columns, are realized by actual free-group automorphisms. If a basic commutator does not use \(z_i\), multiply \(z_i\) by that word in the other letters and fix them. If it does use \(z_i\), conjugate just \(z_i\) by the other basis generator, with inverse sign as needed. These automorphisms are identity on abelianization and on the class-two central commutator group, so their corrections add under composition, even across different columns. Their product on the actual \(z_i\) gives the promised one true free basis \(y_i\).

Each \(T_i\) remains an actual embedded one-holed torus with \(u_i,v_i\) meeting once and common transported basing. A primitive integral pair \((q_i,p_i)\) is represented by an actual oriented simple slope on that torus: in a torus cap take the straight primitive slope and move it off the small cap disk, or use the Euclidean algorithm of Dehn twists on the two actual handle axes. In its actual punctured-torus free group its signed exponent sums in \(u_i,v_i\) are \(q_i,p_i\). The first map sends that group into \(\langle x_i\rangle\) exactly, and the second sends it into \(\langle y_i\rangle\) modulo \(\gamma_3 F_B\); this proves the two displayed powers with the same transported marked stems. The disjoint handle tori support all \(g\) chosen simple slopes simultaneously.

This is a fixed-genus one-sided native verification of the first nonabelian level, in the context of the classical homology-sphere Johnson normal forms of Morita and later Pitsch. It is not a claim of new general surjectivity of the Johnson filtration. In particular a nontrivial error in \(\gamma_3 F_B\) can prevent the exact proper-power criterion in the [actual retained-annular-face theorem](R403-actual-support-free-factor-rank-and-primitive-power-annular-face.md). No geometric genus descent follows just from the stated nilpotent rows.

Independent analytic review checked the literal actual bounding-pair disk bands, Johnson contraction/sign, integral degree-three consistency and genuine simultaneous class-two free basis. No stabilization or exact B-power claim.
