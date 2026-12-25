# An actual large rational hat surgery has an exact ambient and central knot-complex decomposition

Supply a genuine positive-genus knot \(K\) of actual genus \(g\) in an oriented integral homology sphere \(Y\), and a genuine positive reduced slope \(p/q>2g-1\), \(p,q>0\). Use the actual hat surgery complexes \(\widehat A_s=C\{\max(i,j-s)=0\}\), \(\widehat B=C\{i=0\}\) of its genuine preferred-normalized \(CFK^\infty\). As ungraded groups, including the stated multiplicities of genuine \(\operatorname{Spin}^c\) summands, one has
\[
 \widehat{HF}(Y_{p/q}(K))
 \ \cong\ \widehat{HF}(Y)^{\oplus\, (p-(2g-1)q)}
       \ \oplus\
       \bigoplus_{s=-g+1}^{g-1}H_*(\widehat A_s)^{\oplus q}.
\tag{1}
\]
This is an ungraded isomorphism over \(\mathbb Z\), with the analogous formula over a field, not an absolute-grading equality or an identification of cobordism maps. In particular if the actual whole recipient is a Heegaard Floer L-space, then the genuine source is one and **every** actual \(\widehat A_s\) has homology the coefficient group in rank one. The result requires neither an identification of \(Y\) with the sphere nor any instanton-rank premise.

## 1. The exact rational indices partition the true residue classes

By [the rational ambient-block theorem](poincare-r03-an-actual-rational-surgery-strictly-beyond-the-genus-threshold-retains-a-hat-heegaard-floer-ambient-block.md), using the genuine actual adjunction-bound tail maps and [Ozsváth--Szabó, *Knot Floer homology and rational surgeries*, §7.1 Theorem 7.3, physical p.45](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=45), the integer labels
\[
                    gq\le i\le p-(g-1)q-1
\]
give \(N=p-(2g-1)q>0\) distinct actual residues, each with total hat homology the actual ambient group \(H_*(\widehat B)\). This proof works integrally as well: the actual tail maps are homology isomorphisms or zero on the stated ranges using the integral adjunction bound and acyclic finite filtrations; the integral tail corrections and central kernel identification use only isomorphisms and signs.

All remaining residues are represented, without repetition, by the actual integer interval
\[
                 -(g-1)q\le i'\le gq-1.
\]
Indeed the circular residue of this interval's negative part occupies the uppermost \((g-1)q\) integers in \(\mathbb Z/p\mathbb Z\), and its nonnegative portion occupies the first \(gq\). These two portions complement the previous ambient-block interval because \(p>(2g-1)q\). Equivalently, every such \(i'\) has a unique decomposition
\[
                  i'=qs+r,\qquad -g+1\le s\le g-1,\qquad 0\le r<q .
\]
Thus each interior index \(s\) occurs in exactly \(q\) distinct true \(\operatorname{Spin}^c\) labels, with the central slot of the genuine rational cone at this representative having index \(\lfloor i'/q\rfloor=s\). Choosing a representative outside \(0,\ldots,p-1\) merely shifts the integer slot indexing of that cone, since \(i'+kp\) is unchanged as an index set.

## 2. Each central label contributes exactly its actual knot-complex homology

For one such residue and representative \(i'\), put \(s_k=\lfloor(i'+kp)/q\rfloor\). Then \(s_0=s\). As \(p/q>2g-1\), the two nearest companion slots satisfy
\[
 \begin{split}
 s_1&=s+\left\lfloor(r+p)/q\right\rfloor\ge s+(2g-1)\ge g,\\
 s_{-1}&=s+\left\lfloor(r-p)/q\right\rfloor\le s-(2g-1)\le-g.
 \end{split}
\]
For the second inequality use \(r<q\) and \(p>(2g-1)q\), so \((r-p)/q<-(2g-2)\). Farther slots on the positive side are strictly beyond \(g\) and on the negative side strictly below \(-g\), since \(p/q>1\).

In the actual cone let \(D_*\) be the map on genuine direct-sum homology. Restrict it first to all source slots **other than** \(k=0\). The tail rules say that sources \(k\ge1\) hit target \(k\) by vertical isomorphisms and sources \(k\le-1\) hit target \(k+1\) by horizontal isomorphisms. These main maps give exactly one isomorphic source for each actual target. In addition only source \(1\) can have an extra map to target \(2\) (if \(s_1=g\)), and only source \(-1\) can have an extra map to target \(-1\) (if \(s_{-1}=-g\)). Neither extra creates a cycle: any unwanted contribution to target \(2\) is uniquely canceled by source \(2\), and any unwanted contribution to target \(-1\) is uniquely canceled by source \(-2\), whose other maps vanish. Consequently this restricted genuine \(D_*\) is an **isomorphism** of groups onto the entire actual target direct sum, including over \(\mathbb Z\).

Reintroducing source slot zero, whose genuine homology is \(H_*(\widehat A_s)\), the full \(D_*\) is surjective and its kernel is the graph of the negative inverse of the just-proved tail isomorphism applied to the central source map. Hence the kernel is canonically isomorphic as an ungraded group to \(H_*(\widehat A_s)\). Finite support is preserved by these tail corrections. The actual mapping-cone homology long exact sequence therefore identifies the true hat group of this residue with that central source homology. Doing this for the \(q\) genuine labels for each \(s\) and adjoining the complementary \(N\) ambient-block labels proves (1).

If the actual whole recipient has a rank-one hat summand in every actual \(\operatorname{Spin}^c\) structure, then because \(N>0\) its genuine ambient and each central \(\widehat A_s\) homology are that rank-one coefficient group. The remaining \(s\)'s are the already verified genuine tails, whose homology is the ambient group. This gives the asserted all-\(\widehat A_s\) conclusion. The corresponding negative-slope statement is obtained by applying the positive formula to the actual orientation-reversed knot pair; no equality of absolute gradings or of the original filtered complex with a reference knot is claimed.