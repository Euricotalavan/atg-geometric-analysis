# Actual knot zero surgery double of the sphere product: exact mod-two Alexander module from branch winding

Supply an actual oriented integral homology sphere Q, actual knot K with genuine preferred zero surgery Y=Q_0(K), and an actual ordinary connected double branched covering
\[
 p:Y\longrightarrow S^2\times S^1
\]
of the known sphere product, with branch set a SINGLE genuine knot B. No rank, hyperbolicity, or original ambient standard-sphere hypothesis. Write w for the signed integer winding of this B in the known sphere product (orientation choices change its sign). Then w is nonzero, its absolute value is \(2\bmod4\), and the actual Alexander module of K over \(\mathbb F_2\) is cyclic, with exact presentation
\[
 H_1(E_{K,\infty};\mathbb F_2)
 \cong
 \mathbb F_2[t,t^{-1}]\big/\left(\frac{t^{|w|}-1}{(t-1)^2}\right).
\]
Here \(E_{K,\infty}\) is the genuine infinite cyclic cover of the actual exterior associated to its primitive meridian. Consequently \(|w|-2\le 2g(K)\). If g(K)≤1, necessarily |w|=2, the mod-two Alexander module vanishes and \(\Delta_K(t)\equiv1\pmod2\) in its true symmetric unit-normalized polynomial. For actual genus one, the integer \(d=\Delta_K''(1)/2\) is even. This applies to the actual four-tip alternate hyperbolic normalization and to every genuine original separating zero surgery of the R818 odd-discrepancy construction. It is not a fiberedness/rank statement nor a source recognition.

## 1. Actual connected pullback to the sphere-product infinite cover

The actual branched p induces a surjection on fundamental groups onto that of its underlying lower manifold: represent a lower loop avoiding B, lift starting at a chosen point, and if its lift exchanges sheets append a small positively or negatively oriented meridian loop of B transported to the same basepoint. That actual meridian is null in the ambient lower manifold and has nontrivial branch monodromy. The adjusted path has genuine closed lift and original ambient homotopy class. Consequently the map H1(Y;Z)→H1(S²×S¹;Z) is onto; both are Z by actual zero surgery, so this is an isomorphism. Choose the positive generator coherently.

Pull back p along the genuine ordinary infinite cyclic cover \(M_\infty=S^2\times\mathbb R\to S^2\times S^1\). The actual pullback first projection is the genuine infinite cyclic unbranched cover of Y, connected by this isomorphism; denote it Y_\infty. Its second projection is an ordinary double branched map onto M_\infty, branched along the actual inverse image B_\infty of B. The deck translation t of the infinite cyclic covers commutes with the order-two branch deck (both act on the literal pullback). All subsequent homology is over \(\mathbb F_2\), with natural module action of \(R=\mathbb F_2[t,t^{-1}]\).

The actual old branching has even winding. Indeed any true transverse nonseparating lower sphere meets B in an even number of points, since the total peripheral monodromy of its actual punctured sphere double is zero in \(\mathbb Z/2\); its algebraic winding has that parity.

## 2. Exact branch chain sequence (self-contained)

Triangulate the genuine lower compact sphere product with the genuine branch knot as a subcomplex, lifting the triangulation to its actual infinite cover. Equivalently use compatible branch-adapted local cellular subdivisions. Every open cell outside B_\infty has two genuine open-cell lifts; every open cell in B_\infty has one, along the ordinary disk-half-rotation local model. Their closures provide the corresponding lifted cellular decomposition; if desired subdivide once to work with simplices with a fixed branch face. The cellular projection sends each lifted cell to its lower cell, and on \(\mathbb F_2\) the sum of the two lifts of any nonbranch cell is a genuine transfer chain. Its boundary along any branch face cancels modulo two, so it defines a chain map from the RELATIVE cellular complex of the lower pair (M_\infty,B_\infty). At the level of each genuine cell the projection kernel is exactly the span of that sum for a nonbranch cell, and zero for a branch cell. Thus there is a literal short exact sequence of chain complexes
\[
0\longrightarrow C_*(M_\infty,B_\infty;\mathbb F_2)
 \xrightarrow{\mathrm{tr}}
 C_*(Y_\infty;\mathbb F_2)
 \xrightarrow{p_*}
 C_*(M_\infty;\mathbb F_2)\longrightarrow0 .
\]
This is valid for the actual infinite ordinary cellular chains (finite sums), and commutes with t by the natural pullback deck action, not an abstract guessed module splitting. Branch orientations do not matter in characteristic two.

