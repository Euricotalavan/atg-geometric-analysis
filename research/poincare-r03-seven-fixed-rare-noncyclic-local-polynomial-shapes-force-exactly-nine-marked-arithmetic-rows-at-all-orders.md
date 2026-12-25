# Seven fixed rare noncyclic local polynomial shapes force exactly nine marked arithmetic rows at all orders

Supply the actual genuine conditions of [the noncyclic larger-prime signed phase theorem](poincare-r03-the-actual-noncyclic-larger-prime-fibre-mark-fixes-the-entire-signed-local-alexander-register.md): a genuine framed-rank-one source, actual rank-minimal surgery of signed preferred integer coefficient \(\epsilon pq\), \(p>q>1\), \((p,q)=1\), two genuine nonunit prime factors of orders \(p,q\), with the larger actual prime finite noncyclic, its actual abelian cover an integral homology sphere, and a supplied genuine genus-at-most-two splitting of that prime. The smaller prime need not be a known lens or have a supplied low-genus splitting in this result.

Suppose the actual normalized local Laurent factor \(P\) is **one of the seven specified polynomial shapes** below, each centered by \(x^{-d}\). Under this extra exact polynomial premise the complete necessary arithmetic list is
\[
\begin{array}{l|r|l}
 x^dP(x)&d & (p,q,[h],\delta)\\\hline
 \Phi_{14}\Phi_{20}&7&(41,3,19,-1)\\
 \Phi_{12}\Phi_{22}&7&(43,2,19,+1),\ (67,3,31,+1)\\
 \Phi_{12}\Phi_{26}&8&(53,2,24,-1),\ (77,3,36,-1)\\
 \Phi_{20}\Phi_{38}&13&(77,2,37,+1)\\
 \Phi_6\Phi_{14}\Phi_{20}\Phi_{42}&14&(83,2,40,-1)\\
 \Phi_{18}\Phi_{51}&19&(103,2,36,+1)\\
 \Phi_{18}\Phi_{57}&21&(113,2,36,-1).
\end{array}
\]
Here \(h\) is the actual fibre unit modulo \(p\), represented by \([h]=\min(h\bmod p,-h\bmod p)\) up to sign; \(\delta=\pm1\) is the genuine relation \(h^2\equiv\delta30q\bmod p\). This is now an **all-order necessary theorem for these seven fixed polynomial shapes**, not merely a finite range \(p\le500\) scan. It does not classify all possible \(P\), assume all \(P\) are cyclotomic, or assert occurrence of any of the nine possible arithmetic rows in actual geometric surgery.

## 1. A finite order bound from the true three-cone Franz matching

The seven ordinary polynomial factors have the exact binomial description
\[
            x^dP(x)=\frac{\prod_{u\in U}(1-x^u)}
                               {\prod_{v\in V}(1-x^v)}
\]
with the following genuine finite lists (ordinary products, multiplicities counted):
\[
\begin{array}{l|l|l}
 x^dP &U&V\\\hline
 \Phi_{14}\Phi_{20}&1,14,20&7,10,4\\
 \Phi_{12}\Phi_{22}&1,12,22&6,4,11\\
 \Phi_{12}\Phi_{26}&1,12,26&6,4,13\\
 \Phi_{20}\Phi_{38}&1,20,38&10,4,19\\
 \Phi_6\Phi_{14}\Phi_{20}\Phi_{42}&1,20,42&10,4,21\\
 \Phi_{18}\Phi_{51}&1,18,51&9,6,17\\
 \Phi_{18}\Phi_{57}&1,18,57&9,6,19
\end{array}
\tag{1}
\]
These follow from the ordinary cyclotomic product identities, and are independently reproduced by exact monic integer division in §2. Each \(U\) has three distinct elements including \(1\); its two other elements are different from every element of \(V\), and no element of \(U\) is divisible by \(30\).

The actual larger prime has \((p,30)=1\), genuine Hopf base \(S^2(2,3,5)\), and a true unit resultant \(|\prod_{\xi^p=1}P(\xi)|=1\) by the actual abelian-cover theorem. We first check that every integer in both lists of (1) is a unit modulo \(p\). Apart from the primes \(2,3,5\) already coprime to \(p\), every prime \(\ell\) dividing an entry of that row's \(U,V\) occurs in one of its true factors \(\Phi_{\ell s}\) for \(s=2\) or \(3\): this is immediate from the displayed factors, with \(\ell=7,11,13,19,17\) as applicable. In particular \(s\) is coprime to \(p\). If \(\ell\mid p\), the absolute resultant of that monic factor with \(x^\ell-1\) is \(s^{\ell-1}>1\) by the binomial formula (at each primitive \(\ell\)-root the magnitude is \(s|1-\xi|/|1-\xi^s|\), and \(\xi=1\) contributes one). This integer factor divides its genuine resultant with \(x^p-1\) by integral polynomial multiplicativity; that resultant in turn divides the unit resultant of the supplied true \(P\), contradiction. This is the same exact full-root integral argument as in [the general actual torus-factor theorem, §1](poincare-r03-a-genuine-finite-noncyclic-low-genus-norm-one-prime-with-torus-shaped-local-polynomial-forces-a-two-three-five-pair.md#1-a-unit-actual-resultant-forces-coprimeness-of-the-torus-exponents).

