# The actual marked lens-sum torsion bound only needs a rank-minimal rational homology sphere on the other side

**R555, an extension to a genuine non-lens complementary summand.** Let \(Y\) be an oriented integral homology three-sphere of framed instanton rank one, \(K\subset Y\) a genuine knot, and suppose a genuine preferred integer surgery is supplied as
\[
             Z=Y_{\epsilon pq}(K)=L\#N,\quad \epsilon=\pm1,
             \quad p\ge2,\quad q\ge1,\quad (p,q)=1 .
\]
Here \(L\) is a genuine lens summand of homology order \(p\), supplied with its actual comparison to the oriented standard unknot model \(S^3_{p/r}(U)\), \(r\) a signed unit modulo \(p\). The actual other closed summand \(N\) is any oriented rational homology sphere with \(|H_1(N;\mathbb Z)|=q\) and **framed instanton rank \(q\)**. This rank hypothesis is supplied, not inferred from the rational homology or cyclic group. It holds in particular for any actual connected sum of genuine lens spaces of combined order \(q\), by actual connected-sum rank multiplicativity. Cyclic homology of the true integer recipient also forces \(H_1(N)\cong C_q\).

Let \(k\) be the projected class in the \(L\) summand of the actual surgery dual, expressed in the actual reference unknot meridional generator, up to orientation of the class. Necessarily \(k\) is a unit modulo \(p\). Then the necessary scalar and combined torsion inequalities of the [marked two-lens-sum norm theorem](poincare-r03-an-actual-marked-lens-sum-filling-over-rank-one-has-an-explicit-peripheral-torsion-norm-bound.md) hold unchanged, for every such real \(N\). In particular
\[
 \left|\frac{(\zeta-1)(\zeta^q-1)}
               {(\zeta^{\bar k}-1)(\zeta^{\bar k\bar r}-1)}\right|
 \le
 \begin{cases}
 p,&p\text{ odd},\\
 p-1,&p\text{ even and }q>1,\\
 p+1,&p\text{ even and }q=1
 \end{cases}
\]
for each nontrivial \(p\)-th root \(\zeta\), with \(\bar k,\bar r\) the respective inverses modulo \(p\). If \(q>1\) or \(p\) is odd, the sum of the squares of the left side over all the nontrivial roots, plus \(1\), is at most \(p\) times the displayed bound.

In the special genuine **order-twelve** case, if the real first lens is one of the known \(\pm12\) unknot models and its real projected dual class is \(\pm5\) times the named reference generator, there is no such rank-one original: no restriction on the topological type of \(N\) other than its stated actual rank and homology is needed. Thus any actual such supplied marked surgery from an integral homology sphere with these recipient pieces forces a nontrivial \(SU(2)\) representation of the original.

## 1. A true rational-homology-sphere summand with trivial character contributes its exact order

