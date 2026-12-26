# The actual normalized threefold contact family has an exact defect-two linear minimum-contact bound

**R574 — stronger quantitative version, with independent bounded-word certificate.** For the actual normalized \(r=4n+1\) family of [unbounded ramified-disk contact examples](poincare-r03-normalized-actual-threefold-covers-of-the-known-sphere-can-force-unbounded-ramified-disk-pseudobranch-contacts.md), every actual ramified spanning disk with transverse pseudobranch contacts has
\[
              a\ge n+2=\frac{r+7}{4},\qquad
              a\text{ even},\qquad a\ge 4 .
\]
This improves the previous linear coefficient. The adjacency count on the actual group quotient used in that theorem has **exact** multiplication defect two rather than the coarser six used there. The further strengthening is obtained by ordinary covers of the actual lifted two-boundary surface, without assuming any new embedding or covering of \(M_r\).

## 1. Exact local defect and independent finite-state replay

Use the already marked homomorphism \(\pi_1 M_r\to C_5*C_5\) from the original theorem, §§1–2, which takes the oriented actual inertia loops to conjugates of \(w^{2n}\), where
\[
 a_0=x^2,\quad b_0=y^3,\quad w=a_0b_0a_0^{-1}b_0^{-1}.
\]
For this section use \(a_0,b_0\) as syllables, not as disk-contact counts. Write \(\bar a_0=a_0^{-1},\bar b_0=b_0^{-1}\). For successive syllables \(u,v\) of reduced words define the signed pair count \(f(u,v)\) equal to \(+1\) on \((a_0,b_0)\), \(-1\) on \((\bar b_0,\bar a_0)\), and zero otherwise (including absent syllables). The original \(q(g)\) is the sum of these counts in the ordinary reduced syllable word, with no end-to-start wrap.

We now verify \(|q(gh)-q(g)-q(h)|\le2\) analytically. Cancel the maximal terminal-initial inverse word \(A,A^{-1}\) of the two words, leaving survivors \(U,V\). The interior pair counts of canceled inverse subwords sum to zero. If only one survivor remains, at most one old junction count is lost, hence error at most one. If the canceled word is empty and the adjacent survivors are in different factors, concatenation introduces just one junction count of absolute value at most one. If both survivors and a nonempty canceled word exist, the final syllable \(u\) of \(U\) and first syllable \(v\) of \(V\) necessarily belong to the same factor: each belongs to the factor opposite the first canceled syllable \(p\). Maximality of cancellation ensures \(uv\ne1\). Likewise if there was no canceled word but a merge is needed, \(uv\ne1\). Put \(m=uv\), let \(t\) be the immediately preceding syllable of \(U\) when present, \(s\) the immediately following syllable of \(V\) when present, and regard \(p\) as absent if no canceled word occurred. The sole possible error in this merge case is
\[
     L+R-J,\quad
     L=f(t,m)-f(t,u),\quad
     R=f(m,s)-f(v,s),\quad
     J=f(u,p)+f(p^{-1},v).
\]
Here \(|L|,|R|\le1\): with fixed other neighbour, the two possible nonzero signs can never both occur. Also \(|J|\le1\): when \(u,v\) lie in the \(x\)-factor the only possibly nonzero terms require \(p=b_0\), and then the first is \(+1\) when \(u=a_0\) and the second is \(-1\) when \(v=\bar a_0\). They cancel if both occur. The other factor is symmetric under \(x\leftrightarrow y\), which exchanges the positive pair with the negative pair and negates \(q\).

