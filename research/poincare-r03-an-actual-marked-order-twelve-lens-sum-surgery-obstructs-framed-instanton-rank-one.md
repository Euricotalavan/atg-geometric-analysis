# An actual marked order-twelve lens-sum surgery obstructs framed instanton rank one

Let \(K\) be an actual knot in an oriented integral homology sphere \(Y\). Supply its genuine preferred \(\pm12q\) integer filling as a marked connected sum
\[
 X=Y_{\pm12q}(K)=L_{12}\#L_q,\qquad q>0,\quad q\equiv\pm1\pmod{12}.
\]
Here \(L_{12}\) is identified by an actual homeomorphism with one of the known-sphere \(\pm12\) surgeries on the unknot, and \(L_q\) is a genuine lens space of order \(q\), using \(S^3\) if \(q=1\). The actual surgery-dual class projects to \(\pm5\) times the actual reference unknot meridian generator in \(H_1(L_{12})\). No mark on the other lens factor is needed.

Then \(\dim_{\mathbb C} I^\#(Y)>1\). In particular \(\pi_1(Y)\) has a nontrivial \(SU(2)\) representation. This is a conditional marked filling obstruction; it does not recognize arbitrary lens surgery recipients or exclude all finite groups.

## 1. The actual mixed characters give an integral polynomial divisor

Put \(p=12\) and suppose for contradiction that \(Y\) has framed rank one. An actual lens space has framed rank its homological order by the [Scaduto, Pinzón-Caicedo, and Lidman calculation discussion, physical p. 2](https://www.math.miami.edu/~cscaduto/papers/framedlspace.pdf#page=2). The actual framed connected-sum rank is the product by [Baldwin--Sivek, *Instanton L-spaces and splicing*, Lemma 4.1 and Corollary 4.2, printed pp. 12--13](https://arxiv.org/pdf/2103.08087#page=12): apply Lemma 4.1 to the two once-punctured factors with their genuine equatorial sutures. Their sum is the twice-punctured actual sum, and the right side uses the once- and twice-punctured factors. Apply Corollary 4.2 with one extra puncture and cancel the factor two, using \(I^\#(Z)\simeq SHI(Z(1))\) for the respective closed \(Z\). Thus the actual filled framed rank is \(pq\), and the [actual arbitrary-ambient integral Li--Ye theorem](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) applies. The actual normalized symmetric Alexander polynomial \(D\) has alternating nonzero coefficients in \(\{1,-1\}\), with both ends \(+1\), and span at most \(pq\), since \(pq\) is even and \(2\deg D-1\le pq\). For \(q=1\) the [actual marked order-twelve torsion comparison](poincare-r03-an-actual-lens-order-twelve-filling-with-core-five-forces-a-constant-three-alexander-residue.md) already makes the constant coefficient \(3\), contradicting these bounds.

Assume \(q>1\), and write \(E\) for the actual knot exterior and \(\mu\) for its true meridian. In this integer filling the actual image of \(\mu\) is the inverse surgery core up to sign and generates \(H_1(X)\). For each \(pq\)-th root \(\zeta\), label the actual character by \(\mu\mapsto\zeta\). Since \(p,q\) are coprime, such a character restricts nontrivially on both genuine lens summands exactly when \(\zeta^p\ne1\) and \(\zeta^q\ne1\). In that case the actual rejoining sphere has \(H_0(S^2;\mathbb C)=\mathbb C\) and both punctured lens pieces have \(H_0(-;\mathbb C_\zeta)=0\), since the restricted characters are nontrivial. The actual Mayer--Vietoris boundary therefore surjects \(H_1(X;\mathbb C_\zeta)\) onto \(\mathbb C\). The true filling solid torus and its boundary are acyclic for these coefficients, since the old meridian already has nontrivial value on the boundary and represents the filling core up to sign. Thus \(H_1(E;\mathbb C_\zeta)\ne0\). This is equivalent to \(D(\zeta)=0\): specialize the integral cyclic-cover presentation over \(\mathbb C[t,t^{-1}]\), where \(H_0\) is killed by \(t-1\), so it contributes no \(\operatorname{Tor}\) at \(\zeta\ne1\) and the nonvanishing is exactly that of a specialized Alexander summand.

The monic polynomial
\[
 T(t)=\frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)}
\]
has exactly these mixed roots, each simple. The denominator cancels precisely the pure \(p\)- and \(q\)-roots, with the extra \(1-t\) canceling the double root at one. Equivalently \(T\) is the product of the corresponding integral cyclotomic factors. Thus \(T\) divides the polynomial \(D_+(t)\) obtained from \(D\) by shifting its lowest exponent to zero; monic division gives the integral quotient \(B_+=D_+/T\). The degree of \(T\) is \((p-1)(q-1)\), it has constant one and \(T(1)=1\). It is reciprocal of even degree, as \(q\) is odd, and \(B_+\) is reciprocal of even degree by division. Its symmetric representative \(B\) is obtained by shifting the lowest degree to minus half its degree, so \(B(1)=1\).

