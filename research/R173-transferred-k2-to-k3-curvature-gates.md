# R173. Transferred curvature gates for a genuine two-controller release

The following is an exact differential control calculation at fixed *actual position and tangent* states. It explains why changing the K2 exterior curvature can change the required K3 contact germ, rather than changing only where we declare a horizon. It is not by itself an ODE trajectory, a sign proof on an interval, or permission to change the prescribed whole price.

For the true F3 ray at its real K2 contact, let \(k\) vary as the spatial curvature of the physical K2, keeping position and slope \(s\), the incoming jet and all preceding actual charts fixed. Put \(b=2x_2'/(1+s^2)>0\), where the actual relay velocity \(x_2'\) is determined by the incoming jet, point and slope and does not itself use \(k\). Reflection changes the angular derivative by \(b k\) minus the incoming angular derivative; the rest of the actual terminal position, unit ray, budgets \(D,\rho,L\), normal \(N\), and \(M^+\) are fixed point data. Then \(C_3(k)=M^++D\omega(k)\), \(W_3(k)=M^++\rho\omega(k)\) are affine with slopes \(Db,\rho b\). When \(N_{3,y}<0\) and the actual F3 owned upper graph advances (\(W_3>0\)) and is correctly concave (\(C_3<0\)), its spatial curvature is
\[
 k_3(k)=-\frac{L^2 C_3(k)}{N_{3,y}^3 W_3(k)}.
\]
On this physical regime
\[
 \frac{d k_3}{dk}=-\frac{L^2}{N_{3,y}^3}\,
                 \frac{b(D-\rho)M^+}{W_3(k)^2}>0.
\]
Indeed \(D W_3-\rho C_3=(D-\rho)M^+>0\) in the signed regime. This maps the admissible positive K2 curvature interval monotonically into a negative K3 interval; it does not allow putting K3 on the wrong side or setting a nominal \(k_3\) independently of its owner.

For the target F4 actually reflecting in that physical K3, hold fixed its pre-K3 ray (and hence positive relay \(x_3'\)) and actual contact and slope. Let \(u=k_3 x_3'/(1+s_3^2)\). Then \(C_4^+=-C_4^-+2D_4 u\), \(W_4^+=(\rho_4/D_4)C_4^++(1-\rho_4/D_4)M_4^+\). Positive fourth signed curvature demands \(C_4^+>0\); advancing fourth station on its lower signed bank demands \(W_4^+<0\). Thus the pointwise real control window is
\[
 \frac{C_4^-}{2D_4}<u<
 \frac{C_4^--(D_4-\rho_4)M_4^+/\rho_4}{2D_4}.
\]
It is useful only with \(M_4^+<0\), strictly verified true unsquared legs and inward contacts, and the correct physical upper K3 curvature \(u<0\). Pull the surviving interval back through the increasing fractional-linear \(k_3(k)\), intersecting also \(k>0,C_3<0,W_3>0\) and all normal/front-support signs. Flattening K3 too much can make F4's station move backwards even while its bow is the correct sign. That is the control tradeoff the released cubic is managing.

For a continuation rather than just a differential proposal, the true K2 nested donor carrying an F3-owned K3 contact and the F4 **direct** K2 donor must be tracked as distinct physical sites. Under a strict positional ordering one may attempt a proved method of steps on the advancing nested station, but any such interval control must still respect the shared chart and its reciprocal supports. Our concrete .80 candidate instead uses an explicit physical cubic and regenerated owner pass; no general delay-ODE existence or automatic growing enumeration is claimed.
