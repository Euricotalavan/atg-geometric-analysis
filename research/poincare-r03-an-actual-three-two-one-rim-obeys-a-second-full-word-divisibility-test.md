# An actual three-two-one rim obeys a second full-word divisibility test

Use the true signed marking of the [three-two-one mixed-root cap](poincare-r03-the-actual-three-two-one-cyclic-cap-has-two-signed-unit-single-return-words.md), with old relator \(x^2y^2z^r\) and rim \(x^a y^b x^c y^b x^e z^f\), where \(a,b,c,e\) are odd, \(r>1\) is odd, and \(\gcd(f,r)=1\). Set
\[
           L=a-c+e,\qquad \epsilon=rL-2f\in\{1,-1\}.
\]
If the actual cap is cyclic, then the following additional necessary conditions hold:
\[
     D=2f+rb=r(L+b)-\epsilon\ \mid\ b,\qquad
             |b|\le\frac{r|L|+1}{r-1}.
\]
These use the full genuine rim word, and apply in particular when \(|f|>1\), which was not covered by the unit-last-return classification. No converse about the full cap is asserted.

## 1. Preserve the real \(y^2z^r\) relation

The full cap group maps onto the quotient adding only \(x^2=1\); do not add separate \(y^2=1\) or \(z^r=1\). In this quotient the old relation becomes \(y^2z^r=1\) and the actual rim becomes
\[
                            x y^b x y^b x z^f .
\]
Here the two \(y\)-positions have the **same full** exponent \(b\) from the literal parallel-seam rectangle, not just the same residue. In the rotation circle choose \(h\) of order dividing \(|D|\), and set \(Y=h^r\), \(Z=h^{-2}\). Then \(Y^2 Z^r=1\), and \(Z^f=Y^b=P\).

Suppose \(D\nmid b\). Because \(D\) is odd and \(\gcd(D,r)=1\), starting with a generator of the cyclic group of order \(|D|\) gives \(P\) of odd order \(n>1\). Taking a suitable power of that starting generator, choose its actual projective angle so the quaternion lift of \(P\) has angle \(\pi\lfloor n/2\rfloor/n\). Its vector part then has norm at least \(\sqrt{3}/2\). Choose a half-turn \(X\) with pure quaternion lift such that \(d=\operatorname{Re}(XP)=1/2\); this is possible by taking its unit vector to have dot product \(-1/2\) with the vector part of \(P\). Its axis is consequently not the axis of \(P\). The quaternion identity for \(T=XP\),
\[
        T^3=(4d^2-1)T-2d,\qquad
        XPXPX=T^3P^{-1}=(4d^2-1)X-2dP^{-1},
\]
then gives \(XPXPX=-P^{-1}\). Hence in \(\mathrm{SO}(3)\), the prescribed \(X,Y,Z\) kill the actual rim and the old pant relator. Their image is not abelian: an odd-order nontrivial \(P\) commutes among rotations only with rotations on its own axis, and the half-turn \(X\) is not on that axis. A quotient of the genuine cyclic cap cannot have this image. Thus \(D\mid b\).

## 2. Signed arithmetic consequences

Since \(b\) is nonzero and \(D\) is odd, \(|r(L+b)-\epsilon|=|D|\le |b|\). The triangle inequality gives \(r|L+b|\le|b|+1\) and the asserted bound. In particular if \(|L|=1\) then \(b=-L\): the bound gives \(|b|\le2\) and the other odd choice \(b=L\) makes \(|D|>1\). If \(|L|=3\), then \(b=-L\) except for the marked possibility
\[
              r=3,\qquad L=3\sigma,\quad b=-5\sigma,\quad
              f=5\sigma,\quad \sigma\in\{1,-1\}.
\]
Indeed negate all four signed quantities to reduce the arithmetic to \(L=3\). For \(r\ge5\) the bound permits at most \(|b|=3\); if \(L+b\ne0\), then \(|D|\ge2r-1>3\). For \(r=3\) the bound permits \(|b|\le5\), and among the new values only \(b=-5,\epsilon=-1\) satisfies \(|D|\le|b|\) and \(D\mid b\). These are restrictions on supplied full words, not an occurrence statement.