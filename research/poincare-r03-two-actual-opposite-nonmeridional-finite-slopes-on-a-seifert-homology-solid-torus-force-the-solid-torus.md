# Two actual opposite nonmeridional finite slopes on a Seifert homology solid torus force the solid torus

**R572 — actual finite-group obstructions on genuine Seifert homology solid tori, without supplied symmetry.** Let \(X\) be an actual compact connected orientable Seifert fibred ordinary \(3\)-manifold with one torus boundary and \(H_1(X;\mathbb Z)=\mathbb Z\). Supply the true primitive boundary basis \(\mu,\lambda\) with homological degrees one and zero. If two actual opposite slopes
\[
                 s_\pm=\pm p\mu+q\lambda,\qquad pq\ne0
\]
are primitive and give finite-group recipients, then \(X\) is a genuine solid torus. In fact if \(X\) is not a solid torus, one explicitly marked choice of \(s_\pm\) has a genuine infinite triangle-group image obtained by killing its actual regular fibre and all but two original exceptional generators. No pair reversal, irreducibility, meridional cap recognition, or Floer hypothesis is needed.

## 1. Actual homology forces a disk and pairwise-coprime cone orders

Use the actual section-and-tube calculation of [the irreducible amphicheiral cyclic veto, §2](poincare-r03-an-actual-irreducible-amphicheiral-homology-sphere-knot-exterior-has-no-finite-cyclic-nonmeridional-cap-unless-it-is-the-standard-unknot.md#2-recognize-the-actual-seifert-case-by-its-central-boundary-slope), which before the use of boundary injectivity needs only the ordinary orientable Seifert manifold with one boundary torus. Its bona fide underlying base surface has one boundary circle and interior cone orders \(\alpha_1,\ldots,\alpha_r\ge2\). A nonorientable base of genus \(b\ge1\) has actual abelianization consisting of a free crosscap part \(\mathbb Z^b\) and a finite part of order \(2\prod_i\alpha_i\), from the actual relations \(2h=0\), \(\alpha_i x_i+\beta_i h=0\) after using the unused boundary section generator to eliminate the surface relation. This contradicts genuine \(H_1(X)=\mathbb Z\). An orientable base of genus \(a\) has rank \(2a+1\) under the same section calculation; it follows \(a=0\), so the actual base is a disk. When \(r\le1\), the actual Seifert bundle over that disk is a genuine regular/exceptional fibre tube, thus solid torus.

Assume \(r\ge2\). The actual regular fibre \(h\) is central and has primitive boundary slope
\[
                            h=A\mu+B\lambda .
\]
Killing \(h\) gives the actual base group \(*_{i=1}^r C_{\alpha_i}\) by the genuine Seifert presentation. In particular
\[
                   \mathbb Z/(A)\simeq H_1(X;\mathbb Z)/\langle[h]\rangle
                            \simeq \bigoplus_{i=1}^r C_{\alpha_i}.
\]
The finite right hand side forces \(A\ne0\), \(|A|=\prod_i\alpha_i\), and each pair of distinct cone orders coprime (the right hand direct sum is cyclic). With two or more actual orders, \(|A|\ge2\cdot3=6\).

## 2. The actual filled group maps to an infinite triangle subgroup

The two actual geometric fibre intersection numbers are
\[
           k_+=\lvert pB-qA\rvert,\qquad
           k_-=\lvert-pB-qA\rvert .
\]
Their maximum is at least \(|qA|\ge6\). Choose the indicated genuine actual slope \(s\) with \(k=\Delta(s,h)\ge6\); it is definitely not the fibre slope. On the boundary use the actual section-and-fibre basis \((c,h)\), with section \(c\) from the outer boundary of the actual disk base punctured at the real exceptional tubes. Such a basis exists because the remaining circle bundle over that compact surface with boundary is the orientable product. Then \(s=n c+u h\) for an integer \(u\), with \(|n|=k\). In the actual group \(\pi_1X/\langle\!\langle h\rangle\!\rangle\), the actual section \(c\) represents the inverse product \(x_1\cdots x_r\) of the genuine exceptional section generators, up to the common boundary orientation/basepoint conventions. This follows from the actual punctured-disk surface relation, independently of the fibre exponent of any chosen section. The genuine attaching meridian relation is \(c^n h^u=1\); killing \(h\) after this real cap gives exactly
\[
       \pi_1 X(s)/\langle\!\langle h\rangle\!\rangle
              \simeq \left\langle x_1,\ldots,x_r\ \middle|\ 
                   x_i^{\alpha_i}=1,\ (x_1\cdots x_r)^k=1\right\rangle .
\]
This uses only actual van Kampen and the standard section-and-tube presentation, not a claimed geometric structure on the filled closed manifold. It is equivalently the actual orbifold group of a sphere with the original cone orders and a new cone of order \(k\), in the usual extension of Seifert fibrations.

Kill every \(x_i\) except two of the actual original cone generators, of respective orders \(\alpha,\beta\). The resulting actual quotient has the triangle presentation
\[
             \left\langle u,v\ \middle|\ u^\alpha=v^\beta=(uv)^k=1\right\rangle .
\]
Since the actual two cone orders are coprime and at least two,
\[
                   \frac1\alpha+\frac1\beta+\frac1k
                             \le\frac12+\frac13+\frac16=1 .
\]
For completeness this group has an infinite concrete image without any faithfulness theorem for triangle groups. Take the ordinary Euclidean triangle with angles \(\pi/\alpha,\pi/\beta,\pi/k\) if their sum is \(\pi\), or the actual hyperbolic triangle with those angles if their sum is below \(\pi\). Label its side reflections \(R_1,R_2,R_3\) so that \(U=R_1R_2\) is the rotation of order \(\alpha\), \(V=R_2R_3\) that of order \(\beta\), and \(UV=R_1R_3\) the rotation of order \(k\). Thus the displayed group maps onto the actual isometry subgroup generated by \(U,V\). Both rotations are nontrivial and have their unique fixed centers at distinct triangle vertices. A finite subgroup of Euclidean or hyperbolic isometries has a common fixed point (the mean of a finite orbit in Euclidean space; in hyperbolic space the unique center of the smallest enclosing ball, or equivalently the normalized timelike sum of a finite orbit in the hyperboloid model). This subgroup cannot be finite. Hence the actual chosen filled group has infinite image and is itself infinite.

This proves the two-slope veto for every genuine non-solid Seifert homology solid torus with the specified true marks. If \(X\) is a genuine solid torus, the actual \(\lambda\) compresses and each such \(p\ne0\) filling has finite cyclic group \(C_{|p|}\); no arbitrary simply connected closed topology is being identified. \(\square\)
