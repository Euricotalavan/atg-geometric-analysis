# The actual primitive Klein cap forces a square linking residue modulo \(4|r|\)

In the [actual genus-two cable/Klein-cap chart](poincare-r03-genus-two-one-twisted-bank-gives-an-actual-marked-cable-and-klein-cap.md), suppose the opposite winding is \(p=1\) and \(r\ne0\). Keep the actual capped Klein slope \((x^2)^rv^s\), with \(s\) odd and \(\gcd(r,s)=1\). Then
\[
                   2r+s \equiv \pm u^2 \pmod{4|r|}
       \qquad\text{for some unit }u\in(\mathbb Z/(4|r|))^\times .
\]
This applies in particular to the [primitive hyperbolic simply connected residual](poincare-r03-a-genus-two-simply-connected-one-bank-cuff-must-be-primitive-with-hyperbolic-exterior.md), but needs only the chart's integral homology sphere, not the simple connectivity or standardness of its original ambient manifold. If \(|s|=1\), it requires \(4\mid r\) or \(r\) odd with all prime divisors of \(|r|\) congruent to \(1\bmod4\). For example it rules out \((|r|,|s|)=(2,1)\) independently of finite-surgery classification in \(S^3\).

## 1. Compute the linking form of the actual capped Klein filling

Use the actual orientable interval bundle \(Y=A[b]\) over the closed Klein bottle, with its genuine coordinates \(\pi_1(Y)=\langle x,v\mid xvx^{-1}=v^{-1}\rangle\) and boundary basis \(x^2,v\) from the marked chart. Its other circle fibration is the actual one over a disk with two order-two cone points. For an explicit setup, write it as the quotient of \(\mathbb R\times(\mathbb R/\mathbb Z)\times[-1,1]\) by \((z,t,h)\mapsto(z+1,-t,-h)\). Translation in \(z\) has regular fibre \(u=x^2\); the base is the annulus in \((t,h)\) modulo \((t,h)\mapsto(-t,-h)\), an ordinary disk with its two interior order-two points \((0,0),(1/2,0)\). The old boundary direction \(v\) is the true \(t\)-circle at \(h=1\). This is the orientable-base fibration of the very same twisted bundle (compare [Scott, §3, geometric Seifert models](https://www.maths.gla.ac.uk/~mpowell/Scott%20-%20Geometries_of_three-manifolds.pdf#page=32)).

Remove the two actual exceptional fibre neighborhoods and keep the old boundary as a third port. The remainder is the trivial \(S^1\)-bundle over a pair of pants. Choose boundary sections \(a_0,b_0,c_0\) with \(a_0b_0c_0=1\) using true base stems. Choose the outer boundary section \(c_0=v\); choose \(a_0=x\) on one inner port. Indeed the actual positively traversed base section near the first exceptional fibre maps to an odd power of its once-around core \(x\), and a fibre shift by \(u^j\) changes the exponent by \(2j\). A change of section of a pair of pants permits arbitrary integral changes on these two boundary sections, with the third degree set by the boundary sum. Choose the base orientation and stems consistently with \(c_0=v\). The third image is then \(b_0=x^{-1}v^{-1}\). Thus in the **actual** filled bundle at the two cone ports \(a_0^2=u\) and \(b_0^2=u^{-1}\); at the old third port the given meridian is exactly \(v^s u^r\). Replacing \(x\) by an orientation-equivalent crosscap root \(xv^j\) does not change the fibre or the final self-pairing (in the final cyclic homology it multiplies the generator by \(1+2rj\), whose square is \(1\bmod 4|r|\)).

For the actual fillings this gives a rational surgery star with central coefficient \(0\), off-diagonal links \(+1\) to each leaf, and leaf coefficients \(2,-2,-s/r\) in that order. One can see the sign convention directly in the genuine star exterior: after central \(0\)-filling, the three leaves are removed regular circle fibres in \(S^2\times S^1\). Their meridians are the three boundary sections \(a_0,b_0,c_0\) with product one; their preferred longitudes all become the central meridian \(h_0=u^{-1}\). Thus the three actual meridian relations are \(a_0^2h_0=1,\ b_0^{-2}h_0=1,\ c_0^{-s}h_0^r=1\). Each is the stated true old solid-torus slope, not just the same group relation in an abstract surgery. This is the usual rational star of [Aceto, §2.4, Figure 1, printed p. 1083](https://msp.org/agt/2020/20-3/agt-v20-n3-p01-s.pdf#page=11); when \(|s|=1\) the third cap is regular and the same product construction still holds. Changing orientation conventions at all ports just mirrors the resulting linking form.

Here the rational symmetric surgery matrix in the order \(h_0,a_0,b_0,c_0\) is
\[
 Q=\begin{pmatrix}
 0&1&1&1\\
 1&2&0&0\\
 1&0&-2&0\\
 1&0&0&-s/r
 \end{pmatrix}.
\]
For clarity, its inverse computes the pairing up to the conventional overall sign: in the surgery link exterior use each actual truncated Seifert surface with boundary its preferred longitude minus its linking meridians, and subtract it from the actual meridian disk of the attached torus divided by that surgery denominator. This rational chain has boundary the corresponding row of \(Q\) in the genuine meridian lattice and pairs with the pushed meridians by the negative Kronecker delta. Solving for a single meridian boundary now reads the indicated entry of \(-Q^{-1}\) modulo integers. The central Schur complement is \(r/s\), and therefore
\[
                      (Q^{-1})_{a_0a_0}
                         =\frac12+\frac{s}{4r}
                         =\frac{2r+s}{4r}.
\]
The marked \(a_0=x\) generates the cyclic \(H_1\) of order \(4|r|\): the cap presentation gives \(2v=0\) and \(2rx+sv=0\) in homology, so \(v=-2rx\) since \(s\) is odd, with the only remaining order relation \(4rx=0\).

## 2. Comparison with the original homology-sphere surgery

Because \(p=1\) the actual cable region is a product and \(Z=C(f_C)\) is the true integral surgery on the original \(b\), of coefficient \(F_b=\pm4|r|\) in the original meridian and preferred longitude. For an integral surgery of coefficient \(F_b\) on a knot in an integral homology sphere, the **actual old meridian** generates the filled homology of order \(|F_b|\) and has linking self-pairing \(\pm1/F_b\): use the actual filling disk and the true truncated Seifert surface for its preferred longitude in the same chain computation. Any second generator differs by multiplication by a unit. Comparing with \(a_0\) in the actual same \(Z\) therefore gives the necessary displayed congruence. Both choices of signs of the Klein coordinates are harmless: replacing \(r\) by \(-r\) leaves \(2r\) unchanged modulo \(4|r|\); replacing \(s\) by \(-s\) negates the residue there.

For \(|s|=1\) take \(s=1\) for the unsigned test. If \(r\) is odd, \(2r+1\equiv3\bmod4\), so the sign has to be negative. The remaining odd part then asks that \(-1\) be a square modulo every prime power dividing \(|r|\), equivalently that each such prime is \(1\bmod4\). If \(r\) is even, the sign has to be positive, and the odd part is already a square since \(2r+1\equiv1\bmod |r|\). At the two-primary part \(2r+1\equiv5\bmod8\) if \(r\equiv2\bmod4\), which is impossible; if \(4\mid r\), it is \(1\bmod8\), the exact odd-unit square condition at any higher power of two. These are precisely the alternatives for the linking test, not sufficient conditions for any original topology or filling.
