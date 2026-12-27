# The actual pure ramified lift kernel surjects onto all independent good odd-prime-power projective residue groups

**R640 — dependent refinement of the actual odd-prime orbit theorem.** Retain the genuine supplied transitive four-contact lower/upper ball chart of a simple-threefold knot projection, its actual pure liftable group \(L\), genuine ramified and singleton virtual homomorphisms \(\Phi,\Psi\), actual kernel \(N=\ker\Phi\), and actual singleton meridian \(\beta\) on the four-marked pillowcase. Use the exact [mod-four and independent odd-prime residue theorem](poincare-r03-actual-pure-ramified-tangle-preserving-singleton-meridians-have-an-exact-mod-four-obstruction-and-all-independent-good-odd-prime-residue-orbits.md), @14:19:47.239514Z. In particular its actual image \(\Psi(N)\) surjects to \(\operatorname{PSL}_2(\mathbb F_p)\) for every prime \(p\ge5\), lies in the projective \(\Gamma(4)\), and its mod-three image is the actual cyclic stabilizer of the one forbidden genuine residue line \(s_*\).

For every prime \(p\ge5\) and every integer \(e\ge1\) there is the exact actual image identity
\[
 \boxed{\quad\operatorname{red}_{p^e}(\Psi(N))
        =G_{p,e}:=\operatorname{SL}_2(\mathbb Z/p^e\mathbb Z)/\{\pm I\}.\quad}
\tag{1}
\]
For any finite list of **distinct** such primes, independently choosing their respective positive exponents, the actual joint image is the product of the full indicated groups. One may independently add the actual mod-three cyclic factor of the prime-level theorem. This assertion concerns the product of these **local projective groups**, with their respective local signs; it does not identify the reduction modulo a composite with only a single global sign quotient.

