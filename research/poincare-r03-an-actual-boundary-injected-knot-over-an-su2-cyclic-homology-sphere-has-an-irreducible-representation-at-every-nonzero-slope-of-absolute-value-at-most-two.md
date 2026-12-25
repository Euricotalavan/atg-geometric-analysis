# An actual boundary-injected knot over an SU(2)-cyclic homology sphere has an irreducible representation at every nonzero slope of absolute value at most two

Let \(K\) be a genuine knot in an actual oriented \(SU(2)\)-cyclic integral homology sphere \(Y\), with irreducible, boundary-incompressible exterior and the actual preferred meridian–longitude basis. Then every genuine reduced rational surgery \(u/v\) with \(0<|u/v|\le2\) has an irreducible \(SU(2)\) representation. This statement uses no condition on roots of the actual Alexander polynomial, and no conclusion about slope zero or recognition of the original \(Y\).

For known \(Y=S^3\) this is the short nonzero range of [Kronheimer–Mrowka, Theorem 1](https://arxiv.org/pdf/math/0312322#page=1). The argument here uses the directly applicable pillowcase theorem for the supplied ambient, rather than identifying it with the sphere or assuming cyclic finiteness of any recipient.

## Proof

The actual \(SU(2)\)-cyclic ambient has vanishing ordinary instanton Floer homology, by [Lidman–Pinzón-Caicedo–Zentner, Proposition 2.1(3), physical p. 6](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=6). Their [Theorem 1.3, physical p. 3](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=3) applies to the actual irreducible, boundary-incompressible exterior and gives nonzero admissible instanton homology for the true preferred-zero filling. Their [Theorem 3.5, physical p. 12](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=12) therefore supplies an embedded homologically essential circle \(J\) in the image of actual exterior representations in the cut-open pillowcase
\[
                 C=[0,\pi]\times(\mathbb R/2\pi\mathbb Z).
\]
The first angular coordinate is the genuine meridian and the second the genuine preferred longitude.

The actual \(J\) misses the boundary circles of \(C\). In fact [LPZ Lemma 3.1, physical p. 10](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=10) gives neighborhoods of both ends of this actual cylinder containing no image of an irreducible representation of the real exterior. All representations there represented in the image are thus abelian, and their true longitude is one, so that part of the image is contained in the single horizontal interval \(\beta=0\) at each end. An embedding of a circle into this image cannot meet a boundary-circle endpoint of that interval: in a neighborhood of such a point the two distinct incident arcs of the embedded circle would both lie in the same half-interval, contradicting injectivity.

Now \(J\) separates the two boundary circles of \(C\). To see this, cap the two boundary circles to obtain a sphere; the Jordan–Schoenflies theorem makes the complementary pieces of \(J\) open disks in the sphere. If both attached caps lay on the same side, the other closed disk would lie in \(C\), making \(J\) homologically zero there. Hence every actual path between the two boundary circles intersects \(J\) at an interior point of the cylinder.

Take \(v>0\) in the given true basis, and write \(r=u/v\), allowing either sign. Consider the specific path
\[
       \alpha\in[0,\pi]\longmapsto(\alpha,-r\alpha\bmod 2\pi).
\]
It joins the two true boundary circles and lies on the genuine filling equation \(u\alpha+v\beta=0\bmod2\pi\); this holds in the stated angular coordinates even for negative \(u\), without identifying orientations of different marked exteriors. At every interior parameter \(0<\alpha<\pi\), the bound \(0<|r|\le2\) gives \(0<|r\alpha|<2\pi\). Thus \(\beta\ne0\bmod2\pi\) at the true intersection with \(J\). Any actual exterior representation producing this point cannot have abelian image, since its true longitude is not the identity. The genuine meridian and longitude images commute, and the stated equation kills the actual primitive slope \(\mu^u\lambda^v\). The corresponding irreducible representation therefore descends to the genuine filled group. This argument includes both endpoints \(r=\pm2\); the possible reducible endpoints of the path lie on the boundary of \(C\) that the actual \(J\) misses.
