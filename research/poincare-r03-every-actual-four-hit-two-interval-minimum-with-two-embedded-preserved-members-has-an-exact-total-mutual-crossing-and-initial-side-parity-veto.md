# Every actual four-hit two-interval minimum with two embedded preserved members has an exact total mutual-crossing and initial-side parity veto

**R668 — global analytic necessary side register in the supplied actual embedded-preserved row.** Retain an actual four-hit width/triple-minimizing prepared ramified spanning disk, both normalized intervals \(P,E\) positive and no positive-visit closed normalized pair. Supply even actual ordinary triple count \(t_\Delta\), the actual rank-two homogeneous alternating target-color condition (in particular both normalized parameter lists of actual visits have fixed alternating colors), and that both genuine ordered P members are embedded. They may have many transverse mutual ordinary points; no assumption of disjointness is made. The true \(P_R\) is therefore proper embedded, and \(P_J\) is embedded with two interior singleton endpoints. Write \(L=l_P,\ n=l_E=3t_\Delta-L\), \(\epsilon=L\bmod2=n\bmod2\). Let \(m\) count the actual E crossings with \(P_R\), \(M\) the actual mutual \(P_R,P_J\) crossings. Then \(m+M=L\).

Label sides of the actual proper radial cut by 0 and1 so the true E cuff-first role0 has its cuff in cap0. The actual singleton-first E role1 has its cuff in cap \(\epsilon\), because the radial cuff endpoints are adjacent for even L and opposite for odd L. Let \(k\) be the actual number of E radial crossings on role0; let \(p_0\) be the true initial side bit of \(P_J\) and \(\xi\) the actual relative target-color parity offset, so that matching any P index \(i\) to E index \(r\) at an actual lower target satisfies \(r\equiv i+\xi\pmod2\).

Then the following genuine consequences hold:
\[
 \boxed{
 \begin{array}{ll}
 m\ \text{even}:& M\ \text{even},\\
 m\ \text{odd}:& p_0\equiv k+\xi\pmod2.
 \end{array}}
\tag{1}
\]
Thus in particular no actual odd-P-length embedded-preserved row with even number of E radial crossings occurs. The proof is purely the actual total cap-side xor identity, not a finite extrapolation. For instance any supplied odd P length with exactly one full-P target (three actual P visits) and all other P labels single, whose full-P local three ordinary points are all mutual crossings, is impossible. At \(L=5,t_\Delta=8\) this excludes the all-mutual local triangle of the P word \(ABACA\) (A at P indices0,2,4 and B,C distinct). This conclusion leaves the other local triangle with P selfpoints outside the present hypotheses.

## 1. Actual lists and physical point identities

Each actual triple has three normalized visits. A target having one P visit has two E visits; its actual P_R and P_J E crossings occur at distinct ordinary vertices, and its two E visits have a shared actual physical point. One E visit is radial (on \(P_R\)), the other not. A target having two P visits has one E visit; by embeddedness of both true P members, their shared actual point is mutual, employing one of the two P occurrence indices on each real member and **different** true indices for those roles at that physical point. The other actual P_R point crosses E at its sole E occurrence, while the other actual P_J point is the other point of that E occurrence. A target having three P visits has three actual ordinary physical points, each using two of the distinct P visits; embeddedness forces every one of these to be a mutual \(P_R,P_J\) point. Every actual P parameter occurrence on either member is accordingly accounted for. A remaining target has all three E visits.

Let \(\mathcal M_R,\mathcal M_J\) be the actual sets of P indices of the mutual crossings on the proper radial and singleton member respectively. Both have size \(M\). All other P_R positions, exactly \(m=L-M\), are true E radial crossings at either single- or double-P targets, with distinct E indices \(r_q\) and genuine choices of crossing role. All other P_J positions are ordinary intersections with E at those same \(m\) targets; at a single-P target it is its unique P position, and at a double-P target it is the P occurrence at which P_R has its actual mutual point (the other P_J point is then the mutual point). At a double-P target, \(\mathcal M_R,\mathcal M_J\) each contain one of the two true P occurrence indices of A, which have equal parity by actual alternating target colors; for every triple-P target both sets contain all three true P indices. Thus
\[
             \sum\mathcal M_R\equiv\sum\mathcal M_J\pmod2 .
\tag{2}
\]
The E radial index sum, by actual color offset, is
\[
             \sum_q r_q=\binom L2-\sum\mathcal M_R+m\xi
                              \quad\bmod2.
\tag{3}
\]

In real geometry the true \(P_R\) separates the disk into two caps. Every actual E visit off \(P_R\) carries two genuine physical point side bits. At a radial E visit only the crossing role changes side, and its other actual point has genuine side bit \(s_q\). Set \(T=M\bmod2\) (so \(T=\epsilon+m\bmod2\)). Role0 starts in cap0, ends at singleton side \(k\bmod2\); role1 ends at its actual cuff in cap \(\epsilon\) and has \(m-k\) radial crossings. Thus role1's actual initial singleton bit is \(\epsilon+m-k=T+k\) mod two. The actual \(P_J\) side flips precisely at its own genuine mutual visit indices \(\mathcal M_J\).

