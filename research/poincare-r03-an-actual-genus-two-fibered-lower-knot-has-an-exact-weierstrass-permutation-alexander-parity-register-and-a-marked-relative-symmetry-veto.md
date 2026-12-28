# An actual genus-two fibered lower knot has an exact Weierstrass-permutation Alexander parity register and a marked relative symmetry veto

**R661 — a necessary closed-to-marked distinction, independent of source recognition.** Let the actual knot \(K\subset S^3\) in the known sphere be fibered with one actual boundary component and fiber genus \(g=2\), and cap its actual boundary by an ordinary disk to form its actual closed page \(F\) of genus two. Write \(\phi\) for the actual return, extended by the disk identity. In the actual closed genus-two symmetric representative of its closed mapping class, let \(\sigma\) be the permutation of the six genuine hyperelliptic fixed marks (the branch points of the actual double quotient sphere). By the classical genus-two Birman–Hilden theorem such a symmetric closed representative exists; its lower six-permutation conjugacy type is determined by the actual closed mapping class. This does **not** identify the chosen actual original cap center with a fixed-point mark for a *relative* symmetric monodromy.

Normalize the actual fibered Alexander polynomial to be monic, \(A(t)=t^4+a t^3+b t^2+a t+1\). Write \(\epsilon=A(1)\in\{1,-1\}\) and \(D=|A(-1)|=\det K\). Then
\[
b=\epsilon-2-2a,\qquad D=|\epsilon-4a|.
\]
The exact closed cycle and parity register is:
\[
\begin{array}{c|c|c|c}
\text{genuine closed cycle type}& A(t)\bmod2 &a\bmod 2 &D\bmod8\\\hline
1+5&t^4+t^3+t^2+t+1&1&3\text{ or }5\\
6\ \text{or}\ 3+3&t^4+t^2+1&0&1\text{ or }7 .
\end{array}
\tag{1}
\]
The first row is exactly the row with a **unique genuine fixed Weierstrass mark** of the closed symmetric mapping class. The other row has no fixed mark. In particular a genuine *relative-boundary hyperelliptic* page as required in the marked genus-two original-source recognition theorem @00:42:46.321011Z must be in the first row. An actual genus-two fibered knot in the second row cannot have that marked page symmetry. The first row is **necessary, not sufficient**, for relative symmetry: even with the closed fixed Weierstrass mark there is still the actual cap-center/pointed lifting condition.

If this actual lower knot admits a connected simple threefold covering (as in the actual fixed-source project), then its genuine monodromy \(\rho:\pi_1(E_K)\to S_3\) is onto. We obtain
\[
\begin{array}{c|c}
\text{closed Weierstrass fixed mark exists}&D\equiv3,21\pmod{24}\\
\text{no closed fixed mark}&D\equiv9,15\pmod{24}.
\end{array}
\tag{2}
\]
Thus the normalized *determinant-three* fibered genus-two row automatically has a unique closed Weierstrass fixed mark, not automatically a relative page symmetry. Its two exact possible monic normalized polynomials are
\[
       t^4+t^3-3t^2+t+1,\qquad
       t^4-t^3-t^2-t+1 .
\tag{3}
\]
These statements require only the supplied actual lower knot and its actual cover when invoked; no claim of normalization to a genus-two fibered lower knot, of occurrence of (3), or of a disk-bounding ramified elevation is made.

## 1. Natural permutation lattice and characteristic polynomial

