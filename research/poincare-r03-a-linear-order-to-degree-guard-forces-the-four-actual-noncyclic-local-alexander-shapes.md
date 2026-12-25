# A linear order-to-degree guard forces the four actual noncyclic local Alexander shapes

Keep all genuine actual conditions of [the noncyclic three-cone packet-window theorem](poincare-r03-the-actual-noncyclic-three-cone-fibre-mark-forces-cyclotomicity-in-a-large-order-packet-window.md): actual rank-minimal preferred integer surgery in a framed-rank-one integral homology sphere, with two genuine nonunit primes of orders \(p>q>1\), \((p,q)=1\), larger actual finite noncyclic prime with actual integral-homology-sphere full abelian cover and genuine genus-at-most-two splitting. Write \(P\) for the real normalized local Alexander factor and \(d\ge1\) for its centered Laurent radius (the finite noncyclic flat veto gives positivity). No cyclotomicity or polynomial shape premise is imposed; no smaller-prime low-genus assumption is needed.

Then the stronger **linear** guard
\[
                            \boxed{p>976d+248}
\tag{1}
\]
forces the actual polynomial to be in the necessary four-shape list
\[
          T_{2,3,\mathrm{sym}},\qquad T_{2,5,\mathrm{sym}},
          \qquad T_{3,5,\mathrm{sym}},\qquad
              x^{-15}\Phi_6\Phi_{10}\Phi_{15}\Phi_{30}^2 .
\]
This supersedes the earlier larger quadratic guard *as a sufficient arithmetic restriction only*. No topological occurrence, arbitrary knot recognition, or statement below this quantitative guard is asserted. The improvement uses the actual coefficient support, not a finite scan or a claim that all local polynomials are cyclotomic.

## 1. Two genuine short relations from the actual cyclic coefficients

