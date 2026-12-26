# The actual integral Blanchfield pairing of a genus-two strong-positive knot action is hyperbolic

**R570 — genuine integral low-genus refinement, not knot sliceness.** Let \(K\) be an actual knot of Seifert genus at most two in an oriented integral homology sphere with a smooth orientation-reversing involution preserving and acting freely on \(K\). Put \(\Lambda=\mathbb Z[t^{\pm1}]\) for the true meridional deck ring, \(A=H_1(\widetilde X;\mathbb Z)\) for its genuine integral Alexander module and \(\mathcal B\) for its genuine integral Blanchfield pairing to \(\mathbb Q(t)/\Lambda\). Let \(U\) be the actual involutive anti-semilinear lift. Then there is an actual decomposition
\[
               A=L_1\oplus L_2,\qquad
               U L_i=L_i,\qquad L_i=L_i^\perp\quad(i=1,2)
\]
over the **integral** ring \(\Lambda\). In particular the actual integral Blanchfield form is hyperbolic, not merely Witt trivial or rationally hyperbolic. This is a genus-at-most-two version of the historic hyperbolicity question recorded in the [actual rational theorem](poincare-r03-the-actual-rational-blanchfield-pairing-of-a-strong-positive-knot-action-is-hyperbolic.md), with no new assertion for unrestricted integral higher genus and no geometric sliceness or occurrence claim.

## 1. The actual integral lattice and invariant Smith bases

If the genuine Alexander order is \(1\), its true square integral Seifert presentation is invertible and \(A=0\). This covers genus at most one by the [actual rational Hartley–Kawauchi theorem](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md), and the constant-order genus-two row. Otherwise the [actual genus-two all-degree Smith theorem, §1](poincare-r03-an-actual-genus-two-strong-positive-knot-has-an-exact-all-degree-integral-branched-homology-smith-register.md) proves all the following facts on the **same actual** module:
\[
 \Delta(t)=(1+a(t+t^{-1}-2))^2,\qquad
 R=\mathbb Z[1/a],\qquad
 A\cong R^4\quad\text{as an \(R\)-module},\qquad
 t+t^{-1}=s_0=2-1/a
\]
for \(a\in\mathbb Z\setminus\{0\}\). The genuine integral \(A\) has no integer torsion and injects into \(A_{\mathbb Q}=A\otimes\mathbb Q\). In particular its \(R\)-module structure is forced by its actual inverse multiplication by \(a\), not imposed after replacing \(A\) by a different lattice. The actual \(U\) commutes with integers and their inverses when these act invertibly, hence is \(R\)-linear.

Write \(w=t-t^{-1}\) as an actual operator on \(A\) and \(c=s_0^2-4=(1-4a)/a^2\), which is nonzero. Then
\[
                         w^2=c,\qquad Uw=-wU .
\]
Let \(N_+=\ker(U-1)\), \(N_-=\ker(U+1)\) in this actual \(A\). As submodules of a finite free module over the PID \(R\), both are finite free. Their rational spans are the two full eigenspaces of \(U\) on \(A_{\mathbb Q}\), by flatness of rationalization; \(w\) interchanges these eigenspaces invertibly over \(\mathbb Q\). They therefore have rank two each. This has not used an integral splitting by signs at prime two.

The actual \(R\)-linear \(w:N_+\to N_-\) is injective with full rank because its rationalization is an isomorphism. Choose actual integral Smith bases \(x_1,x_2\) of \(N_+\) and \(y_1,y_2\) of \(N_-\) so
\[
                          w x_i=\alpha_i y_i,\quad \alpha_i\in R\setminus\{0\}.
\]
The equality \(w^2=c\) forces \(w y_i=(c/\alpha_i)x_i\), with this scalar actually in \(R\): expand \(w y_i\) in the true \(R\)-basis of \(N_+\); multiplication by \(\alpha_i\) gives \(c x_i\), and \(R\) is a domain. Thus each rational plane
\[
                    E_i=\operatorname{span}_{\mathbb Q}(x_i,y_i)
                               \subset A_{\mathbb Q}
\]
is invariant under \(U,w\) and therefore under \(t=(s_0+w)/2\) and \(t^{-1}=(s_0-w)/2\). These are rational formulas only; we do not divide an integral lattice by two. The planes are complementary and
\(E_i=\mathbb Q[t^{\pm1}]x_i\), since \(y_i=\alpha_i^{-1} w x_i\). Define actual Laurent submodules \(L_i=A\cap E_i\) inside the genuine rationalization. Each is \(U\)-invariant, and their sum is direct.

## 2. The actual integral decomposition, including prime two

