# The actual flat order-five two-cusp parent fibers with a ten-punctured disk

## 1. An exact finitely generated kernel with the old peripheral maps

Let \(V\) be the hyperbolic two-cusp parent in [the exact actual presentation](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md). Its outer slopes are \((\mu,\sigma)=(\mu,x)\), its inner slopes are \((\ell,\eta)\), and the old sphere-curve coordinates are \(\alpha_0=2\mu+3\sigma\), \(m=5\mu+7\sigma\). In the old free abelian basis \(y,t\) the four peripheral images are \(\mu=5y-2t,\ \sigma=-5y,\ \ell=-10y,\ \eta=-y-t\). Define the primitive map \(\chi:\pi_1V\to\mathbb Z\) by \(\chi(y)=-1,\chi(t)=1\). Then \(\chi(\alpha_0)=1,\chi(m)=0\), and \(\chi(\ell)=10,\chi(\eta)=0\).

Use the actual marked relations
\[
t x t^{-1}=yxy^3xy,\quad x\mu=\mu x,\quad yt\,y^{-2}t\mu xy=1.
\]
Put \(\tau=y^{-1}\), \(X=x\tau^{-5}, T=t\tau^{-1}, M=\mu\tau^{7}\), and \(Z_i=\tau^i Z\tau^{-i}\). The transversal consisting of all powers of \(\tau\) gives the following entire Reidemeister–Schreier kernel presentation (all indices integral):
\[
T_iX_{i+1}T_{i+5}^{-1}=X_{i-1}X_{i+1},\qquad
X_iM_{i+5}=M_iX_{i-7},\qquad
T_{i-1}T_{i+2}M_{i+3}X_{i-4}=1.
\]
The third family eliminates all \(M_j\), with \(M_j=T_{j-1}^{-1}T_{j-4}^{-1}X_{j-7}^{-1}\). The first is equivalent to \(T_{i+5}=X_{i+1}^{-1}X_{i-1}^{-1}T_iX_{i+1}\). Substitution in the middle family gives \(X_iT_{i+4}^{-1}T_{i+1}^{-1}X_{i-2}^{-1}=T_{i-1}^{-1}T_{i-4}^{-1}\). Since the first family gives \(T_{i+4}^{-1}=X_i^{-1}T_{i-1}^{-1}X_{i-2}X_i\), this is precisely the second recurrence below; all substitutions are reversible:
\[
 T_{i+5}=X_{i+1}^{-1}X_{i-1}^{-1}T_iX_{i+1},\qquad
 X_i=X_{i-2}^{-1}T_{i-4}^{-1}X_{i-2}T_{i+1}.
\]

The ten entries of a window \(X_i,\ldots,X_{i+4},T_{i+1},\ldots,T_{i+5}\) can be arbitrary. To move the window forward, use the first recurrence at \(i+1\) to find \(T_{i+6}\) and then the second at \(i+5\) to find \(X_{i+5}\). To move it backward, the second at \(i+4\) solves for \(T_i\) and the first at \(i\) then solves for \(X_{i-1}\). Starting at \(i=0\), the forward stage uses every first recurrence at indices at least 1 and every second one at indices at least 5; the backward stage uses each first recurrence at indices at most 0 and each second one at indices at most 4. Thus no relation is discarded, reused as a defining relation, or left over. In particular substitution constructs an inverse to the map from the free group on the initial ten letters to the kernel. This proves
\[
\ker\chi=F(X_0,X_1,X_2,X_3,X_4,T_1,T_2,T_3,T_4,T_5).
\]

For a direct peripheral check, the old path \(w=yt\) gives \(w=T_{-1}\). With \(E=wxw^{-1}\) and the actual old expression \(\eta=E x^{-1}w^{-1}\), one gets \(\eta=T_{-1}X_0T_4^{-1}X_0^{-1}T_{-1}^{-1}\). Thus the ten actual inner rims will be conjugate in the kernel to the ten \(\tau^jT_4^{-1}\tau^{-j}\), \(0\le j<10\); this assertion is about conjugacy classes, not that those ten particular based generators without further basepath changes are a free basis.

## 2. The fibre and its actual slope labels

The compact hyperbolic core \(V\) is irreducible. Apply [Stallings, *On fibering certain 3-manifolds*, Theorem 2, printed p. 95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) to the specified \(\chi\). The kernel is free of rank ten, in particular finitely generated and not \(\mathbb Z/2\); since \(\chi\) is onto, the resulting compact orientable fibre is connected. For each actual boundary torus \(P\), the boundary circles of the fibre on \(P\) correspond to the cosets of the image of \(\pi_1P\) in \(\mathbb Z\) under \(\chi\); this follows by pulling the restricted mapping torus back to the real line, or from the orbit of the boundary circles of the fibre under monodromy. One circle occurs on the old outer torus, of slope \(m\), and ten circles occur on the old inner torus, all of slope \(\eta\). Indeed those are the actual primitive kernels on the two tori. Thus the orientable fibre has eleven boundary components. Its free fundamental group has rank ten, so the fibre has genus zero: it is a disk with ten open disks removed. The ten inner circles form one monodromy cycle. No claim about the unrelated central three-contact axis is involved.
