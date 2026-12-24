# The actual odd peripheral knot has an exact cyclic branched homology roster

Take the actual single-bank odd peripheral chart of the [genuine genus and Alexander calculation](poincare-r03-the-actual-odd-peripheral-knot-has-seifert-genus-at-most-two-and-an-even-alexander-form.md) in an original oriented integral homology sphere. Keep its actual opposite knot \(K=c_2\), and let \(Y_m\) be its genuine \(m\)-fold cyclic branched cover with meridian monodromy \(1\in{\mathbb Z}/m\). Write
\[
 \Delta_K(t)=1+A(t-t^{-1})^2,\qquad A\in{\mathbb Z}.
\]
Then \(H_1(Y_m;\mathbb Z)\) is finite except exactly when \(A=1\) and \(12\mid m\); in that case \(H_1(Y_m;\mathbb Z)\cong\mathbb Z^4\) with no torsion. Every finite order is a square. More explicitly let \(d=\gcd(m,2)\), \(N=m/d\), and put
\[
 D_0=2,\quad D_1=2A-1,\quad
 D_j=(2A-1)D_{j-1}-A^2D_{j-2}\qquad(j\ge2).
\]
Whenever the group is finite its order is \(\lvert 2A^N-D_N\rvert^d\). For \(A=0\) all these covers are integral homology spheres. For \(A=1\), the exact integral group, not just its order, is
\[
\begin{array}{c|c}
m\pmod {12}&H_1(Y_m;\mathbb Z)\\ \hline
0&\mathbb Z^4\\
3,9&(\mathbb Z/2)^2\\
4,8&(\mathbb Z/3)^2\\
6&(\mathbb Z/2)^4\\
1,2,5,7,10,11&0 .
\end{array}
\]
These formulas use the actual one-knot meridian cover. They do not assert that every integer \(A\) occurs in the supplied chart or recognize any closed cover from its homology.

## 1. The marked meridian filling and its integral presentation

Write \(E_K\) for the genuine knot exterior and \(E_\infty\) for its integral meridian cover, with deck generator \(t\) and Alexander module \(\mathcal H=H_1(E_\infty;\mathbb Z)\). Use a finite cellular model of the actual exterior, lifted to this cover; multiplication by \(t^m-1\) is injective on its free Laurent chain modules. The resulting chain short exact sequence for the unbranched cover \(E_m\) gives
\[
 0\longrightarrow \mathcal H/(t^m-1)\mathcal H
  \longrightarrow H_1(E_m;\mathbb Z)
  \longrightarrow H_0(E_\infty;\mathbb Z)=\mathbb Z\longrightarrow0 .
\]
The actual lift of \(\mu^m\) goes to a generator on the right: the boundary of a chain for its lift to \(E_\infty\) is \((t^m-1)\) times the chosen lifted vertex. The cover \(E_m\) has one genuine torus and the slope \(\mu^m\) is primitive in its covering lattice, since the actual longitude has zero meridian image. The branched tube attaches along this very slope, as the local disk model \(z\mapsto z^m\) on the actual meridian. Thus the integral conclusion is
\[
                  H_1(Y_m;\mathbb Z)=\mathcal H/(t^m-1)\mathcal H .
\]
Here the quotient by the actual filling slope cancels exactly the displayed \(\mathbb Z\)-summand, not any further class in the Alexander part.

