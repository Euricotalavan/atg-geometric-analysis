# An actual outside torus-knot pocket in an SU(2)-abelian surgery has an exact marked peripheral phase bound

**R601 — actual gluing obstruction from one genuine abelian bank; no ordinary finite-full-group or compression hypothesis.** Use a genuine outside-pocket step with the actual first homology and preferred slopes of [the marked companion transfer](poincare-r03-an-actual-nonzero-winding-companion-surgery-inherits-su-two-abelianity-and-cyclical-finiteness-at-the-exact-scaled-slope.md) and [the two-bank toroidal descent](poincare-r03-every-actual-toroidal-cyclically-finite-su-two-abelian-surgery-over-a-nonstandard-simply-connected-prime-has-absolute-slope-at-least-twenty.md). The actual filled root bank is \(X_\alpha\), the actual outside bank \(Y\) is the independently known-sphere exterior of the torus knot \(J\), and the actual filled old manifold \(X_\alpha\cup_T Y\) is \(SU(2)\)-abelian. Use the true signed winding \(w\ne0\), \(r=|w|\ge2\), old reduced slope \(a/b\ne0\), \(b>0\), and true companion \((\mu,\lambda)\). Mirror the whole diagram if needed so \(J=T(u,v)\) is positive, \(u,v\ge2\) coprime. Put
\[
D=\gcd(a,r^2),\qquad d_0=\gcd(a,r),\qquad K=D/d_0.
\]
Then the genuine scaled slope has only the following necessary rows.

1. If \(a/(br^2)=uv+\epsilon/n\) with \(n\ge1\) and \(\epsilon=\pm1\), then \(K\le2\), equivalently \(D\mid 2r\), equivalently \(br\mid2n\). In particular \(br\mid n\) for odd \(r\). If the actual scaled lens slope is integral (\(n=1\)), then necessarily \(r=2,b=1\). These statements include the independently established scaled-five trefoil endpoint but allow arbitrary genuine torus knot \(J\).
2. If \(a/(br^2)=uv\), then \(b=1\), one of \(u,v\) is two, and \(r\) is odd.

The listed forms exhaust the actual scaled possibilities by ordinary companion transfer and the genuine known-sphere torus-knot slope classification. In all surviving rows any irreducible representation sought for the purpose of contradiction must restrict irreducibly to **both** actual banks. There is no assertion that either row occurs, that an arbitrary surgery supplies such a pocket, or that a candidate's exterior or resulting manifold is recognized.

## 1. Exact phase locus of the real root bank

The homology calculation only uses the actual two-port bank before filling and its real peripheral marks. Specifically its actual filled root has
\[
H_1(X_\alpha;\mathbb Z)=\langle x,y\mid a x+bw y=0\rangle,\qquad
[\mu]=w x,\qquad [\lambda]=y .
\]
The outside-pocket case has this same integral marking regardless of whether its actual meridional sector is a solid torus or its allowed compound bank; the extra closed simply connected summand does not change these actual inclusions in first homology. Write the true primitive scaled slope \(\gamma=(a/D)\mu+(br^2/D)\lambda\), where \(\gcd(a,b)=1\) makes its denominator reduced. The **integral** kernel of the map from the actual boundary to the actual filled root abelianization is
\[
 \ker\{H_1(T)\longrightarrow H_1(X_\alpha)\}
   =\mathbb Z\, K\gamma .
\]
Indeed \(s\mu+t\lambda\) maps to \((w s,t)\) in the \((x,y)\) basis. It vanishes exactly if \((w s,t)=j(a,bw)\) for an integer \(j\). Since \(\gcd(w,a)=d_0\), the multiples \(j\) allowed by the first coordinate are precisely the multiples of the signed \(w/d_0\). Substitution gives \((s,t)=(a/d_0,br^2/d_0)\) for that generator, including the nonprimitive multiple \(K\); replacing it by the primitive kernel over \(\mathbb Q\) would lose the obstruction.