The actual filled rank is \(pq\) by genuine framed connected-sum rank multiplicativity. As in the earlier norm theorem, [Baldwin--Sivek Corollary 4.7](https://arxiv.org/pdf/2004.08699#page=26) gives the rank \(p\) of the genuine lens. For the Künneth step, [Baldwin--Sivek, *Instanton L-spaces and splicing*, Lemma 4.1 and Corollary 4.2, physical p.12](https://arxiv.org/pdf/2103.08087#page=12) are applied to the real equatorially sutured once-punctured summands; these are balanced. Their sum has two punctures. The corollary with one added puncture contributes a factor two to both the second input and the output of the lemma, and these cancel, giving the ordinary framed product. This applies to the supplied \(N\), regardless of whether it is a lens, and iterates for a genuine multiple lens sum. Therefore the [actual arbitrary-ambient integral rank-one surgery theorem](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) gives alternating nonzero normalized Alexander coefficients of magnitude one and the sharp degree bound.

Write \(D_+=t^d D\) for the ordinary version of the actual normalized symmetric Alexander polynomial. The pure and mixed characters of the real cyclic filled homology have the same meanings as in the previous theorem, because \(H_1(Z)=C_{pq}=H_1(L)\oplus H_1(N)\). In particular for a \(pq\)-th root \(\xi\) with \(\xi^p\ne1,\xi^q\ne1\), the actual local systems are nontrivial on both punctured summands. Their \(H_0\)'s vanish, while \(H_0\) on the true summing sphere is \(\mathbb C\), so local-system Mayer--Vietoris makes the actual \(H_1(Z;\mathbb C_\xi)\) nonzero. As in §1 of the earlier norm theorem, the genuine attachment torus and filling solid torus are acyclic for this nontrivial character of an integral surgery. Thus the exterior's local \(H_1\) is nonzero, which yields \(D(\xi)=0\) by its actual Alexander module specialization. Consequently
\[
                  T=\frac{(1-t^{pq})(1-t)}
                               {(1-t^p)(1-t^q)}
\]
divides \(D_+\) integrally for \(q>1\); at \(q=1\) use \(T=1\). Define \(B\) as the centered symmetric Laurent form of \(D_+/T\), with augmentation one. This divisor argument does not require any topology of \(N\) other than the actual homology and the real summing sphere.

For the pure \(p\)-character \(\mu\mapsto\zeta\ne1\), \(\zeta^p=1\), the actual character on \(N\) is trivial. We check the torsion factor without a lens assumption on \(N\). Choose a genuine handle decomposition of \(N\) from a Heegaard splitting, with one 0-handle, \(b\) one-handles, \(b\) two-handles and one 3-handle. Its ordinary cellular chain complex has one 0 and one 3 cell, \(\partial_1=\partial_3=0\) (the first because there is one 0-cell and the last because of ordinary orientability and \(H_3=\mathbb Z\)), and an integral square matrix \(A=\partial_2\). The finite first homology has order \(q\), so \(|\det A|=q\) by the integral presentation (including the empty \(0\times0\) case with determinant one). In the trivial complex local system on \(N\) these same differentials act over \(\mathbb C\).

Use the actual one-cell-per-degree lens CW decomposition of \(L\) and this genuine one-vertex/one-top-cell decomposition of \(N\). Make the actual connected sum by removing a small interior ball in each top cell. After an isotopy of the actual sum balls these are legitimate CW models of the same summing sphere. Each punctured top cell is a sphere collar from the attaching sphere to the new ball boundary. Gluing them gives a cylinder \(S^2\times I\) between the two top attaching maps. Collapse its connecting basing interval, using the CW on \(S^2\) with one vertex and one open 2-cell. The new complex has the wedge of the two 2-skeleta and one actual top cell (the open 2-cell times the open interval); the attaching map on either side of that new cell is the original top attaching map, up to orientation and base path. Thus in the actual pure character the \(\partial_1,\partial_2\) blocks of the \(N\) cells are precisely \(0,A\) without a cross term, while the component of the new top differential in the \(N\) cells is the ordinary \(\partial_3=0\). The lens complex itself is acyclic in the nontrivial character by the usual lens CW differentials (nonzero in degrees 1 and 3 and zero in degree 2, since both reference exponents are units at this root). The entire based twisted chain complex is therefore the actual acyclic lens complex together with one extra acyclic block
\[
                       A:\mathbb C^b\longrightarrow\mathbb C^b
                       \quad \text{in degrees 2 to 1}.
\]
Orientation and lift changes of its cellular bases have determinant of unit absolute value because the character is unitary. In the surgery torsion convention this middle block contributes \(|\det A|=q\): take the images of the degree-2 basis as boundary basis in degree 1, and its lifts in degree 2 are the original basis. In particular the exponent on that determinant is \(+1\), not \(-1\). This proves the exact pure-character comparison, including \(q=1\) for which the complementary block contributes 1 even if \(N\) is not the sphere.

The old meridional generator is the actual surgery dual up to sign, hence the same pure character on the genuine reference lens meridian is \(\zeta^{\pm\bar k}\). The Turaev--Sakai torsion comparison and the value of the actual divisor at \(\zeta\), exactly as in the preceding two-lens theorem, now give
\[
        |D(\zeta)|=
              q\,\frac{|\zeta-1|^2}
                     {|\zeta^{\bar k}-1||\zeta^{\bar k\bar r}-1|},\quad
        |T(\zeta)|=q\,\frac{|1-\zeta|}{|1-\zeta^q|}.
\]
This second equality is also valid when \(q=1,T=1\). Thus the magnitude of \(B(\zeta)\) is exactly the left side of our asserted bound.

## 2. The same actual coefficient bound, and the signed order-twelve consequence

The proof in [the earlier norm theorem, §2](poincare-r03-an-actual-marked-lens-sum-filling-over-rank-one-has-an-explicit-peripheral-torsion-norm-bound.md#2-the-exact-centered-cyclic-coefficient-bounds-including-odd-order) is only a computation with the exact alternating \(D_+\), its sharp span bound, and this divisor \(T\). All three have just been proved for the broader actual \(N\). In particular for \(q>1\) the true ordinary quotient has degree at most \(p+q<pq\); its cyclic coefficient at each residue modulo \(p\) is a telescoped difference of two \(0,1\) cumulative coefficients of \(D_+\), after a harmless centering rotation. For \(q=1\) the earlier actual degree and possible endpoint collisions give precisely the two parity bounds asserted. Thus finite Fourier triangle and Parseval reproduce both of the displayed necessary inequalities without any further geometry of \(N\).

There is also an exact **signed linking constraint** in the present actual surgery. Use oriented reference descriptions on the real summands. The original meridional generator in the true integer \(\epsilon pq\)-filling has self-pairing \(c\epsilon/(pq)\), where \(c=\pm1\) is the common oriented convention, as in the [explicit marked linking-chain computation](poincare-r03-a-supplied-named-heegaard-core-mark-on-an-actual-lens-filling-fixes-the-unknot-denominator-and-recognizes-the-source.md#1-exact-marked-self-linking-pins-the-real-denominator). Multiplying the generator by \(q\) kills its actual \(N\) component and multiplies the self-pairing by \(q^2\), yielding \(c\epsilon q/p\). In the genuine reference lens \(S^3_{p/r}(U)\) the actual reference meridian has self-pairing \(cr/p\) by the same chain formula; the projection of the actual multiplied generator is \(\pm qk\) times this reference meridian. Thus equality of the true self-pairings implies
\[
                             q k^2 r\equiv\epsilon\pmod p.      \tag{1}
\]
There is no contribution from \(N\) since its class here is zero; the linking form is the orthogonal sum across the actual sum sphere.

For the actual \(p=12,r=\pm1,k=\pm5\) case, (1) forces \(q\equiv\pm1\bmod12\), including the possible \(q=1\) orientation case. Choose the genuine root parameter \(\zeta=\exp(2\pi i k/12)\). The two numerator magnitudes are equal because \(q=\pm1\bmod12\); both denominator magnitudes are \(|\exp(2\pi i/12)-1|\). Hence the exact ratio is
\[
                 \frac{\sin^2(5\pi/12)}{\sin^2(\pi/12)}
                        =7+4\sqrt3>13 .
\]
It violates even the weakest asserted bound \(13\). This contradicts the assumed rank one for any such real complementary \(N\), not merely a single lens. Equivalently in the presence of the supplied recipient rank \(pq\) and these actual marks, the integral-homology-sphere original has nonminimal framed rank and therefore a nontrivial \(SU(2)\) representation, by [Baldwin--Sivek, *Instanton L-spaces and splicing*, Introduction, physical p.1](https://arxiv.org/pdf/2103.08087#page=1). No recognition of the original from a general surgery or an unmarked lens decomposition is being asserted.