Use the actual pure character coordinate \(x=t^q\), \(A=hq^{-1}, C=q^{-1}\bmod p\) of the phase theorem. Its genuine torsion magnitude at every nonidentity \(p\)-root is
\[
 |P(x)|=\left|\frac{(1-x^A)(1-x^C)(1-x)}
              {(1-x^{A/2})(1-x^{A/3})(1-x^{A/5})}\right|.
\]
Every exponent in this actual equality and (1) is a unit, so the full-root Franz lemma after cross multiplication and squaring gives the exact signed-residue multisets
\[
        \{[A],[C],[1]\}\sqcup[V]
                    =\{[A/2],[A/3],[A/5]\}\sqcup[U].
\tag{2}
\]
Brackets here denote individual residues modulo sign. The actual class \([A]\) cannot equal any \([A/a]\) with \(a=2,3,5\), because the unit cancellation would give \(p\mid a\pm1\), impossible for \(p\ge7\) coprime to \(30\). Thus \(A=\pm u\) for some actual list member \(u\in U\). Replace \(A\) by its allowed signed representative \(u\), and cancel its class against this one occurrence in \(U\). Multiply every signed residue by the genuine unit \(30\bmod p\). Equation (2) reduces to
\[
             [30C]\sqcup[L]=[R_u],\quad
   L=(30,30V),\quad R_u=(15u,10u,6u,30(U\setminus\{u\})).
\tag{3}
\]
The positive lists have respectively lengths four and five.

For any \(u\in U\), no deletion of one entry of \(R_u\) can make it literally equal to \(L\) as ordinary positive integer multisets. If \(u=1\), at least two of \(15,10,6\) remain after one deletion, whereas all members of \(L\) are multiples of \(30\). If \(u\ne1\), the other nonunit integer in \(U\) is not in \(\{1\}\cup V\). Its \(30\)-multiple in \(R_u\) does not belong to \(L\) and must be the deleted entry in any literal equality. The remaining entries include \(15u,10u,6u\), at least one not a multiple of \(30\) because \(30\nmid u\). Again equality is impossible.

Consequently \(p\) cannot exceed \(\max L+\max R_u\) for a genuine equality (3): were it larger, any signed residue match of entries from these positive lists would be an ordinary positive integer equality, since the sum of any two such entries is less than \(p\) and their difference has magnitude less than \(p\). Deleting the real \([30C]\)-matched entry would then yield the impossible literal equality. Taking the maximum over the three actual indices \(u\) gives respectively the rigorous order caps \(900,990,1170,1710,1890,2040,2280\) for the seven rows of (1). These caps are consequences of the genuine actual polynomial and phase hypotheses; they are not a numerical guess about what happens beyond a scan.

## 2. Exhaustion of the rigorously bounded integer residue equalities

The [exact targeted replay](poincare-r03-actual-seven-rare-three-cone-polynomial-all-order-replay.js) directly computes the ordinary polynomial of each binomial formula by integral long division, reproduces all the displayed \(\Phi\) products from \(x^n-1\) and its proper divisor factors, and checks its exact centered alternating coefficient list, augmentation one and reciprocal degree \(d\). This verifies that the seven shapes are the seven rare cyclic vectors of [the earlier finite phase scan](poincare-r03-an-exact-bounded-three-cone-noncyclic-mark-scan-has-four-common-and-seven-rare-local-polynomial-registers.md). This prior scan is only the motivation for asking about these particular seven polynomials, not the order bound or exhaustion argument.

For each of the three possible \(u\), the replay takes *all* integers \(7\le p\le\max L+\max R_u\) satisfying the proven unit requirements. For each possible deleted index \(j\) in the genuine five-slot \(R_u\), it checks equality of the remaining ordinary positive lists modulo signs, by mapping each actual member \(a\) to \(\min(a\bmod p,-a\bmod p)\) and sorting with multiplicity. A match forces \([30C]=[(R_u)_j]\), and hence
\[
                    q=\pm30(R_u)_j^{-1}\bmod p,\quad
                    h=\pm uq\bmod p.
\]
Both possible \(q\)-signs are tested in the real range \(1<q<p\), with \(h\) recorded up to sign. The actual support radius requires \(p>(2d-1)q\), exactly equivalent to \(d\le\lfloor\lceil p/q\rceil/2\rfloor\). The remaining actual congruence is \(h^2/(30q)=\pm1\bmod p\) by the genuine phase theorem; the replay tests these units exactly and records the corresponding sign \(\delta\). Repeated choices producing the same actual signed row are deduplicated. All exponent and modular arithmetic fits within exact integer range, with ordinary polynomial division using arbitrary-precision integers.

Running the unchanged source with \(\texttt{const m=\{exports:\{\}\};Function("module",raw)(m);m.exports.run();}\) gives:
\[
\begin{array}{l|r|r|r}
 x^dP &\text{rigorous order cap}&\text{deleted-index residue matches before sign/support}&
                  \text{marked rows after all tests}\\\hline
 \Phi_{14}\Phi_{20}&900&1&1\\
 \Phi_{12}\Phi_{22}&990&2&2\\
 \Phi_{12}\Phi_{26}&1170&8&2\\
 \Phi_{20}\Phi_{38}&1710&10&1\\
 \Phi_6\Phi_{14}\Phi_{20}\Phi_{42}&1890&3&1\\
 \Phi_{18}\Phi_{51}&2040&2&1\\
 \Phi_{18}\Phi_{57}&2280&7&1
\end{array}
\]
The exact deduplicated outputs are precisely the nine displayed marked rows. They happen all to lie below \(p=500\), but that earlier bound plays no role in this proof. Every actual occurrence of these seven supplied polynomial shapes must lie in this all-order list. No sufficiency for actual occurrence or general classification of other local polynomial shapes is proved.