As in the genuine packet-window proof, use the actual phase coordinate \(x=t^q\), \(A=hq^{-1}=30s\), \(C=q^{-1}\), with \(s\) a unit modulo the actual \(p\) (which is coprime to \(30\)). Let \(U_j=2-x^j-x^{-j}=U_{-j}\). The genuine all-character squared torsion comparison is the exact cyclic-ring relation
\[
       P(x)^2 U_{15s}U_{10s}U_{6s}=U_1 U_{30s}U_C
                                            \quad\bmod(x^p-1).
\tag{2}
\]
It includes the trivial root since both sides vanish there, and uses the actual real reciprocity of \(P\). The proof of [the first genuine packet overlap, §1](poincare-r03-the-actual-noncyclic-three-cone-fibre-mark-forces-cyclotomicity-in-a-large-order-packet-window.md#1-the-exact-squared-character-identity-forces-a-short-marked-congruence) uses only (2) and \(p>62,4d\), guaranteed by (1): the 27 formal central shifts \(ks\) for \(k=15i+10j+6l\), \(i,j,l=-1,0,1\), are distinct modulo \(p\). If their true \(P^2\) intervals of radius \(2d\) are all disjoint, the actual left support has at least 54 distinct nonzero endpoint entries, versus at most 27 on the right. Thus an actual overlap of two different designated intervals gives
\[
                     a s\equiv b\bmod p,\qquad
                       1\le a\le62,\quad0<|b|\le4d .
\tag{3}
\]

For the second genuine short relation, rearrange (2) as
\[
 P(x)^2U_{15s}U_{10s}U_{6s}-2U_1U_{30s}
                  =-(x^C+x^{-C})U_1U_{30s}
                                      \quad\bmod(x^p-1).
\tag{4}
\]
The actual right-hand cyclic element is nonzero: at each nonidentity \(p\)-root \(x\), \(U_1\) and \(U_{30s}\) are nonzero because their exponents are units. And \(x^C+x^{-C}\ne0\), since otherwise \(x^{2C}=-1\), impossible when \(p\) is odd. Thus the true right hand side is in fact nonzero at every nonidentity character. In particular choose any cyclic coefficient of (4) which is nonzero. It must have an actual representative among the reserved left support exponents \(ks+j\), \(|k|\le31, |j|\le2d\): these cover both the 27 original packets and the extra \(2U_1U_{30s}\) because \(d\ge1\). It also has an actual representative among the true reserved right exponents \(\pm C + k's+j'\), with \(k'\in\{-30,0,30\}\), \(j'\in\{-1,0,1\}\). Equality of the selected cyclic residues therefore gives
\[
               C\equiv a's+b'\bmod p,\quad
                    |a'|\le61,\quad |b'|\le2d+1 .
\tag{5}
\]
This is a consequence of a genuine nonzero coefficient with a genuine representative on both sides. It does not assume that every reserved packet contributes a nonzero coefficient, or rely on a choice of a real approximation to the residues.

## 2. A linear exponent window produces the earlier exact ordinary binomial identity

Substitute \(x\mapsto x^a\) in the genuine cyclic equality (2), a well-defined ring homomorphism even when \(a\) is not a unit. Equations (3) and (5) give the exact substituted equality
\[
            P(x^a)^2 U_{15b}U_{10b}U_{6b}
                         =U_aU_{30b}U_e\quad\bmod(x^p-1),
                       \qquad e=a'b+ab' .
\tag{6}
\]
In particular \(e\ne0\), because \(e\equiv aC\bmod p\), \(C\) is a unit and \(1\le a<p\). The ordinary Laurent radii of its two sides now satisfy the genuinely uniform linear bounds
\[
\begin{split}
 R_L&=2da+31|b|\ \le124d+124d=248d,\\
 |e|&\le61(4d)+62(2d+1)=368d+62,\\
 R_R&=a+30|b|+|e|\ \le488d+124 .
\end{split}
\]
Under (1) the ordinary polynomial obtained by multiplying the difference in (6) by \(x^{488d+124}\) has degree strictly less than \(p\), and vanishes at all \(p\) roots by the exact cyclic equality. It is therefore identically zero. Thus (6) is an ordinary Laurent polynomial identity, not merely an equality of values on the original characters.

We recover the quadratic exponent relation now directly from augmentation, rather than needing to interpolate the potentially much larger squared-power expression on \(p\) roots. For every nonzero integer \(j\), the leading coefficient of \(U_j\) near \(x=1\) in its Taylor expansion is \(-j^2(x-1)^2\). Since the genuine \(P(1)=1\), both sides of the ordinary identity (6) vanish to order exactly six at one, and equality of the leading coefficients gives
\[
             (15b\cdot10b\cdot6b)^2=(a\cdot30b\cdot e)^2 .
\]
Since \(a>0,b\ne0\), this is \(a|e|=30b^2\). Substitute \(x\mapsto x^a\) once more, **now in the already established ordinary Laurent identity**. Using \(U_{-j}=U_j\) obtains the exact ordinary identity
\[
              P(x^{a^2})^2 U_{15ab}U_{10ab}U_{6ab}
                               =U_{a^2}U_{30ab}U_{30b^2}.
\tag{7}
\]
There is no second cyclic interpolation or further size requirement here. This is exactly the fully ordinary identity already classified in [§4 of the earlier packet theorem](poincare-r03-the-actual-noncyclic-three-cone-fibre-mark-forces-cyclotomicity-in-a-large-order-packet-window.md#4-the-same-exact-ordinary-identity-forces-exactly-four-polynomial-shapes). Its direct classification uses only \(a>0,b\ne0\) and the genuine normalized \(P\): reduce by \(\gcd(a,|b|)\), compare extreme degrees, take the true positive constant square root of the binomial relation, exclude a primitive prime root of the reduced \(|b|\) by a denominator pole, and solve the resulting positive integer equation \(2dm^2=m^2-m+30\). The only possible \(m=1,2,3,5\) give the four specified actual factors. No prior cyclotomicity, actual realization, or numerical extrapolation is used in this improvement.