For clarity, the finite-order product follows from this presentation in the original integral homology sphere, not from assuming the knot lies in \(S^3\). A genuine connected Seifert page of genus \(h\le2\) for \(K\) is supplied by the preceding odd theorem. If \(V\) is its integral Seifert matrix, its Alexander matrix is \(tV-V^{\mathsf T}\) (interchanging the two push sides merely inverts \(t\)). This is the same actual cut-page Mayer–Vietoris presentation used in the [one-bank even calculation](poincare-r03-the-actual-even-peripheral-knot-has-trivial-alexander-module-and-is-not-fibered.md#2-the-actual-seifert-pairing-and-the-infinite-cyclic-cover): the true positive and negative push-offs into the complement of a thickened page give the two matrices in the linking-dual basis, which exists by integral Alexander duality in the original homology sphere. Reduction of this square presentation over \(\mathbb Z[t]/(t^m-1)\) gives a square integer presentation, of size \(2hm\). After complexification its blocks are exactly \(\zeta V-V^{\mathsf T}\), one per \(m\)-th root of unity \(\zeta\), by diagonalizing the finite deck shift. Its absolute determinant, when nonsingular, is therefore
\[
                         \left|\prod_{\zeta^m=1}\Delta_K(\zeta)\right|,
\]
since Laurent normalization only contributes roots of unity. Each nonzero root of the determinant of the original Alexander matrix contributes its corresponding character block, with the nullity of that block; the original value at \(t=1\) is \(1\). In particular, when all characters are nonsingular the quotient is finite and the determinant gives its exact order.

## 2. Recurrence, squares, and the full integral singular roster

If \(A=0\), every block determinant is a unit and the integral order is \(1\). Otherwise set \(f(u)=1+A(u+u^{-1}-2)\), so that \(\Delta_K(t)=f(t^2)\). Squaring the \(m\)-th roots gives each \(N\)-th root \(d\) times. If \(\alpha,\beta\) are the roots of \(x^2-(2A-1)x+A^2\), then
\[
 f(u)=A u^{-1}(u-\alpha/A)(u-\beta/A),\qquad
 D_j=\alpha^j+\beta^j .
\]
Multiplying over \(u^N=1\) gives \(\prod f(u)=(-1)^{N-1}(2A^N-D_N)\). This proves the recurrence and order formulas. Also \(\Delta_K(1)=\Delta_K(-1)=1\), so fixed characters of inversion contribute only \(1\). Every other inverse pair contributes the square of its common value. The product over one value from each inverse pair is an algebraic integer fixed by the whole cyclotomic Galois group, since it permutes the inverse pairs. It is an ordinary integer, and the nonsingular absolute order is its square.

If an \(m\)-th root \(\zeta\) kills \(\Delta_K\), then
\(\zeta^2+\zeta^{-2}=2-1/A\) is a rational algebraic integer. Necessarily \(A=\pm1\); \(A=-1\) gives \(3\), impossible for a complex unit root. For \(A=1\), \(t^2\Delta_K(t)=t^4-t^2+1=\Phi_{12}(t)\) and its four roots are simple and exactly the primitive twelfth roots.

For the **integral** answer at \(A=1\), the degree span four forces \(h=2\), and the leading and constant coefficients of \(\det(tV-V^{\mathsf T})\) are units. In particular \(V\) and \(V^{\mathsf T}\) are invertible over \(\mathbb Z\). The relations can thus be written as \(t x=T x\) in an integral column convention, for some \(T\in\operatorname{GL}_4(\mathbb Z)\) with characteristic polynomial \(\Phi_{12}\). They give exactly \(\mathcal H\cong\mathbb Z^4\) as an abelian group: reduce all powers of \(t\) to the actual action \(T\) and \(T^{-1}\), with inverse given by the four original generators. Hence its branched quotient is the integral cokernel of \(T^m-I\). Cayley–Hamilton gives \(T^{12}=I\) and \(T^6=-I\), so \(m\equiv0\) gives \(\mathbb Z^4\) and \(m\equiv6\) gives \((\mathbb Z/2)^4\). If \(m\equiv3,9\), then \((T^m)^2=-I\): the quotient has exponent two and its order is \(4\) by the product over the four primitive twelfth-root eigenvalues. If \(m\equiv4,8\), \((T^m)^2+T^m+I=0\) on all four eigenspaces, hence as an exact integral matrix, so the quotient has exponent three and order \(9\). For the remaining residues the eigenvalues of \(T^m\) are either the four primitive twelfth roots or the two primitive sixth roots each twice, and \(\Phi_{12}(1)=\Phi_6(1)=1\) gives the zero group. This proves every entry and rules out any further infinite first homology.
