# The actual wrapped five-track inside rim is diskbusting at every order at least twenty-four

Supply the [actual wrapped inside drilled attaching register](poincare-r03-the-actual-wrapped-five-track-inside-arc-has-a-marked-four-letter-drilled-attaching-register.md) in the genuine genus-three handlebody. If \(j=2m\ge24\), the real attaching rim is diskbusting. The genuine inside drilled arc exterior \(S_\alpha\) is therefore irreducible and its actual genus-two boundary injects. The physical register, not just the original two-generator Alexander word, is necessary for this conclusion. The \(j=16\) row is not asserted diskbusting.

## 1. Analytic cyclic register in the two residue families

Write uppercase for inverse letters, and in this section use \(d\) as a placeholder for the literal word \(Bca\) from the physical register (not a fourth free generator). The two families are \(m=10h+2\) with \(h\ge1\), and \(m=10h+8\) with \(h\ge1\) in the claimed range. Start at track \(0\) and group successive true chronological tracks into pairs. Since \(2(5-m)\equiv10\bmod j\), their actual indices are
\[
                         x=10k\bmod j,\qquad
                         x+5-m\bmod j,\qquad 0\le k<m .
\]
At \(x=0\) the pair letters are \(aa\). In increasing \(x\), the following entire integer intervals give the other literal pairs (an empty interval contributes nothing):
\[
\begin{array}{c|ccccccc}
x&[1,m-5]&[m-4,m-2]&[m-1,m]&[m+1,j-10]&[j-9,j-7]&[j-6,j-5]&[j-4,j-1]\\\hline
\text{pair}&da&bd&cd&ad&ab&ac&aa .
\end{array}
\]
Indeed for \(x\le m-5\) the second coordinate is either \(0\) or greater than \(m\). Otherwise it is \(x-(m-5)\), which passes through the actual \(d,b,c,a\) intervals in exactly the stated order. Thus there is no further wrap convention. For each of the five consecutive sweeps of \(10k\) through intervals \([p j,(p+1)j)\), \(0\le p<5\), the initial residues of \(x\) are correspondingly
\[
  (0,6,2,8,4)\quad (m=10h+2),\qquad
  (0,4,8,2,6)\quad (m=10h+8).
\]
They increase by ten within that sweep until reaching \(j\); these are the first residues of \(10k-pj\). Consequently the paired word in each sweep, with powers of parentheses denoting repeated pairs, is
\[
\begin{array}{c|l|l}
p&m=10h+2&m=10h+8\\\hline
0&aa(da)^{h-1}bd(ad)^{h-1}aa&aa(da)^h(ad)^h ac\\
1&(da)^h(ad)^{h-1}ab&(da)^h bd(ad)^h aa\\
2&(da)^h cd(ad)^{h-1}aa&(da)^h cd(ad)^{h-1}ab\\
3&(da)^{h-1}bd(ad)^{h-1}ac&(da)^{h+1}(ad)^h aa\\
4&(da)^h(ad)^h&(da)^h bd(ad)^h .
\end{array}
\]
Here \(m\ge12\), so the last truncated sweep really reaches its last listed residue before \(k=m\). The table also includes \(h=1\) by taking zeroth powers empty. It is a direct arithmetic paraphrase of the retained actual tracks, not a finite sample assertion.

## 2. Actual free basis moves and spanning Whitehead cycles

First replace the generator \(c_{\rm old}\) by the genuine free generator \(c=B c_{\rm old}a^2\), keeping \(a,b\). In the new basis every occurrence of \(c_{\rm old}\) is \(bcA^2\) and the placeholder \(d\) is \(cA\). Thus pair \(da\) reads \(c\) and \(ad\) reads \(acA\). Next use the free basis \(a_{\rm new}=a c^{h-1}\), \(b_{\rm new}=b c^h\) in the \(10h+2\) family, and \(a_{\rm new}=a c^h\), \(b_{\rm new}=b c^{h+1}\) in the \(10h+8\) family, keeping \(c\). Multiplying the five sweep rows in order and freely reducing gives the following cyclic words, again dropping the new subscripts:
\[
\begin{array}{c|c|c}
m&Z&\text{cyclic word}\\\hline
10h+2&A c^{h-1}A c^h& a b a c a b^2\,Z\,a b^2\,Z\,a c\\
10h+8&A c^h A c^h& a^2 b\,Z\,b a b\,Z\,b a^2 b .
\end{array}
\]
For a check of the reduction before the second basis move, the first family gives \(a c^{h-1} b c^h a c^h a c^{h-1} b c^h b c A^2 c^h a c^{h-1} b c^h b c A^2 c^h a c^h\); the second gives \(a c^h a c^h b c A^2 c^h b c^{h+1} a c^h b c A^2 c^h b c^{h+1} a c^h a c^h b c^{h+1}\). All changes here are free basis changes in the actual handlebody, where the physical theorem has already identified the marked curve.

In the Whitehead graph use an edge \(X-y\) for a turn \(xy\). For \(h\ge2\) the first family visibly has the spanning cycle \(a,c,C,A,b,B,a\); use the turns \(Ac,cc,cA,ab,bb,ba\) in that order for its edges. The second family has \(a,c,C,b,A,B,a\) from \(Ac,cc,cb,ab,bA,ba\). Thus both graphs are connected and have no cut vertex in these ranges. For the two actual \(h=1\) words, the following explicit Whitehead substitutions give spanning cycles as well. For multiplier \(s\) and displayed set \(U\), fix \(s,s^{-1}\) and replace any other letter \(x\) by \(s^{1_U(x)}x s^{-1_U(x^{-1})}\). Cyclically reduce after each substitution. These are genuine free automorphisms, and the listed reduced words use that substitution without any minimization oracle:
\[
\begin{array}{c|c|l}
m& (s,U)&\text{reduced word after the move}\\\hline
12&(a,aC)&bacbbAAcbbAAcc\\
  &(b,bC)&acbAAcbAAcBc\\
  &(a,abcC)&acbAcbAcABc\\
  &(a,abcC)&acbcbcAABc\\
  &(c,Bc)&acbbAAcBc\\\hline
18&(a,aB)&abAAcAcbbAAcAcbab\\
  &(a,ac)&abAccbbAccbab .
\end{array}
\]
The final words display spanning cycles \(a,c,b,C,B,A,a\) and \(a,c,C,b,A,B,a\), respectively, by the same turn convention. The auxiliary finite rows thus prove the assertion for the first member of each family as well.

By [Stallings, Theorem 2.4](https://citeseerx.ist.psu.edu/document?doi=73ecec0811b4249524a2aa1d1292d0181d1c49dd&repid=rep1&type=pdf#page=9), the resulting connected graphs with no cut vertex exclude placement of the true attaching word in a proper free factor. Every actual disk disjoint from the rim would give just such a placement. Thus the genuine rim is diskbusting. Its abelianized class is nonzero (already the \(a\)-count of the physically marked register is \(j-5\)), so its true surface curve is nonseparating; compressing the original handlebody boundary along it yields the actual connected genus-two drilled boundary. The classical [handle-addition lemma, Culler--Gordon--Luecke--Shalen Lemma 2.1.1](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=32) applies just as in the [genuine clean outer diskbusting argument](poincare-r03-a-clean-outer-pants-arc-with-nonunit-positive-fibre-distance-has-incompressible-drilled-boundary.md#2-the-true-rim-has-a-spanning-whitehead-cycle). It gives the irreducible inside and injected boundary. No assumption about the exterior of the original knot or the closed original is needed for this inside conclusion.