It remains to exclude error three when \(L\) and \(R\) have the same nonzero sign. Work in the \(x\)-factor, using that symmetry for the other case. If \(L=R=1\), then \(u=\bar a_0,\ m=a_0\), and \(v=a_0^2\). Because \(a_0\) has order five, \(v\ne\bar a_0\), and \(u\ne a_0\), whence \(J=0\) regardless of \(p\). If \(L=R=-1\), then \(m=\bar a_0,\ v=a_0,\ u=a_0^{-2}\); again \(u\ne a_0,\ v\ne\bar a_0\), so \(J=0\). These are all \(|L+R|=2\) cases by the explicit signed pair rules. When \(|L+R|\le1\), the already established \(|J|\le1\) suffices. This proves defect at most two in every normal-form case. It is attained: take reduced words \(g=\bar b_0\bar a_0\), \(h=a_0^2b_0\); then \(gh=\bar b_0a_0b_0\), and their test values are respectively \(-1,0,1\), giving defect two.

The separate exact [finite-state replay](poincare-r03-actual-normalized-hmt-adjacent-syllable-defect-two-replay.js) tests the entire local merge formula, not truncated arbitrary long words: it enumerates both surviving factors, all \(4\cdot3\) pairs \(u,v\) with nonidentity merge, and the five independent choices (including absence) of each of \(t,s,p\) in the opposite factor. Its true \(2\cdot4\cdot3\cdot5^3=3000\) merge-state outputs have histogram
\[
  \begin{array}{c|rrrrr}
  L+R-J&-2&-1&0&1&2\\\hline
  \#&30&390&2160&390&30 .
  \end{array}
\]
All twenty states with \(|L+R|=2\) have \(J=0\); the maximum absolute cancellation-junction sum is one. It separately checks all 32 different-factor concatenation pairs and both 64 single deleted-junction cases (bounds one), and the exact displayed defect-two witness. The root arbitrary-word argument is the analytic cancellation/merge reduction above, which explains why no finite word-length cutoff is used. The independent replay entry is \(\mathrm{run}()\).

## 2. The actual boundary-preserving surface cover removes the additive loss

Fix any actual ramified spanning disk \(D\) of the supplied normalized member (so \(a\) here is its actual contact count). The earlier theorem already gives \(a\ge4\). Its real lift to the closure is a connected orientable two-boundary surface \(S\) of genus \(g=(a-2)/2\), and both actual oriented boundary loops have images conjugate to \(w^{2n}\) in the marked quotient. For every integer \(k\ge1\), take the connected ordinary degree-\(k\) cover of this *surface* defined by the homomorphism \(\pi_1S\to C_k\) sending the two oriented boundary generators respectively to \(1,-1\) and every handle generator to zero. Their sum is zero in the abelianized actual surface relation, so this is a genuine surface covering character; for \(k>1\) it is surjective, and \(k=1\) is the identity cover. Each actual boundary monodromy is a unit, hence there are exactly two actual lifted boundaries, each mapping with positive degree \(k\) onto its corresponding boundary (using the pulled-back surface orientation). The surface cover is orientable with Euler characteristic \(k(-2g)\) and two boundaries, hence genus exactly \(kg\). Composing its genuine covering map with the old surface map into \(M_r\) and the old actual group homomorphism takes both positively oriented boundaries to conjugates of \(w^{2nk}\).

The exact defect \(d=2\) gives the previous arithmetic mechanism now on that covering surface: \(q(w^j)=j\) for every positive \(j\), a conjugation costs at most \(2d\), a product of \(kg\) commutators or its inverse has absolute test value at most \(4dkg\) by the inverse rule and successive defect estimates. The actual two-boundary surface relation therefore yields
\[
                      4nk-5d\le4dkg .
\]
All maps in this inequality come from the same original actual spanning disk via its genuine lifted surface and its ordinary surface coverings. No assertion that the new surface embeds in \(M_r\) or covers a new actual disk is made or needed. Divide by \(4k\) and allow \(k\to\infty\), giving \(n\le2g\), or \(g\ge n/2\). Thus \(a=2g+2\ge n+2\), as asserted. The actual minimum is even, so the equivalent rounded bound is \(a_{\min}\ge 2+2\lceil n/2\rceil\), together with four from the genuine annulus exclusion. \(\square\)
