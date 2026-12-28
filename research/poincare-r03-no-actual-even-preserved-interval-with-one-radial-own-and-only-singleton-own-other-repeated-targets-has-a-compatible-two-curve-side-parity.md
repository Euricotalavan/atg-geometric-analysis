# No actual even preserved interval with one radial-own doubled target and only singleton-own other repeated targets has compatible actual two-curve side parity

**R671 — portable exact intersection/visit parity obstruction.** Retain an actual four-hit prepared width/triple minimum, its true two positive normalized intervals P,E, no visiting closed pair, the actual homogeneous target coloring with genuine alternating normalized visits and the real marked cuff/ tip endpoint pairing. Supply even preserved length L and even exchanged length N. Suppose precisely one actual doubled P target A has radial-own shared point; every other repeated P target is doubled with singleton-own shared point; all remaining P labels are single. In particular there is no full P target and no actual P_R/P_J mutual crossing. Then this supplied actual row is impossible. This includes P6 with two doubled targets having one radial-own and one singleton-own. The proof uses the two real curves obtained from the one radial selfpoint, with explicit allowance for two actual E crossings at a single normalized E occurrence (at singleton-own doubled targets).

## 1. Two actual curves and real crossings
Let a<b be the actual indices of the radial-own doubled target A, and d=b-a. Actual repeat parity makes d positive even. The genuine P_R has exactly one selfpoint there. Split its actual path at the two occurrences into its simple ordinary closed return Lobe and the retained two terminal arms forming the real proper crosscut alpha. The curves may be taken with their actual corners at A or rounded in the two complementary genuine ray wedges, avoiding every other literal ordinary point and P_J; the latter never meets P_R at all. Their actual ordinary portions and mutual crossings with E away from this corner are exactly the original ones. The actual closed return disk lies in one cap of alpha, except its own attachment corner: the other cap reaches the true outer cuff and cannot enter its compact Jordan disk. Label alpha caps long=0, short=1 as P has even length, adjacent cuff endpoints and both E cuffs in the long cap. Let ell be the genuine cap of the closed radial lobe.

For either alpha or Lobe denote it by C. Every ordinary point of P_R off C lies on one actual side eta: for alpha, eta=ell, and for Lobe, eta=0 when exterior of its actual compact interior disk is side0. Every actual point of the connected P_J lies on one side u of C, because the two true preserved members are disjoint. All actual P visits except the two A occurrences give exactly one genuine P_R/E crossing: if the label is single its radial point meets E once, and if singleton-own doubled, each of its two literal radial points meets one respective real E role. At A both radial lines meet each other; its single E occurrence joins the two remaining true P_J points. The actual alpha crossing P index set is therefore exactly
    {0,...,a−1} union {b+1,...,L−1},
with m_alpha=L−d−1 genuine physical crossings. The actual Lobe crossing P index set is exactly {a+1,...,b−1}, with m_lobe=d−1 genuine physical crossings. Both are odd. Because P_J misses the entire two radial curves, each true crossing just listed is an E crossing, not a P_J crossing. If some other doubled singleton-own target has both P_R points on C, its one actual E occurrence has two distinct physical crossings of C (one on each E member), and both must be counted, not just that occurrence once.

The genuine E pair visit at every true mixed target has actual parity index equal to its P index plus fixed offset xi modulo two, because both true normalized lists alternate homogeneous target colors. At a singleton-own double both actual P indices have the same parity, so counting two such actual E crossings at one E index respects this identity with multiplicity.

## 2. Exact total and incoming crossing discrepancy
Always measure sides as actual cap bits 0/1. For alpha the E0 initial actual cuff lies in side0 and E1 ends at other real cuff also side0. For Lobe both actual E cuffs are exterior, again side0. If f_r is the number of actual physical crossings of C on E role r (r=0,1), then m=f_0+f_1 is odd in either case. Thus the true E1 initial side is f_1 modulo two; E0 initial0. At every true crossing the relevant E role toggles side, so a normalized E index may toggle one or both of these actual bits. The actual tips of E0 and E1 have respective bits f_0 and f_1 modulo two, so precisely one lies on side1. This latter statement is a real Jordan crossing computation on each whole E path.

Write s_r(i) for the actual E role side bit on the incoming parameter edge at true E index i (before any crossings at i). All equations in this section are modulo two. The sum over all N genuine E indices of D(i)=s_0(i)+s_1(i) equals
\[
          D_{\rm all}=\sum_{\text{physical crossings at indices }q}(N-1-q)
                    =m(1+\xi)+\sum_{\text{real P indices on }C} i ,
\tag{1}
\]
using N even, and the true homogeneous parity. The sum counts both physical role crossings at the same occurrence if applicable. Even N kills the constant initial discrepancy in the sum. Independently, sum the incoming side bits of the actual crossing roles over all physical events:
\[
          S_{\rm cross}={f_0\choose2}+{f_1\choose2}+f_1
                        ={m\choose2}+f_1 .
\tag{2}
\]
Indeed each role's bit alternates over its own actual crossings; role0 starts0 and role1 starts f1 modulo two, giving the first equality. Since m odd, f0*f1 is even, giving the second. Two real crossings at the same E index on separate roles do not interfere with this calculation.

