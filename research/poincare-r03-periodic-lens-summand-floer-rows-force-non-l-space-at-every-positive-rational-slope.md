# Periodic lens-summand Floer rows force non-L-space at every positive rational slope

Let \(Y\) be an oriented integral homology sphere that is a Heegaard Floer L-space over \(\mathbb F_2\), and let \(K\) be a knot with its actual preferred surgery basis. Suppose a genuine positive integer surgery of coefficient \(M=pN\), \(p\ge2,\ N\ge1\), has the oriented connected sum
\[
                      Y_M(K)=L(p,h)\ \#\ X ,
\]
where the actual lens summand has order \(p\), and \(X\) is a rational homology sphere with \(|H_1(X;\mathbb Z)|=N\). Assume \(HF^+_{\rm red}(X,\mathfrak t)\ne0\) in at least one structure \(\mathfrak t\). Then for the genuine nullhomologous-knot cone over \(\mathbb F_2\),
\[
 \sum_s\dim A_s^{\rm red}(K)\ge1,\qquad
 \dim HF^+_{\rm red}\bigl(Y_{a/b}(K)\bigr)\ge b
               \quad(a/b>0\text{ reduced},\ a,b>0).
\]
The lens summand's orientation and parameter need not be specified. This extends the [equal-row integral-summand theorem](poincare-r03-a-positive-integral-lens-plus-non-l-space-surgery-on-an-integral-l-space-forces-non-l-space-at-every-positive-rational-slope.md) to a nonunit-order rational summand. It is a positive-slope Floer statement; it does not recognize a finite manifold or exclude any finite slope absent further actual geometry.

## 1. Actual periodicity in the surgery labels, and a nonzero row at zero