Every boundary character into one fixed \(U(1)\subset SU(2)\) killing this actual integral kernel is realized by a true abelian root representation. It defines a character of the genuine image subgroup of \(H_1(X_\alpha)\) and extends to the whole finitely generated abelian group by adjoining generators: if a new generator has a first positive multiple in the subgroup already defined, choose the corresponding circle root; if none, choose arbitrarily. Composing with actual abelianization gives the requested representation. In particular a representation on the actual companion surgery at \(\gamma\), whose commuting peripheral image can be conjugated into this circle, extends across the actual root, because it kills \(\gamma\) and thus \(K\gamma\). Genuine van Kampen and old \(SU(2)\)-abelianity imply this actual companion surgery is \(SU(2)\)-abelian. Its nonzero reduced numerator makes its first homology finite, so its abelian images are cyclic. [Sivek–Zentner, *Surgery obstructions and character varieties*, Proposition 4.3, physical p. 14](https://arxiv.org/pdf/1912.01866#page=14) gives exactly the two signed slope forms above and the parameter-two restriction in the fibre-slope case.

Set \(d=uv\) and let \(f=d\mu+\lambda\) be the genuine oriented positive regular Seifert fibre of \(Y\). Then \((\mu,f)\) is a genuine integral basis of \(T\). In the first row the true signed identity is \(a-br^2d=\epsilon D\), with \(n=br^2/D\), so that \(\gamma=\epsilon\mu+n f\). Consequently the actual restrictions of abelian root representations, interpreted as circle elements on the true \(\mu,f\) marks, are precisely
\[
               \rho(\mu)^{\epsilon K}\rho(f)^{\,nK}=1.                 \tag{1}
\]
In the actual fibre-slope row \(a=br^2d\) forces \(b=1\) by reducedness, \(K=r\), and \(\gamma=f\). Thus the exact restriction is \(\rho(f)^r=1\) with independent arbitrary \(\rho(\mu)\).

## 2. True torus-knot nonabelian angles uniformly contain the middle interval

For clarity the marked presentation used is the genuine one in [Berest–Samuelson, §5, (5.1)–(5.2), physical pp. 13–14](https://arxiv.org/pdf/1610.08947#page=13): \(\pi_1(Y)=\langle A,B\mid A^u=B^v=f\rangle\), with \(\mu=A^kB^\ell\) and \(v k+u\ell=1\). In particular \(\gcd(k,u)=\gcd(\ell,v)=1\), and \(f=\mu^{uv}\lambda\) has the true preferred sign as in that presentation. We prove that for **every** \(\theta/\pi\in[1/3,2/3]\) there is an irreducible \(SU(2)\) representation with \(f=-I\) and principal true meridian angle \(\theta\).

For \(A^u=-I\), we can arrange \(A^k\) to have any axis and principal angle \(j\pi/u\) with \(0<j<u\) and \(j\equiv k\pmod2\). To see this explicitly, solve \(k m\equiv j\pmod{2u}\) with \(m\) odd, and take \(A=\exp((m\pi/u)\,\mathbf i)\) along the desired unit imaginary quaternion axis \(\mathbf i\). If \(k\) is odd it is invertible modulo \(2u\) and the solution is odd; if \(k\) is even then \(u\) is odd, and dividing by two modulo \(u\) gives a class whose odd representative is obtained by adding \(u\) if necessary. The same argument applies to \(B^\ell\). Each chosen power is genuinely noncentral, hence so is its original generator, and its axis line agrees with that of its generator.

If the chosen principal angles for the powers are \(\pi\alpha,\pi\beta\), the principal angle divided by \(\pi\) of their product runs through the open interval
\[
     \bigl(|\alpha-\beta|,\ \min(\alpha+\beta,2-\alpha-\beta)\bigr)
\]
when the two unit axes have scalar product strictly between \(-1\) and \(1\). This follows by taking the scalar part of the quaternion product. Every value in this **open** interval uses noncollinear axes and therefore gives a genuinely irreducible \(SU(2)\) representation of the displayed group, with \(f=-I\).

Here is the uniform exact choice of valid angle grids. For an odd parameter \(u\) the nearest integer to \(u/2\) of the prescribed parity is at distance \(1/2\), and lies in \(1,\dots,u-1\). For even \(u\) the exponent \(k\) is odd. If \(u\equiv2\pmod4\), \(u/2\) is allowed and gives \(\alpha=1/2\). If \(4\mid u\), both angles \(1/2\pm1/u\) are allowed. Since \(u,v\) are coprime, there is at most one even parameter. If both are odd, the total deviation from \(1/2\) of the two selected angles is at most \(1/6+1/10=4/15<1/3\); if one even has a \(1/2\) angle, the total deviation is at most \(1/6\). In either case the product's open interval contains the closed interval \([1/3,2/3]\) strictly. In the remaining case take the even parameter divisible by four, and let \(A_0\le1/4\) and \(B_0\le1/6\) be the absolute deviations from \(1/2\) for it and the selected odd parameter respectively. The same-side and opposite-side choices for the even angle give the open intervals
\[
 (|A_0-B_0|,1-A_0-B_0),\qquad
 (A_0+B_0,1-|A_0-B_0|).
\]
They overlap because \(A_0+B_0\le5/12<1/2\), and their union contains \([1/3,2/3]\) strictly because \(|A_0-B_0|\le1/4\). This handles both endpoints of the stated closed middle interval by irreducible representations, rather than claiming reducible endpoints of a component.

## 3. Matching and the remaining arithmetic

In (1) set \(\rho(f)=-I\). The actual allowed meridian phases have \(\rho(\mu)^K=(-1)^{nK}\), independently of \(\epsilon\). If \(K\ge3\), one of their principal angles lies in \([\pi/3,2\pi/3]\): for \(K=3\) use \(\theta/\pi=1/3\) when \(n\) is odd and \(2/3\) when even; for \(K=4\) use \(1/2\); for \(K=5\) use \(3/5\) when odd and \(2/5\) when even. For \(K\ge6\), the grid \(\theta/\pi=n+2j/K\), \(j\in\mathbb Z\), has step \(2/K\le1/3\) and meets the closed middle interval. By §2 take an actual irreducible representation on \(Y\) at this angle, and conjugate so its true meridian agrees exactly with the actual abelian root representation from §1. Their true fibres are both \(-I\), so their actual boundary representations agree on the basis \((\mu,f)\) and hence on all of the actual gluing torus. Ordinary van Kampen makes an irreducible representation of the genuine old recipient, contradiction. Thus \(K\le2\). Since \(d_0=\gcd(D,r)\), the equality \(D/d_0=K\) identifies \(K\le2\) with \(D\mid2r\); equivalently \(br\mid2n\) by \(n=br^2/D\). For odd \(r\), \(K\mid r\) (each prime exponent follows from \(D\mid r^2\)), hence \(K=1\) and \(br\mid n\). If \(n=1\), \(br\mid2\), forcing \(r=2,b=1\). In the fibre-slope row even \(r\) permits \(f=-I\) and any actual meridian phase on the root; the same true matching contradicts the abelian hypothesis. Thus \(r\) is odd there.

Finally if \(K\le2\) then for either possible central \(f=\pm I\) an abelian root restriction in (1) would force the meridian central: for \(K=1\) its value is a sign, and for \(K=2\) its square is \(I\). But an irreducible outside representation must send the central fibre to \(\pm I\), and its meridian cannot be central since the true known-sphere meridian normally generates the exterior group. In the surviving odd-\(r\) fibre row an abelian root matching would similarly force the central fibre \(+I\), and the generator for the actual parameter two would then be central, making the whole torus-knot image abelian. Thus an irreducible outside restriction cannot match an abelian root in any surviving case. Conversely if the outside restriction is abelian it kills its genuine preferred \(\lambda\); the root restriction factors through \(X_\alpha(\lambda)\), which is \(SU(2)\)-abelian because abelianizing the outside group gives a genuine epimorphism of the full old group onto that filled root group. Now both restrictions are abelian. A noncentral common meridian puts both in its single circle centralizer; a central one makes the entire outside abelian image central because it is generated by that meridian. So two abelian restrictions cannot give an irreducible joined representation.

This completes the scoped genuine phase obstruction, including the marked reason it alone cannot resolve the surviving both-irreducible bank row. \(\square\)
