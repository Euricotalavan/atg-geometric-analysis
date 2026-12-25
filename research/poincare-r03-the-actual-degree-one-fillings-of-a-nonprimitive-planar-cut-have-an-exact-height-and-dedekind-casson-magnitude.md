# The actual degree-one fillings of a nonprimitive planar cut have an exact height-and-Dedekind Casson magnitude

Supply the same actual nonprimitive coherent genus-three planar annular cut \(S=U[a]\), with genuine lens filling \(f\), actual successor \(r\), track sizes \(k,j-k\), primitive height list \(h_i\), breadth \(H\), and genuine degree-one slopes as in the [marked fibre-genus and strict finite-filling screen](poincare-r03-an-actual-nonprimitive-coherent-planar-cut-has-a-marked-fibre-genus-and-a-strict-finite-filling-screen.md). In particular \(j\ge5\), and \(k,r\) are units modulo \(j\). Write
\[
 \overline h=\frac{1}{j}\sum_{i=0}^{j-1}h_i,
 \qquad M=\frac1j\sum_{i=0}^{j-1}(h_i-\overline h)^2-\frac{j^2-1}{12}.
\]
Use the ordinary Dedekind sum
\[
 s(b,j)=\sum_{i=1}^{j-1}
       \left(\frac{i}{j}-\frac12\right)
       \left(\frac{bi\bmod j}{j}-\frac12\right)
 \qquad (\gcd(b,j)=1),
\]
with residues in \(\{1,\ldots,j-1\}\).

For every genuine degree-one slope \(\xi\) of \(S\), let \(v=\Delta(f,\xi)>0\) be its actual distance from \(f\). Define
\[
 A=\frac{s(r,j)}2,\qquad B_v=\frac{vM}{2j}-\frac{s(v,j)}2.
\]
Then the exact Casson magnitude of the actual integral homology sphere is
\[
 \boxed{\quad |\lambda(S(\xi))|=C_v,\qquad
 C_v=\text{the unique integer value in }
              \big\{|A+B_v|,\ |A-B_v|\big\}.\quad}
\]
The sets here are ordinary sets, so coincident values constitute one integer value. No orientation of the original or choice of a particular signed marking for the comparator needs to be forgotten in the proof. Rather, the actual surgery sign and actual lens orientation can be recovered if desired, and integrality shows their ambiguity has no effect on the magnitude. In particular \(M\) is an even integer.

Hence a finite-group integral homology-sphere filling must pass BOTH the strict instanton rank screen \((H-j)v<j\) and \(C_v\in\{0,1\}\); a simply connected filling must pass the same strict screen and \(C_v=0\). The actual allowable distances and section coefficients remain precisely the ones of the marked finite-filling screen. These are necessary, not sufficient, topological tests.

## 1. Actual Alexander second derivative from true heights

