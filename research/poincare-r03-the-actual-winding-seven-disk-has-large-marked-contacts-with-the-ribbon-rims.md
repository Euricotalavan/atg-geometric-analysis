# The actual winding-seven disk has large marked contacts with the ribbon rims

Keep the actual old nonseparating \(B\)-disk \(\delta\) disjoint from the cuff \(b\) in the supplied genus-two primitive hyperbolic branch. Let the original three true fibre-ribbon rims be \(u_A,u_B,u_M\), with negative family sizes \(m,n\), winding \(q=(m+n)/2\), and determinant \(p=|s|\). Their actual geometric intersections with \(\delta\) obey
\[
 i(\delta,u_A)+i(\delta,u_B)+i(\delta,u_M)\ge 2qp,\qquad
 i(\delta,u_M)\ge(q-1)p .
\]
At the surviving winding-seven marked row, label the pure rims by sizes \(m=5,n=9\). Then the specified original disk satisfies
\[
          i(\delta,u_A)\ge32,\qquad i(\delta,u_B)\ge52,\qquad i(\delta,u_M)\ge70.
\]
These are lower bounds on the actual old contacts, not statements that the algebraic counts realize them or that this branch exists.

## 1. The true sheet multiplicities and the marked capped-torus differences

Cut the actual original \(\Sigma\) along \(b\), retaining its horizontal orientation double \(T\) with the two named copies of the old cuff. Use fixed product collars as in the [actual opposite collar and pure-rim argument](poincare-r03-the-actual-mixed-disk-annulus-klein-ribbon-forces-equal-families-at-distance-three.md). Since all the genuine \(u_A,u_B,u_M\) corners cross \(b\) with the same sign, their cut horizontal portions are oriented from the same outgoing copy of \(b\), call it \(T_0\), to the same incoming copy \(T_1\). The small marked collar tails run from the original \(\theta\) endpoints of the horizontal lifts to the actual intersections on the cuff. They do not change the free-endpoint proper arc classes in \(T\) or the signed pairing with the actual \(\delta\), kept off these collars.

Choose one genuine negative representative in each family on \(P\), oriented from smaller to larger genuine endpoint. Write \(A_+\) for the first representative's orientation-cover lift in its increasing direction that goes from \(T_0\) to \(T_1\). Write \(A_-\) for its **other** lift, oriented backwards so it too goes from \(T_0\) to \(T_1\). Both such lifts exist because a negative arc changes orientation sheets relative to the orientation along the single boundary rim. Define \(B_+,B_-\) the same way for the second family. The marked negative strips lift to the actual parallel rectangles in \(T\), so each occurrence in one family has the proper arc class of its indicated representative lift. The [physical face words and orientations](poincare-r03-the-actual-klein-fibre-circuits-give-a-second-marked-product-on-the-original-bank.md) show that each pure circuit traverses its odd block with signs \(-,+,\ldots,-\); the mixed circuit traverses both blocks with signs \(+,-,\ldots,+\). Thus, in the order \((A_+,A_-,B_+,B_-)\), the exact sheet multiplicity vectors of the three true rim curves are
\[
 \left(\tfrac{m-1}2,\tfrac{m+1}2,0,0\right),\quad
 \left(0,0,\tfrac{n-1}2,\tfrac{n+1}2\right),\quad
 \left(\tfrac{m+1}2,\tfrac{m-1}2,\tfrac{n+1}2,\tfrac{n-1}2\right).
\]