Let Q be the set of actual normalized E indices where at least one physical crossing of C occurs. For every true single-P target with its radial point on C, its E occurrence at that radial point is one member of Q and its other real E occurrence misses C; denote by sh its noncrossing E role side at the radial index, which is its actual common E/E point side. We calculate the sum of discrepancies on indices outside Q using the actual target fibers:
* A's one E visit connects its two actual P_J points, both side u, contributing zero.
* At any other genuine doubled singleton-own target whose two PR points both miss C, both lie in side eta, giving zero. If one or both PR points lie on C its one E index is in Q and is removed in this noncrossing sum.
* Each true pure E target has its three physical points off C and three genuine pair discrepancies sum zero.
* For each true single-P target with PR point off C, both its E occurrences miss C, and their common point cancels in the sum, leaving eta+u.
* For each true single-P target with PR point on C, only its other E occurrence survives in the noncrossing sum, contributing sh+u.

All true normalized E visits are exhausted by this list. Since the number of single-P labels is even (L even, every repeated label double), the occurrences of u in the sum cancel. If n_off is the number of true single-P labels with radial point off C, this establishes the exact bit identity
\[
       D_{\rm all}+\sum_{q\in Q}D(q)+
                   \sum_{\text{single P radial point on }C}sh
              =n_{\rm off}\eta .
\tag{3}
\]
Every use of an open side at an ordinary crossing concerns an incoming edge or the other noncrossing physical point, never a false side assigned to a point on C.

At a crossing event belonging to a single-P target, D(q)+sh is just the actual incoming crossing role bit. At a singleton-own doubled target with exactly one PR point on C, its other PR point is off C in side eta; hence D(q)=incoming crossing bit+eta. If both PR points on C, D(q) is the sum of the two genuine incoming crossing bits. Consequently the left side of (3) equals D_all+S_cross+n_one eta, where n_one counts the true singleton-own doubled labels having exactly one radial point on C. Thus
\[
          D_{\rm all}+S_{\rm cross}
                 =(n_{\rm off}+n_{\rm one})\eta .
\tag{4}
\]
The parity of n_off+n_one is precisely the parity of the total number of actual PR/E crossing points off C, counting a singleton-own double with both points off C twice. That number is odd for both choices C: d−1 off alpha and L−d−1 off Lobe. Hence (4) is the common exact equation
\[
                     \eta=D_{\rm all}+\binom m2+f_1 .
\tag{5}
\]

## 3. Opposite conclusions from the genuine proper cut and its closed lobe
For C=alpha let J be the actual E0 tip side, so f0=J and f1=1+J modulo two. By §1, m=L−d−1, eta=ell. The actual P crossing index sum is, modulo two,
\[
      \sum_{i\notin[a,b]}i=L/2+a+d/2 ,
\]
because total sum from 0 to L−1 has parity L/2, and the sum over [a,b] has parity a+d/2. From (1),
\[
   D_{\rm all}=1+\xi+L/2+a+d/2 ,
     \qquad {m\choose2}=(m-1)/2=L/2-d/2-1
       \pmod2 .
\]
Thus (5) gives
\[
                      \ell=1+a+\xi+J .\tag{6}
\]

For C=Lobe label exterior0 interior1, and let J' be actual E0 tip membership in the interior, so f0=J', f1=1+J'. Now m=d−1, eta=0 and the actual P crossing index sum over a+1,...,b−1 is a+d/2 modulo two. Thus D_all=1+xi+a+d/2, and choose(m,2)=d/2−1 modulo two. Equation (5) gives
\[
                         J'=1+a+\xi .\tag{7}
\]
Combining (6),(7) forces ell=J+J' modulo two.

But genuine Lobe encloses exactly one actual E tip, as its crossing count is odd and both E cuffs exterior. If J'=1 that tip belongs to E0, whose alpha side is J, so the actual lobe cap must be ell=J. If J'=0 that tip belongs to E1, whose alpha side is 1+J, so the lobe cap must be ell=1+J. Equivalently the genuine disk containment forces ell=1+J+J', contradicting the derived ell=J+J'. This contradiction uses the actual Jordan disks in the actual physical disk, not a putative lower projected disk or a geometric realization of a finite word.

The supplied actual row is impossible. There is no claim for odd lengths, more than one radial-own target, any mutual P or full P targets, or arbitrary sources. QED.