Because M_\infty=S²×R has H1=0, H2=\mathbb F_2 with t acting trivially, connected H0=\mathbb F_2, the long exact sequence gives
\[
 H_2(M_\infty;\mathbb F_2)\xrightarrow{\delta}
 H_1(M_\infty,B_\infty;\mathbb F_2)
 \longrightarrow H_1(Y_\infty;\mathbb F_2)\longrightarrow0 .
\]
The lower relative group is itself exactly the augmentation kernel of H0(B_\infty)→\mathbb F_2, by the actual pair exact sequence. In particular δ is an R-linear map from a one-dimensional trivial module.

## 3. Actual Alexander constraints from the original knot, not a homology-sphere recognition

The genuine E_K infinite cyclic cover has its standard square Seifert-matrix presentation \(tV-V^T\) for any connected actual genus-g Seifert surface in the integral homology sphere Q, by the usual cut-surface and stacking Mayer–Vietoris calculation. This calculation uses that a genuine Seifert surface S has connected complement, that Alexander duality in an integral homology sphere gives the free duality lattice of rank 2g, and actual two pushed copies of its cycles give the two Seifert matrices; it does not assume Q=S³. The actual intersection form \(V-V^T\) is unimodular symplectic on H1(S), so this presentation over R has nonzero determinant with value 1 at t=1. Consequently the module is a finite-dimensional \(\mathbb F_2\) vector space, t−1 is invertible on it, and its dimension is the breadth of its Alexander polynomial reduced modulo two, at most 2g. These facts equivalently follow by elementary Laurent-polynomial Smith form.

The actual zero filling Y_\infty is obtained from E_{K,\infty} by attaching the genuine D²×R lifted cap along S¹×R: the true zero slope λ has zero meridional character, while its dual longitude μ maps to generator. The lifted λ bounds a genuine lift of S in E_{K,\infty}, since the primitive meridional character restricts trivially to loops on a Seifert surface (push slightly off it to compute actual algebraic intersection zero). Thus the attaching meridian kills an already zero class in H1; ordinary Mayer–Vietoris gives an actual R-module isomorphism H1(Y_\infty)≈H1(E_{K,\infty}). In particular the above finiteness and no t−1 eigensummand hold for the module in §2. No general genus detection theorem needed.

## 4. Compute the actual augmentation kernel and connecting map

If w=0, each lift of the actual B is a separate circle in the infinite cyclic lower cover, forming one infinite free Z-orbit of components. Therefore \(H_0(B_\infty;\mathbb F_2)=R\) with augmentation t→1. The kernel is the free rank-one ideal (t−1)R. There is NO nonzero R-homomorphism from the trivial one-dimensional module R/(t−1) into this free module, so δ=0. Then H1(Y_\infty) is free of rank one over R, contradicting the actual Alexander finiteness. Hence \(n=|w|>0\) (and even).

Now the actual lower branch lift consists of precisely n connected components, each the genuine infinite-line covering of B, and t cyclically permutes those components. Thus
\[
 H_0(B_\infty)=R/(t^n-1),\qquad
 H_1(M_\infty,B_\infty)=(t-1)R/(t^n-1)
 \cong R/(F_n),
\]
where \(F_n=(t^n-1)/(t-1)=1+t+\cdots+t^{n-1}\). This is an exact cyclic module computation. Since n even, t−1 divides F_n. If δ were zero, H1(Y_\infty) would have a nonzero t−1 summand, contradiction. Hence δ is nonzero and its image is the UNIQUE one-dimensional t-fixed subspace in R/(F_n), namely generated by \(F_n/(t-1)\) modulo F_n (the kernel of multiplication by t−1 is the ideal it generates). Quotienting by this submodule gives exactly \(R/(F_n/(t-1))\) as stated.

The t−1 factor may not remain in that quotient, by §3. Over characteristic two, the multiplicity of t−1 in t^n−1 is \(2^{v_2(n)}\), since write \(n=2^a b\) with b odd and factor \((t^b-1)^{2^a}\); t^b−1 has simple root 1. Removing two factors leaves multiplicity zero precisely when a=1. Thus n≡2 mod4. The quotient has finite vector dimension n−2, which is bounded by 2g(K). If g≤1 then n≤4 and n≡2mod4 forces n=2, so the module vanishes and the Alexander polynomial is a Laurent unit over F2. The actual symmetric normalized Alexander polynomial has value 1 at t=1; symmetry of a Laurent unit polynomial over F2 forces it to be exactly 1. In genus one write its usual integer form \(\Delta_K(t)=1+d(t+t^{-1}-2)\); mod2 equality to 1 forces the integer d even.

These deductions are actual from the supplied branch winding and zero surgery; they do not use knot Poincaré recognition, gauge rank, or assumption that either the lower B or original K fibers.
