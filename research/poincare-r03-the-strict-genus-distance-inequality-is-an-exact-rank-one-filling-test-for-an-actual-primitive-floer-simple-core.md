# The strict genus-distance inequality is an exact rank-one filling test for an actual primitive Floer-simple core

Supply the actual primitive Floer-simple comparison of [the true cyclic-gap rank theorem](poincare-r03-a-genuine-primitive-instanton-floer-simple-core-has-an-exact-cyclic-gap-rank-recipe-at-coprime-distances.md): an irreducible, boundary-injected compact torus exterior \(X\) with \(H_1(X)=\mathbb Z\), an actual primitive degree-\(p\ge2\) slope \(f\), actual core \(J\) in \(X(f)\) with \(\dim KHI=p\), and its now genuine preferred fibration of positive genus \(g\).

For every true primitive slope \(\xi\) of positive coprime distance \(v=\Delta(\xi,f)\) with \(\gcd(v,p)=1\), if
\[
                                  (2g-1)v<p ,
\]
then \(X(\xi)\) is an actual instanton L-space: its unmarked framed rank is its integral first homology order. In particular, for **every genuine degree-one slope** \(\mu\) one has the exact equivalence
\[
                \boxed{\dim I^\#(X(\mu))=1
                       \quad\Longleftrightarrow\quad
                       (2g-1)\Delta(\mu,f)<p.}
\]
This equivalence is a rank-one test, **not** recognition of the filled manifold or a sufficiency test for finite group. When a separately proved finite-group low-genus recognition applies it makes the inequality necessary for finiteness, not sufficient. No arbitrary occurrence of the original chart or an assertion about noncoprime distances is made.

## Proof by bounding the actual cyclic gap jumps

Use the actual meridional support \(x_r\) for \(r\bmod p\) in the genuine primitive surface grading. Its Euler polynomial is exactly \(\Delta_X(t)(1+t+\cdots+t^{p-1})\) up to a Laurent unit, and each supported grade has dimension one, with all normalized Euler signs positive. Since \(X\) is truly fibred, the actual Alexander polynomial has breadth \(2g\). Thus its true meridional support has span exactly \(2g+p-1\).

For the genuine slope \(\xi=-u f+v\lambda_1\) in the chosen actual complementary framing, use the previous exact conversion's \(D=pv\), \(w=pu-vq\) (\(\gcd(w,D)=1\), hence \(w\ne0\)), and actual grade representatives \(y_i=v x_r+pk\) of every residue modulo \(D\), \(0\le k<v\). Their span is exactly
\[
             v(2g+p-1)+p(v-1)
                     =2D-p+(2g-1)v<2D .
\]
This is a statement about the actual weighted grades, independently forced by the two genuine KHI ranks and the cyclic-cover Euler computation; it does not presume a favorable choice of projection maps.

Read the actual integers \(\delta_i=(y_{i+w}-y_i-w)/D\) in the cyclic order \(i\mapsto i+w\bmod D\). First suppose \(w>0\). Every positive \(\delta_i\) equals one: a value at least two would require a grade jump \(w+2D\) or larger, greater than the entire support span. Moreover no two positive terms can be consecutive in the cyclic list after deleting zeros. Indeed, if two such successive positive terms occur with \(l-2\ge0\) intervening zero terms in the original list, telescope the \(l\) successive grade differences. The resulting total grade difference is
\[
                                l w+2D>2D ,
\]
impossible for any two grades in that same support. The telescoping argument also holds across the chosen display origin of the cyclic list, and if a single positive nonzero term is its own cyclic successor one reads the sequence periodically; in that case its next occurrence after the intervening zeros would give the same impossible total. Thus every positive gap is isolated among nonzero gaps and has size one. Thus the actual positive-to-negative cyclic transition count \(R_+\) equals both the number and the sum of the positive gaps, including the empty case. Using \(\sum\delta=-w\) in the exact cone rank \(\sum|\delta|-2R_+\) gives rank exactly \(w\).

If \(w<0\), every negative gap equals \(-1\), by the same span bound on the absolute negative jump. Two successive negative gaps separated only by zeros would give a total grade change \(l w-2D<-2D\), again impossible even under periodic reading of the sequence. In a cyclic list of two signs the negative-to-positive transition count equals \(R_+\), so it equals both the number and the total absolute magnitude of the negative gaps, including the empty case. The same exact cone rank is then \(-w\). The first homology order of the actual fill is \(|w|\) by its genuine peripheral degree, so the claimed strict sufficient condition is proved in both physical signs. One may also read this directly from the preceding theorem's cone rank \(\sum|\delta_i|-2R_+\), since in either sign the sum of the relevant signed magnitudes equals the number of its transitions to the opposite sign.

Finally an actual degree-one slope \(\mu\) has positive distance \(v\) and \(\gcd(v,p)=1\), by the primitive expansion of the true \(f\) in the genuine meridian/preferred-longitude basis of this degree-one filling. So the strict sufficient condition applies to every such slope without an additional coprimeness premise. Conversely if this actual \(\mu\)-fill has rank one, the [actual arbitrary-rank-one source strict genus-distance theorem](poincare-r03-an-actual-rank-one-homology-sphere-filling-of-a-primitive-floer-simple-exterior-forces-a-strict-genus-distance-bound.md) applies to this supplied comparison: the rational L-space slope threshold from the genuine source and the distinct end grades in the actual \(p\)-residue register rule out equality as well as the other side. This gives the exact equivalence with no closed-manifold recognition. In particular the strict surviving slopes of the earlier actual planar height screen are exactly the unmarked rank-one degree-one fills of that specific exterior; only a separate genuine geometry argument can establish finiteness of any survivor's group.