# A genuine homologous bounding pair gives quadratic Casson tests on each homology-sphere twist line

Let \(M_{00}=A\cup_\Sigma B\) be an actual oriented integral homology sphere splitting. Let \(b_1,b_2\) be disjoint essential nonparallel nonseparating curves with the same oriented homology class on the real level; thus their disjoint union is a physical bounding pair. Use both actual level twists to form the marked grid \(M_{mn}\). Suppose the first cuff's true level self-framing is the nonzero integer \(a\). Then every homology-sphere grid parameter lies on the line \(m+n=0\), or on \(m+n=-2/a\) when that is an integer. The Casson invariant is an exact quadratic polynomial along each such integer line, obtained from any three successive true outputs. A line where that polynomial is not identically zero contains at most two simply connected parameter pairs. In particular, if all its allowable line polynomials are nonzero, the actual grid has at most four simply connected pairs (at most two if \(|a|\) does not divide \(2\)). Identically zero lines are not decided here. No diskbusting or far-distance assumption is made, and this does not address arbitrary rank-one framing matrices.

## 1. The genuine rank-one matrix and the two arithmetic lines

For cycles on the actual \(\Sigma\), the pairing \(V(x,y)=\operatorname{lk}(x,y^\uparrow)\), pushing \(y\) in the fixed side of its physical level collar, depends bilinearly only on their integral level homology classes. Indeed a bounding 2-chain in one level is disjoint from the other cycle on the parallel level, in either variable. This calibrates the level self-framings; for disjoint distinct cuffs it computes their genuine mutual linking since the actual push is through a collar missing the other cuff. With the two cuffs oriented to represent the same level class, the entire true framing matrix has every entry \(a\). Choose the common sign of the twist coordinates on the oriented level so that both restore along \(\mu_i+n_i\lambda_i\). The relative sign is the same for the two collars: their positive annular coordinates are set from the common \(\Sigma\) orientation and the same chosen normal half; reversing a knot orientation reverses both basis vectors without changing the slope or a twist direction. This is the marked physical shear of the [actual two-cuff framing theorem, §1](poincare-r03-an-actual-nonsingular-two-cuff-framing-matrix-bounds-the-simply-connected-twist-grid.md).

Thus the actual homology determinant is
\[
                         1+a(m+n).
\]
Vanishing of integral first homology is equivalent to its being \(1\) or \(-1\), exactly the stated lines. No homology equation on the full grid was assumed when invoking the next step.

## 2. The Casson polynomial uses the true Torelli transition

Choose any one allowed line \(m+n=j\) and a true base member \(M_{m_0,n_0}\) on it. The next true element in that line is obtained from its actual gluing by \(h=T_{b_1}T_{b_2}^{-1}\) or the simultaneous inverse, and all \(t\in\mathbb Z\) correspond to the distinct tuples \((m_0+t,n_0-t)\). The two commuting annular supports preserve these very marked curves. This relative mapping class is Torelli: its transvections on integral level homology are equal and opposite because the two cuff classes agree up to sign. Let \(f\) be the actual oriented Heegaard embedding in the chosen base homology sphere. [Morita, Theorem 4.3, PDF p. 20](https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/0720-11.pdf#page=20) applies to every such homology-sphere Heegaard embedding, not just a standard \(S^3\) one. For its Casson difference function it gives
\[
 \lambda_f(h^{t+1})-\lambda_f(h^t)-\lambda_f(h)
                  =2\delta_f(h^t,h).
\]
The pure Johnson-coordinate pairing defining \(\delta_f\) (same source, pp. 18–19 in the PDF) is bilinear on the Johnson homomorphism, so \(\delta_f(h^t,h)=t\delta_f(h,h)\) for every integer, including negative ones. With actual outputs' Casson values \(L_t\), this says exactly
\[
 L_t=L_0+t(L_1-L_0)+\binom{t}{2}(L_2-2L_1+L_0),\qquad t\in\mathbb Z.
\]
The possible inverse orientation of the regluing convention replaces \(h\) by \(h^{-1}\) and is already absorbed by using those three physical outputs. A simply connected member has Casson invariant zero, since there are no irreducible \(\mathrm{SU}(2)\) representations. A polynomial of degree at most two which is not identically zero therefore confines its parameters on this line to at most two integer roots. This is a necessary obstruction only; roots are not closed recognition.