Use the standard \(M\)-surgery labels \(i\bmod M\) of [Ozsváth–Szabó's integer surgery paper, Lemma 2.2, printed p. 109 / physical p. 9](https://msp.org/agt/2008/8-1/agt-v8-n1-p05-p.pdf#page=9), agreeing with the integer case of the [rational cone, Theorem 1.1, physical p. 3](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=3). These labels form an affine cyclic torsor: in the one-2-handle trace the cohomology generator evaluates to one on the capped Seifert surface, so adding it to the extending Spin-c structure adds two to the Chern evaluation in Lemma 2.2, hence one to the label. The restriction of that generator to the filled boundary generates \(H^2(Y_M(K);\mathbb Z)\) (the trace boundary map is reduction modulo \(M\), by its one-entry intersection form). In the connected sum, the projection to \(H^2(X;\mathbb Z)\) has order dividing \(N\) because the group has order \(N\). Thus shift by \(N\) in the actual surgery labels leaves the \(X\)-Spin-c structure unchanged, regardless of how the labels are assigned to the two genuine summands.

In each lens Spin-c structure \(HF^-\) is a single free \(\mathbb F_2[U]\)-tower. The connected-sum formula therefore has no Tor correction with this lens factor; tensoring with it shifts the grading of the corresponding \(X\) structure's module by the lens contribution, and likewise shifts the filled correction term. By the \(HF^-\to HF^\infty\to HF^+\) sequence, the reduced plus rows are consequently periodic modulo \(N\) **as graded \(U\)-modules relative to their own correction terms**. This is exactly the relative grading comparison of the integral-summand theorem, used here only within one fixed structure of \(X\) at a time. At least one row is nonzero, since every pair of Spin-c structures of the genuine summands occurs on their connected sum.

Suppose for contradiction that every reduced source piece is zero. As in the integral-summand theorem, the actual positive cone is then the pure-tower map, onto by [Gainullin, Lemma 12, physical p. 9](https://arxiv.org/pdf/1411.1275#page=9). The exponents for the IHS L-space source are
\[
 V_s\ge V_{s+1}\ge0,\qquad V_s=0\ (s\gg0),\qquad
 H_s=V_{-s}=V_s+s .
\]
The relative kernel computation of [Gainullin, Lemma 13 and Corollary 14, physical pp. 9–11](https://arxiv.org/pdf/1411.1275#page=10) applies as in the integral-summand theorem: the absolute common source shift does not alter the relative grades from each row's distinguished filled tower.

For \(0\le i\le M/2\) the distinguished tower is at its \(j=0\) term in the \(s=i+Mj\) row, since \(V_i\ge V_{M-i}=H_{i-M}\). Include equality here by the explicit first-case convention \(a_0\ge b_{-1}\) in the kernel lemma. The two finite reduced lengths at distance \(n\ge1\) on the respective negative and positive tails are
\[
                            V_{Mn-i},\quad V_{Mn+i}.
\]
In particular this row is nonzero if and only if \(V_{M-i}>0\).

Choose a nonzero row. By the proved period it is still nonzero at a representative \(0\le i<N\) of the same residue modulo \(N\); this representative satisfies the preceding centered inequality. Then \(V_{M-N}\ge V_{M-i}>0\). The row \(N\) is also centered, including the tie at \(p=2\), so is nonzero. Periodicity now says that row zero is nonzero and has exactly the same relative graded reduced module as row \(N\). This argument uses no assumption that the distinguished structure of \(X\) is the one in which reduced homology was initially known.

## 2. The equal rows at \(0,N\) cannot come from pure towers

In these two rows the sorted lists of finite nilpotent \(U\)-block lengths, padded with zeros, are
\[
 (V_M,V_M,V_{2M},V_{2M},\ldots),\quad
 (V_{M-N},V_{M+N},V_{2M-N},V_{2M+N},\ldots).
\]
The second list is nonincreasing because \(M\ge2N\). Equality of the actual modules forces
\[
              V_{Mn-N}=V_{Mn}=V_{Mn+N}\quad(n\ge1).
\]
Let \(L=V_M>0\), using row zero, and use monotonicity between these endpoint values. For \(p=2\), consecutive plateau intervals \([Mn-N,Mn+N]\) meet end to end. They make all \(V_s\) for \(s\ge N\) equal to an eventually zero constant, contradicting \(L>0\).

For \(p\ge3\), both first finite blocks in either row have length \(L>0\). In row \(i\in\{0,N\}\) the relative bottom grades of the first negative and positive blocks, measured from its own filled tower bottom, are respectively
\[
                         2(V_i-L),\qquad 2(V_i+i-L).
\]
Indeed the first negative offset is \(2(V_i-H_{i-M})\) and the first positive offset is \(2(H_i-V_{i+M})\). These are the two actual first increments in the kernel lemma. The subsequent negative increments, divided by two, are
\[
 V_{i-Mn}-H_{i-M(n+1)}
   = V_{Mn-i}+Mn-i-V_{M(n+1)-i}\ \ge\ Mn-i>0
\]
for \(n\ge1\). The subsequent positive increments divided by two are
\[
 H_{i+Mn}-V_{i+M(n+1)}
   = V_{Mn+i}+Mn+i-V_{M(n+1)+i}\ \ge\ Mn+i>0 .
\]
Every nonzero block has its unique bottom followed only by upwards degree-two steps. Thus the least reduced grade has multiplicity two in row zero (both first blocks at the same grade) and multiplicity one in row \(N\) (the first positive block is strictly higher, by \(2N\)). This contradicts graded module equality, even independently of the numerical values of the two least relative degrees. Therefore some reduced source piece is nonzero.

## 3. Propagate the genuine reduced source to every positive rational row collection

For positive \(a/b\) the cone projection in the [integral-summand theorem, §2](poincare-r03-a-positive-integral-lens-plus-non-l-space-surgery-on-an-integral-l-space-forces-non-l-space-at-every-positive-rational-slope.md#2-all-positive-rational-slopes-and-a-separately-scoped-actual-odd-chart-consequence) depends only on the IHS L-space source. In each row the pure-tower sum map is onto, so every reduced source tuple lifts to the full kernel by cancelling the output of any lift with a tower tuple. The \(U\)-divisible filled tower maps to zero in the finite \(U\)-nilpotent reduced source quotient. The filled reduced groups consequently surject in total onto the sum of all reduced source contributions in the actual rational cone. Every \(A_s^{\rm red}\) occurs exactly \(b\) times by the floor-index rule \(\lfloor k/b\rfloor=s\). This gives the stated lower bound. No negative-slope bound is inferred in the same orientation.
