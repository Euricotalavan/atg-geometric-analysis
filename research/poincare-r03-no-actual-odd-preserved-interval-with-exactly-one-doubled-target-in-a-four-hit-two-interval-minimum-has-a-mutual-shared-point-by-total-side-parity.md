# No actual odd preserved interval with exactly one doubled target in a four-hit two-interval minimum has a mutual shared point by total side parity

**R668 — portable analytic obstruction, independent of the number of other single preserved targets and of cap face pressure.** Supply an actual four-singleton-contact width/triple-minimizing prepared ramified spanning disk with both normalized intervals \(P,E\) positive and no positive-visit closed normalized pair. Supply that the total actual triple count is even, \(P\) has odd visit length \(L\ge3\), the only repeated true P label is one label \(A\) occurring exactly twice, and all other P visits have distinct labels. Supply the actual homogeneous alternating target-color condition of the actual rank-two parity theorem (as follows here from the two independent binary incidence columns). If the shared actual physical ordinary point of the two P visits of \(A\) is a **mutual** point of the two real ordered P members \(P_R,P_J\), this actual row is impossible.

The proof uses the two real parameter lists, genuine Jordan side bits along the embedded radial member, and an exact global opposite-side parity. It does not use weighted face counts, a reflection assumption, a finite profile census, or any claim that abstract assignments are realizable. In particular, in the actual eight-triple four-hit connected two-positive/no-positive-closed row, every five-visit P word with exactly one doubled target has its mutual shared A point excluded, for all four genuine allowed doubled-index pairs \((0,2),(0,4),(1,3),(2,4)\). The other actual shared-point types remain separate.

## 1. Actual mixed targets and real cut-side labels

Write \(n=l_E=3t_\Delta-L\), odd because the actual triple count is even. Each real ordinary projected triple gives three normalized visits in all. Since \(P\) has a single doubled target A, the actual A target has two P visits and one E visit. Each remaining P label has one P and two E visits; every other target has three E visits. In particular the two active incidence columns at A and at any single P target reduce to \((0,1)\) and \((1,0)\) mod 2. Thus the genuine rank-two active primitive incidence and homogeneous alternating-color condition from the established exact actual rank/parity theorem @01:13:33.602321Z is appropriate to the supplied two-interval row; alternatively retain that actual alternating-color condition explicitly as stated. There is a fixed parity offset \(\xi\in\mathbb F_2\) so that an E occurrence index \(r\) matching the target of P occurrence index \(i\) satisfies \(r\equiv i+\xi\pmod2\). Every target's true occurrence indices have this same color, so the two A P indices have equal parity. All indices below are zero-based genuine normalized parameter positions.

Because the sole P repetition is the shared mutual point, both actual P ordered members are embedded. The ramified-endpoint member \(P_R\) is embedded proper in the source disk, with its two literal cuff marks opposite in the genuine four-mark cuff since L is odd. The actual P_J is embedded and crosses it exactly once at A. Write \(m_R\) for the actual parameter location of this mutual point on \(P_R\), \(m_J\) for its location on \(P_J\). They are the two **different** true A occurrence indices: the physical shared point of two pair visits necessarily joins one role from each of those distinct visits. Thus they have equal parity.

The true P_R ordinary points which are crossed by E are precisely every P_R visit except \(m_R\): at the remaining P_R A point (index \(m_J\)) its actual crossing is with one role at the single A E occurrence; at every single P target it is crossed by one E role at its own one radial E occurrence. The corresponding index of E at each such target is named \(r_q\). These are \(m=L-1\) distinct actual radial E positions, an even number. At all other actual E positions both physical points lie off P_R and have a well-defined cap side. The use of physical points here is important: a single P target has a true radial E occurrence and a distinct true nonradial E occurrence, and the shared vertex of the two E visits occurs once at each.

Label the actual two open radial caps \(0,1\) so that the true cuff-first E role 0 starts in side 0 and the other E role (singleton-first role 1) ends at the remaining actual E cuff in side 1. This is possible because the two E cuff marks lie in different actual radial caps (opposite P cuff marks). Let \(k\) count the actual radial crossings made by role 0 and set \(J=k\bmod2\). Following the genuine E parameter, role 0 changes side exactly at its own \(k\) transverse radial crossings, hence ends at its singleton in side \(J\). Role 1 has \(m-k\) radial crossings and ends in side 1, so its initial singleton side is \(1-J\) since m is even. Thus the two actual E singleton ends lie in opposite caps. At each radial crossing only the crossing role toggles, and the other role has one genuine well-defined side \(s_q\) (its ordinary point at that normalized index is not on P_R). At the sole A E occurrence this noncrossing role has its actual physical point on \(P_J\) at its nonshared P index \(m_R\); write its side \(U=s_A\).

## 2. Total discrepancy of all genuine nonradial E visits

