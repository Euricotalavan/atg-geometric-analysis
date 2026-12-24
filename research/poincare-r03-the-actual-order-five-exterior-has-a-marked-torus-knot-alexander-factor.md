# The actual order-five exterior has a marked torus-knot Alexander factor

Take any actual both-injected order-five exterior \(Z=R\cup_S H\) with original integral homology sphere \(Y=Z(\mu)\) and genuine nonzero opposite charge \(n=|H_1(X_H)|\equiv2,3\bmod5\). The ordinary Alexander polynomial of the true restoring core, calculated from its own exterior \(Z\), has an exact marked factorization
\[
 \Delta_Z(t)\doteq
 \underbrace{\frac{(t^{5n}-1)(t-1)}{(t^n-1)(t^5-1)}}_{\Delta_{T(5,n)}(t)}
 \left((1-t^n)d(t^5)-t^{3n}c(t^5)\right).
\]
Here \(\doteq\) is equality up to \(\pm t^k\); the two Laurent polynomials \(c,d\) are read from a pair of specified actual interface loops in the true opposite handlebody, not chosen arbitrarily from their homology. The exterior need not be assumed hyperbolic or the original group finite.

## 1. All three covering indices and the old loop basis

Use the [exact real four-holed interface marking in the product bank](poincare-r03-the-fixed-actual-order-five-parent-has-exactly-two-signed-boundary-transport-cosets.md#1-compute-the-actual-old-s-cosets-in-the-cut-product). In its actual based punctured-torus group \(F(x,y)\) the lower rims read \(x,yxy^{-1}\) in the common sector orientation; the upper primitive core is \(b=xy^3xy^2\), with its other real rim marked by the physical upper cut. The six-vertex core of the actual \(S\)-image gives the free basis
\[
             x,\quad yxy^{-1},\quad D=x^{-1}b=y^3xy^2 .
\]
Replace its second generator by \(C=[x,y]=x(yxy^{-1})^{-1}\), taking the indicated sign. This is the actual vertical-boundary circle separating the two old pants of \(S\). It gives the new marked free basis \(x,C,D\) of \(\pi_1(S)\); the choice of based \(D\) follows the old physical paths to the upper and lower cuffs in that marking. No claim that every based loop in this basis is itself a prescribed marked cuff is needed.

The actual \(H_1(Z;\mathbb Z)\) is infinite cyclic: the true meridional filling kills one class to give \(H_1(Y)=0\), and the compact oriented one-torus exterior has rank at least one by half-lives-half-dies. In these actual homology coordinates \(|[\sigma]|=5n\) because the physical other fill is \(L(5,2)\# X_H\). Choose the primitive map \(\phi:\pi_1(Z)\to\mathbb Z\) with \(\phi(y)=n\). The lower \(x\) and upper \(b\) are the common actual sector slope with the same direction, so \(\phi(x)=\phi(b)=-5n\) by the physical relation \([b]=2[x]+5[y]\). Thus \(\phi(\pi_1(R))=n\mathbb Z\) and, since all actual \(S\)-rims have that slope, \(\phi(\pi_1(S))=5n\mathbb Z\). In particular \(C,D\) have zero image.

In \(H_1(H)\) use the true basis \(e,f\) coming from identifying \(H_1(H)\) with the original complementary meridian lattice \(L_P\) by the actual homology-sphere gluing. The [signed opposite charge calculation](poincare-r03-the-actual-order-five-four-sector-exterior-is-hyperbolic-when-both-opposite-rim-words-are-root-free.md#1-the-two-marks-on-the-opposite-cap-and-the-actual-annulus-transport-on-the-product-bank) gives \([e_0]-[e_1]=e\) primitive, and each \(e_i\) has the same \(f\)-coordinate of absolute value \(n\). Both are the common genuine \(\sigma\)-direction in \(Z\), so \(\phi(e)=0\) and \(|\phi(f)|=5\). Hence the third restriction image is \(5\mathbb Z\). Choose an actual free basis \(E,F\) of the opposite handlebody with \([E]=e\), and with \([F]=f\) or \(-f\) so that \(\phi(F)=5\); such a basis exists by integral Nielsen changes of a true initial geometric free basis. The two lower \(S\)-rims lie at distinct opposite port addresses because the four annuli alternate, and \(C=x(yxy^{-1})^{-1}\) subtracts their homology vectors in the same actual \(\sigma\)-direction. Thus \([C_H]=\pm e\), where \(C_H,D_H\) are the images of the two old based loops in the true \(H\). In particular their Fox \(E\)-coordinates define
\[
 c(s)=\left.\frac{\partial C_H}{\partial E}\right|_{E=1,F=s},
 \qquad
 d(s)=\left.\frac{\partial D_H}{\partial E}\right|_{E=1,F=s},
 \qquad c(1)=\pm1 .
\]
These derivatives can equivalently be read by following an actual word path in the cover and recording each directed \(E\)-edge with its deck exponent.

## 2. Compute the exact Alexander sequence on the actual cover

Put \(\Lambda=\mathbb Z[t,t^{-1}]\). Pull the genuine \(Z=R\cup_S H\) splitting up to its infinite cyclic cover. The connected components above the three spaces are indexed respectively modulo \(n,5,5n\), with a common actual basepoint lifted to sheet zero. Hence the physical incidence graph is \(K_{n,5}\), an edge \(j\) joining its actual labels \(j\bmod n\) and \(j\bmod5\), since \(\gcd(n,5)=1\). Equivariant \(H_0\) of each pulled-up space is the corresponding cyclic quotient of \(\Lambda\), and the Mayer–Vietoris map on \(H_0\) is the pair of signed quotient maps. Its kernel is the cyclic module
\[
 Q\cong\Lambda\Big/\left(\frac{(t^{5n}-1)(t-1)}{(t^n-1)(t^5-1)}\right).
\]
Indeed it is the common multiples of \(t^n-1,t^5-1\) modulo \(t^{5n}-1\); these monic Laurent polynomials have gcd \(t-1\), so the whole intersection ideal is generated by their least common multiple.

The three old pieces have genuine free-group spine models for computing \(H_0,H_1\); lift their chosen based graph models with the stated restriction of \(\phi\). In each module a graph generator of deck weight \(m\) gives a chain edge with boundary \(t^m-1\). Above \(S\) the two zero-weight generators \(C,D\) give a basis of the free rank-two \(H_1\)-module because the remaining \(x\) has nonzero weight. Above \(H\) the zero-weight \(E\) generates the free rank-one module and the two actual inclusion columns are precisely \(c(t^5),d(t^5)\). Above \(R\) put \(\xi=t^n\). Its lifted graph chain boundary is \((\xi^{-5}-1,\xi-1)\), so the kernel is free on a single vector whose \(x\)-coordinate is \(1\): solve the second coordinate since \(\xi-1\ne0\). The \(x\)-Fox coordinates of \(C=[x,y]\) and \(D=y^3xy^2\) are \(1-\xi\) and \(\xi^3\) by their genuine ordered paths. The signed Mayer–Vietoris \(H_1\) map is therefore the two-row matrix
\[
                 M(t)=
 \begin{pmatrix}
  1-t^n&t^{3n}\\
  -c(t^5)&-d(t^5)
 \end{pmatrix}
\]
up to the common choice of which vertex row is negated. Its determinant is nonzero (at \(t=1\) it is \(c(1)=\pm1\)); thus this square presentation gives a torsion cokernel \(A\). Exactness gives
\[
                0\longrightarrow A\longrightarrow H_1(Z_\infty;\mathbb Z)
                   \longrightarrow Q\longrightarrow0 .
\]
This also proves torsion of the actual Alexander module. To see the polynomial formula integrally without presuming the sequence splits, lift a generator of the cyclic quotient \(Q\) to the middle module. Its one quotient relation becomes a word in the two presented generators of \(A\). Together with the original two columns of \(M(t)\), this gives a square three-generator presentation with block triangular determinant \(\det M(t)\) times the indicated quotient polynomial. Exactness justifies all the relations: projecting any relation to \(Q\) first makes its third coefficient a multiple of the quotient polynomial, after which the old two-coordinate presentation governs it. Taking the determinant up to a Laurent unit gives the displayed factorization. The sign of a row changes only that unit. This is not an assertion that the original exterior is a torus-knot exterior or that the actual Alexander module is a direct sum.
