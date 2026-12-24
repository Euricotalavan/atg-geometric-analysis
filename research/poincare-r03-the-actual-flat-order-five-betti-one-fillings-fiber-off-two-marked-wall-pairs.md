# The actual flat order-five Betti-one fillings fiber off two marked wall pairs

Use the original marked hyperbolic \(V\), with outer meridian candidate \(\alpha=u\mu+v\sigma\) and inner meridian candidate \(\lambda=A\ell+B\eta\), both primitive. A closed filling has first Betti number one exactly when
\[
                         5Bv-7Bu-20Au=0.
\]
Except for the two actual unsigned pairs
\[
            (\sigma,\ell),\qquad
            (5\mu+3\sigma,\ell-5\eta),
\]
every such filling is a genuine closed surface bundle. Its fibre genus is exactly the integer below. The first exceptional pair is already known not to fiber; no fibration assertion is made about the second.

## 1. Parameterize the actual fillings by their primitive pullback

On \(H_1(V;\mathbb Z)=\mathbb Z y\oplus\mathbb Z t\), the [actual signed boundary images](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md) are \(\mu=5y-2t,\sigma=-5y,\ell=-10y,\eta=-y-t\). The two relations killed in first homology of the filling are the vectors \((5u-5v,-2u)\) and \((-10A-B,-B)\). Each of the original torus-to-homology maps has full rank, so neither of these vectors is zero. Their determinant is the former determinant up to overall sign. In the determinant-zero case their common annihilator is precisely a primitive class \((a,b)\), unique up to its simultaneous sign, in the actual \(y,t\) basis. Conversely any primitive class \((a,b)\) gives exactly one such unsigned pair: the primitive kernels on the two literal tori. Explicitly let
\[
                 c_o=\gcd(5a,2b),\qquad c_i=\gcd(10a,a+b).
\]
The two forced primitive slopes are the vectors
\[
       \Big(\frac{5a}{c_o},\frac{5a-2b}{c_o}\Big)_{\!(\mu,\sigma)},
       \qquad
       \Big(\frac{-(a+b)}{c_i},\frac{10a}{c_i}\Big)_{\!(\ell,\eta)} .
\]
On the two norm walls \(a=0\) or \(a=b\), only \((0,\pm1)\) and \(\pm(1,1)\) are primitive, giving the two displayed pairs. For the former, the [actual closure](poincare-r03-the-actual-flat-order-five-ell-branch-has-exactly-one-seifert-outer-filling.md) is \(L(5,2)\#(S^1\times S^2)\). Its group is \(C_5*\mathbb Z\); the kernel of the primitive map to \(\mathbb Z\) is the free product of the conjugates \(C_5\) indexed by the integer translates of the second free factor, hence is not finitely generated. It does not fiber. The second wall is excluded from the transfer, not from fibering after this filling.

## 2. Cap the actual fibres and retain primitive genus

Off the two walls, the [four exact bundle cones](poincare-r03-the-actual-flat-order-five-parent-has-an-exact-thurston-diamond-with-all-four-faces-fibered.md) give a connected fibre of \(V\) of Euler characteristic \(-7|a|-|b-a|\), meeting the true outer torus in \(c_o\) circles and the true inner torus in \(c_i\) circles. Each of those circles is one of the displayed actual meridian slopes. As in the [actual ten-braid disk-cap construction](poincare-r03-the-actual-sphere-filling-core-knots-form-one-ten-braid-twist-family-and-are-eventually-fibered.md#1-cap-the-ten-physical-fibre-rims-and-retain-the-actual-axis), extend the monodromy over the two sets of disks. Each boundary torus carries a single cycle of disks, so the two added disk mapping tori are precisely the two actual solid-torus attachments, with the stated meridians, and the fibration induces the same primitive class on the filled manifold. Its actual closed connected fibre genus is
\[
             g=\frac{2+7|a|+|b-a|-c_o-c_i}{2}.
\]
The class is the only primitive character up to sign on this closed manifold, so any other circle fibration with connected fibre has the same genus, since its fibre group is the kernel of this character. This statement includes fillings of small slopes and does not infer hyperbolicity or irreducibility from their homology alone.
