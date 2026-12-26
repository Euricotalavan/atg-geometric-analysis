# A genuine normalized irregular threefold cover has an intrinsic homogeneous-quasimorphism disk-contact obstruction

**R574 — portable marked contact bound.** Supply any actual simple connected irregular degree-three knot-branched covering \(Q\to S^3\) over the independently known sphere, with \(Q\) an oriented integral homology sphere, actual ramified circle \(B\) bounding a disk, actual unramified pseudobranch \(J\), and actual regular degree-six closure \(N\). Orient the three genuine inertia circles \(F_1,F_2,F_3\) by their degree-one projections to one orientation of the downstairs knot, with \(N\to Q\) branched on \(J\) and \(F_2,F_3\) the two degree-one lifts of \(B\). If \(\phi:\pi_1 N\to\mathbb R\) is a homogeneous quasimorphism of defect \(d>0\) and \(x_i\) is the oriented conjugacy class of \(F_i\), then for **every actual transverse spanning disk** of \(B\) with contact count \(a>0\),
\[
                    \big|\phi(x_2)+\phi(x_3)\big|\ \le\ (a-2)d .
\]
A disk with \(a=0\) forces both values to be zero. In particular, if \(\phi\) is invariant under the actual cyclic order-three deck outer action and has a nonzero value on one marked inertia class, the minimum contact satisfies
\[
                        a_{\min}\ge 2+\frac{2|\phi(x_1)|}{d}.
\]
There is no assumption of finite-group topology, asymphericity, or occurrence of a nonzero quasimorphism on an arbitrary supplied closure. The conclusion is an exact obstruction for every actual disk in a supplied marked covering; no upper bound is asserted.

## 1. The true two-boundary surface and its group register

Use the [actual signed disk lift, §1](poincare-r03-an-actual-simple-threefold-cover-with-hyperbolic-regular-closure-forces-at-least-four-pseudobranch-disk-contacts.md#1-the-real-signed-annulus-from-a-two-contact-disk). For an actual disk \(D\) for \(B\), transverse to \(J\), the real transposition quotient \(N\to Q\) lifts \(D\) to two genuine disks if \(a=0\), and otherwise to an orientable connected surface with two boundary components \(F_2,F_3\) and genus \(g=(a-2)/2\); thus \(a\) is even. The two induced orientations project with degree \(+1\) onto the same oriented actual \(B\). Orient \(D\) to agree with the actual knot orientation so that they are precisely the two indicated inertia orientations. In particular no inverse sign is to be inserted in one of the two boundary conjugacy classes.

When \(a=0\) the two actual disks make their inertia loops trivial in \(\pi_1N\), proving the assertion in that case. Otherwise choose paths from a basepoint of the genuine lifted surface to its two oriented boundary loops \(c_2,c_3\). The standard orientable surface presentation gives that their product is a product of \(g\) commutators or its inverse, after the choice of these paths with the usual surface presentation convention. Inclusion into the actual \(N\) sends the boundary loops to \(x_2,x_3\), up to conjugacy. No hypothesis of incompressibility of this surface or of its genus being minimal is needed.

## 2. The elementary homogeneous-quasimorphism bound

Here defect \(d\) means \(|\phi(uv)-\phi(u)-\phi(v)|\le d\) for all group elements. Homogeneity \(\phi(z^k)=k\phi(z)\) for all integer \(k\) gives the inverse rule, and conjugacy invariance follows by comparing \(\phi(tz^kt^{-1})\) with \(\phi(z^k)\) using two defects and then dividing by \(k\) as \(k\to\infty\). Thus for an actual commutator,
\[
                    |\phi([u,v])|\le d
\]
by applying one defect to the conjugate of \(v\) multiplied by \(v^{-1}\). For \(g\ge1\), the absolute value on a product of \(g\) commutators or its inverse is at most \((2g-1)d\), since there are \(g\) individual contributions and at most \(g-1\) further defects. On the actual oriented boundary relation from §1 this gives
\[
  |\phi(x_2)+\phi(x_3)|\le |\phi(c_2c_3)|+d\le2gd=(a-2)d .
\]
If \(g=0\), the product of the two boundaries is identity, and the homogeneous inverse rule gives the same inequality with right side zero.

The actual order-three deck transformations cyclically permute the consistently oriented \(F_i\). They induce actual outer automorphisms of \(\pi_1N\), and conjugacy invariance makes the value of any homogeneous quasimorphism on their images independent of the basepoint paths. In particular a homogeneous quasimorphism invariant under that outer action gives one common value on \(x_1,x_2,x_3\). Such invariant functions may be obtained from any homogeneous quasimorphism by averaging over the three actual outer automorphisms: conjugacy invariance makes the averaging action well-defined, the average remains homogeneous with defect no greater than \(d\), and its common inertia-class value is \((\phi(x_1)+\phi(x_2)+\phi(x_3))/3\). If that value is nonzero, a zero-contact disk is impossible and the displayed lower bound holds.

These are inequalities for the actual signed two-boundary lift and its actual group. A new normalized covering of the same underlying \(Q\) need not preserve that group or its inertia classes, but a marked group isomorphism preserving the three classes and cyclic permutation transports the whole quasimorphism obstruction. No uniform contact reduction under arbitrary covering changes follows. \(\square\)
