# An actual SU(2)-cyclic rational progression forces an exact Fourier cancellation of its signature jumps

Supply an actual knot in an oriented ordinary-Casson-zero integral homology sphere, with actual preferred slope coordinates and normalized Alexander polynomial \(\Delta\). Suppose there are a reduced rational \(p/s>1\), an integer \(A>0\), and a sign \(\delta\in\{\pm1\}\) such that all sufficiently large positive integers \(k\) give actual \(SU(2)\)-cyclic fillings at
\[
                               p/s+\delta/(kA).
\]
Let \(z_i=\exp(2\pi i u_i)\), \(0<u_i<1/2\), be its distinct upper unit roots and \(c_i\) the signed half-jump of its actual Levine--Tristram signature at \(u_i\). For noncyclotomic \(z_i,z_j\), put \(i\sim j\) if some \(z_i^a z_j^b\) is a root of unity, for nonzero integers \(a,b\) (including \(i=j\)). Then in any such class consisting of conjugates of a single irreducible factor all the \(c_i\) vanish. In particular, a simple upper unit root whose class contains only roots of its own irreducible noncyclotomic factor excludes the actual progression.

For a genuine nontrivial knot in the known sphere, the same condition rules out **infinitely many \(SU(2)\)-cyclic surgeries** by the exact theorem of Sivek--Zentner. Thus, for instance, this holds for any actual Alexander polynomial that has precisely one noncyclotomic irreducible factor, occurring to the first power, with at least one upper-unit root. The other factors may be cyclotomic, and the noncyclotomic factor need not have just one off-circle pair. The simple-root known-sphere exclusion already follows from [Sivek--Zentner, Proposition 6.6, physical p. 29](https://arxiv.org/pdf/1710.01957#page=29); the point here is the exact cancellation register and the conditional progression obstruction for arbitrary actual Casson-zero sources. No realization or ambient recognition is inferred.

## 1. From the actual surgery progression to a constant on a connected torus

Write \(D=\Delta''(1)/2\), \(C=\sum c_i\), \(U=\sum c_i u_i\). Use the genuine signed signature sum identity underlying [the actual rational accumulation theorem, §1](poincare-r03-an-actual-rational-accumulation-of-su2-cyclic-surgeries-forces-a-root-of-unity-signature-phase.md#1-exact-normalized-signature-limit-for-a-genuine-sequence).

The subgroup \(V=\{v\in\mathbb Z^m:v\cdot u\in\mathbb Q\}\) is saturated in \(\mathbb Z^m\): if \(av\) is in \(V\) for an integer \(a\ne0\), then \(v\) is in \(V\) as well. Choose an even positive \(L\) divisible by every cyclotomic root order of \(\Delta\) and by the denominators of \(v\cdot u\) for a finite integral basis of \(V\). Replace the supplied \(k\) by \(s^2Lj\), \(j>0\); put \(h=psLA\). The resulting genuine slopes have exact reduced numerator \(n=hj+\delta\) and denominator \(q=s^2LAj\), since \(n\) is the unit \(\delta\) modulo both \(s\) and \(LAj\). In particular \(n>q>0\) for large \(j\), \(n\) is odd, and no \(\Delta\)-root is sampled: every cyclotomic root order greater than one divides \(L\), whereas \(n\equiv\delta\bmod L\).

The actual odd identity is therefore
\[
 4q|D|
  =\left|\sum_i c_i(n-1-2\lfloor n u_i\rfloor)\right|
  =\left|hj(C-2U)+(\delta-1)C-2\delta U
                +2\sum_i c_i\{hj u_i+\delta u_i\}\right|.
\]
Here \(\{x\}\) is fractional part. If \(C-2U\ne0\) the sign inside the absolute value is fixed for all sufficiently large \(j\); dividing by \(j\) identifies the linear coefficient on both sides and subtracting shows that \(\sum_i c_i\{hj u_i+\delta u_i\}\) is constant in \(j\). If \(C-2U=0\), dividing shows \(D=0\), and that same unsigned equation again gives constancy. Thus this step makes no nonzero-\(D\) assumption.

Let \(H=\{x\in(\mathbb R/\mathbb Z)^m:v\cdot x=0\text{ for all }v\in V\}\). Since \(V\) is saturated, Smith normal form makes \(H\) a connected torus with character lattice \(\Gamma=\mathbb Z^m/V\). The tail of the points \(hj u\bmod\mathbb Z^m\) lies in \(H\) and is dense there. In fact, in the Smith coordinates each nontrivial character on \(H\) is represented by \(v\notin V\), so its averages on this sequence tend to zero by the elementary finite geometric sum for the irrational number \(hv\cdot u\). Trigonometric polynomial approximation on the torus proves equidistribution, in particular density in each nonempty open set for every tail. Therefore
\[
                        x\longmapsto\sum_i c_i\{x_i+\delta u_i\}
\]
is constant almost everywhere on \(H\). The only excluded points are the finitely many possible jump level sets of nontrivial coordinate characters, which have Haar measure zero since such a character maps Haar measure to uniform measure on the circle. A trivial coordinate character contributes a constant.

## 2. Exact cancellation on each character line

Write \(\chi_i\) for the image in \(\Gamma\) of the \(i\)-th coordinate character. Then \(\chi_i=0\) exactly for cyclotomic \(z_i\). The nonzero \(\chi_i,\chi_j\) are on the same rational line exactly if \(i\sim j\), by the definition of \(V\). On any one such line choose a primitive lattice character \(\gamma\) and write \(\chi_i=a_i\gamma\) with \(a_i\in\mathbb Z\setminus\{0\}\). All other coordinate characters contribute zero at every nonzero Fourier frequency \(m\gamma\) on this line.

For clarity, the individual fractional-part function has coefficient zero at any nonzero character not an integral multiple of \(\chi_i\): a translation in the kernel of \(\chi_i\) on which that other character is nontrivial proves this. Equivalently, make \(\chi_i\) an integer multiple of the first circle coordinate and integrate over the other coordinates and then over one period. At an integral multiple \(\ell\chi_i\) with \(\ell\ne0\), integration over the circle and direct integration by parts give
\[
 \int_0^1 \{x+\delta u_i\}e^{-2\pi i\ell x}\,dx
              =-\frac{z_i^{\,\delta\ell}}{2\pi i\ell}.
\]
The constant from §1 has zero coefficient at \(m\gamma\ne0\). Consequently the exact algebraic line condition is
\[
                         \sum_{i:\ a_i\mid m}
                             c_i a_i z_i^{\,\delta m/a_i}=0
                         \qquad(m\ne0).
\]
It has a finite formulation in the actual roots. Let \(B=\operatorname{lcm}_i|a_i|\) on this line. For each residue \(r=0,\dots,B-1\) and each phase \(\xi\) occurring among \(z_i^{\delta B/a_i}\) with \(a_i\mid r\), necessity is exactly
\[
                  \sum_{\substack{a_i\mid r\\z_i^{\delta B/a_i}=\xi}}
                         c_i a_i z_i^{\,\delta r/a_i}=0 .
\]
Indeed apply the preceding coefficients at \(m=r+Bj\) for positive \(j\); the distinct nonzero phases \(\xi\) give a nonsingular Vandermonde system on as many consecutive \(j\)'s as there are phases. Conversely these finite equations imply every nonzero coefficient equation (including negative \(m\)) by the same grouping. This is an exact test for the necessary Fourier cancellation, **not** a sufficient test for actual \(SU(2)\)-cyclic surgery. No floating angles are needed to state its phase equations.

## 3. A single irreducible factor cannot cancel within one such class

Suppose all the roots on this rational character line are conjugates in the splitting field of one irreducible noncyclotomic factor. Since \(a_j\chi_i-a_i\chi_j=0\), the quotient \(\overline{\mathbb Q}^{\,*}/\mu_\infty\), in additive notation, satisfies \(a_j[z_i]=a_i[z_j]\). Choose a finite-order Galois automorphism in the splitting field with \(\tau(z_i)=z_j\). Iterating the equality to the order \(e\) of \(\tau\) gives \((a_j^e-a_i^e)[z_i]=0\). The quotient is torsion free (an algebraic number with a power that is a root of unity is already a root of unity), and \(z_i\) is noncyclotomic. Hence \(|a_i|=|a_j|\).

Write this common magnitude as \(a>0\). Take \(m=an\) for each positive integer \(n\) in the line equations. The phases \(z_i^{\delta\operatorname{sign}(a_i)}\) are distinct: before inversion the \(z_i\) are distinct in the open upper semicircle, and taking the inverse puts a root in the open lower semicircle. Thus Vandermonde now gives each \(c_i a_i=0\), as claimed. Nonzero half-jump is automatic at a simple actual root by the Hermitian determinant crossing argument, but is not assumed at an arbitrary repeated root.

For the known-sphere corollary, use the actual nonzero rational limit and the genuine two-sided progression of [Sivek--Zentner, Theorems 1.1 and 1.4, physical pp. 1--2](https://arxiv.org/pdf/1710.01957#page=1). Reflection, if needed, makes the actual limit positive and preserves the polynomial classification. In arbitrary homology spheres the rational progression is a supplied hypothesis, not an inference from infinitude.
