# Proportional actual center contributions give a linear noncyclic four-shape guard at \(142d\)

Supply the actual phase-theorem and rank-minimal surgery hypotheses of [the central and marked coefficient-count theorem](poincare-r03-central-and-marked-coefficient-counts-sharpen-the-actual-noncyclic-four-shape-linear-guard.md): a genuine framed-rank-one integral homology sphere source, genuine rank-minimal preferred integer surgery \(\epsilon pq\), two actual nonunit prime factors of coprime orders \(p>q>1\), with actual larger prime finite noncyclic, integral-homology-sphere true full abelian cover and supplied genuine genus-at-most-two splitting. Its true local polynomial \(P(x)\) is nonflat, reciprocal, with alternating nonzero unit integer coefficients and augmentation one. Let \(d\ge1\) be its actual centered radius. No cyclotomicity premise or smaller-prime geometric hypothesis is used.

Then the stronger sufficient guard
\[
                              \boxed{p>142d+10}
\tag{1}
\]
already forces the actual four-shape necessary list
\[
       T_{2,3,\mathrm{sym}},\quad T_{2,5,\mathrm{sym}},\quad
       T_{3,5,\mathrm{sym}},\quad x^{-15}\Phi_6\Phi_{10}\Phi_{15}\Phi_{30}^2 .
\]
The new mechanism compares **all** genuine center-contributing short congruences simultaneously: at this order they are proportional as rational numbers, and their true gcd gives a much smaller exponent direction. A finite alternating support cannot attain a positive maximal off-center autocorrelation; that excludes even a single large contributing center. This is a restriction on actual polynomial and rank data, not recognition of a knot or a closed source, and does not assert any outcome below the guard.

## 1. A signed support fact, not a knot-theory realization assumption

Write \(P=\sum_{i\in S}c_i x^i\), with its genuine ordered finite support \(S\subset[-d,d]\cap\mathbb Z\), \(c_i=\pm1\) and consecutive nonzero signs opposite. Since \(P\) is reciprocal and nonflat, its support cardinality \(N=|S|\) satisfies \(N\ge3\). In fact the extreme two exponents are distinct and the total number of nonzero coefficients is odd by actual augmentation one. Write \(B_j\) for the ordinary Laurent coefficient of \(P^2\) at exponent \(j\). Its reciprocal symmetry gives
\[
                  B_0=N,\qquad
                  B_j=\sum_{i\in S\cap(j+S)}c_i c_{i-j}.
\tag{2}
\]
For every nonzero integer \(j\),
\[
                       |B_j|\le N-1,\qquad B_j\le N-2.
\tag{3}
\]
Indeed \(S\) cannot equal its nonzero translation \(j+S\) because it is finite, so the intersection has at most \(N-1\) entries, proving the absolute bound. If it has at most \(N-2\), the second bound is immediate. Otherwise it has precisely \(N-1\) entries. Regard the finite \(S\) as a directed graph, joining actual elements \(i\) and \(i+|j|\) whenever both lie in \(S\). Each component is a finite directed path (or one vertex). The number of actual edges is exactly \(|S\cap(j+S)|=N-1\), because counting the overlap for either sign of the step counts the same adjacent pairs. Hence there is only one component. The entire actual \(S\) is one arithmetic progression of step \(|j|\). Its consecutive ordered coefficients have opposite signs, so every signed product in (2) is \(-1\), giving \(B_j=-(N-1)\), not \(+(N-1)\). Therefore the positive bound in (3) holds in every case. This combinatorial fact uses actual support alternation rather than an assumption about generic Fourier values.

## 2. The proportional contributing-center gcd has size at most five

Keep the genuine pure character marks \(A=hq^{-1}=30s,\ C=q^{-1}\pmod p\), with actual \(s\) a unit and \(p\) coprime to \(30\). The actual marked fibre self-pairing gives \(A^2\equiv\delta30C\bmod p\), \(\delta=\pm1\). As in the earlier exact phase proofs, write \(U_j=2-x^j-x^{-j}=U_{-j}\); the squared true all-root equality is
\[
                 P^2 U_{15s}U_{10s}U_{6s}=U_1U_AU_C
                                      \quad\bmod(x^p-1).
\tag{4}
\]
Under (1), \(p>31,4d,124d\).

