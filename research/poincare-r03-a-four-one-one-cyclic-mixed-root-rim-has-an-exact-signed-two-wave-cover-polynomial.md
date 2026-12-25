# A four-one-one cyclic mixed-root rim has an exact signed two-wave cover polynomial

In the genuine cyclic mixed-root book cap, suppose the actual minimal contact vector of a simple rim is \((4,1,1)\). Denote the four-hit cuff by \(x\), the other cuffs by \(y,z\), and their actual pocket orders by \(B,q,r>1\), respectively. The four-hit pocket is the exceptional one. Its actual degree-\(B\) cover gives, up to multiplying by a deck unit, the necessary polynomial unit
\[
       A-qr(t^s+t^{-s})\quad\text{in }\mathbb Z[t]/(1+t+\cdots+t^{B-1}),\qquad
 A=rv-qw,\quad \gcd(A,qr)=\gcd(s,B)=1.
\]
Here \(v,w\) are the two actual full signed single returns in the marking below, and the exact absolute winding of the exceptional core in the solid-torus cap is \(|A-2qr|\). In particular \(4\nmid B\) and \(6\nmid B\). This is a necessary test, not a realization or an exclusion of all four-one-one rims.

## 1. Actual wave, full word and deck sheets

On each actual page the two single marks must connect to \(x\). Otherwise they would be joined to each other, and an essential \(x\)-wave, inevitable among the four remaining ends, separates them. Thus there are precisely one essential \(x\)-wave and two seams \(x\)-to-\(y\), \(x\)-to-\(z\) on each page. In the common physical product position put the \(x\)-marks in oriented order \(0,1,2,3\); the wave joins \(0,2\) and marks \(1,3\) are the \(y,z\) seam feet. The two single-collar matchings are fixed. As for the [actual three-two-one shift](poincare-r03-the-actual-three-two-one-cyclic-cap-has-two-signed-unit-single-return-words.md), the \(x\)-matching of the disjoint annular rails is an order-preserving lift, giving one cyclic shift modulo four. Shift zero leaves the two single seam circuits and a wave circuit. Shift two leaves the wave circuit separate from the two single collars. The shifts one and three each yield one actual rim, as read below.

Cut the \(x\)-cuff just before mark \(0\). Use the remaining interval and the two seams as common page accesses, and orient the pocket generators by the positive pant read \(x^B y^q z^r\). The cuff interval \(0\to2\), followed by the wave \(2\to0\), is the oriented outside circle of the genuine annulus cut off on the \(y\)-side. Its based word is \(y^{-q}\): its other circle is the positively oriented \(y\)-boundary, and the two oriented annular boundary loops are inverse. This accounts for the wave with no artificial boundary letters. Both pages use the same positive interval and product access.

Start the rim along its \(x\)-rail from page zero at mark \(0\) to page one. Choose \(u\) as the exponent for an \(x\)-rail in that direction which does not wrap in the chosen interval; a wrapping rail has exponent \(u+B\), and reverse rails negate these exponents. The true modulus condition is \(\gcd(u,B)=1\). For shift one, the successive \(x\)-rails in the direction of travel are \(0\to1\), \(1\to2\), \(0\to3\) reversed, and \(3\to2\) reversed, where the two latter are respectively the inverses of \(3\to0\) and \(2\to3\) from page zero. Between them one takes \(y\), a wave \(2\to0\), \(z\), and another wave \(2\to0\). For shift three, the corresponding rails are \(0\to3\), \(3\to2\), \(0\to1\) reversed, and \(1\to2\) reversed, the latter two being the inverses of \(1\to0,2\to1\). Their intermediates are \(z\), a wave \(2\to0\), \(y\), and another wave \(2\to0\). Thus the actual full words are respectively
\[
\begin{split}
 x^u y^v x^u y^{-q} x^{-u-B} z^w x^{-u} y^{-q},\\
 x^u z^w x^{u+B} y^{-q} x^{-u-B} y^v x^{-u-B} y^{-q}.
\end{split}
\]
The signed \(x\)-contact count is zero and the other counts are units, so the [whole-factor theorem](poincare-r03-a-genuine-cyclic-mixed-root-cap-preserves-exactly-one-whole-old-cyclic-pocket-factor.md) puts the exception at \(x\). The single-return residues make \(\gcd(v,q)=\gcd(w,r)=1\), and \(\gcd(q,r)=1\).

In the [actual augmentation cover](poincare-r03-the-actual-exceptional-degree-book-cover-has-an-exact-augmentation-unit-rim-test.md), let \(s\equiv u a_x\bmod B\) where \(a_x\) is the signed winding of the genuine exceptional core in the cyclic cap. This is a unit modulo \(B\). The two genuine single visits in either word are both at deck sheet \(s\); the first \(y^{-q}\) wave is at \(2s\), the last at zero. The leaf complement coefficients of one \(y\)-turn and one \(z\)-turn are \(r,-q\), respectively. Thus the actual lifted rim component in that coordinate is
\[
                    (rv-qw)t^s-qr(t^{2s}+1).
\]
Closed page-loop comparisons have already been retained as the two literal wave words. Central pocket arcs affect the separate central coordinate, not these leaf coefficients. Augmentation is \(A-2qr\), giving the asserted \(|a_x|\) by the exact cover lemma. The two relatively prime leaf orders and the signed unit residues give \(\gcd(A,qr)=1\).

## 2. Necessary even-order restrictions

If \(B\) is even, evaluating the unit at \(t=-1\) gives \(A+2qr=\pm1\), because \(s\) is odd. If \(4\mid B\) also evaluate at \(t=i\), giving \(A=\pm1\) as a rational integer unit in \(\mathbb Z[i]\). If \(6\mid B\) evaluate instead at a primitive third root, obtaining \(A+qr=\pm1\) as a rational integer unit in its cyclotomic ring. Each additional condition contradicts \(A+2qr=\pm1\) since \(qr\ge6\). When \(B>2\) is even, the value \(-1\) at \(t=-1\) itself is impossible: it would give \(A=-2qr-1\), so every nontrivial root evaluation has absolute value at least one and some are strictly larger than one (only \(t^s=-1\) gives equality). The determinant product in the actual cover would have magnitude greater than one. Thus even \(B>2\) also forces \(A=1-2qr\) and \(|a_x|=4qr-1\).