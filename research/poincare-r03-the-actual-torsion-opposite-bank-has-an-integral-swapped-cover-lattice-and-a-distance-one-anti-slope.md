# The actual torsion opposite bank has an integral swapped cover lattice and a distance-one anti-slope

Supply the actual Kobayashi case (i) comparator and all its actual \(P,B,T,\mu_B,s\) marks from the [torsion opposite-bank anti-slope theorem](poincare-r03-the-actual-torsion-opposite-bank-has-a-marked-anti-invariant-cover-slope.md). Thus \(H_1(P)=\mathbb Z\), \(H_1(B)=\mathbb Z\oplus C_2\), and the actual cover restricted to \(B\) has connected double \(B_2\) with two exchanged degree-one boundary tori. Let \(A\) be the actual product of the old cone orders, \(\phi_P(\mu_B)=A>0\), \(\phi_P(s)=S\), and fix the signed representative \(\lambda_P=S\mu_B-A s\). Choose the free generator of \(H_1(B)\) to give \(\phi_B(\lambda_P)=1\), and set \(m=\phi_B(\mu_B)\).

Then \(H_1(B_2)\cong\mathbb Z^2\) with an actual integral basis exchanging under the deck involution. The genuine anti-slope has distance one from the true meridian. More precisely, on one actual port normalize the signed difference of the two deck coordinates to satisfy \(\Gamma(\mu_B)=1\). For a sign \(\epsilon\), set
\[
 \Gamma(\lambda_P)=\epsilon M,\qquad
 v=(S-\epsilon M)/A,\qquad
 D=(\epsilon mM-1)/(2A),\qquad J=|D|.
\]
All three displayed quantities \(v,D,J\) are integers and \(J>0\). The actual image index of either port in the cover's integral first homology is \(J\), and the true primitive anti-slope is \(\eta=s-v\mu_B\). Its actual fillings satisfy
\[
 H_1(B(\eta))=C_{2J}\oplus C_2,\qquad
 H_1\bigl(B_2(\widehat\eta_+,\widehat\eta_-)\bigr)=\mathbb Z\oplus C_J .
\]
Here the right-hand manifold is the actual connected ordinary double filling of \(B(\eta)\). There is no Seifert assumption on \(B\).

## 1. Coinvariants and the true integral involution

Put \(G=\pi_1(B)\), \(K=\pi_1(B_2)\). The true cover quotient is \(G/K=C_2\), and the actual character detects exactly the nonzero torsion element of \(H_1(B)\); its kernel on \(H_1(B)\) is infinite cyclic and projects isomorphically onto the free quotient. For precision, the low-degree injection of the integral coinvariants can be seen directly here. Pick \(u\in G\setminus K\) and write \(w=u^2\in K\). The two cosets give the presentation of \(G\) by \(K,u\), with conjugation by \(u\) on \(K\), and \(u^2=w\): these relations move all \(u\)'s to a sole representative of their parity, and uniqueness follows from the actual cosets in \(G\). After abelianization, writing \(E=H_1(B_2)\) and \(\tau\) for the true deck action, this gives
\[
 H_1(B)=\bigl(E_\tau\oplus \mathbb Z\,u\bigr)/\langle([w],-2)\rangle.
\]
The displayed relation has nonzero \(u\)-coordinate, so \(E_\tau\) injects, with image exactly the kernel of the actual character. This is also the degree-one part of the integral extension sequence, with \(H_2(C_2;\mathbb Z)=0\).

Let \(F=E/\operatorname{Tor}(E)\). The preceding anti-slope theorem gives \(\operatorname{rank} F=2\) with invariant and anti ranks one. Taking coinvariants is right exact; the finite torsion image vanishes in the infinite cyclic \(E_\tau\), so \(F_\tau\cong E_\tau\cong\mathbb Z\). Hence \((\tau-1)F\) is saturated, of rank one. Pick a primitive anti-generator \(a\), extending it to \(a,b\) in \(F\). Then \((\tau-1)a=-2a\) and \((\tau-1)b=k a\). Saturation gives \(\gcd(2,k)=1\). Replace \(b\) with \(b+(k-1)a/2\) so that \((\tau-1)b=a\) in the new basis. Now \(b,\tau b=b+a\) is a genuine integral basis exchanged by \(\tau\). Change the signs of both if needed so the actual projection to the free quotient of \(H_1(B)\) is \(x+y\), which is possible since \(F_\tau\) projects isomorphically. In these coordinates the selected actual port has difference functional \(\Gamma=x-y\) and the other physical port has the opposite difference. Neither coordinate normalization asserts a geometric generator in the cover before this homology calculation.

## 2. Exact actual filling indices and the true anti-slope

For any old slope \(\sigma\), its two genuine lift columns in the free basis above are \((x,y)\) and \((y,x)\). Their absolute determinant is \(|\phi_B(\sigma)\Gamma(\sigma)|\). Write \(t\) for the finite order of \(\operatorname{Tor}(E)\). The actual meridian double was a lens with nonzero homology order \(|m|\), and the two meridional columns have rank two. Their integral span therefore intersects the torsion trivially, so the order calculation remembers all of it:
\[
                     |m|=t\,|m\,\Gamma(\mu_B)|.
\]
Thus \(t=1\) and \(|\Gamma(\mu_B)|=1\). Exchange the labels of the two basis elements if needed to obtain the displayed anti normalization on the first true port. In particular \(m=x+y\equiv x-y=1\pmod2\). Filling the two actual lifts of \(\lambda_P\) gives order \(M\), using the real free \(P\)-replacement as before, and \(\phi_B(\lambda_P)=1\). This gives exactly \(\Gamma(\lambda_P)=\epsilon M\).

The actual full boundary map now has \(\Gamma(s)=v\), so \(v\) is integral and the true primitive kernel is \(\eta=s-v\mu_B\). It has distance one from \(\mu_B\). Also \(\phi_B(s)=(Sm-1)/A\). Computing the integral determinant of the two actual port columns for \(\mu_B,s\) in the swapped basis gives
\[
       \det(i_*(\mu_B),i_*(s))
       =\frac{\phi_B(s)-m\,\Gamma(s)}{2}
       =\frac{\epsilon mM-1}{2A}=D .
\]
This is nonzero since \(|m|M\ge5\). Both real port indices are therefore \(J\), and \(\phi_B(\eta)=2D\). The old actual boundary image in \(H_1(B)\) projects isomorphically onto its free quotient, so splits off its actual \(C_2\) complement. Killing \(\eta\) gives \(C_{2J}\oplus C_2\), with no torsion extension. On each actual cover port \(\eta\) has coordinates \((D,D)\), hence both real meridian fillings impose the same single relation \(D(1,1)=0\), giving \(\mathbb Z\oplus C_J\). The genuine character remains nonzero and extends trivially across the cap since it was already zero on the entire old port. All slope assertions therefore concern the same actual double cover and its actual lifts.