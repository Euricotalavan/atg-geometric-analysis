# The actual bottom lens in the mixed surgery square forces a nonsquare order

Use the [physical two-cusp surgery square](poincare-r03-mixed-three-hit-bicusped-y-square-has-actual-lens-companion.md), §§1–2, and the [genuine meridian and linking calculation](poincare-r03-mixed-three-hit-bicusped-square-actual-trefoil-companion-and-linking.md), §2. Keep the actual meridians $u$ (inner) and $v$ (outer), signed linking $\ell$, and the two bottom attaching classes $y=(d,k\ell)$ and $c=(\ell,n)$ in the actual $H_1(\mathcal E)=\mathbb Z^2$. Here $5\mid\ell,n$, $d$ is a unit modulo $5$, and $\det(y,c)=dn-k\ell^2=5e$ with $e\in\{1,-1\}$. The signed integer $d$ is the order coefficient of the genuine bottom $m$-fill $\mathcal D(y)$.

The outer meridian $v$ generates the bottom $c$-fill homology. Indeed modulo $5$ the row for $y$ kills the inner meridian coordinate since $d$ is a unit, while the row for $c$ is zero; the full homology is already cyclic of order $5$. There is the exact relation
\[
                          5[v]=e\bigl(-\ell[y]+d[c]\bigr)
                          \quad\text{in }H_1(\mathcal E;\mathbb Z).
\]
Fill the exterior's corresponding integral bounding chain with the specified signed numbers of the two **actual** filling meridian disks. For calculating the self-link, push a second copy of $v$ into the outer attached solid torus, where it goes along the true core with multiplicity one up to sign, since $\Delta(v,c)=1$. It has zero intersection with the exterior chain and the inner disks. Its algebraic intersection with the outer disks is $\pm d$. Hence the self-link of this generator in the genuine bottom lens is $\pm d/5$ modulo $\mathbb Z$.

In $L(5,2)$, either orientation has a generator with self-link numerator $\pm2$ over $5$ (equivalently inverse numerator $\pm3$ in a reversed lens convention). All other generator squares multiply it by a nonzero square modulo $5$, hence by $1$ or $4$. Thus $d\equiv\pm2\pmod 5$. The actual determinant also gives $d(n/5)\equiv e\pmod5$, so $s=|n|/5\equiv\pm2\pmod5$. In particular $|d|\ge2$: the genuine bottom $m$-fill $\mathcal D(y)$ is **never** an integer homology sphere. No irreducibility, surgery classification or orientation comparison of the two other fillings enters this argument.
