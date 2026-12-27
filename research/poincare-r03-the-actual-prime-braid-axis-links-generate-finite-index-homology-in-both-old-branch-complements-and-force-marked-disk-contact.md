# The actual prime braid-axis links generate finite-index homology in both old branch complements and force marked disk contact

**R625 — marked physical obstruction in the actual arbitrary-upper-source braid-axis normalization.** Retain the actual simple-threefold knot presentation and its actual prime odd-strand braid-axis tower, as in R624. Assume the actual closed oriented layers \(Q,X\) are integral homology spheres. Write \(n>3\) for the actual prime strand number, \(R,J\) for the actual ramified and singleton old branch elevations in \(Q\), and \(A_{\rm s},A_{\rm p}\) for its two genuine axis elevations, with lower longitudinal degrees one and two respectively. All are oriented by their positive maps to the genuine oriented lower knot or axis. There are integers \(a,b\), with \(a+2b=n\), such that the two genuine old-branch linking matrices are
\[
 L_X=(a-b)I_3+b\mathbf1\mathbf1^{\mathsf T},\qquad
 L_Q=\begin{pmatrix}a&b\\2b&a+b\end{pmatrix},
\]
where rows of the latter are \(A_{\rm s},A_{\rm p}\), columns \(J,R\). These matrices have nonzero determinants \(n(a-b)^2\) and \(n(a-b)\), respectively. Thus the actual axis elevations generate finite-index subgroups of the integral first homology of their respective **old branch complements**, with those absolute indices. In particular no nontrivial integral linear combination of the corresponding actual oriented axes bounds an oriented surface (or an integral 2-chain) disjoint from the old branch elevations. This rules out both a branch-avoiding spanning-disk move and a branch-avoiding annular axis cancellation, regardless of any alleged unknotting of an individual axis.

Every transverse genuine oriented disk spanning \(A_{\rm s}\) in \(Q\), if one exists, has at least \((n+1)/2\) contacts with \(J\cup R\); for a disk spanning \(A_{\rm p}\) the lower bound is \(n\). Any actual disk spanning \(R\) or \(J\) has at least \(n\) contacts with the union of the two axes. These are bounds on genuine contacts, not claims of disk existence. In the actual zero-axis-linking row of R624 the symmetric reciprocal caps have an exact further old-branch linking drift; when \(b\ne0\) no nonmeridional member retains the original oriented old marked branch link. Nothing here says that an unmarked new source cannot be homeomorphic to the original one.

## 1. Genuine regular and simple layer linking transfer

The original lower branch knot is a genuine closed \(n\)-braid relative to its actual axis. Let the selected transposition of the simple quotient \(X\to Q\) be \(s\). On the old knot peripheral group its meridian has transposition monodromy, and its preferred longitude has trivial monodromy: it commutes with that transposition and has even meridional exponent (zero abelianization in the lower knot exterior), hence cannot itself have transposition image. Thus the old knot lifts in the regular \(S_3\)-closure to three genuine circles \(C_1,C_2,C_3\) each longitudinally degree one over the old knot. The stabilizer of each is the corresponding order-two subgroup, acting pointwise on its old circle.

Likewise the actual lower axis has trivial meridional monodromy and transposition longitudinal monodromy. Its three genuine regular elevations \(B_1,B_2,B_3\) each have longitudinal degree two, with an order-two stabilizer acting freely on that actual core. Label both triples by their stabilizer reflections, using label \(1\) for \(s\). These are actual equivariant bijections of the two triples with the set of the three nonidentity transpositions. Indeed the stabilizers are conjugate and each transposition occurs once in either triple, since an order-two subgroup of \(S_3\) is self-normalizing. All deck transformations preserve the ambient orientation and chosen core orientations, as the oriented map to the underlying lower circle is unchanged. The \(S_3\) action on the pairs \((B_i,C_j)\) is transitive separately for \(i=j\) and \(i\ne j\). Therefore
\[
 \operatorname{lk}_X(B_i,C_j)=
 \begin{cases}a,&i=j,\\b,&i\ne j,\end{cases}
\]
for the two common integer linkings. These are actual disjoint circles in the given integral homology sphere, even when their labels coincide.

