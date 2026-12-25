# An actual rational surgery strictly beyond the genus threshold retains a hat Heegaard Floer ambient block

Supply a genuine positive-genus knot \(K\) of actual Seifert genus \(g\) in an oriented integral homology sphere \(Y\). Work over \(\mathbb F_2\). For a genuine reduced rational preferred slope \(\epsilon p/q\), where \(p,q>0,\ (p,q)=1,\ \epsilon=\pm1\), satisfying \(p/q>2g-1\), put
\[
                      N=p-(2g-1)q>0,\qquad R=\dim\widehat{HF}(Y;\mathbb F_2).
\]
At least \(N\) distinct actual \(\operatorname{Spin}^c\) structures on the genuine recipient have hat rank exactly \(R\). In particular
\[
              \dim\widehat{HF}(Y_{\epsilon p/q}(K);\mathbb F_2)
                         \ \ge\ p+N(R-1).
\]
Consequently the genuine source is an \(\mathbb F_2\) Heegaard Floer L-space if the actual **whole** recipient is supplied to be one. This extends the exact integer ambient block to arbitrary reduced slopes strictly beyond the true genus threshold; it does not assume the source is the standard sphere, assert occurrence of a Heegaard Floer L-space surgery, or transfer framed instanton rank to Heegaard Floer rank.

## 1. Exact hat tail facts in the actual rational surgery cone

Use the genuine preferred-filtration knot complex \(CFK^\infty(Y,K;\mathbb F_2)\) and the actual hat surgery complexes \(\widehat A_s,\widehat B\). The [actual integer ambient-block theorem, §1](poincare-r03-an-actual-integral-surgery-of-order-at-least-twice-knot-genus-retains-a-hat-heegaard-floer-ambient-block.md#1-genuine-knot-floer-genus-bound-and-the-hat-tail-maps) proves the following four consequences of the actual arbitrary-IHS knot Floer adjunction inequality:
\[
\begin{array}{ll}
 (\widehat v_s)_* \text{ is an isomorphism onto } V=\widehat{HF}(Y), & s\ge g,\\
 (\widehat h_s)_*=0, & s>g,\\
 (\widehat h_s)_* \text{ is an isomorphism onto } V, &s\le-g,\\
 (\widehat v_s)_*=0,&s<-g .
\end{array}
\]
In particular they are properties of the actual homology of the true filtered subquotients; no assumption that the chosen chain generators already lie in a narrow strip is needed. They are also the tail maps of the actual rational hat cone, by the primary [Ozsváth--Szabó, *Knot Floer homology and rational surgeries*, §7.1, Theorem 7.3, physical p.45](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=45).

First take the actual positive slope \(p/q\). In the genuine \(\operatorname{Spin}^c\) labels \(i\bmod p\), the actual source slots \(k\in\mathbb Z\) are \(\widehat A_{\lfloor(i+kp)/q\rfloor}\) and target slots are \(\widehat B\). The genuine map on slot \(k\) is its vertical projection to target slot \(k\) and horizontal projection to target slot \(k+1\); the target \(k\) component is the sum from source \(k\) vertically and \(k-1\) horizontally. This uses the actual arbitrary-nullhomologous-knot hat formulation of Theorem 7.3, not a large-slope formula confined to knots in \(S^3\).

## 2. The genuine nonempty interval of residue labels and the exact rank block

Take each integer
\[
                 gq\ \le\ i\ \le\ p-(g-1)q-1.
\tag{1}
\]
These are distinct actual residues between \(0\) and \(p-1\). There are exactly \(p-(2g-1)q=N\) of them. Put \(s_k=\lfloor(i+kp)/q\rfloor\). By (1), \(s_0\ge g\), \(s_{-1}\le-g\). Since \(p/q>2g-1\ge1\), one has strictly \(s_k>g\) for \(k\ge1\) and \(s_k<-g\) for \(k\le-2\). Therefore \(H_*(\widehat A_{s_k})\cong V\) for every slot by the proper vertical or horizontal tail isomorphism.

The same explicit central/tail homology computation as in the integer case can now be made in this actual rational cone. Each source slot \(k\ge1\) hits only target \(k\) by an isomorphism, and each source \(k\le-2\) hits only target \(k+1\) by an isomorphism. The two central sources \(0,-1\) hit target zero by their respective vertical/horizontal isomorphisms, and may also hit target one or negative one respectively. The genuine map of direct-sum homology is surjective: use the tail isomorphisms to make every remaining target coordinate, and use source zero for target zero while correcting its possible tail contribution. Its kernel is one copy of \(V\): the central equation identifies \(x_0\) and \(x_{-1}\) via their two isomorphisms, their possible two other coordinates are uniquely canceled by the adjacent tail sources, and all further source coordinates vanish. These are finitely supported actual elements of the direct sums. The homology long exact sequence of the actual cone consequently gives rank precisely \(R\) in every genuine residue (1).

All other \(p-N\) actual \(\operatorname{Spin}^c\) summands of the filled rational homology sphere have hat rank at least one by the ordinary Heegaard Floer Euler-characteristic property. Their direct sum and the \(N\) exact blocks prove \(NR+p-N\). For negative slope reverse the actual ambient and exterior-pair orientation; the genus is the same, the slope becomes positive and hat ranks agree by orientation duality. If the actual whole recipient has rank \(p\), the inequality with \(N>0\) forces \(R=1\), hence the true source is an L-space. The borderline \(p/q=2g-1\) is not covered by this proof; the interval (1) is then empty.