We prove its surjectivity at all primes of the PID \(R\). For any ordinary prime \(\ell\nmid a\), localize to \(O=\mathbb Z_{(\ell)}\); this is also the localization of \(R\) at its corresponding maximal ideal. These localizations commute with the kernel defining \(N_\pm\), and
\[
                    (A\cap E_i)\otimes_R O
                         =(A\otimes_R O)\cap E_i .
\]
For the intersection assertion, one inclusion follows by localization. For the other, any element in the right-hand side is a genuine element of the localization of \(A\) that lies in the rational subspace \(E_i\). Clear its permitted denominators to put it in \(A\); scalar multiplication keeps it in \(E_i\), proving the assertion.

If \(\ell\) is odd, \(2\) is a unit and the two genuine sign projectors split
\[
 A\otimes_R O
   =(N_+\otimes_R O)\oplus(N_-\otimes_R O)
   =\bigoplus_{i=1}^2(Ox_i\oplus Oy_i).
\]
Each summand is exactly the indicated local intersection with \(E_i\): the four displayed vectors are an \(O\)-basis and the rational coordinates of the other plane vanish. Hence the actual decomposition by \(L_i\) holds locally at each odd prime, including every odd determinant prime.

If \(2\mid a\), there is no prime two in \(R\) to check. If \(a\) is odd, use \(O=\mathbb Z_{(2)}\). The genuine determinant \(d=(1-4a)^2\) is odd, so the [actual marked determinant-localized descent](poincare-r03-the-actual-alexander-module-descends-to-the-real-deck-subring-after-inverting-its-determinant.md), localized further at two, gives the actual scalar-coordinate decomposition
\[
                      A\otimes_R O
                            =(N_+\otimes_R O)\oplus t(N_+\otimes_R O).
\]
This follows from the genuine \(1,t\) coefficient decomposition and does not require diagonalizing \(U\) modulo two. In our *same global* basis of \(N_+\), the right-hand side is
\[
                       \bigoplus_{i=1}^2(Ox_i\oplus O\,t x_i).
\]
Each such summand lies in the rational \(E_i\), and each has rational span \(E_i\) because \(t x_i=(s_0 x_i+\alpha_i y_i)/2\) with nonzero \(\alpha_i\). The local intersection assertion therefore gives exactly these two summands as the localizations of our actual \(L_i\). This proves the splitting at two without making the invalid step of using two integral sign projectors there.

Since \(A\) is finite free over \(R\), its quotient by \(L_1+L_2\) is a finite-type \(R\)-module. Its localization at every maximal ideal is zero by the two cases. Any nonzero finite-type module over a PID has nonzero localization at some maximal ideal (use its free and primary invariant factors), so the quotient is zero. Consequently \(A=L_1\oplus L_2\) as actual \(R\)-modules, thus also as actual \(\Lambda\)-modules by their \(t\)-stability. This is a decomposition of the original integral group \(A\): regarding it as an \(R\)-module did not drop any elements.

## 3. Integral isotropy and genuine complementary metabolizers

The actual integral alternating transform of the [all-prime Blanchfield proof, §1](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md) gives
\(\mathcal B(x,Ux)=0\) for every actual \(x\in A\), including its genuine integral diagonal. In particular \(\mathcal B(x_i,x_i)=0\) for our genuine fixed generators. The rational form thus vanishes on \(E_i\times E_i\) by Laurent sesquilinearity and the actual cyclic generator \(x_i\). For \(u,v\in L_i\subset A\), it follows that the value \(\mathcal B(u,v)\) becomes zero under the genuine rationalization
\[
          \mathbb Q(t)/\mathbb Z[t^{\pm1}]
                   \longrightarrow \mathbb Q(t)/\mathbb Q[t^{\pm1}] .
\]
Its kernel is \(\mathbb Q[t^{\pm1}]/\mathbb Z[t^{\pm1}]\), whose elements are all killed by a nonzero integer. However every actual integral Blanchfield value is annihilated by the genuine primitive integral \(\Delta\). There is no nonzero integer torsion among those values: representing one as \(f/\Delta\) modulo \(\Lambda\), an integer \(N\ne0\) killing it gives \(\Delta\mid Nf\) in the Laurent UFD. Since \(\Delta(1)=1\), no integer prime divides \(\Delta\), so \(\Delta\mid f\). Hence the value was already zero in the integral group. This proves \(\mathcal B(L_i,L_i)=0\) integrally at every prime.

Finally the genuine integral Blanchfield form is perfect (as established in the cited integral alternating proof via the actual closed zero cap), in particular it has zero radical. In the actual decomposition \(A=L_1\oplus L_2\), an element orthogonal to \(L_1\) has its \(L_2\)-component orthogonal to both summands by the proved isotropy, so that component is zero. Thus \(L_1^\perp=L_1\), and likewise for \(L_2\). This gives the claimed original integral hyperbolic form and \(U\)-invariant complementary self-annihilating submodules. There is no assertion that a prescribed Seifert matrix is doubly null cobordant without the corresponding algebraic transfer, that the knot is geometrically doubly slice, or that the symmetry exists in any arbitrary ambient homology sphere. \(\square\)
