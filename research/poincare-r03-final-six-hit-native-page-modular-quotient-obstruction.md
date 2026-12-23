# An all-slope finite quotient test in the final six-hit layer

Use the actual setting and notation of the [physical trefoil alternate theorem](poincare-r03-six-hit-low-rank-native-alternate-is-trefoil-filling.md) at equality \(R_{\rm alt}=8q-1\). After the indicated orientation, the true alternate is \(Y=S^3_{1/(4q)}(T_{2,3})\) with the right-handed trefoil, and the true reciprocal core has native page word \(J=[x^2,t]\). Here \(x\) is the registered simple annular core on that very once-holed-torus page and \(t\) completes it to a basis. This note gives a necessary modular test for **every** actual primitive page slope, not just for those with bounded norm. It does not prove the test fails for all slopes.

## 1. A quotient extends to the original only when its exact power vanishes

In the genuine peripheral basis of \(J\) in \(Y\), the meridian is \(\lambda\), the true longitude is \(\ell\), and the original \(M\) filling is \(\mu=\pm\lambda+b\ell\) with \(|b|=q\). Killing \(\lambda\) maps the slope \(\mu\) to the conjugacy class of \(J^{\pm q}\): the core is a literal \(\ell\) in the filled solid torus. Therefore any nontrivial representation of the actual \(\pi_1(Y)\) satisfying \(\rho(J)^q=1\) in its target factors, as a representation of the unfilled group, through the original \(\pi_1(M)\). That is impossible when \(\pi_1(M)=1\).

Take a prime \(r\mid(24q-1)\). Work in \(\mathrm{PSL}_2(\mathbb F_r)\) and put
\[
 A=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
 B=\begin{pmatrix}0&-1\\1&1\end{pmatrix},\qquad
 m=B^{-1}A,\quad n=m^{-1}B .
\]
These are the projective images of the genuine right-trefoil meridional braid presentation
\(\langle m,n\mid mnm=nmn\rangle\), since \(B=mn\), \(A=mnm\), and \(A^2=B^3=1\) projectively. The standard full-twist centre is \(z=(mn)^3\); the zero-linking longitude is \(z m^{-6}\), as \(z\) is the regular torus fibre and has meridional homology \(6[m]\). Hence the actual \(1/(4q)\) surgery relation is \(m^{1-24q}z^{4q}=1\). In our projective representation \(m\) is upper unipotent of exact order \(r\), and \(z=1\), so it satisfies this actual surgery relation and is nontrivial.

In this genuine trefoil bundle use the free page basis
\[
                  x_0=nm^{-1},\qquad x_1=m x_0m^{-1}.
\]
For verification, in the meridional cyclic cover let \(x_i=m^i(nm^{-1})m^{-i}\). The braid relation at every level gives \(x_{i+1}=x_i x_{i+2}\); the recurrence eliminates all generators except \(x_0,x_1\) in either direction with no relation. The monodromy sends \(x_0\) to \(x_1\) and \(x_1\) to \(x_0^{-1}x_1\). The actual homeomorphism of the binding exterior to the trefoil exterior carries the page class to the genuine meridional kernel, with either orientation; this basis therefore provides a marked slope test on that page after transporting the native \(x\). It is not an assertion that \(x\) equals one of these short basis letters.

## 2. Exact implementation and examples, with no slope budget in the criterion

Represent any actual primitive slope by its integral coordinates \((a,b)\) in the preceding page basis (up to overall sign). Any primitive word \(u\) with these coordinates is the corresponding oriented simple nonseparating page class up to conjugation. To get one such word and a basis completion \(v\), start with \((x_0,x_1)\) for \((1,0)\), or \((x_1,x_0)\) for \((0,1)\). For positive coordinates, if \(a>b\) recurse to \((a-b,b)\) and substitute \(x_1\mapsto x_0x_1\) in both returned words. If \(b\ge a\) recurse to \((a,b-a)\) and substitute \(x_0\mapsto x_0x_1\). These are elementary Nielsen automorphisms, and signs are handled by inverting the corresponding coordinate generator in both words. The construction terminates and returns a genuine free basis \(u,v\) for every coprime input coordinate pair.

The order of \([u^2,v]\) in each target is independent of the completion: for fixed \(u\), a change of completion has \(v\mapsto u^i v^{\pm1}u^j\). Indeed \(\mathrm{Out}(F_2)=\mathrm{GL}_2(\mathbb Z)\) and, after matching a shear and a reversal in homology, the remaining basis change is inner; fixing \(u\) makes that inner conjugator a power of \(u\). The resulting commutator is conjugate to the old one or its inverse. Conjugating or reversing the chosen representative of \(u\) also has no effect on its commutator order. Thus compute the literal \(2\times2\) determinant-one matrix \(C=[\rho(u)^2,\rho(v)]\). The native slope is excluded if
\[
                      C^q= I\quad\text{or}\quad C^q=-I
                      \qquad\text{in }\mathrm{SL}_2(\mathbb F_r)
\]
for any of the specified primes. The check is exact for arbitrary \(a,b\).