## 2. The actual pure characters retain the order-twelve residue

Let \(\zeta\ne1\) with \(\zeta^{12}=1\). The actual character on \(X\) is trivial on \(L_q\) and nontrivial on \(L_{12}\). In absolute value its torsion is **\(q\)** times the torsion on \(L_{12}\). To verify the normalization, use the genuine one-cell-per-dimension handle CW structure of each lens space, given by its two solid tori. Puncturing an open top cell leaves its two-skeleton with the outer sphere attaching by that original top attaching map. The actual sphere sum has the wedge of these two-skeleta and one three-cell whose attaching map joins the old two attaching maps with opposite collar orientations: retain the boundary sphere product with a single zero-cell and a single two-cell on the sphere. Its zero-cell product is the basing interval, which contracts to a point; the remaining open two-cell product is the new three-cell. The two top boundary components in the based twisted chain complex are consequently the respective original top boundaries, up to signs and unit character factors. For the second summand the character is trivial, so its component is zero: that integral lens CW structure has \(\partial_3=0\) by orientability and \(H_3=\mathbb Z\). Its one- and two-cells then form the direct extra based chain
\[
                         0\longrightarrow\mathbb C
             \mathrel{\mathop{\longrightarrow}^{q}}\mathbb C
                              \longrightarrow0
\]
in degrees two and one, with possible orientation sign, since the old attaching row in that lens is \(q\). The other based chain is its actual acyclic first lens complex, up to the allowed unit changes. In the usual convention in which degrees one-to-zero and three-to-two contribute reciprocal factors, the two-to-one differential contributes \(q\): explicitly its image basis lies in degree one, with exponent \((-1)^{1+1}=+1\). This is also the convention giving the usual reciprocal two-term denominator in the knot-surgery torsion. All sphere-basing path changes have modulus one.

The same actual character on the reference unknot meridian has value \(\zeta^{\pm5}\), since the old \(\mu\) has dual class up to sign and \(5^{-1}=5\bmod12\). Use the [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2, printed p. 79](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) on the actual integer surgery and the real unknot reference. The two unit-denominator markings give
\[
                    |D(\zeta)|=q
                           \left|\frac{\zeta-1}{\zeta^5-1}\right|^2 .
\]
Moreover \(|T(\zeta)|=q\): the factor \((1-t^{pq})/(1-t^p)\) evaluates to \(q\), while \(|1-\zeta|=|1-\zeta^q|\) by \(q\equiv\pm1\bmod12\). Thus the actual symmetric integral \(B\) satisfies
\[
                    |B(\zeta)|=\left|\frac{\zeta-1}{\zeta^5-1}\right|^2 .
\]
Section 2 of the [order-twelve residue proof](poincare-r03-an-actual-lens-order-twelve-filling-with-core-five-forces-a-constant-three-alexander-residue.md#2-integrality-and-the-true-half-turn-residue-force-all-signs) is an integral statement about **any** symmetric Laurent polynomial with \(B(1)=1\) and these absolute values. In particular the cyclic coefficient of \(B\) in residue zero modulo twelve is \(3\). The same parity of its residue-six coefficient holds for this quotient because its exponents \(6\bmod12\) occur in opposite pairs, even though the quotient is not claimed to represent a knot.

## 3. Actual alternation contradicts every large cyclic residue

Write \(D_+(t)/(1-t)=\sum_{n\ge0}a_n t^n\), setting \(a_n=0\) for \(n<0\). Alternating nonzero coefficients beginning with \(+1\) give \(a_n\in\{0,1\}\) for every integer \(n\). Because \(\deg D_+\le pq\), the degree of \(B_+\) is at most \(p+q-1<pq\). The quotient identity gives, for \(0\le n<pq\),
\[
   [t^n]B_+=a_n-a_{n-p}-a_{n-q}+a_{n-p-q}.
\]
This follows by multiplying by \((1-t^p)(1-t^q)\) and expanding \(1/(1-t^{pq})\), whose higher terms cannot contribute in this range. For each residue \(0\le i<p\), sum over the \(q\) indices \(i+\ell p\), \(0\le\ell<q\). All coefficients in that residue are included, and the sum telescopes to
\[
              a_{\,i+(q-1)p}-a_{\,i+(q-1)p-q}\in\{-1,0,1\}.
\]
The centering monomial merely permutes the \(p\) residues, so **every** residue of \(B\) has magnitude at most one, contradicting the forced residue \(3\). This excludes framed rank one.

Finally the actual integral homology sphere has nontrivial \(SU(2)\) representation: [Baldwin--Sivek, *Instanton L-spaces and splicing*, printed p. 1 and the proof of Corollary 1.2, printed p. 12](https://arxiv.org/pdf/2103.08087#page=12), explicitly gives nontrivial representation when the framed rank is not one, via Scaduto's identification with reduced instanton homology. In an integral homology sphere every reducible \(SU(2)\) representation is trivial. No geometrization or recognition of the original is used by that implication.