Let \(D(t)\) be the genuine exterior Alexander polynomial normalized symmetrically, \(D(t)=D(t^{-1})\), \(D(1)=1\). The physical Fox calculation of the previous theorem gives
\[
         D(t)(1+t+\cdots+t^{j-1})\doteq \sum_i t^{h_i}.
\]
Both sides take the positive value \(j\) at one; in this normalized equality the remaining Laurent unit is a power of \(t\). Thus if \(t=e^z\), the second logarithmic derivative at zero is unaffected by that unit. Every expression on which we take this real logarithm is positive near zero by its value at zero. In particular the second logarithmic derivative of \(\sum_i e^{zh_i}\) at zero is exactly the variance of the actual height list, and that of \(\sum_{i=0}^{j-1}e^{zi}\) is \((j^2-1)/12\) by elementary sums. On the other hand \(D(1)=1,\ D'(1)=0\) give
\[
                  \left.\frac{\mathrm d^2}{\mathrm dz^2}
                   \log D(e^z)\right|_{z=0}=D''(1).
\]
Thus \(M=D''(1)\), unchanged under a true height translation or a variable inversion. Symmetry and the integral Laurent coefficients of \(D(t)\) imply that \(D''(1)=2\sum_{n\ge1}n^2[t^n]D(t)\), an even integer.

## 2. True inverse filling and exact unsigned Dedekind selection

Orient the actual manifolds and choose the genuine meridian of the new core of \(S(\xi)\) together with its preferred longitude. Since \(H_1(S)=\mathbb Z\) and the actual \(\xi\) has degree one, this core is a knot in an integral homology sphere with exterior exactly \(S\). The true preferred longitude is the primitive generator of the kernel of the boundary degree map, and these curves are a peripheral basis. In this basis the actual marked \(f\) has meridian coefficient of absolute value \(j\), and its longitude coefficient has absolute value \(v=\Delta(f,\xi)\). After choosing the orientation of this slope so its numerator is positive, its true surgery coefficient is \(j/(\epsilon v)\), where \(\epsilon\in\{1,-1\}\) is its actual sign. In particular \(\gcd(j,v)=1\) comes from the actual primitive slope, not an auxiliary surgery realization.

Use Boyer–Lines' surgery normalization as given in [Ni–Wu, *Cosmetic surgeries on knots in S³*, Proposition 3.1, Definition 3.2 and Proposition 3.3, arXiv version p.9, PDF p.10](https://arxiv.org/pdf/1009.4720#page=10). The invariant agrees with integral Casson and gives \(\lambda(S^3_{+1}(T_{2,3}))=1\) for the right-handed trefoil; this normalization is also explicit in [Lidman–Sivek, *Quasi-alternating links with small determinant*, Remark 1.5 and Eq. (2.1), pp.2,4](https://arxiv.org/pdf/1507.04705#page=4). In particular \(L(p,q)\) in these formulas denotes the actual oriented \(p/q\)-surgery on an unknot in oriented \(S^3\), and
\[
 \lambda(Y_{p/q}(K))=\lambda(Y)-\tfrac12s(q,p)
                      +\frac{q}{2p}\Delta_K''(1),\qquad p>0.
\]
Here \(Y=S(\xi)\), \(K\) is its true inverse core, and \(\Delta_K=D\) in the normalized preferred class. In the actual [marked lens parameter calculation](poincare-r03-the-actual-planar-lens-filling-reads-its-second-parameter-from-the-retained-successor.md), \(S(f)\) is the lens space of order \(j\) with parameter \(r\) in its given torus gluing convention. Changing to the surgery convention or changing the true orientation can use \(r^{-1}\) and/or \(-r\), but does not change the absolute Dedekind sum: the defining sum is invariant under unit inversion by the substitution \(i\mapsto ri\pmod j\), and negating the unit changes its sign. Thus \(\lambda(S(f))=\eta A\) for one actual \(\eta\in\{1,-1\}\), and the surgery formula, using the actual paired sign on both terms with denominator, gives
\[
                          \lambda(S(\xi))=\eta A-\epsilon B_v.
\]
The two signs are fixed by the physical orientation and slope, not independent new surgery choices.

Because \(S(\xi)\) is an actual integral homology sphere, at least one of the two possible unsigned values is integral. If both magnitudes are integers then both signed expressions \(A+B_v\) and \(A-B_v\) are integers, so \(2A=s(r,j)\) is an integer. In the notation of [Ni–Wu, Eq. (8) and Lemma 3.4, same PDF p.10](https://arxiv.org/pdf/1009.4720#page=10), their exact Dedekind continued-fraction formula gives
\[
                             12j s(r,j)\equiv r+r^{-1}\pmod j .
\]
To use this take \(0<r<j\) and its inverse in that same range. Thus \(r^2\equiv-1\pmod j\). By the same inversion and sign identities in the defining sum, \(s(r,j)=s(r^{-1},j)=s(-r,j)=-s(r,j)\), hence \(A=0\). The two integral magnitudes therefore are the same value. In all cases the integer value is unique and exactly the magnitude of the actual filling. This argument eliminates only an orientation ambiguity of an already supplied actual lens; it does not construct a lens or an inverse core from arithmetic.

For the finite-group consequence, the true \(S\) has the supplied genus-two relative handlebody/compression-body splitting used in the strict screen, so all its actual fillings have Heegaard genus at most two. The [genuine low-genus finite-group theorem](poincare-r03-an-actual-finite-group-at-heegaard-genus-at-most-two-forces-minimal-framed-instanton-rank.md), with its integral case given by the [actual knot-double-cover theorem](poincare-r03-an-actual-knot-double-cover-with-integral-sphere-homology-has-finite-group-only-for-the-unknot-or-three-five-torus-knot.md), identifies any finite-group integral filling of this supplied splitting with known \(S^3\) or either orientation of the known Poincaré sphere. Thus \(|\lambda|\) must be zero or one: the latter follows also from the above surgery formula for the known trefoil unit surgery and normalized \(D(t)=t+t^{-1}-1\). A simply connected integral homology sphere has Casson zero directly from the defining irreducible SU(2) representation intersection count (there are no irreducible representations, hence the two compact irreducible intersection sets may be taken disjoint); equivalently here the same genuine low-genus theorem gives known \(S^3\). Its strict rank bound has already been proved. No classification of arbitrary homology spheres or arbitrary exterior fillings follows from any Casson magnitude.

## 3. Two exact arithmetic illustrations of the additional obstruction

These are evaluations of the necessary tests **if** the respective actual marked planar cuts are supplied, not claims of diagram occurrence or finite-group realization. Both examples survive the strict test at exactly one candidate distance but that surviving candidate fails the simply connected Casson test.

* For \((j,k,r)=(22,5,3)\) the actual-height formula uses \(A_{\rm visits}=\{0,1,8,15,16\}\). Its height extrema are \(-34,9\), \(\sum h_i=-275\), and \(\sum h_i^2=5907\). Thus \(H-j=21\), \(M=72\). The two residue distances are \(1,21\), since \(3\cdot 5^{-2}=1\pmod{22}\), and strictness leaves only \(v=1\). The defining sums give \(s(3,22)=7/22\) and \(s(1,22)=35/22\). The two possible magnitudes are \(1\) and \(15/22\); hence the actual candidate has magnitude one.
* For \((j,k,r)=(27,4,5)\) the visit set is \(\{0,6,11,22\}\), the extrema are \(-33,7\), \(\sum h_i=-351\), and \(\sum h_i^2=7173\). Thus \(H-j=13\), \(M=36\). The two residue distances are \(2,25\), because \(5\cdot 4^{-2}=2\pmod{27}\), and strictness leaves only \(v=2\). Here \(s(5,27)=35/162,\ s(2,27)=143/162\). The two magnitudes are \(1\) and \(127/162\); again the actual surviving candidate has magnitude one.

The exact numeric sums can be verified by the displayed finite definitions (e.g. \(4j^2 s(b,j)=\sum_{1\le i<j}(2i-j)(2[bi]_j-j)\)). No broad search or family occurrence assertion is used. Consequently, for either supplied actual marked cut, **every** actual degree-one filling has nontrivial group. The unique surviving rank-one candidate is not asserted to have finite group.