For example exact replay with the prime set of §1 gives the following complete exclusions at the displayed individual norms \(a^2+ab+b^2\): \(q=4\) excludes norm \(7\); \(q=6\) excludes norms \(3,7,13\); \(q=7\) excludes norm \(3\); \(q=8\) excludes norms \(7,13\). These are optional sample outcomes, not necessary hypotheses, and they do not exclude every primitive slope even for these denominators. In particular a failure to get a witness in these fixed quotient groups need not say anything about the existence of another quotient or of a true simply connected reverse filling.


## 3. A finite-state description across every native primitive slope for these primes

For a selected prime \(r\), the standard representation is onto: \(m\) is upper elementary unipotent, its conjugate by \(A\) is lower elementary unipotent, and their powers generate all elementary matrices over the prime field. The actual fibre image is all of \(\mathrm{PSL}_2(\mathbb F_r)\) too: it is normal with cyclic quotient, and \(\mathrm{PSL}_2(\mathbb F_r)\) is perfect for \(r\ge5\). Thus any actual fibre basis still gives projectively generating \(X,T\).

Write the signed trace triple as \((a_0,b_0,c_0)=(\operatorname{tr}X,\operatorname{tr}T,\operatorname{tr}XT)\). The two positive Nielsen steps taking \((X,T)\) to \((XT,T)\) and \((X,XT)\) update it, respectively, to
\[
 (c_0,b_0,b_0c_0-a_0),\qquad (a_0,c_0,a_0c_0-b_0).
\]
These follow from \(G+G^{-1}=\operatorname{tr}(G)I\) in determinant one. The same identity gives
\[
 \kappa=\operatorname{tr}[X,T]=a_0^2+b_0^2+c_0^2-a_0b_0c_0-2,\qquad
 d_0=\operatorname{tr}[X^2,T]=2-a_0^2(2-\kappa).
\]
For the latter use \(\operatorname{tr}X^2=a_0^2-2\) and \(\operatorname{tr}(X^2T)=a_0c_0-b_0\) in the first formula.

The projective commutator of \(X^2,T\) is the identity exactly when \(a_0=0\). If \(a_0=0\), \(X^2=-I\). Conversely, if \(X^2\) is noncentral projectively and its projective commutator vanishes, then both \(X,T\) lie in the proper centralizer of that projective element, contradicting generation (the projective group has trivial center). Thus \(X^2\) is scalar; \(X\) itself cannot be scalar because the pair generates a noncyclic group, and the determinant-one identity forces \(a_0=0\). If \(a_0\ne0\) and \(d_0=\pm2\), the commutator is a nonscalar signed unipotent of projective order \(r\), which cannot divide \(q\). Otherwise the commutator is semisimple with distinct eigenvalues in the algebraic closure. It has projective order dividing \(q\) exactly when \(s_q=\pm2\), where \(s_0=2,s_1=d_0,s_{i+1}=d_0s_i-s_{i-1}\): the eigenvalues \(\eta,\eta^{-1}\) are nonzero, and \(\eta^q+\eta^{-q}=\pm2\) holds exactly at \(\eta^q=\pm1\).

The two initial signed quadrants use \((x_0,x_1)\) and \((x_0,x_1^{-1})\), allowing an overall reversal of the slope. The two steps above are the mediant steps adding one primitive lattice column to the other. They enumerate every positive primitive integer column as the first entry (if a target equals the next mediant choose the first-column step, otherwise enter the unique subcone; the subtractive Euclidean algorithm proves termination). The two axes are tested directly, including \(x_1\) by a swapped basis. A word in the two mediant steps acts on the finite tuple of trace triples over all selected primes. Its final state accepts precisely when one prime's exact projective test accepts. Thus this finite machine describes the full set of prime-test exclusions in the actual primitive slope space. Its state counts are counts of **trace states**, not slope counts or geometric intersection frequencies.

The exact reachable-state replay (two quadrant roots, axes treated separately and counted only if also reached) gives:
\[
\begin{array}{c|r|r|r}
q&\text{reachable states}&\text{accept}&\text{survive}\\
2&2068&96&1972\\
3&4828&284&4544\\
4&12160&2432&9728\\
5&9520&896&8624\\
6&18304&13728&4576\\
7&27388&2000&25388\\
8&35908&2664&33244
\end{array}
\]
Every row actually has primitive slopes of arbitrarily large norm surviving these fixed tests. Take any reached surviving state's basis \(u,v\). Replace \(u\) by \(uv^j\) for \(j\) a positive multiple of the least common multiple of the projective orders of the finitely many \(\rho(v)\). The projective pair is unchanged in every tested group, while \([u]+j[v]\) are distinct primitive homology classes of unbounded norm. This is an exact limitation on these particular prime tests, not an assertion that such classes occur in the native six-hit splitting or that they survive other quotient tests.