The residue-zero coefficient on the right of (4) is at most \(12\), improving the previous coefficient bound in this genuine linked setting. The three all-zero terms contribute \(8\); a term with one nonzero unit exponent cannot land at zero. A term with two nonzero exponents has coefficient \(+2\); for each unordered pair of marked exponents there are at most two opposite sign choices that can land at zero, and only if their signed residue classes agree. There is at most **one** matching unordered pair among \(1,A,C\). Indeed if at least two pairs agree up to sign, all three agree up to sign, so \(A=\pm1\), \(C=\pm1\). The genuine squared-linking congruence \(A^2\equiv\delta30C\bmod p\) then gives \(p\mid29\) or \(p\mid31\), impossible since \(p>31\). Thus two-nonzero terms contribute at most four, while three-nonzero terms contribute at most zero because each coefficient is \(-1\). This proves the claimed at-most-\(12\) bound, including all actual modular collisions.

On the left of (4), the exact ordinary product of the three marked \(U\)'s has the formal central shift zero with coefficient \(8\). Its other positive formal shifts and coefficients \(m_k\) are precisely
\[
\begin{array}{c|rrrrrrrrrrrrr}
 k&1&4&5&6&9&10&11&15&16&19&21&25&31\\\hline
 m_k&-1&2&2&-4&2&-4&-1&-4&2&-1&2&2&-1
\end{array}
\tag{5}
\]
and the corresponding negative shifts have the same coefficients. This is the direct expansion \(15i+10j+6l\), \(i,j,l\in\{-1,0,1\}\), using the products of the indicated \(2,-1\) coefficients; the list includes all 27 distinct formal shifts. Since \(p>31\), no noncentral actual \(ks\) is zero modulo \(p\). Since \(p>4d\), two exponents in the reserved ordinary \(P^2\) support interval \([-2d,2d]\) cannot collide modulo \(p\). The genuine central packet therefore contributes exactly \(8N\) to residue zero.

Let \(K_0\) be the set of all positive formal indices \(k\) in (5) whose actual packet contributes a nonzero coefficient at residue zero. For each such \(k\) there is a unique integer \(b_k\) with
\[
                      |b_k|\le2d,\quad b_k\ne0,\qquad
                      ks\equiv b_k\bmod p,\quad B_{b_k}\ne0 .
\]
This is because the actual contributing coefficient of \(P^2\) has the exponent \(-b_k\), and reciprocity gives \(B_{-b_k}=B_{b_k}\). Nonzero of \(b_k\) follows from the distinct actual center and \(p>31\). The opposite packet contributes exactly the same signed coefficient, again by reciprocity. Thus the actual central coefficient on the left is
\[
                         8N+2\sum_{k\in K_0} m_k B_{b_k}.
\tag{6}
\]
It follows that \(K_0\ne\varnothing\): otherwise the value \(8N\ge24\) exceeds the right-hand bound \(12\). In fact it cannot have only one member. If it had just \(k\) and \(|m_k|\le2\), (3) gives (6) at least \(8N-4(N-1)=4N+4\ge16\). In the only remaining coefficient possibility \(m_k=-4\), use the genuine *positive* bound \(B_{b_k}\le N-2\) in (3), to get (6) at least \(8N-8(N-2)=16\). Either contradicts the at-most-\(12\) right coefficient. Thus \(K_0\) has at least two actual distinct positive indices.

