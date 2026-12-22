# The five-crossing filling equality in genus two forces reduction

**Conditional theorem.** Let \(A\cup_\Sigma B\) be a genus-two Heegaard splitting with the onto common-kernel homomorphism \(\Phi:\pi_1(\Sigma)\to F_2\times F_2\) (e.g. \(M\) is simply connected). If a shortest nontrivial common-cover geodesic projects to a **filling** class with exactly five unordered crossing pairs, the given splitting is weakly reducible (and is reducible when \(M\) is simply connected). Consequently a strongly irreducible genus-two, distance-\(\ge3\) splitting with the onto property requires at least **six unordered crossing pairs** for every common-cover systole. This does not address a nonfilling five-crossing systole, Hempel distance two, or larger filling support.

The [filling equality structure](R198-filling-equality-extreme-polygon-incidence.md) supplies ordinary double points, two genuine high/low convex pentagonal disk faces, and a single middle disk. Its signed model, after relabeling and if needed swapping extremes, is \(h:i\mapsto i+1\), \(\ell:i\mapsto i+2\bmod5\) with vertex labels \(0,1,2,3,4\). Fix the notation there: the tag \(a_i\in G\) takes the reference low lift's vertex \(i\) to the reference high lift's vertex \(i\); the two extreme disks give a two-vertex graph of five incidence edges, so the \(a_i a_0^{-1}\) generate \(G\). Normalize \(a_0=1\). The middle disk and the closed lifted curve give respectively
\[
 R=a_2^{-1}a_1a_3^{-1}a_2a_4^{-1}a_3a_4a_1^{-1}=1,\qquad
 C=a_2^{-1}a_3a_1a_3^{-1}a_4a_1^{-1}a_2a_4^{-1}=1 .
\tag{1}
\]
These are ordered group relations, not exponent identities.

## 1. Each projection has one pure-zero crossing

Let \(s_i\in G\) be the actual positive-deck intersection label at crossing \(i\); the support consists of the five \(s_i\)'s and their inverses with opposite signs. In each coordinate, the multiset of positive values is invariant under inversion by the zero signed row and column sums. Each has odd cardinality five, so the coordinate identity occurs an odd number of times among the positives. It cannot occur three or five times: the corresponding support row or column would have degree at least six, requiring at least six opposite vertices of degree at least two, hence at least twelve total support edges. Thus it occurs exactly once in each coordinate, at possibly named vertices \(k_A,k_B\) which are distinct because \(s_i\ne1\).

## 2. An actual pure zero forces two exact equal tag pairs in that free factor

Fix one factor where the positive intersection at vertex \(k\) projects to 1. Rotate the cyclic names so \(k\) is now 0. Choose the high polygon reference at the high-to-low visit of 0, and the low reference adjacent at that same visit, so \(a_0=1\). Changing either polygon reference replaces all \(a_i\) by the same left and right translates, preserving equality of their factor values, while a common conjugation of deck displacement does not affect its triviality.

The high-to-low departure order of the true lifted \(c\) is \(0,3,1,4,2\); the first low-to-high return is at vertex 2 into the high lift \(a_2^{-1}H\). Its next high departure is 3, and its second low-to-high return is at vertex 0 in the high lift \(a_2^{-1}a_3H\). Thus the actual displacement from the second visit's lift of 0 to the first's is \(a_3^{-1}a_2\) (reversing the sign convention would invert it, with the same triviality condition). In the selected factor write \(x_i\) for the projected \(a_i\). The pure zero implies \(x_3=x_2\).

Put \(b=x_1x_4^{-1}\). In (1), substitution of \(x_3=x_2\) first reduces \(R\) to
\[
        x_2^{-1}b\,x_2 b^{-1}=1 .
\]
After using this commutation, \(C\) reduces to
\[
        b\, x_4 \,b^{-1} x_4^{-1}=1 .
\]
If \(b\ne1\), both \(x_2\) and \(x_4\) lie in its cyclic centralizer in \(F_2\), so all the \(x_i\) generate a cyclic group. This is impossible by the onto projection and the incidence-graph generators. Therefore \(x_1=x_4\) and \(x_2=x_3\). The elements \(x_1,x_2\) generate \(F_2\), so each is nonidentity and they are distinct. In the original cyclic names the exact pair coincidences in this factor are precisely
\[
            \{k-1,k+1\},\qquad \{k-2,k+2\}\quad(\bmod 5).
\tag{2}
\]
The singleton \(k\) has a different factor value from both pairs. No assertion about any metric equality or abelianization is used here.

## 3. The two polygonal carriers give actual disks with at most one crossing

Choose any \(v\) distinct from \(k_A,k_B\). Let \(w\) be the vertex paired with \(v\) in the first-factor pattern (2), and \(w'\) in the second. They satisfy \(v+w\equiv2k_A\) and \(v+w'\equiv2k_B\pmod5\), so \(w\ne w'\). Each pair \(\{v,w\}\) and \(\{v,w'\}\) determines an embedded circle on \(\Sigma\): go from one vertex to the other by its high-disk chord, and return by its low-disk chord. If two vertices are adjacent in one face, its chord is that boundary edge. The two extreme polygons have disjoint interiors, no common edges, and no repeated vertices; a chord meets their boundaries only at its endpoints except when it is one whole boundary edge. Each resulting circle is therefore simple.

The circle joining \(v,w\) has deck displacement \(a_w a_v^{-1}\) up to global conjugacy/inversion, because its high leg followed by its low leg switches to \(a_w Q\) at \(w\) and returns above \(v\) in \(a_w Q\). Thus its first coordinate is trivial while its second is nontrivial: in the second coordinate \(w\) is not the unique other vertex paired with \(v\). This proves its essentiality in \(\Sigma\) and null-homotopy in \(A\). Similarly the circle joining \(v,w'\) is essential and null-homotopic in \(B\).

Within each strictly corner-convex polygon the two chords emanate from \(v\) in distinct directions and are disjoint outside \(v\) (the straight Klein chords make this immediate; no other vertex can lie on one of these chords). The total traces thus meet at most at \(v\). In a small disk at \(v\) reconnect the two pairs of local arc endpoints disjointly or with a single transverse crossing, according to their order. Outside this disk nothing changes, and each particular curve is isotoped or homotoped through the disk relative to its other points, so its essentiality and handlebody kernel are unchanged. Dehn's lemma gives an actual A-disk and B-disk with these boundaries. If the boundaries are disjoint, this is weak reduction. If they cross once, their embedded once-punctured torus neighborhood has an essential boundary (ambient genus is two), and that boundary is the commutator of the two meridians. It is trivial in each handlebody and hence a common essential meridian by Dehn's lemma. This last step needs no prior identification of \(M\) with \(S^3\).

The proof is specific to the filling equality pentagons. In particular, when \(d\ge3\) and \(g=2\), all nontrivial common-kernel classes fill; the preceding bound rules out \(N<5\), and the actual chord construction here rules out \(N=5\) under strong irreducibility.