The genuine regular page is an oriented Seifert surface for \(B_1+B_2+B_3\) with the chosen orientations; its boundary rims go once along the actual cores and can be joined into their actual tubes by the page collars. Its interior meets each \(C_j\) algebraically \(n\) times, because the page time character there is the actual lower braid fibration and \(C_j\) projects longitudinally degree one onto the positively \(n\)-braided old knot. Equivalently compute the intersection with one transverse actual lower page, at all its \(n\) old branch points. Thus the sum of the three integer linkings in each column is exactly \(n\), giving \(a+2b=n\); in particular \(a\) is odd.

In the genuine quotient \(f:X\to Q=X/\langle s\rangle\), the old circle \(C_1\) is pointwise fixed and maps onto the singleton elevation \(J\); the two other \(C_i\) are exchanged and map homeomorphically onto the ramified elevation \(R\). This identification follows from the actual local degrees in the threefold map \(Q\to S^3\): the selected reflection fixes its singleton sheet and exchanges the other two. The transverse pullbacks are \(f^*J=2C_1\) and \(f^*R=C_2+C_3\). The factor two in the first equality is the actual normal disk degree of the local branch chart \(z\mapsto z^2\), not a longitudinal multiplicity. The actual axis core \(B_1\) is setwise fixed by \(s\), but maps to \(A_{\rm s}\) longitudinally degree two; the exchanged \(B_2,B_3\) each map homeomorphically onto \(A_{\rm p}\). All four orientations agree with the given lower core directions.

For a genuine oriented circle \(D\subset X\) disjoint from \(f^{-1}(E)\), where \(E=J\) or \(R\), the integer equality
\[
 \operatorname{lk}_Q(f_*D,E)=\operatorname{lk}_X(D,f^*E)
\]
is the ordinary linking pullback formula with this weighted transverse pullback. For completeness, choose a bounding 2-chain for \(D\) in the actual integral homology sphere \(X\), transverse to the preimage curves. Its pushforward is a bounding chain for \(f_*D\). A small disc normal to a ramification circle maps with local oriented intersection multiplicity two, and at each nonramified preimage the multiplicity is one; thus the intersection of the pushforward chain with \(E\) is precisely the weighted intersection of the original chain. This also follows by pulling back the integral local normal Thom class in each actual tube. In this argument the chain may be perturbed rel boundary and computed locally; no global lifting of an arbitrary disk is required.

Apply these identities first with \(D=B_1\):
\[
 2\operatorname{lk}_Q(A_{\rm s},J)=2a,\qquad
 2\operatorname{lk}_Q(A_{\rm s},R)=2b.
\]
Then with \(D=B_2\):
\[
 \operatorname{lk}_Q(A_{\rm p},J)=2b,\qquad
 \operatorname{lk}_Q(A_{\rm p},R)=a+b.
\]
These are the displayed actual matrices, with all weighted equalities taken in the genuine supplied manifolds.

## 2. Actual finite index and contact obstruction

The integral first homology of each old branch complement is free on its respective meridians (the actual ambient manifold is an integral homology sphere), with coordinates exactly the integer linking with its ordered old branch circles. The axis classes are the rows of \(L_X,L_Q\). The eigenvalues of \(L_X\) are \(n=a+2b\) on the all-ones line and \(a-b\) on its rank-two rational complement. Direct expansion gives \(\det L_Q=a(a+b)-2b^2=(a-b)(a+2b)\). Because \(n\) is prime greater than three, \(a=b\) would force \(n=3a\), impossible. Both determinants are therefore nonzero. The genuine classes are rationally linearly independent and their integral spans have the asserted indices, by the determinant of the actual homology-coordinate matrices. The nonbounding conclusion follows by applying these classes in the appropriate old branch complement. In particular an actual oriented annulus disjoint from the old branch set joining the two simple-layer axes would give a nonzero signed boundary combination there, which is impossible. A disk disjoint from the old branch set would likewise contradict the nonzero class of its boundary. This does not forbid actual annuli or disks that cross old branch circles.

For any oriented embedded disk in \(Q\) with boundary \(A_{\rm s}\), transverse to \(J,R\), the actual contact count is at least \(|a|+|b|\), since the signed intersection numbers with those two circles are \(a,b\). Since \(n=|a+2b|\le |a|+2|b|\) and \(a\) is an odd nonzero integer, we have \(2(|a|+|b|)\ge n+1\). For \(A_{\rm p}\) the count is at least \(2|b|+|a+b|\ge |a+2b|=n\): use \(a+b=n-b\) and the triangle inequality. For any oriented disk with boundary \(J\), interchange the link pairing (integer linking of disjoint oriented circles in an oriented homology sphere is symmetric): the count with \(A_{\rm s},A_{\rm p}\) is at least \(|a|+2|b|\ge n\). For a disk with boundary \(R\) it is at least \(|b|+|a+b|\ge n\). Any transverse disk contact is an actual geometric intersection, independent of its sign. These inequalities apply equally if an original ramified circle was made an unknot by a source-retaining representation theorem before choosing the carried braid axis; they do not assert that it bounds a disk in any branch complement.

