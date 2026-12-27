# The actual closed-outer Johnson hyperelliptic commutator also has a finite odd first nonzero degree

**R610 — integral closed-surface strengthening, independent of the bordered diagnostic.** On a supplied closed oriented surface \(S\) of genus \(g\ge2\), let \(h\) be the actual hyperelliptic mapping class (\(h^2=1,\ h_*=-I\) on \(H_1(S;\mathbb Z)\)). Define the closed outer Johnson filtration by
\[
 J_k^c=\ker\bigl(\operatorname{Mod}(S)\longrightarrow
 \operatorname{Out}(\pi_1(S)/\Gamma_{k+1}\pi_1(S))\bigr),\qquad k\ge1.
\]
For any \(f\in J_k^c\), write \(t=hfh^{-1}f^{-1}\). If \(k\) is even then \(t\in J_{k+1}^c\). If \(t\ne1\), its actual first nonzero **closed outer** degree is finite and odd, and is at least \(k\) (at least \(k+1\) for even \(k\)). In particular a genuine supplied genus-\(\ge6\) homology-sphere splitting after the separate actual bordered fourth-level re-marking has \(t\in J_5^c\). If its two chosen hyperelliptic boundary classes disagree, the first nonzero closed outer degree is genuinely odd and at least five. This does not assert equality with the first nonzero *bordered* degree; no choice of cap or disk push is needed in the closed test.

## 1. An integral closed outer target, including its saturation

Let \(G=\pi_1(S)\), \(H=G/\Gamma_2G\), and \(L_i=\Gamma_iG/\Gamma_{i+1}G\). The integral surface Lie ring
\[
 L=\bigoplus_{i\ge1} L_i
   =\mathbb L_{\mathbb Z}(a_1,b_1,\ldots,a_g,b_g)/(\omega),\qquad
 \omega=\sum_{j=1}^g[a_j,b_j],
\]
has finite free abelian homogeneous pieces. This is precisely [Labute 1970](https://doi.org/10.1016/0021-8693(70)90130-4), with hypotheses and integral conclusion re-stated by the author in [Labute, arXiv:2406.08233v3, §3 pp. 3–4](https://arxiv.org/pdf/2406.08233v3#page=4). The surface relation \(\prod_j[a_j,b_j]\) has degree-two initial form \(\omega\), primitive in the free Lie ring (its distinct symplectic bracket coefficients are \(1\)); hence the supplied theorem applies to the integral ordinary lower central series, not merely its rational or mod-\(p\) analog.

For every field \(K\), base change of this Lie presentation gives \(L_K=\mathbb L_K(a_1,b_1,\ldots,a_g,b_g)/(\omega)\). By PBW the natural Lie map into its enveloping algebra is injective. That associative algebra is
\[
 U(L_K)=K\langle a_1,b_1,\ldots,a_g,b_g\rangle/
 \left(\sum_j(a_jb_j-b_ja_j)\right).
\]
Order letters with \(a_g\) highest; for homogeneous words use lexicographic order (or degree-lex order overall). The displayed defining relation has unique leading monomial \(a_gb_g\), with coefficient \(1\). Rewrite that pair to the negative of the remaining terms. Every term decreases under this compatible well-founded order; the leading pair has no self-overlap because \(a_g\ne b_g\). Distinct occurrences of the pair are disjoint, and the two replacements commute on their common starting word, by linear expansion. Thus reduction is terminating and confluent (equivalently the single-rule Diamond Lemma); the normal words, exactly those avoiding the consecutive pair \(a_gb_g\), form a \(K\)-basis. This argument is valid in characteristic two as well.

Since \(g\ge2\), set \(x=a_1,\ y=b_1\), neither letter occurring in the forbidden pair. Left or right multiplication of any normal word by \(x\) or \(y\) is still normal. If a homogeneous element \(z\in U(L_K)\) of positive degree \(d\) commutes with \(x\), the normal-word coefficient equality \(xz=zx\) implies that every word in \(z\) begins with \(x\). Indeed all words of \(xz\) begin with \(x\), whereas distinct normal words in \(zx\) are distinct, and \(d>0\). Write \(z=xz_1\), cancel the common prefix in the normal-word basis, and repeat the equality \(xz_1=z_1x\) inductively. This yields \(z=\lambda x^d\). If \(z\) also commutes with \(y\), comparison of the two distinct normal words \(yx^d\) and \(x^dy\) gives \(\lambda=0\). In particular no positive-degree element of \(L_K\) centralizes all of \(H_K\).

Therefore for every \(k\ge1\) the map
\[
 \operatorname{ad}:L_k\longrightarrow \operatorname{Hom}_{\mathbb Z}(H,L_{k+1}),\qquad
 u\mapsto(v\mapsto[u,v])
\]
is injective and has saturated image. Injectivity follows already over \(\mathbb Q\); for saturation suppose \(pD=\operatorname{ad}(u)\) for a prime \(p\) and integral \(D\) in the full Hom lattice. Reducing modulo \(p\) in the finite free homogeneous pieces gives \([u\bmod p,H_{\mathbb F_p}]=0\). The preceding proof forces \(u=pu'\) integrally. Since the Hom lattice is free, \(D=\operatorname{ad}(u')\). This excludes all prime torsion in the quotient. Consequently the quotient
\[
 V_k=\operatorname{Hom}_{\mathbb Z}(H,L_{k+1})/\operatorname{ad}(L_k)
\]
is finite free abelian. No rational identification or unproved integral saturation is needed.

## 2. The actual outer filtration quotient