For any \(k,l\in K_0\), the true congruences give \(l b_k-k b_l\equiv0\bmod p\), while the magnitude of this ordinary integer is at most \(2d(k+l)\le124d<p\). This proves exact equality \(l b_k=k b_l\). Thus all the genuine signed rational numbers \(b_k/k\) coincide exactly. Put \(a=\gcd_{k\in K_0}(k)>0\). Taking any actual integral Bézout coefficients for this finite set of positive indices gives
\[
         a s\equiv b\bmod p,\qquad
         b=\sum_{k\in K_0} n_k b_k=(a/k)b_k\in\mathbb Z,\quad
                    \sum_{k\in K_0}n_k k=a .
\]
This does not divide a congruence by a possible nonunit: it takes a genuine integer combination, and then uses the exact rational proportionality. The resulting \(b\) is nonzero, since each \(b_k\ne0\). From the explicit positive list (5), every pair of distinct indices has gcd at most \(5\): the only repeated prime divisors are \(2,3,5\), with no two entries sharing a product of these primes or a common prime-power divisor exceeding \(5\). Hence \(a\le5\). Since \(K_0\) has at least two distinct positive multiples of \(a\), at least one is at least \(2a\), and the exact proportionality gives \(|b|=(a/k)|b_k|\le d\). We have therefore obtained the stronger genuine short relation
\[
                         1\le a\le5,\qquad 0<|b|\le d,\qquad
                         as\equiv b\bmod p .
\tag{7}
\]
This is a true statement about the actual family of all contributing packet indices. It does not infer proportionality from a single arbitrarily chosen overlap.

## 3. Combine with the actual marked coefficient and ordinary classification

The exact residue-\(C\) coefficient argument of [the central and marked coefficient-count proof, §2](poincare-r03-central-and-marked-coefficient-counts-sharpen-the-actual-noncyclic-four-shape-linear-guard.md#2-the-actual-coefficient-at-the-marked-residue-c-removes-another-factor-of-two) uses only the genuine equation (4), genuine units and \(p>4,d\ge1\), independently of the older larger guard. It shows
\[
                    C\equiv a's+b'\bmod p,\qquad
                    |a'|\le31,\quad |b'|\le2d .
\]
For recall, in the rearranged equation \(P^2U_{15s}U_{10s}U_{6s}-2F=-(x^C+x^{-C})F\), \(F=U_1U_A\), the actual coefficient at \(C\) of the right without its sign is \(F_0+F_{2C}>0\). This is checked with all collisions by distinguishing \(A=\pm1\) from the four distinct negative-shift positions when \(A\ne\pm1\). The true nonzero left coefficient at \(C\) then gives the displayed support relation.

Substitute \(x\mapsto x^a\) in the true cyclic identity (4) with the \(a,b\) of (7); no invertibility of \(a\) is needed. Set \(e=a'b+ab'\); this is nonzero because \(e\equiv aC\bmod p\), the actual \(C\) is a unit and \(0<a<p\). Then the exact cyclic equality is
\[
                     P(x^a)^2 U_{15b}U_{10b}U_{6b}
                               =U_aU_{30b}U_e .
\]
Its true ordinary Laurent radii now satisfy
\[
           R_L=2da+31|b|\le41d,\qquad
           |e|\le31d+10d=41d,\qquad
           R_R=a+30|b|+|e|\le71d+5 .
\]
The guard (1) makes twice the maximum radius less than the actual number \(p\) of distinct unit roots. Hence the ordinary polynomial obtained by multiplying the Laurent difference by \(x^{71d+5}\) vanishes identically by degree and all-root evaluation. This is an exact ordinary identity.

Use the genuine augmentation \(P(1)=1\) and compare the order-six vanishing coefficient at one, exactly as in the earlier linear guard proof: \(U_j=-j^2(x-1)^2+\cdots\) for every nonzero integer \(j\), so \((15b\cdot10b\cdot6b)^2=(a\cdot30b\cdot e)^2\), giving \(a|e|=30b^2\). Substitute \(x\mapsto x^a\) once more in this *ordinary* identity, without further cyclic interpolation. The result is precisely
\[
               P(x^{a^2})^2 U_{15ab}U_{10ab}U_{6ab}
                                  =U_{a^2}U_{30ab}U_{30b^2}.
\]
The already proved exact ordinary-binomial classification in [the actual packet-window theorem, §4](poincare-r03-the-actual-noncyclic-three-cone-fibre-mark-forces-cyclotomicity-in-a-large-order-packet-window.md#4-the-same-exact-ordinary-identity-forces-exactly-four-polynomial-shapes) applies to this equality with no additional size requirement. It uses the genuine normalized constant sign, extreme Laurent degrees, a primitive-root pole contradiction, and the resulting finite integer degree equation; its only four possibilities are the stated polynomials. This proves the guard (1), with no need for any cyclotomic assumption, enumeration, or topological conclusion from arithmetic acceptance.