## 3. Actual reciprocal surgery drift in the zero-link row

Now additionally assume the actual regular axis linking \(\ell\) is zero, achievable by the actual R624 paired Markov construction. By the R624 exact Laplacian longitude theorem, the actual regular page boundary slopes and both simple-layer page boundary slopes are the actual preferred longitudes, and all the axes within each layer are algebraically split. The genuine symmetric reciprocal slope with upper regular coordinates \(\mu_i+q\lambda_i\), \(q\in\mathbb Z\), gives actual reciprocal cap slopes \(\mu_{\rm s}+2q\lambda_{\rm s}\) and \(\mu_{\rm p}+q\lambda_{\rm p}\) in \(Q\), with no new branch along the axis. Both resulting regular and simple-layer recipients are integral homology spheres. Their carried old branch circles are the actual unchanged outside circles.

For disjoint oriented outside circles \(D,E\) in an integral homology sphere, filling an algebraically split marked axis link along \(\mu_i+k_i\lambda_i\) changes the integer linking by
\[
 \operatorname{lk}_{\rm new}(D,E)
 =\operatorname{lk}_{\rm old}(D,E)
  -\sum_i k_i\,\operatorname{lk}_{\rm old}(D,A_i)
                      \operatorname{lk}_{\rm old}(E,A_i).
\]
Here the sign convention is the ordinary positively oriented meridian and preferred longitude coefficient convention. One direct proof is to puncture a bounding chain for \(D\) at all its signed axis contacts, so its extra boundary is the negative of the corresponding signed meridians. In each actual new cap the slope \(\mu_i+k_i\lambda_i\) bounds a meridian disk; adding these disks leaves the negative signed multiple of \(\lambda_i\) to be corrected by a Seifert surface for that longitude. Each such surface exists in the actual link exterior since its preferred longitude is null in the genuine first homology (the axis links are algebraically split). The added correction changes intersection with \(E\) by the negative displayed linking product. This argument uses genuine chains in the unchanged exterior and new cap meridian disks, so it remains valid for arbitrary integral homology sphere ambients.

Write \(h=\operatorname{lk}_X(C_i,C_j)\) for any two distinct old regular branch circles; this integer is independent of the pair by the actual orientation-preserving deck symmetry. The same weighted transfer, this time applied to \(D=C_1\) and \(E=R\), gives \(\operatorname{lk}_Q(J,R)=2h\), since \(C_1\) maps longitudinally degree one to \(J\) and \(f^*R=C_2+C_3\). The actual reciprocal cap changes the two old linking numbers by
\[
 h(q)=h-q(2ab+b^2),\qquad
 \operatorname{lk}_{Q(q)}(J,R)=2h-2q\,b(2a+b)=2h(q).
\]
Indeed two distinct regular old branch curves have respective axis-linking rows \((a,b,b)\) and \((b,a,b)\) up to a common permutation, and in the simple layer the two marked coefficients are \(2q,q\). The direct simple formula gives \(2q\,ab+q\,2b(a+b)=2q\,b(2a+b)\), as claimed. The transverse local weights also remain unchanged since these genuine axis caps add no branch there.

Since \(2a+b=2n-3b\), the prime condition \(n>3\) makes \(2a+b\ne0\). Thus if \(b\ne0\), the carried old branch linkings in both layers vary injectively with \(q\). No nonzero \(q\) can give an orientation-preserving equivalence retaining the actual oriented old branch links, even if the old branch orientation is reversed simultaneously (which reverses both old simple-layer circles together). If one allows arbitrary unoriented components, equality of absolute linking permits at most one additional \(q\) for the fixed original absolute linking. The case \(b=0\) is **not excluded**; then \(a=n\), and this drift vanishes, though the preceding finite-index and disk-contact obstructions remain.

The source \(Q(q)\) itself is not classified here. The marked branch-linking obstruction does not exclude an unmarked source homeomorphism, and none of these homology calculations supplies simple connectivity of any nonoriginal reciprocal cap. \(\square\)