Work in \(\mathbb F_2\) for the parity calculation. Immediately before actual E occurrence \(i\), write \(d(i)\) for the xor of the current side bits of the two E members; if \(i\) is nonradial, these are exactly the two sides of its actual physical points. Initially \(d_0=1+J\). Exactly one side toggles after each true radial visit, and no other toggles occur, because the actual two E members meet P_R only at the named radial points. Thus
\[
 d(i)=d_0+\sum_{q}[r_q<i].
\]
For all E indices the sum is \(n d_0+\sum_q(n-1-r_q)\), which modulo two is \(d_0+\sum_q r_q\) (n odd). At the \(m\) radial indices in increasing order the incoming discrepancies are \(d_0,d_0+1,\dots,d_0+(m-1)\), whose sum mod two is \(m/2\) since m is even. Removing them gives the total actual opposite-side count on nonradial E occurrences
\[
 D_{\rm nr}=d_0+\sum_q r_q+m/2 .
\tag{1}
\]
By the genuine homogeneous target parity, \(r_q\equiv i_q+\xi\), where \(i_q\) runs precisely over all P indices except \(m_R\). The offset terms cancel because there are \(m\) radial indices. Moreover \(L(L-1)/2\equiv m/2\) since L is odd. Hence
\[
 \sum_q r_q\equiv m/2+m_R,\qquad
 D_{\rm nr}=1+J+m_R .
\tag{2}
\]
No side bit for a point *on* P_R was assigned; its incoming parameter side is used only in the algebraic sum before deleting that visit.

## 3. Exact mixed nonradial discrepancy

Compute the sum of the noncrossing sides \(s_q\) over all true radial crossings. For the \(k\) crossings on role 0 the noncrossing initial side is that of role 1, \(1-J\); for the other \(m-k\) crossings it is the role 0 initial side 0. The later noncrossing side additionally toggles once per earlier crossing of the *other* E role, exactly when that earlier role equals this event's noncrossing role. Each unordered pair of radial crossings on different roles contributes exactly once to this extra sum, at the later one, regardless of their relative true positions. Consequently
\[
 \sum_q s_q=k(1-J)+k(m-k)\equiv J.
\tag{3}
\]
The first term is even since \(J=k\bmod2\), and the second reduces to \(k\) as m is even. Removing A gives sum \(J+U\) over the single P targets.

Along the genuine \(P_J\) parameter there is exactly one change of cap side: the actual mutual point at index \(m_J\). Its actual nonshared point at \(m_R\) lies in side \(U\). Therefore its initial side is \(p_0=U+[m_R>m_J]\), and at every singleton P label's actual P_J point of index \(i\) its side is \(p_0+[i>m_J]\). There are \(L-2=m-1\) such indices, an odd number. Their number greater than \(m_J\) is \(L-1-m_J-[m_R>m_J]\). Hence
\[
 \sum_{\text{single }P\ q}v_q
     = p_0+(L-1-m_J-[m_R>m_J])\equiv U+m_J .
\tag{4}
\]
This uses the actual parameter location of the mutual crossing on P_J, not its position on P_R. 

Each single P target has one E occurrence at the P_R radial crossing. Its other E occurrence has exactly two physical points: the true P_J crossing on side \(v_q\) and the same shared E physical point of side \(s_q\) which was the noncrossing point at the radial occurrence. This follows from the actual three-visit pair triangle. Thus its true nonradial E discrepancy is \(v_q+s_q\). The A target has its sole E occurrence already among the radial indices and contributes no separate nonradial E occurrence. Equations (3),(4) give the total mixed nonradial discrepancy
\[
 D_{\rm mixed}=(U+m_J)+(J+U)=J+m_J .
\tag{5}
\]

## 4. The genuine full E targets contradict the single leftover parity

All remaining nonradial E occurrences belong to actual lower triples whose three normalized visits are all E. Such a target has three distinct physical ordinary points, and its three true normalized occurrences pair the three physical points as the three edges of the true pair triangle. All those three physical points miss P_R because P has no visit at the target. Give each its actual cap bit. Each point occurs at two of these three pairs, so the sum of all three pair discrepancies is zero modulo two (there are zero or two opposite-side pairs). This is a genuine physical cap counting fact independent of the relative order of the E occurrences.

But by (2),(5) the opposite-side count left to all these full-E actual targets is
\[
 D_{\rm nr}-D_{\rm mixed}
       =(1+J+m_R)+(J+m_J)
       =1+m_R+m_J=1 ,
\]
since the paired A indices have the same parity. This contradicts the actual zero sum over full-E targets. Thus the supplied mutual sole-doubled row cannot occur. In particular no choice of true local determinant sign, cap topology or ordinary face order can resolve the contradiction.

## 5. Independent exact bounded arithmetic corroboration; not needed for the proof

For the specific \(L=5,n=19,t_\Delta=8\) actual row, the color with three P occurrences occupies E parity odd (nine E slots), the other E parity even (ten slots), as in the distinct-P5 theorem @04:10:37.522450Z. Enumerate all four same-parity P index pairs and both true \(m_J\) choices. Choose each actual A and singleton mixed label's radial E index of the correct distinct parity and every choice of crossing E role. Run the above actual running side bits, compute each needed nonradial mixed pair type, subtract their counts from the available per-parity count table of types \(00,11,\text{opposite}\). Skip only negative counts. Each surviving parity class could group the residual slots into full-E triples only if its opposite count is even; the exact simple type-partition function in the tiny checker also checks the remaining same-side grouping requirements. 

Exact literal source `/agent_notes/poincare-r03-actual-four-hit-eight-triple-five-visit-single-repeated-mutual-preserved-total-opposite-side-parity-replay.js` @04:20:12.250632Z, 1183 bytes; complete `-output.jsonl` @04:20:14.215833Z, eight lines, 2384 bytes. Execute unchanged in a V8 JavaScript environment with ordinary console.log. The eight rows contain 783,360 actual marked radial index/role choices altogether, and each row's nonnegative-capacity modes satisfy the odd residual opposite-count veto (odd in at least one actual color). Both possible relative mutual indices and every radial-role allocation were covered; no face test, determinant sign or geometric realization is assumed in this arithmetic. This is corroboration of the portable analytic identity, not a finite extrapolation. \(\square\)
