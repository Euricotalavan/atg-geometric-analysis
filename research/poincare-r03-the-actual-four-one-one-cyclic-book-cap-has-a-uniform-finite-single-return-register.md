# The actual four-one-one cyclic book cap has a uniform finite single-return register

In the actual \((4,1,1)\) mixed-root branch, keep the two [true signed phase words and their augmentation unit](poincare-r03-a-four-one-one-cyclic-mixed-root-rim-has-an-exact-signed-two-wave-cover-polynomial.md). Put \(\beta=qr\), \(A=rv-qw\), \(D=rv+qw\) for the nonexceptional orders \(q,r\) and signed full single returns \(v,w\). For every odd exceptional order \(B\), a cyclic full cap satisfies
\[
                          |A|<2\beta,\qquad |D|\le48\pi\beta^2 .
\]
In particular, for fixed \(q,r\) there are finitely many possible signed single-return pairs, uniformly in \(B\) and the exceptional rail-turn parameter. With the [separate even-order obstruction](poincare-r03-the-actual-four-one-one-cyclic-mixed-root-cap-cannot-have-even-exceptional-order.md), this bounds the single returns on the entire supplied contact pattern. It does not bound the exceptional rail turns, the orders \(q,r\), or other contact patterns.

## 1. The true quotient and two scalar equations

The exact augmentation unit gives the strict first inequality. If \(|A|>2\beta\), every nontrivial \(B\)-th root evaluation has magnitude greater than one, since \(B\) is odd, the evaluation is never at \(1\) or \(-1\), and \(s\) is a unit modulo \(B\). At \(A=2\beta\) the absolute product is \(\beta^{B-1}B^2\), using the factorization of \(2-t-t^{-1}\) into \((1-t)(1-t^{-1})\) and evaluating the geometric sum at \(1\). At \(A=-2\beta\) the absolute product is \(\beta^{B-1}\), using \(2+t+t^{-1}=(1+t)(1+t^{-1})\) and the same sum at \(-1\). Both products exceed one.

Impose only the additional old relation \(x^B=1\). Let
\[
 \theta=2\pi\lfloor B/2\rfloor/B,\qquad
 a=\cos(\theta/2),\quad s_0=\sin(\theta/2)
\]
so \(2\pi/3\le\theta<\pi\). Use \(\mathrm{SU}(2)\) matrices as lifts of projective rotations, writing \(E(\lambda)=\operatorname{diag}(e^{i\lambda},e^{-i\lambda})\). Choose
\[
 \begin{gathered}
 C=a+i s_0\eta,\quad b=s_0\sqrt{1-\eta^2},\quad
 X=\begin{pmatrix}C&b\\-b&\overline C\end{pmatrix},\quad 0\le\eta\le1,\\
 Y=E(r\phi),\ Z=E(-q\phi),\quad
 H=Y^{-q}=E(-\beta\phi),\quad P=Y^v,\ Q=Z^w .
 \end{gathered}
\]
The projective order of \(X\) is \(B\), since \(\lfloor B/2\rfloor\) is coprime to the odd \(B\); choose the old \(x\) as the inverse \(u\)-power of this \(X\) modulo \(B\). Send \(y,z\) to \(Y,Z\) projectively, so the true pant relation holds. In the phase-one rim after \(x^B=1\), the successive \(x\)-blocks give \(X,X,X^{-1},X^{-1}\), so its word is \(X P X H X^{-1}Q X^{-1}H\). Conjugating and rearranging, it is killed whenever
\[
                     P(X H X^{-1})Q=(X^{-1}H X)^{-1}.
\]
The phase-three rim has the same equation with \(P,Q\) interchanged.

The two conjugates \(X H X^{-1},X^{-1}H X\) have the same upper-left entry
\[
 U=\cos(\beta\phi)-i(2|C|^2-1)\sin(\beta\phi),
\]
and their upper-right entries are, respectively, \(2i b C\sin(\beta\phi)\) and \(-2i b\overline C\sin(\beta\phi)\). The upper row determines a matrix in \(\mathrm{SU}(2)\). Hence for phase one the exact equation holds if
\[
                  D\phi+2\arg C=2\pi m,\qquad
          F(\phi,\eta)=\operatorname{Im}\!\left(e^{iA\phi/2}U\right)=0
                  \quad(m\in\mathbb Z).
\]
Indeed the first gives \(e^{iD\phi}C=\overline C\) for the upper-right equation and the second gives \(e^{iA\phi}U=\overline U\). For phase three only \(D\) changes sign. This construction satisfies the equation in the chosen lifts, so does not make an unverified choice of projective sign. The old \(x\) only needs the projective power relation.

## 2. A uniform nonabelian witness when the other signed combination is large

Set \(\phi_0=\pi/(2\beta)\) and \(\ell=1/(16\beta^2)\). At \(\phi=\phi_0\) the values of \(F\) at \(\eta=0,1\) are, respectively,
\[
 -\cos\theta\cos(A\phi_0/2)>0,\qquad
 -\cos(A\phi_0/2)<0 .
\]
Here \(\cos\theta\le-1/2\) and, by integrality and \(|A|<2\beta\),
\[
             \cos(A\phi_0/2)\ge \sin\!\left(\frac{\pi}{4\beta}\right)
                                   \ge \frac1{2\beta}.
\]
The last bound is the sine chord inequality on \([0,\pi/2]\). At any fixed \(\eta\), the derivative of \(F\) in \(\phi\) has magnitude at most \(|A|/2+\beta\le2\beta\), since \(|U|\le1\), \(|\partial_\phi U|\le\beta\). Thus both strict signs persist throughout \(I=(\phi_0-\ell,\phi_0)\); the maximum change is at most \(2\beta\ell=1/(8\beta)\), less than either margin. This interval lies in \((0,\phi_0)\).

If \(|D|>48\pi\beta^2\), the interval \(DI\) has length exceeding \(3\pi\). It therefore contains a whole interval \([2\pi m-\theta,2\pi m]\) for some \(m\): take the first multiple of \(2\pi\) strictly above its lower endpoint plus \(\theta\), which occurs within another \(2\pi\). On the corresponding \(\phi\)-subinterval solve the upper-right equation continuously by
\[
       \eta=\frac{\tan((2\pi m-D\phi)/2)}{\tan(\theta/2)} .
\]
This visits \(0\) and \(1\) at its endpoints (in one order or the other). The two signs of \(F\) therefore give an interior zero, still satisfying the first equation. There \(0<\eta<1\) and \(0<\beta\phi<\pi/2\). The actual projective \(H\) is a nonidentity rotation of angle less than \(\pi\), and \(X\) does not have its axis, by the nonzero off-diagonal entry of \(X\). Thus their images do not commute. The genuine phase word and the old relation nevertheless hold by §1, so the actual cap has a nonabelian projective image. This contradicts cyclicity and proves the bound. The signed leaf exponents are recovered from \(rv=(A+D)/2\), \(qw=(D-A)/2\), yielding the finite register claimed.