Take signed intersection of the oriented actual disk rim \(\delta\) with each of these oriented proper arcs, writing the four values \(a_+,a_-,b_+,b_-\). To compare \(A_+\) and \(A_-\), cap the two real rims of \(T\) by the original orientation-double caps of the capped Klein bottle. Concatenate \(A_+\), the reverse of \(A_-\), and two actual connecting paths in those two caps. Choose those paths to project to the same true return path from the larger to the smaller endpoint in the base cap disk. The projected loop therefore follows the genuine first negative arc twice with the same in-block closure, giving \(x^2\) in the original capped Klein group with the [actual polygon marking](poincare-r03-the-actual-mixed-klein-ribbon-rim-is-primitive-in-the-original-twisted-bank.md). The second family similarly gives \(y^2=x^{-2}\), since \(x^2y^2=1\) after this actual base cap. The old disk \(\delta\) misses the cap paths, so the two differences in signed intersection are the opposite pairings with these literal closed torus classes. The primitive one-sided generator \(x\) has square \(x_0^{\pm2}\) in any original capped Klein marking \((x_0^2,v)\): \(x\) has free homology coordinate \(+1\) or \(-1\), and squaring an orientation-odd \(x_0^{\pm1}v^j\) in the Klein group removes the \(v\)-term. Thus pairing against \(x^2\) has absolute value \(|s|=p\) for the actual marked \((r,s)\) disk class. We get
\[
                       a_+-a_-=\zeta,\qquad b_+-b_-=-\zeta,
                       \qquad |\zeta|=p .
\]

## 2. Geometric minimality across the original cuff and the integer bounds

Place \(\delta\) and the true horizontal arc systems minimally in \(T\) rel the actual boundary endpoint collars. One way to do this is with geodesic representatives in a hyperbolic metric with geodesic boundary on \(T\), keeping the distinguished touching endpoints; disjoint arcs are straightened simultaneously, and parallel representatives with free boundary endpoints all have the same minimum contact with the closed \(\delta\). The collar parts of the original seams can be restored without changing their contacts with \(\delta\). No bigon for \(\delta,u_i\) on the original \(\Sigma\) can use both sides of \(b\). In fact its \(\delta\)-edge would miss \(b\), whereas all intersections on its \(u_i\)-edge would have the same sign. Any component arc of \(b\) in the bigon disk must have two opposite signed boundary crossings, impossible on this single coherent edge. The essential \(b\) also cannot be a closed component inside the disk. Thus any bigon lies off \(b\), where it is a forbidden bigon between \(\delta\) and an actual minimal horizontal arc. This proves that the actual geometric contacts are the sums of the four arc geometric contacts with the displayed weights. In particular they are bounded below by those weighted sums of \(|a_+|,|a_-|,|b_+|,|b_-|\). This lower-bound step does not require the algebraic contacts on the individual arcs to be geometric minima.

Adding the three rim bounds uses each first-family lift \(m\) times and each second-family lift \(n\) times. Since \(|a_+|+|a_-|\ge p\) and \(|b_+|+|b_-|\ge p\), the sum is at least \(2qp\). On the mixed rim, the smaller coefficient in each block is \((m-1)/2\) or \((n-1)/2\), giving \((q-1)p\).

For the actual winding-seven row, the [marked determinant and family congruence](poincare-r03-the-actual-klein-reflection-ties-the-cap-determinant-to-the-two-family-sizes.md) gives \(m=5,n=9,p=11\) with the labels chosen as stated. By the [literal original \(\delta\)-rim charges](poincare-r03-the-actual-two-klein-families-are-the-old-opposite-charge-coordinates.md), the signed pure-rim pairings are \(2q w,-2q w\) for some signed integer \(w\). Reversing the orientation of \(\delta\) if necessary multiplies all these signs and \(w\) by \(-1\), so in solving for the absolute bounds take \(\zeta=11\). The true weights now give
\[
           5a_-+2\zeta=14w,\qquad
           9b_--4\zeta=-14w .
\]
Thus \(28w+\zeta\equiv0\bmod 45\) and \(w=-2+45k\) for \(k\in\mathbb Z\). The four signed values are exactly
\[
 (a_+,a_-,b_+,b_-)
       =(1,-10,-3,8)+k(126,126,-70,-70).
\]
For \(k\ne0\) each absolute value exceeds its value at \(k=0\). The three genuine weight vectors thus give lower bounds \(2+30=32\), \(12+40=52\), and \(3+20+15+32=70\), respectively. This uses the specified original disk and original rims throughout.