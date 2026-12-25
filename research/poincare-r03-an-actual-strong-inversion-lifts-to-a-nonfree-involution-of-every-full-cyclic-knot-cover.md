# An actual strong inversion lifts to a nonfree involution of every full cyclic knot cover

Supply an actual knot \(K\) in an oriented integral homology three-sphere \(L\), with a genuine strong inversion \(s\): an orientation-preserving smooth involution of \(L\) that preserves \(K\) and reverses its orientation, and has an actual fixed point off \(K\). In particular the usual strong inversion with its fixed circle meeting \(K\) twice has these properties. Let \(Q\) be the genuine connected \(n\)-fold full cyclic cover branched along \(K\), \(n\ge2\), given off the branch by reduction of the integral meridian homomorphism. Then \(Q\) admits a nonfree orientation-preserving smooth involution lifting \(s\) in the actual branched model. The fixed point can be chosen over any indicated fixed point off \(K\). In particular an actual such \(Q\) which is an \(SU(2)\)-cyclic integral homology sphere is standard if it is irreducible or has Heegaard genus at most five, by the [actual nonfree double theorem](poincare-r03-an-actual-nonfree-orientation-preserving-involution-on-an-su2-cyclic-integral-homology-sphere-forces-a-doubled-summand.md). No existence of a strong inversion or claim for other branching is made.

## 1. Lift on the real exterior and normalize the actual tube

Take an actual invariant metric and a sufficiently small invariant tube of \(K\) missing the selected fixed exterior point \(x\). In the integral homology sphere, the actual exterior has \(H_1=\mathbb Z[\mu]\) on the genuine meridian, and \(s\) sends this class to \(-[\mu]\) because it reverses the knot orientation and preserves the ambient orientation. Thus it preserves the kernel of reduction modulo \(n\). Lift \(s\) to the ordinary connected exterior cover fixing one chosen lift of \(x\). Its square is the based lift of the identity and hence the identity on this exterior.

Choose invariant arclength coordinate \(\theta\) on \(K\) with \(s:\theta\mapsto-\theta\), and actual smooth orthonormal normal frames of the preferred framing (the pushoff longitude has zero meridian degree). The normal bundle over the actual circle is oriented and trivial, so such frames can be chosen, including the actual preferred twist. Equivariant normal exponential coordinates give the real tube formula
\[
                         s(\theta,z)=(-\theta,c(\theta)\overline z),\qquad |c(\theta)|=1.
\]
The normal action reverses the orientation because the tangent reverses and the three-dimensional orientation is preserved. Its square being identity says \(c(-\theta)\overline{c(\theta)}=1\); hence \(c\) is even and has degree zero. It has a periodic real logarithm \(c(\theta)=e^{i\alpha(\theta)}\), and \(\alpha(-\theta)-\alpha(\theta)\) is a constant multiple of \(2\pi\) which vanishes at \(\theta=0\). Changing the actual tube frame by \(z'=e^{-i\alpha(\theta)/2}z\) therefore gives \(s(\theta,z')=(-\theta,\overline {z'})\) and does not change the preferred framing (the frame change has degree zero).

## 2. Extend across the literal branched cap

The real lifted tube in this preferred trivialization is the full cyclic model
\[
                              (\theta,w)\longmapsto(\theta,w^n);
\]
the meridian has full monodromy and the preferred longitude has zero monodromy. In the invariant collar of its boundary, the lifted exterior action is
\[
                       (\theta,w)\longmapsto(-\theta,\zeta^k\overline w)
\]
for one constant \(k\bmod n\) and \(\zeta=e^{2\pi i/n}\): any lift of the normalized formula differs from this branch-type lift by one constant deck transformation on the connected punctured tube collar. Use the same displayed formula all the way across the true disk-power cap. It is smooth in the genuine branch coordinates, matches on a full collar, is orientation preserving in dimension three, and its square is identity since \(\zeta^k\overline{\zeta^k}=1\). One can use the pulled-back smooth model of the ordinary exterior cover and these smooth disk-power cap coordinates on the same genuine branched cover. The actual underlying attachment and monodromy are unchanged. The resulting involution is nontrivial because it lifts the nonidentity \(s\), and retains the chosen exterior fixed point. Nothing requires the lift to commute with the deck generator: in these coordinates it conjugates a meridional deck rotation to its inverse.