For the actual closed genus-two page the classical hyperelliptic mapping-class result identifies its whole orientation-preserving closed mapping class group with symmetric mapping classes of the actual genus-two double branched sphere quotient. More precisely, the quotient by the central hyperelliptic involution class is the six-mark sphere mapping class group, and representatives may commute with the genuine hyperelliptic involution. This is the classical Birman–Hilden genus-two theorem: J. S. Birman and H. M. Hilden, *On the mapping class groups of closed surfaces as covering spaces*, Annals of Mathematics Studies 66 (1971), 81–115, [DOI](https://doi.org/10.1515/9781400822492-007), and *On isotopies of homeomorphisms of Riemann surfaces*, Annals of Mathematics 97 (1973), 424–439, [primary publisher](https://annals.math.princeton.edu/1973/97-3/p02), [authors' scan](https://www.math.columbia.edu/~jb/bir-hilden-annals.pdf#page=2). The genus-two specialization and representative statement are also stated explicitly by D. Margalit and R. R. Winarski in [their retrospective theorem exposition, section on genus-two mapping classes](https://celebratio.org/Birman_JS/article/471/). We use only the closed genus-two theorem: no assertion is made about a fixed distinguished mark or relative-boundary centralizer from that theorem. The actual six-permutation class up to conjugacy is well-defined since the symmetric quotient mapping class is determined modulo the deck involution, which acts trivially on the branch points. Equivalently choose the realized commuting representative as in the genuine unmarked closed quotient construction @00:19:31.061556Z.

Here is the exact mod-two permutation calculation on that actual double cover \(\nu:F\to S^2\), with true six-point branch set \(Z\). The natural cellular transfer over a triangulation with branch vertices gives a short exact sequence of mod-two chain complexes
\[
0\longrightarrow C_*(S^2,Z)\xrightarrow{\mathrm{tr}} C_*(F)
   \xrightarrow{\nu_*}C_*(S^2)\longrightarrow0 .
\]
Indeed the ordinary cells have two actual local lifts, with sum equal to the kernel of projection, while branch vertices have one actual lift and no relative transfer generator. At marked vertices the two ordinary boundary contributions cancel over \(\mathbb F_2\). Common subdivisions give naturality under the actual commuting return. Because the genuine map has degree two, the push of \(H_2(F;\mathbb F_2)\) vanishes; combined with \(H_1(S^2;\mathbb F_2)=0\) this yields
\[
H_1(F;\mathbb F_2)\cong H_1(S^2,Z;\mathbb F_2)/
                                  \operatorname{im}\partial[ S^2 ],
\]
where the pair boundary identifies the relative group with the even-weight vectors
\(E=\ker(\sum:\mathbb F_2^Z\to\mathbb F_2)\). The displayed connecting class is the all-marks vector \(\mathbf1\). To verify this in the actual cover, take a genuine spanning tree joining all six actual branch vertices (auxiliary unmarked vertices allowed), slit the sphere along it, and lift one of the two genuine slit disks. The boundary of its fundamental chain on the actual lifted tree is the transfer of a relative tree chain: an edge coefficient is one precisely when the two local slit sides have different sheets. Around a marked branch vertex a small true circle has nontrivial twofold sheet monodromy, so the sum of incident such edge coefficients is one; at an unmarked auxiliary vertex it is zero. Its actual relative boundary is thus all six marked vertices. This proves the natural identification of the actual homology representation
\[
      H_1(F;\mathbb F_2)\cong E/\langle\mathbf1\rangle ,
\tag{4}
\]
equivariant for the actual \(\sigma\). This is also the characteristic-polynomial version of the preceding actual fixed-space theorem @00:21:28.451944Z, but the transfer argument here makes it independent of that theorem's additional bundle conclusions.

For any finite branch permutation with cycle lengths \(n_1,\ldots,n_k\), the characteristic polynomial of its action on \(\mathbb F_2^Z\) is \(\prod_{j=1}^k(t^{n_j}-1)\). The augmentation quotient and the subline \(\langle\mathbf1\rangle\subset E\) each carry identity. Exact filtration (4) therefore gives its actual closed surface characteristic polynomial
\[
 \det(tI-\phi_*|H_1(F;\mathbb F_2))
 =\frac{\prod_{j=1}^{k}(t^{n_j}-1)}{(t-1)^2}.
\tag{5}
\]
This identity is valid over \(\mathbb F_2\), including inseparable polynomials; it is simply characteristic multiplication for invariant subspaces and quotients.

## 2. No fixed mod-two homology and exact six-cycle roster

The actual fibered knot exterior has \(H_1(E_K;\mathbb Z)=\mathbb Z\), with the meridian its time generator. The actual mapping-torus sequence of its original one-boundary page gives \(\operatorname{coker}(I-\phi_*)=0\). Capping one boundary component does not change its first homology or monodromy action. Thus \(I-\phi_*\) on \(H_1(F;\mathbb F_2)\) is invertible, and the polynomial (5) is nonzero at \(1\).

The multiplicity of \(t-1\) in \(t^n-1\) over \(\mathbb F_2\) is precisely \(2^{v_2(n)}\): write \(n=2^e u\), \(u\) odd, use Frobenius, and note \(t^u-1\) has simple root \(1\) because its derivative there is one. Hence the actual cycle roster, with six marks, satisfies
\[
                   \sum_{j=1}^{k}2^{v_2(n_j)}=2 .
\]
It follows that either there is one single cycle of length six (its 2-adic valuation is one), or precisely two odd cycles with total length six. These have unordered lengths \(1+5\) or \(3+3\). The first of these three possibilities having a fixed point is only \(1+5\).

The ordinary fibered-knot Alexander theorem identifies the monic actual integral Alexander polynomial with the characteristic polynomial of its true fiber monodromy on \(H_1\); it is reciprocal because the action preserves the actual integral symplectic intersection form. In particular its mod-two polynomial is (5). Evaluate this explicit formula:
* \(1+5\) gives \((t^5-1)/(t-1)=t^4+t^3+t^2+t+1\).
* \(6\) gives \((t^6-1)/(t-1)^2\); \(3+3\) gives \((t^3-1)^2/(t-1)^2\). In characteristic two both are \((t^2+t+1)^2=t^4+t^2+1\).

Since \(b=\epsilon-2-2a\) is odd, these are precisely the two parities of \(a\). The determinant identity \(A(-1)=\epsilon-4a\) gives the residue column in (1). In a genuine relative-boundary hyperelliptic representation of the actual one-boundary page, the boundary half-turn caps by the actual disk half-turn. Its cap center is a real fixed Weierstrass point, and the actual commuting return fixes it since it is the actual disk identity after capping. Therefore this genuine relative page symmetry implies the fixed-mark row \(1+5\), not either of the other two rows. We have not inferred that the actual cap center is the unique closed fixed mark when the closed row is \(1+5\).

## 3. Actual simple-threefold coloring and determinant arithmetic

If the supplied actual simple connected threefold knot cover exists, its ordinary complement monodromy is transitive and generated by the genuine transposition meridians. It is therefore the full \(S_3\), since a transitive subgroup generated by transpositions in \(S_3\) is \(S_3\). Let \(G=\pi_1(E_K)\) and \(H=\ker(\operatorname{sign}\circ\rho)\). The sign character is the actual ordinary double meridional character. It gives the true double-cover exterior, and restoring the genuine branch solid torus kills the upper primitive meridian represented by the square of a lower meridian. The representation \(\rho|_{H}\) maps onto the actual \(A_3\cong C_3\) and kills that square, so factors through the genuine closed ordinary double branched cover of the actual lower knot. Consequently its first integral homology surjects onto \(C_3\). The classical determinant formula for the actual ordinary knot double branched cover gives the order \(|A(-1)|=D\), odd because \(A(1)=\pm1\). Thus \(3\mid D\). Combining with the two mod-eight rows of (1) gives (2); no reliance on the original irregular source's simple connectivity enters this colorability arithmetic.

If \(D=3\), solve \(\epsilon-4a=\pm3\) with \(\epsilon=\pm1\) and \(a\) integral. The only solutions are \(a=1,\epsilon=1\) and \(a=-1,\epsilon=-1\), yielding (3). Both have \(a\) odd, hence their actual closed symmetric mark permutation is of the unique-fixed-point type if they occur. This establishes the precise finite arithmetic part of the relative-page-symmetry forcing gap. It intentionally leaves the pointed closed-page lift (and its actual original cap-center disk chart) unproved.