As a consequence, at each of the prescribed good prime powers the actual unoriented primitive recipient meridian vector, reduced modulo \(p^e\) and taken up to the two signs, can be prescribed arbitrarily, simultaneously across the chosen primes. This is stronger than prescribing a projective line of primitive vectors modulo the given power. At prime three if specified, the condition is just that its residue line is not the actual \(s_*\). Every such tuple is realized by ONE genuine pure ramified-mark-kernel replacement in this supplied actual lower ball, retaining the true source and ramified knot by its genuine physical extension. All resulting integral meridian vectors still satisfy the exact actual congruence \(v'\equiv\pm v_\beta\pmod4\). No arbitrary integral slope realization, mod-nine image, geometric winding/contact reduction, or density in a topology of actual embedded curves is asserted.

## 1. Elementary lifting lemma for the projective groups

Fix an arbitrary prime \(p\ge5\) and exponent \(e\ge1\). Put \(R_e=\mathbb Z/p^e\mathbb Z\) and \(G_e=\operatorname{SL}_2(R_e)/\{\pm I\}\). A subgroup \(H_e\subset G_e\) surjecting onto \(\operatorname{PSL}_2(\mathbb F_p)=G_1\) must be the whole \(G_e\). We give a direct proof so that no strong approximation or lifting theorem with additional hypotheses is used.

The reduction maps of the determinant-one groups between successive powers are onto. For one elementary verification, over the genuine local ring \(R_e\) a determinant-one matrix has a unit in its first column. If necessary apply the elementary row-swap matrix to put such a unit in the first row. Then elementary upper and lower operations reduce the matrix to a diagonal unit matrix. The latter is itself a product of elementary matrices: for a unit \(a\),
\[
 W(a)=\begin{pmatrix}1&a\\0&1\end{pmatrix}
       \begin{pmatrix}1&0\\-a^{-1}&1\end{pmatrix}
       \begin{pmatrix}1&a\\0&1\end{pmatrix}
      =\begin{pmatrix}0&a\\-a^{-1}&0\end{pmatrix},
 \qquad W(a)W(-1)=\operatorname{diag}(a,a^{-1}).
\]
Thus the ordinary elementary matrices generate \(\operatorname{SL}_2(R_e)\), and their parameters lift to every larger ring. The same surjectivity follows for the local projective quotients.

For \(1\le r<e\), the successive kernel level \(K_r/K_{r+1}\), where \(K_r=\ker(G_e\to G_r)\), is the additive group \(\mathfrak{sl}_2(\mathbb F_p)\). Indeed an element of the kernel can be represented by a true determinant-one matrix
\[
                             I+p^r X \pmod {p^{r+1}},
\]
choosing its **unique local sign** congruent to identity modulo \(p^r\). That sign is unambiguous because \(p\) is odd. The determinant equation gives \(\operatorname{tr}(X)=0\) modulo \(p\). Multiplication at that level adds the matrices \(X\), and every such trace-zero matrix appears in the level quotient, since it gives a genuine determinant-one element modulo \(p^{r+1}\) and the above reduction maps are onto. The actual conjugation action on the level quotient is the adjoint action of the reduction of the conjugating element modulo \(p\); changing its representative by \(-I\) has no effect.

Choose in the subgroup \(H_e\) a projective lift \(h\) of the usual nonidentity unipotent
\[
                 U=I+E,\qquad E=\begin{pmatrix}0&1\\0&0\end{pmatrix}
\tag{2}
\]
in \(G_1\). A true representative of \(h\) in \(\operatorname{SL}_2(R_e)\) may be chosen with that indicated positive sign modulo \(p\). For \(e\ge2\) write its reduction modulo \(p^2\) as \(U(I+pX)\), with \(X\) some matrix (its trace is zero modulo \(p\), though this is not needed in the following computation). Multiplying the \(p\) factors and commuting the terms which are identity modulo \(p\) gives, modulo \(p^2\),
\[
      (U(I+pX))^p
        =U^p\left(I+p\sum_{j=0}^{p-1} U^{-j}XU^j\right).
\]
This is the ordinary expansion to first order in \(p\); all products of two terms with coefficient \(p\) vanish modulo \(p^2\). Since \(E^2=0\),
\[
      U^{-j}XU^{j}=X+j(XE-EX)-j^2EXE .
\]
For a prime \(p\ge5\) the sums of \(1,j,j^2\) over \(j=0,\ldots,p-1\) all vanish modulo \(p\). Hence the displayed sum vanishes modulo \(p\), proving the genuine power identity
\[
                            h^p\equiv I+pE\pmod {p^2}.
\tag{3}
\]
Here the sign of the representative is the one already chosen at (2); its actual projective class likewise has the indicated uniquely normalized sign near identity. In particular this is a nonzero kernel level vector, not a statement that an arbitrary finite lift of a unipotent has order \(p\).

For each \(1\le r<e\), successive genuine \(p\)-powers of that chosen representative give
\[
                        h^{p^r}\equiv I+p^rE\pmod {p^{r+1}} .
\tag{4}
\]
The induction is ordinary: if a representative at level \(r\) is \(I+p^rY\) with \(Y\equiv E\pmod p\), raising it to the \(p\)-th power gives \(I+p^{r+1}Y\) modulo \(p^{r+2}\). For every intermediate binomial term of exponent \(k\), \(2\le k<p\), its coefficient is divisible by \(p\) and its matrix entries divisible by \(p^{rk}\), hence by \(p^{r+2}\). The final term has divisibility \(p^{rp}\), at least \(p^{r+2}\) here. This proves (4) up to the available exponent. The representative near identity exists with its indicated actual sign at each level because all these powers have reduction identity modulo \(p\). When \(e=1\) no lifting calculation is needed.

The genuine subgroup \(H_e\cap K_r\) maps to an additive subgroup of \(\mathfrak{sl}_2(\mathbb F_p)\), invariant under conjugation by the whole mod-\(p\) group because \(H_e\) surjects there. By (4) it contains the real nonzero level vector \(E\). The conjugates of \(E\) under those actual mod-\(p\) determinant-one matrices span all of \(\mathfrak{sl}_2(\mathbb F_p)\): let
\[
      F=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad
      Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
\]
Conjugation by \(\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\) gives \(-F\), and by \(I+F\) gives \(E-Z-F\). Thus their additive subgroup contains \(E,F,Z\), which form a vector-space basis. Since the field here is the prime field, an additive subgroup containing these vectors contains all their scalar multiples as well. This proves the full genuine level image without invoking a separate irreducibility result. For every \(r\) the corresponding quotient of the actual subgroup filtration therefore has order \(p^3\). Together with its full initial image \(G_1\), and the terminal trivial kernel, this shows
\[
                          |H_e|=|G_1|p^{3(e-1)}=|G_e|.
\]
Thus \(H_e=G_e\), proving the claimed elementary lifting lemma.

## 2. Actual kernel images and independent products

Apply §1 to
\[
                            H_e=\operatorname{red}_{p^e}(\Psi(N)).
\]
Its reduction onto \(G_1\) is the actual full image from the established prime-level theorem, so the lemma proves (1) for the genuine same actual subgroup. This did not change the physical markings or substitute another abstract subgroup projecting modulo \(p\).

To obtain the claimed joint images, first record the exact relevant group properties of these projective local groups. Each \(G_{p,e}\) with \(p\ge5\) is perfect. Indeed in its determinant-one matrix group, take the genuine diagonal unit matrix \(D=\operatorname{diag}(2,1/2)\). Its commutator with an upper elementary matrix of parameter \(y\) gives the upper elementary matrix of parameter \((2^2-1)y=3y\); its commutator with a lower one similarly has parameter \((2^{-2}-1)y\). Both multipliers are units in \(R_e\) because \(p\ge5\). Thus all the elementary matrices are genuine commutators, and they generate as proved in §1. The determinant-one group and hence its projective quotient are perfect.

The real kernel of \(G_{p,e}\to G_{p,1}\) is a finite \(p\)-group by the explicit additive filtration just proved. Every nontrivial simple quotient \(S\) of \(G_{p,e}\) must kill this kernel: its image in the simple quotient is normal, and if nontrivial would be the whole quotient, which would then be a finite simple \(p\)-group, necessarily cyclic of order \(p\). That is impossible for a quotient of a perfect group. Thus every nontrivial simple quotient factors through \(G_{p,1}=\operatorname{PSL}_2(\mathbb F_p)\), itself nonabelian simple by the classical prime-level theorem. The only possible nontrivial simple quotient is therefore that very group.

For different primes \(p\ge5\), the corresponding prime-level simple groups have different orders and are nonisomorphic. Hence none of the actual groups \(G_{p,e}\) for distinct primes have a common nontrivial quotient: such a finite quotient, if nontrivial, would in turn have a nontrivial simple quotient, common to both. The same excludes a common nontrivial quotient with the actual optional cyclic order-three factor, since each good prime-power group is perfect. A finite product of already listed factors also has no nontrivial common quotient with a newly added factor at a different prime. Indeed any simple quotient of the product must be a quotient of at least one factor (the factor images are normal and generate the simple image, so at least one nontrivial factor image must be the whole simple group). Thus the same simple-quotient separation applies even to the larger products.

Now take the actual joint reduction of the same genuine \(\Psi(N)\) to the listed local projective factors and optional mod-three factor. It projects surjectively to each one, by (1) and the exact prime-level theorem. Inductively apply the elementary Goursat argument: a subdirect subgroup of two finite groups has a shared quotient of the two factors, with fibers over the actual graph of the quotient isomorphism (use the kernels of the two projections within the subgroup). Since the above factors or the relevant product with a new factor have no common nontrivial quotient, at each step the subdirect subgroup must be the entire product. Starting with one factor and inducting proves the exact joint image. This is an actual statement about the reductions of one genuine relative pure lift kernel, notwithstanding that each local sign quotient is taken separately.

## 3. Actual residue-vector orbit interpretation

At every good prime power a primitive residue vector in \(R_e^2\) means an actual vector with at least one unit coordinate. The determinant-one group is transitive on such vectors: complete any such vector to a determinant-one ordered pair by the elementary Bezout equation over \(R_e\) (one coordinate is invertible), and compare the resulting bases. Hence its projective quotient acts transitively on the primitive residue vectors taken up to the two signs; this is finer than identifying all nonzero unit multiples of the primitive vector. The actual original primitive integral meridian vector reduces to such a vector at every prime power. Prescribe any desired unoriented primitive residue vector at each listed good prime power and, if wanted, an actual allowed residue line at three. For the good prime-power factors choose group elements taking the actual reduced meridian to those desired residue classes; at three use the exact cyclic complement orbit from the prime-level theorem. Joint surjectivity of the actual subgroup gives one actual \(g\in N\) with these actions. Its genuine physical pure lower replacement retains the actual ramified knot and source by the lift extension, and the singleton meridian image has precisely those reduced vector classes. As a genuine kernel meridian it also retains the mod-four integral sign congruence from the prime-level theorem. This completes the necessary and sufficient **finite local residue** register stated above.

The argument is intentionally restricted to good odd prime powers \(p\ge5\), with the separate known factor modulo three. The power-lift summation and simple quotient arguments used here do not establish analogous arbitrary-power images at two or at three. Nor does a prescribed finite residue tuple choose an integral lift of controlled size, an isotopy representative of a global knot, or a crossing change lowering actual geometric wrapping. \(\square\)