## 2. Sum only genuine nonradial E discrepancies

All subsequent arithmetic in \(\mathbb F_2\). The incoming two-E-role xor at parameter position \(i\) is
\[
             d(i)=T+k+\sum_q[r_q<i].
\]
At the actual nonradial positions, this equals the true discrepancy (xor of the two physical E points' sides). At the radial positions we use these incoming bits only to subtract the radial visits from a parameter sum, not as side assignments to a point on the radial arc. Summing d over all \(n\) actual E indices gives \(\epsilon(T+k)+m(\epsilon+1)+\sum r_q\). At the \(m\) true selected radial indices, in their increasing order, d takes the successive values \(T+k,T+k+1,\dots,T+k+m-1\), of total \(m(T+k)+\binom m2\). Therefore
\[
 D_{\rm nr}=(\epsilon+m)(T+k)+m(\epsilon+1)
                         +\sum_q r_q+\binom m2
      =T+Tk+m(\epsilon+1)+\sum_q r_q+\binom m2 .
\tag{4}
\]

The sum of \(s_q\), the genuine side bit of the noncrossing E role at each actual radial index, is \(k(T+k)+k(m-k)\). Indeed role0 radial crossings sample the other role's initial side \(T+k\); role1 radial crossings sample role0 initial side0. Every earlier crossing of the noncrossing role flips that sampled bit, counting once exactly each pair of radial crossings on different roles, at its later member. Reducing the displayed sum and using \(T+m=\epsilon\) gives
\[
                       \sum s_q=\epsilon k.
\tag{5}
\]

## 3. Mixed-target discrepancy equals actual nonmutual P_J side sum plus the sampled sides

At a single-P target, of the two actual E visits the nonradial one has the two genuine physical points: its actual P_J intersection (side \(v_q\)) and the shared E point (side \(s_q\)). Thus its nonradial contribution is \(v_q+s_q\). At a double-P target the sole E visit is radial and hence contributes nothing to \(D_{\rm nr}\). But its actual noncrossing role point *is precisely its P_J intersection* at the nonmutual true P_J occurrence (as §1), so at such a double target \(v_q=s_q\). Thus one can include all m single/double targets in the sum
\[
             D_{\rm mixed}=\sum_q v_q+\sum_q s_q ;
\tag{6}
\]
the double-target terms cancel individually, correctly reflecting that there is no nonradial E visit there.

As \(q\) ranges over the m mixed targets, the true P_J parameter positions contributing \(v_q\) are exactly the nonmutual P_J positions. Its genuine side is \(p_0+[j<i]\) summed over earlier mutual occurrences \(j\in\mathcal M_J\). Hence summing over those \(m\) positions gives
\[
\begin{split}
 V:=\sum_qv_q
       &=m p_0+\sum_{j\in\mathcal M_J}
                     \#\{i>j : i\notin\mathcal M_J\}\\
       &=m p_0+M(\epsilon+1)+\sum\mathcal M_J+\binom M2.
\end{split}
\tag{7}
\]
The second equality counts \(L-1-j\) total later indices and subtracts the later mutual indices, whose total is exactly \(\binom M2\). All are true P_J indices, not locations of the corresponding P_R points.

All remaining nonradial E indices are visits of full-E targets. At each such actual target its three physically distinct actual ordinary points all miss \(P_R\); the target's true pair triangle uses each of these cap bits exactly twice among the three pair discrepancies. Thus their sum modulo two is zero. Consequently \(D_{\rm nr}+D_{\rm mixed}=0\). Combining (3)–(7), using the genuine equal parity sums (2), yields
\[
\begin{split}
 D_{\rm full}
  &=T+(T+\epsilon)k+(m+M)(\epsilon+1)
       +m(\xi+p_0)
       +\binom L2+\binom m2+\binom M2\\
  &=T+m(k+\xi+p_0+T).
\end{split}
\tag{8}
\]
Indeed \(m+M=L\equiv\epsilon\), so the middle parity factor \((m+M)(\epsilon+1)\) is zero; \(T+\epsilon=m\) mod two; the binomial sum is \(mM\equiv mT\). No other target or crossing has entered this partition of real parameter positions. In particular no evenness of the individual full-E role crossing counts is assumed. Equation (8) must vanish physically. If m even it is T (forcing M even); if m odd the two T terms cancel and force \(p_0=k+\xi\). This proves (1).

In the special case L odd, one doubled target and all others single, embeddedness means \(M=1,m=L-1\) even, reproducing the portable total side parity veto of @04:21:11.170131Z. In the sole full-P triangle plus single labels case with all three A physical points mutual, \(M=3,m=L-3\) even, hence the newly asserted veto includes that genuinely supplied row. Other repeated labels with selfpoints on either actual member require a different cut; they are not covered by (8). No geometric realization, arbitrary width decrease, or source recognition is asserted. \(\square\)
