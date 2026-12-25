# A nonzero rational instanton L-space surgery over rank one determines the entire signed rank function and Alexander threshold

**R554 — true rank-one ambient and positive genus; no ambient recognition.** Supply an actual knot \(K\) of positive Seifert genus in an integral homology sphere \(Y\) with \(\dim I^\#(Y)=1\), and an actual nonzero rational instanton L-space surgery. Write its sign as \(\epsilon=\pm1\). Let \(d\ge0\) denote the maximal Laurent degree of the actual symmetric normalized Alexander polynomial, which is zero if the polynomial equals 1, and put \(a=\max(0,2d-1)\).

Then the actual Alexander coefficients are \(0,\pm1\), alternating over nonzero grades, and the full marked rank function at every actual reduced nonzero slope \(u/v\), \(v>0\), is

\[
 \boxed{\quad R(u,v)=\dim I^\#(Y_{u/v}(K))=v a+|u-\epsilon v a|.\quad}   \tag{1}
\]

For \(a>0\), the instanton L-space slopes are **exactly** those with \(\epsilon u/v\ge2d-1\); no opposite-sign nonzero slope is an instanton L-space. If \(a=0\), all nonzero rational slopes are instanton L-spaces (only this stated rank conclusion, not an arbitrary knot recognition). If the supplied knot exterior is irreducible, then \(d=g(K)>0\) and it is genuinely fibred, so the actual one-sided rational threshold is \(2g(K)-1\). This is a statement about actual boundary marks over an arbitrary rank-one integral homology sphere, not about strongly quasipositive knots or arbitrary occurrence.

## 1. From one actual rational L-space slope to the real integer coherent chain

The [actual rank-one signed rational rank theorem](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md) supplies, for positive-genus \(K\) in this genuine ambient, integers \(r,\nu\) with \(r\ge|\nu|\) such that

\[
                         R(p,q)=qr+|p-q\nu|
\]
at every actual reduced nonzero slope. Orient the genuine pair so the supplied instanton L-space slope is positive \(p/q\), \(p,q>0\), replacing \((Y,K)\) by its actual mirror \((-Y,\bar K)\) if necessary. Because the actual filled \(H_1\) has order \(p\), its rank is \(p\), so
\[
                             p=qr+|p-q\nu|.
\]
If \(p-q\nu<0\), this says \(2p=q(r+\nu)\ge2q\nu>2p\), impossible. Thus \(p-q\nu\ge0\) and equality forces \(r=\nu\ge0\), \(\nu\le p/q\). Every sufficiently large positive integer \(m\) is therefore an actual instanton L-space slope by the same rank formula.

The [actual integral L-space coherent-chain theorem](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) now applies to those true integer fillings. Its primary input is Li--Ye Theorems 5.1 and 5.14 for **arbitrary** integral homology spheres of framed rank one, not an \(S^3\)-specific theorem. It supplies the alternating Alexander coefficient conclusion. In the orientation where the actual integer L-space surgeries are negative, its genuine positive chain has extreme Seifert grades \(l,h\) with \(h-l=2d\), and every bent \(H(A_s)\) has rank one. When \(d>0\), the actual plus/minus homological projections are:
\[
 \begin{array}{c|cc}
 &\pi^+&\pi^-\\\hline
 s\le l&\text{isomorphism}&0\\
 l<s<h&0&0\\
 s\ge h&0&\text{isomorphism}
 \end{array}
\]
as proved from the actual coherent basis in that theorem. These are actual knot data for the mirror if the present orientation has positive L-space surgery.

## 2. Count a real opposite-sign integer filling, including \(d=0\)

Use these same positive-chain data in the orientation with negative integer L-space surgery, but now compute the actual **opposite-sign** integer surgery of magnitude \(m>0\) with the primary Li--Ye integral surgery formula. Their [Theorem 1.1, physical p.3](https://arxiv.org/pdf/2206.10077#page=3) allows every nonzero integer cone shift \(b\), with target of \(\pi^+\) shifted from \(s\) to \(s+b\), target of \(\pi^-\) left at \(s\), and genuine filling \(Y_{-b}\). Set \(b=-m\) for the opposite-sign filling. If \(d>0\), the exact two target tails are now \(s\le l-m\) from the plus iso tail, and \(s\ge h\) from the minus iso tail. They are **disjoint** for all \(m>0\). The \(a=h-l-1\) interior sources have zero projections, so the kernel has dimension \(a\); the uncovered target gap between the two tails has length \(m+h-l-1=m+a\), so the cokernel has dimension \(m+a\). All other direct-sum slots cancel by isomorphisms. The genuine opposite-sign rank is therefore \(m+2a\). No scalar choice or zero-slope cone is used.

For completeness if \(d=0\), the actual coherent chain has just a single generator in some grade \(l=h\), since all nonzero grades have Euler magnitude one with no cancellation and the normalized polynomial is \(1\). Each bent and one-sided group is one-dimensional. The source slots \(s<l\) and \(s>l\) give the genuine plus-only and minus-only isomorphisms, respectively. In the opposite-sign integer calculation with \(b=-m\), their image tails are \(s\le l-m-1\) and \(s\ge l+1\). The gap \(l-m,\ldots,l\) has \(m+1\) targets. The single remaining source, at \(s=l\), maps nontrivially into both distinct gap endpoints \(l-m,l\), with each component an isomorphism; this source contributes zero kernel and one rank in that gap. Hence the whole opposite-sign rank is exactly \(m=m+2a\) also for \(a=0\).

Restore the orientation of §1 in which the supplied rational L-space slope was positive. Its actual negative integer filling at \(-1\) is this opposite-sign filling, so its rank is \(1+2a\). The signed rank theorem in that orientation, with \(r=\nu\ge0\) already established, instead gives
\[
                          R(-1,1)=r+|-1-\nu|=1+2\nu .
\]
Consequently \(\nu=r=a\), including the genus-one possibility \(a=1\) and the degree-zero possibility \(a=0\); these possibilities cannot be conflated just by computing the positive integral rank at \(+1\). This identifies the signed full rational law (1). A final reversal of the genuine orientation, if one was made, changes \(\nu\) to \(-\nu\) and the actual slope sign, but not \(r\). Solving \(R(u,v)=|u|\) in (1) gives exactly the stated intervals.

## 3. Actual fibred exterior under the stated irreducibility guard

In the irreducible positive-genus knot exterior case, the actual top-grading identification and taut nonvanishing used in §3 of the integral coherent-chain theorem give \(l=-g\), \(h=g\), hence \(d=g\). The true knot-instanton top group is rank one by the same coherent chain. Let \(X\) be the actual exterior and \(F\) its minimum-genus once-longitudinal surface. The real cut \(C=X|F\) with its genuine sutures is taut and balanced; its sutured instanton group is that one-dimensional top group. Also \(H_2(C;\mathbb Z)=0\): the actual exterior has \(H_2(X;\mathbb Z)=0\) by the homology-sphere hypothesis, and the Mayer--Vietoris sequence for \(X=C\cup(F\times I)\), with intersection the two actual horizontal copies of \(F\), injects \(H_2(C)\) into \(H_2(X)\) since \(F\) has boundary. The cut is connected since the actual meridian has algebraic intersection one with \(F\).

Apply [Ghosh--Li, Theorem 1.2 and Remark 1.3, physical p.2](https://arxiv.org/pdf/1910.10842#page=2) with \(k=0\): a taut balanced sutured manifold with \(H_2=0\) and instanton rank \(<2\) has depth zero and is a product sutured manifold. Thus this genuine cut is \(F\times I\) with its actual horizontal regions, and rejoining the two true copies of \(F\) makes \(X\) a surface bundle over the circle with fibre \(F\), whose boundary is the actual preferred longitude. This proves the asserted fibredness, without importing the closed-ambient-specific fibre theorem or assuming strong quasipositivity.
