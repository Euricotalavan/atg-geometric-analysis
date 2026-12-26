# Every actual cyclic branch of a smooth isolated negative knot action has exactly two fixed centers for each negative lift

**R568 — genuine marked branched covers in all degrees.** Let \(Y\) be an actual closed oriented integral homology sphere, \(K\subset Y\) an actual smooth knot, and \(\tau\) a supplied smooth orientation-reversing involution of \(Y\) preserving \(K\), free on \(K\), with isolated fixed set in \(Y\). For each integer \(m\ge1\), write \(W_m\to Y\) for the actual full cyclic \(m\)-fold branched cover along \(K\), and \(\delta\) for its genuine positive meridional deck generator. There is a genuine smooth action on \(W_m\) of the dihedral group of order \(2m\) (for \(m=1\), \(C_2\)). Every one of its \(m\) negative involutions has exactly two isolated fixed points. For odd \(m\) these are one over each original fixed center; for even \(m\) they are both over one original center, with the two conjugacy classes of negative involutions allocated to the two original centers respectively. Every point over an original center has precisely one nonidentity stabilizer element, the indicated negative involution. Every nonidentity positive rotation fixes exactly the actual native branch core. No asphericity, hyperbolicity, or nonunit determinant hypothesis is required.

## 1. The genuine smooth marked action in arbitrary degree

By the [actual smooth preferred-tube construction, §1](poincare-r03-a-genuine-smooth-isolated-negative-knot-involution-has-automatic-peripheral-signs-and-smooth-double-branch-lifts.md), choose the genuine small exponential product tube, using an averaged metric and actual preferred longitude. Its actual map is
\[
       \tau(\theta,z)=(f(\theta),a(\theta)\overline z),
       \qquad \deg f=1,\quad \deg a=0.
\]
Here \(f\) is free on the actual core, \(a:S^1\to S^1\) is smooth, and the zero winding of \(a\) follows from the genuine preferred slope being the primitive peripheral kernel of the exterior. Thus \(\tau^*\phi=-\phi\) for the actual primitive meridional degree \(\phi:\pi_1(E)\to\mathbb Z\) of the exterior \(E\). The kernel of its reduction modulo \(m\) is preserved. The exterior lifts are the \(m\) genuine lifts in the corresponding ordinary cover. The assumed isolated centers lie outside the actual small invariant tube.

The full branch is obtained by capping with the actual product map \((\theta,w)\mapsto(\theta,w^m)\), using that true meridian/longitude marking. Since \(a\) has zero winding, there is a smooth map \(b:S^1\to S^1\) with \(b^m=a\): lift its argument to a periodic real function and divide by \(m\). The actual tube lifts are then
\[
   (\theta,w)\longmapsto
      (f(\theta),e^{2\pi i j/m}\,b(\theta)\overline w)
       \quad(j\bmod m).
\]
They agree with the genuine ordinary exterior lifts respectively on the connected covering collar by uniqueness of lifts. As in the double-branch construction, this supplies smooth lifts in the induced smooth structure on the actual marked branched manifold. The deck generator is \(w\mapsto e^{2\pi i/m}w\) in the tube. It acts freely off the branch core; all its nonidentity powers fix exactly that core.

The ordinary Lefschetz number of the original \(\tau\) is \(2\). A smooth orientation-reversing involution with isolated fixed points has derivative \(-I\) at those points in its averaged metric, hence each local index is \(+1\); the original action therefore has exactly two fixed points, say \(y_0,y_1\). Fix an actual preimage \(x_0\) of \(y_0\). There is a unique genuine lift \(T\) fixing \(x_0\). Its square is a deck transformation fixing the ordinary-cover point \(x_0\), so \(T^2=1\). The actual action on meridional degree yields
\[
                        T\delta T^{-1}=\delta^{-1}.
\]
Hence all \(T_j=\delta^j T\) are genuine negative involutions, and together with the actual deck rotations they form an effective group of order \(2m\) with the displayed dihedral relations. No negative element fixes any point on the branch core because its projection there is the free original map \(f\).

## 2. Actual homology traces and the center allocation

Use \(A=H_1(\widetilde E;\mathbb Z)\), where \(\widetilde E\) is the genuine infinite cyclic cover of the exterior. The actual homology identification for the full marked branch, by the ordinary covering Wang sequence and the true meridional cap, is
\[
       H_1(W_m;\mathbb Q)
         \cong (A\otimes\mathbb Q)/(t^m-1)(A\otimes\mathbb Q),
\]
with actual \(\delta\) acting by \(t\); see the [integral resonance theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). In particular \(\delta\) is semisimple over \(\mathbb C\) on this genuine homology because \(t^m-1\) has simple roots in characteristic zero. The actual Alexander order \(\Delta\) annihilates \(A\), and \(\Delta(1)=1\), \(\Delta(-1)\equiv\Delta(1)\pmod2\) give \(\Delta(1)\Delta(-1)\ne0\). Thus neither \(+1\) nor \(-1\) is a deck eigenvalue on this homology. This does not exclude other roots of unity or positive first Betti number.

Each actual involution \(T_j\) carries the deck eigenspace of \(z\) to that of \(z^{-1}\), since it conjugates the actual deck generator to its inverse. All such eigenvalues occur in disjoint pairs \(z\ne z^{-1}\), so the paired summand has trace zero. Consequently the trace of \(T_j\) on \(H_1(W_m;\mathbb Q)\) is zero, also in the resonance case. Actual manifold Poincaré duality and the orientation sign \(-1\) give trace zero on \(H_2(W_m;\mathbb Q)\) as well: its action is minus the dual of the inverse \(H_1\) action. Its traces in degrees zero and three are \(1\) and \(-1\). Hence its ordinary Lefschetz number is exactly \(2\).

Any fixed point of \(T_j\) is over one of \(y_0,y_1\), because it projects to an actual fixed point of \(\tau\). Both fibers are in the genuine ordinary covering region. In the actual local covering charts the local action is conjugate to the original isolated involution and has index \(+1\). Thus the Lefschetz number counts actual fixed points without cancellation: every \(T_j\) fixes exactly two.

For the exact marked allocation, label the preimages over \(y_0\) by \(\delta^k x_0\) and choose an actual preimage \(x_1\) of \(y_1\). Write \(Tx_1=\delta^a x_1\), \(a\bmod m\). The genuine fixed-point equations in these two fibers are respectively
\[
       2k\equiv j\pmod m,\qquad 2k\equiv j+a\pmod m .
\]
For odd \(m\) there is one solution in each fiber. For even \(m\), the first equation has two solutions when \(j\) is even and none when \(j\) is odd. Since every \(T_j\) has two fixed points, \(a\) is odd; the second equation then has precisely the opposite parity of solutions. Changing the base preimage \(x_1\) shifts \(a\) by an even integer and does not change its parity. The actual conjugation law \(\delta^kT_j\delta^{-k}=T_{j+2k}\) gives one negative conjugacy class for odd \(m\), two for even \(m\), consistent with these exact allocations. Finally each point of each fiber satisfies exactly one of the equations as \(j\) varies over all residues; no nonidentity positive deck element fixes it, since these fibers are ordinary covering fibers. The genuine stabilizer there is therefore exactly order two. All conclusions concern these supplied marked branched actions, not arbitrary knot symmetry or any sphere recognition. \(\square\)
