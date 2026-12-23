# An actual cyclic cap gives an exact opposite trace obstruction

Use the genuine genus-three four-rim winding-one chart with original trivial group. Suppose one actual cap has finite nontrivial cyclic group \(C_p\), and let \(A,A'\) be individual determinant-one lifts of the two actual ordered span images in any projectively irreducible representation of the opposite cap into \(\mathrm{PSL}_2(\mathbb C)\). Write
\[
 a=\operatorname{tr}A,\qquad b=\operatorname{tr}A',\qquad z=\operatorname{tr}(AA').
\]
If \(p=2\), the projective image of \(AA'\) cannot have order two. If \(p=3\) and one actual cyclic span is trivial, the projective image of \(AA'\) cannot have order three. If \(p=3\) and both cyclic spans are nontrivial, then necessarily
\[
                         (z+ab)^2\ne(2-a^2-b^2)^2.
\]
More generally the finite exact test below uses the two actual cyclic charges for any \(p\). No recognition of the original filling follows from these necessary conditions.

## 1. The actual ordered relation and an exact trace criterion

By the [actual charge calculation](poincare-r03-global-actual-reciprocal-cap-spans-have-exact-cyclic-charges-and-a-gcd-gate.md), §1, the product \(T\) of the two actual cyclic span elements is a generator of \(C_p\). In this marking their ordered classes have the form \(T^r,T^s\), with \(r+s\equiv1\pmod p\); choose integer lifts with \(r+s=1\). The [actual cap theorem](poincare-r03-global-genus-three-four-rim-core-filling-has-marked-cap-spans-and-a-finite-prime-side.md), §1, says that killing the alternating four-span word \(a_1 T^r a_2 T^s\) in the free product of the marked cap groups gives the trivial group. We keep this genuine order, rotating the start if the cyclic cap was first. In particular this test does not permit independently replacing either actual span by its inverse.

Let \(\lambda\ne\lambda^{-1}\) with \(\lambda^{2p}=1\), so \(Z=\operatorname{diag}(\lambda,\lambda^{-1})\) projects to a permissible nontrivial image of \(T\). Put
\[
  k=\lambda+\lambda^{-1},\qquad
  l=\lambda^{r-s}+\lambda^{s-r},\qquad
  u=\frac{a-\lambda^{-1}b}{\lambda-\lambda^{-1}},\qquad P=u(b-u).
\]
For these chosen signs of \(A,A'\), the exact matrix equation \(AZ^r A'Z^s=I\), after simultaneously changing basis on \(A,A'\), is soluble **if and only if**
\[
                               z=l+(k-l)P.                    \tag{*}
\]
One can regard \(Z\) as conjugated instead, with the same criterion. To pass from a projective identity to an exact identity, either sign of each of the two opposite-cap letters is allowed. No full lift of its representation is required. Changing the lifts of the charges by multiples of \(p\) likewise changes only signs of matrices. The case \(\bar Z=1\) cannot yield a nontrivial projective quotient with this irreducible opposite pair: it would give \(\bar A'=\bar A^{-1}\). Every other projective image of \(T\) is conjugate to the displayed diagonal form because it has finite order dividing \(p\), so this is an exhaustive finite test for extending the given projective opposite-cap representation across the actual marked relation.

To prove the criterion, rewrite the matrix equation as \(A^{-1}=Z^r A'Z^s\) in the \(Z\) basis and use \(A^{-1}=aI-A\). If \(A'_{11}=u\), the two diagonal equations, the two traces, and \(r+s=1\) give
\[
 A'_{22}=b-u,\qquad A_{11}=\lambda^{-1}(b-u),\qquad A_{22}=\lambda u .
\]
They force the displayed value of \(u\), and the two off-diagonal equations give
\[
 A_{12}=-\lambda^{r-s}A'_{12},\qquad
 A_{21}=-\lambda^{s-r}A'_{21}.
\]
Both determinant-one constraints say exactly \(A'_{12}A'_{21}=P-1\). The product trace is \(kP-l(P-1)\), proving necessity. Conversely prescribe \(A'_{12}=1\) and \(A'_{21}=P-1\) together with these four formulas. The resulting model matrices have determinant one, obey the exact matrix equation, and have the three traces \(a,b,z\) when (*) holds. The three traces of a two-generator determinant-one pair determine the free-group character (the Fricke trace identities, as used in [Chinyere–Howie, Theorem 5.1 proof, physical p. 10](https://pure.hw.ac.uk/ws/portalfiles/portal/10483395/Nontriviality.pdf#page=10)). Since the actual lifted pair is irreducible, [Culler–Shalen, Proposition 1.5.2, printed p. 121](https://marc-culler.info/static/home/papers/CharacterVarieties.pdf#page=13) makes the model pair conjugate to it. This handles repeated eigenvalues of either opposite-cap matrix as well. In particular if \(P=1\), the model pair would be upper triangular, so (*) cannot hold for the required irreducible pair. No division by \(P-1\) is used.

Under the actual original trivial-group assumption, (*) is therefore forbidden for every one of the displayed \(\lambda\) and both choices of sign for each opposite-cap lift. Indeed the model realizes the original opposite-cap representation up to conjugation, the cyclic-cap representation is genuine projectively, and together they give a nontrivial representation of the forbidden trivial quotient.

## 2. Orders two and three in the actual cyclic cap

If \(p=2\), take \(\lambda=i\), so \(k=l=0\) because \(r+s=1\) makes \(r-s\) odd. Condition (*) is \(z=0\); a determinant-one matrix with trace zero projects to an element of exact order two. Thus this product image cannot have order two in any actual opposite irreducible representation.

For \(p=3\), take \(\lambda\) a primitive cube root, so \(k=-1\). Up to changing the two lift signs and conjugating the torus, this already checks every nontrivial cyclic projective image. If one true span is trivial then \(r-s\equiv\pm1\pmod3\), giving \(l=-1=k\). Condition (*) is \(z=-1\), equivalent after a lift sign adjustment to projective order three of the actual opposite product. If both true spans are nontrivial, then \(r\equiv s\equiv2\pmod3\), giving \(l=2\) and \(3P=a^2+b^2+ab\) by the formula for \(u\). Condition (*) is now \(z+ab=2-a^2-b^2\). A sign change on either actual lift reverses both \(z\) and \(ab\) and fixes the right side. Thus the forbidden test is precisely the stated squared equality, allowing also a zero on either side. These are exclusions on the actual cap markings only.
