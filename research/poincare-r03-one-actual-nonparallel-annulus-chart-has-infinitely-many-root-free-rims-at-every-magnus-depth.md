# One actual nonparallel-annulus chart has infinitely many root-free rims at every Magnus depth

Keep the genuine genus-two handlebody \(H\), its supplied nonparallel essential annulus, the connected four-holed level \(S\) cut off by its old two rims, and the actual nonseparating meridian \(e=\partial E\) in \(S\), as in [the native pillowcase atlas](poincare-r03-every-actual-nonmeridional-interior-rim-of-a-nonparallel-annulus-chart-is-root-free-at-distance-two.md). Write \(G=\pi_1(H)\), and \(\Gamma_jG\) for its lower central series. For **every** \(D\ge2\), there are infinitely many actual nonseparating simple interior rims in this one unchanged \(S\), with pairwise nonconjugate unoriented words in \(G\), whose words lie nontrivially in \(\Gamma_{D+1}G\). Each word is root-free and each rim is at exact distance two from the entire actual bank disk set. In particular every finite Magnus-degree cutoff misses infinitely many such genuine nontrivial old rim words. This conclusion is local; the same rim need not have any property on an unsupplied opposite bank.

## 1. The actual two twists and their exact slope growth

On the capped four-marked pillowcase use the genuine horizontal \(e\) and a genuine vertical interior curve \(f\). On \(S\), use actual Dehn twist homeomorphisms \(A_0,B_0\) supported in annular neighborhoods of \(e,f\) away from fixed collars of all four old boundary circles. Fix the basepoint on one of those collars. The torus double cover of the capped pillowcase has two disjoint degree-one lifts of each annulus. The actual lift is the same twist about each lifted curve, since on either lifted annulus the oriented covering is a homeomorphism; it is the identity off both supports. The aligned lifted curves are parallel, so the signed twist acts on torus homology by two copies of the single transvection. Choose the twist directions to obtain the following actions on column slopes:
\[
                 A=\begin{pmatrix}1&2\\0&1\end{pmatrix},
                 \qquad
                 B=\begin{pmatrix}1&0\\2&1\end{pmatrix}.
\]
There is no change to the actual pairing of old collars on the full level. In particular each of these homeomorphisms extends by identity across their old annular complements on that level; no extension over \(H\) is required.

Take \(g_1=B_0\), \(g_{d+1}=[A_0,g_d]\) with the left-to-right algebraic convention \([u,v]=uvu^{-1}v^{-1}\), where the rightmost map is applied first. On the torus homology these chosen lifts give \(M_1=B,\ M_{d+1}=[A,M_d]\); the other lift only gives the same unoriented slope. If \(M_d=\begin{pmatrix}a&b\\c&d'\end{pmatrix}\), then \(M_dA^{-1}\) has lower row \((c,d'-2c)\), and multiplication by \(M_d^{-1}\) gives the lower-left entry \(2c^2\). The diagonal sum of \(AM_dA^{-1}M_d^{-1}\) is \(2+4c^2\), using \(ad'-bc=1\). Thus the lower-left entry \(c_D\) of \(M_D\) equals \(2^{2^D-1}>0\), starting with \(c_1=2\). For \(D\ge2\), \(T=\operatorname{tr}M_D>2\).

For \(j\ge1\) take the actual simple interior curve \(\gamma_{D,j}=g_D^j(e)\). Its \((p,n)\) slope is the first column of \(M_D^j\), and the second entry \(n_j\) satisfies
\[
       n_0=0,\qquad n_1=c_D,\qquad n_{j+1}=T n_j-n_{j-1}
\]
by the determinant-one Cayley–Hamilton equation. These are strictly increasing positive integers for \(j\ge1\): \(T>2\) and consecutive strict increase give the next one. In particular no such slope is horizontal and each is primitive. The old rim \(e\) is nonseparating, and the actual full-level homeomorphism just described preserves that property. The native atlas identifies each genuine nonhorizontal curve as root-free, diskbusting, and at true bank distance two. Its cyclically reduced free-product length in \(\langle k\rangle*\langle t\rangle\) is exactly \(4n_j\) from the native signed word, since every \(k^{\pm m}\) is nonzero and the listed cyclic \(t,t^{-1}\) signs are separated by those nonzero syllables. This also proves that the \(j\)-family has distinct unoriented conjugacy classes in the old bank, not merely distinct slopes in \(S\).

## 2. The based filtration gives arbitrarily many exact cancellations

Put \(F=\pi_1(S)\) with the old boundary basepoint. Because the actual homeomorphisms fix the four boundary curves pointwise and those classes generate \(H_1(S;\mathbb Z)\), both their based automorphisms lie in
\[
   \mathcal A_1,\qquad
   \mathcal A_r=\ker\bigl(\operatorname{Aut}F\longrightarrow
                               \operatorname{Aut}(F/\Gamma_{r+1}F)\bigr).
\]
For completeness, if \(\alpha\in\mathcal A_r\), then \(x\in\Gamma_sF\) implies
\(\alpha(x)x^{-1}\in\Gamma_{s+r}F\). The claim starts at \(s=1\). At the next step use the generators \([u,v]\) with \(u\in F,v\in\Gamma_sF\). Write \(\alpha(u)=u'u,\ \alpha(v)=v'v\) with \(u'\in\Gamma_{r+1}F,\ v'\in\Gamma_{s+r}F\). Modulo \(\Gamma_{s+r+1}F\), \(v'\) is central, \(u'\) commutes with \(v\) and with \([u,v]\), and hence \([u'u,v'v]=[u,v]\). Here the standard lower-central commutator rule is \([\Gamma_iF,\Gamma_jF]\subset\Gamma_{i+j}F\); products of the generators preserve the congruence. This proves the claim.

If \(\alpha\in\mathcal A_r,\ \beta\in\mathcal A_s\), write \(\alpha(x)=u x,\ \beta(x)=v x\) with \(u\in\Gamma_{r+1}F,\ v\in\Gamma_{s+1}F\). Then, modulo \(\Gamma_{r+s+1}F\), the preceding claim gives
\(\alpha\beta(x)=v u x,\ \beta\alpha(x)=u v x\), and these agree by the same commutator rule. Thus \([\mathcal A_r,\mathcal A_s]\subset\mathcal A_{r+s}\). Inductively \(g_D\) and its powers act identically on \(F/\Gamma_{D+1}F\).

Take an actual based access to \(e\) inside \(S\). The images under \(g_D^j\) are actual based accesses to the real rims \(\gamma_{D,j}\). The old based \(e\) maps to the identity in \(G\) because it bounds the actual disk \(E\). Their equality to that same \(e\) modulo \(\Gamma_{D+1}F\) therefore maps to words in \(\Gamma_{D+1}G\), independently of subsequent conjugation of an access. Each such word is nontrivial by §1. The [integral Magnus embedding, recalled by Labute at physical PDF p. 1](https://www.math.mcgill.ca/labute/papers/RTF1-rel.pdf#page=1), defines an injective expansion of the free bank \(G\). Degree \(j\) of its filtration contains the image of \(\Gamma_jG\): multiplying series beginning at degrees \(r,s\) in a commutator cancels every term of degree less than \(r+s\), and the assertion follows inductively. Therefore the Magnus terms through degree \(D\) vanish for each of these nontrivial words, while every individual such word has a finite first nonzero Magnus degree. No assertion identifies that first degree as \(D+1\) in the constructed sequence.