First, the center of \(G/\Gamma_{k+1}G\) is exactly \(\Gamma_kG/\Gamma_{k+1}G\). The inclusion from right to left is the ordinary lower central relation. For the reverse, if a central residue has representative \(q\notin\Gamma_kG\), choose its first nonzero graded component \(q_j\in L_j\), \(j<k\). The commutators with all generators belong to \(\Gamma_{k+1}G\subset\Gamma_{j+2}G\), so \([q_j,H]=0\), impossible by the Lie calculation over \(\mathbb Q\).

For any \(f\in J_k^c\), the actual outer action on \(G\) has an automorphism representative \(\alpha\) acting identically on \(G/\Gamma_{k+1}G\): lift the inner conjugator at that quotient and undo it on \(G\). Define
\[
 \delta_k(\alpha)([v])=[\alpha(v)v^{-1}]\in L_{k+1}.
\]
The right side is additive under multiplication of \(v\) because conjugation acts trivially on \(\Gamma_{k+1}/\Gamma_{k+2}\); thus it factors through \(H\). Two such representatives differ by conjugation by \(q\in G\) whose quotient residue is central. By the preceding exact center calculation \(q\in\Gamma_kG\). Their \(\delta_k\)'s differ by \(\operatorname{ad}([q])\) (up to the fixed commutator-sign convention), so the class in \(V_k\) is well-defined. Define this class to be \(\tau_k^c(f)\).

Any such representative acts trivially on \(H\), and therefore on all \(L_i\) generated by \(H\). The formula for composition then makes \(\tau_k^c:J_k^c\to V_k\) an additive homomorphism. Its kernel is exactly \(J_{k+1}^c\). If the Hom representative of \(\tau_k^c(f)\) lies in \(\operatorname{ad}(L_k)\), undo that actual inner conjugator by an element of \(\Gamma_kG\); the resulting automorphism acts identically modulo \(\Gamma_{k+2}G\). Conversely an outer class in \(J_{k+1}^c\) has such a representative, for which \(\delta_k=0\). Therefore \(J_k^c/J_{k+1}^c\) embeds in the free lattice \(V_k\). Equivariance under \(\operatorname{Mod}(S)\) is immediate from replacing \(\alpha\) with a conjugate by a representative of that mapping class; the actions on \(H,L_i\) are well-defined in the outer group because inner conjugations act trivially there.

## 3. Finite closed degree and parity

The filtration is separated: \(\bigcap_{k\ge1}J_k^c=1\). Indeed a mapping class in the intersection has an automorphism representative \(\alpha\) for which \(v,\alpha(v)\) are conjugate in every ordinary lower central quotient, for every \(v\in G\). If these elements were not conjugate in \(G\), [Paris, arXiv:math/0703703, Thm. 1.7 and 4.1](https://arxiv.org/pdf/math/0703703#page=11) supplies a homomorphism to a finite \(p\)-group distinguishing their conjugacy classes. Such a group is nilpotent of some finite class \(c\), so that homomorphism factors through \(G/\Gamma_{c+1}G\), contradiction. Hence \(\alpha\) preserves all conjugacy classes and is inner by [Grossman 1974, Property A](https://doi.org/10.1112/jlms/s2-9.1.160), as explicitly recalled and used by Paris [§1, pp. 3, and proof of Theorem 2.5](https://arxiv.org/pdf/math/0703703#page=3). The closed Dehn–Nielsen–Baer injection for \(g\ge2\) gives the identity mapping class. This is a conjugacy-separation argument for outer actions, not merely residual nilpotence of \(G\).

Since \(h_*=-I\) on \(H\), functoriality and the degree-one generation of \(L\) imply \(h_*=(-1)^i\) on \(L_i\). On the full Hom lattice and its equivariant quotient \(V_k\), its action is exactly \((-1)^k\). In particular,
\[
 \tau_k^c(hfh^{-1}f^{-1})=\bigl((-1)^k-1\bigr)\tau_k^c(f).
\]
For even \(k\) this is zero, so \(t\in J_{k+1}^c\). Also \(hth^{-1}=t^{-1}\) exactly because \(h^2=1\). Whenever \(t\in J_i^c\),
\[
 (-1)^i\tau_i^c(t)=-\tau_i^c(t).
\]
For even \(i\) the free lattice \(V_i\) has no 2-torsion, so \(\tau_i^c(t)=0\) and \(t\in J_{i+1}^c\). For \(t\ne1\) separatedness supplies its first nonzero degree, which must therefore be odd. Dually a nonidentity element \(f\in J_1^c\) actually commuting with \(h\) has even first nonzero closed degree, since odd-degree \(\tau_i^c(f)\) would vanish by the same torsion-free test.

## 4. Exact scope in the supplied actual gluing

Apply the separate [fixed-genus bordered fourth-level re-marking](poincare-r03-every-supplied-genus-at-least-six-homology-sphere-splitting-admits-a-fourth-bordered-johnson-gluing-by-actual-remarking.md), preserving the actual supplied splitting. Its actual \(f^\partial\in J_4^\partial\) caps to \(f\in J_4^c\): the free bordered action trivial modulo the fifth lower central term induces the corresponding identity on the capped surface quotient, in particular trivial outer action. The two fixed-model hyperelliptic classes are \(h\) and \(f h f^{-1}\); their nonagreement is equivalent to \(t\ne1\), exactly the condition detected above. Thus their nonagreement has a finite odd closed-outer degree of at least five. This gives a closed diagnostic for the actual chosen re-marking and supplied hyperelliptic classes. It remains perfectly consistent with the separate known-sphere examples where for every specified finite test depth one can choose another real marking whose nonidentity closed commutator lies deeper. It supplies neither a uniform upper bound for the first nonzero degree, nor an invariant under changing genuine handlebody markings, nor a fifth-level actual **gluing** criterion or general common-involution forcing. \(\square\)
