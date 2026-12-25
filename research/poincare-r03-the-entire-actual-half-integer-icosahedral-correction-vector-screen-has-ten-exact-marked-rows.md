# The entire half-integer icosahedral correction-vector screen has ten exact marked rows

## 1. Exact arithmetic hypotheses and all-order primary bound (R561)

Let \(p>2\) be coprime to 30, write uniquely \(p=6r+5z\), \(r>0,\ z\in\{\pm1\}\), and let \(\epsilon\in\{\pm1\}\). Write
\[
 c(p,r)=\begin{cases}(r-1)/2,&r\ {\rm odd},\\(p+r-1)/2,&r\ {\rm even},\end{cases}
 \quad c=c(p,2),\quad c_0=c(p,r).
\]
Take an actual affine unit comparison \(\phi_a(i)=[a(i-c)+c_0]_p\), \(0<a<p/2,\ (a,p)=1\). Suppose there exists a nonnegative integer sequence \(t_s\), \(t_s-t_{s+1}\in\{0,1\}\), with \(t_{\lfloor(p+1)/4\rfloor}=0\) and
\[
 d(L(p,2),i)-\epsilon\big[d(L(p,r),\phi_a(i))
      -2{\bf1}_{\phi_a(i)<r}\big]
    = 2t_{\min(\lfloor i/2\rfloor,\lfloor(p+1-i)/2\rfloor)}
\quad(0\le i<p).                                      \tag{1}
\]
The condition of central zero follows automatically for an actual knot of genus \(g\), when \(p/2>2g-1\) and \(t_s=0\) for \(s\ge g\). Below we solve this strictly necessary arithmetic screen for all \(p\), not assert that any unknown genuine knot realizes any row.

The primary Li–Ni paper [*Half-integral finite surgeries on knots in S³*, §§3–4, physical pp.9–17](https://www.numdam.org/item/AFST_2015_6_24_5_1157_0.pdf#page=10) has exactly these arithmetic conditions: (2.7), (3.3), (3.5), with its letter \(q=r\), its distance parameter 5 and its sign \(\zeta=z\). In particular its Lemma 4.2 proves the near-multiple bound for \(a\) starting only with the difference at the central pair, and Lemma 4.3 calculates the differences at the central indices separated by \(6k\) using only lens correction recursions. In the proof of [Proposition 4.1, physical p.15](https://www.numdam.org/item/AFST_2015_6_24_5_1157_0.pdf#page=15), each such difference must be 0 or 2 by (2.7)/(3.5); the resulting affine slope is nonzero for the distance parameter 5, since vanishing would give \((6a-mp)^2=15\). The finite correction term rest takes at most 15 values, so 31 successive values of \(k\) cannot all meet the required differences. The large-order threshold in that proof is exactly \(192\cdot5(36\cdot5+2)^2=31\,799\,040\). Thus (1) forces
\[
                           p\le 31\,799\,039.          \tag{2}
\]
This is use of the published arithmetic proof, not the known-sphere topology which is elsewhere in their Theorem 1.2. The paper §5 mentions a sharper 6000 bound from a separate supplement. We do not need that supplement: the exact independent certificate below handles the entire bound (2), including all \(p>6000\) up to its endpoint.

## 2. Closed lens recurrence and exact square-register exhaustion

Use integer scaled correction terms
\[
 D(P,Q,i)=4P\,d(L(P,Q),i),\qquad
 D(P,Q,i)=\frac{(2i+1-P-Q)^2-PQ-PD(Q,[P]_Q,[i]_Q)}{Q}.
\tag{3}
\]
The orientation is genuinely the positive unknot surgery convention in Li–Ni (2.2); \(D(1,0,0)=0\). In particular
\[
 D(p,2,i)=(2i-p-1)^2/2-2p{\bf1}_{i\ {\rm even}}.
\tag{4}
\]
For \(r>10\), express \(j=mr+u\), \(0\le u<r\). If \(z=-1\), further express \(u=e(r-5)+v\), \(e\in\{0,1\}\), \(0\le v<r-5\), and replace \(m\) by \(m+e\), \(u\) by \(v\). If \(z=1\), retain \(m,u\). Now set
\[
 R=6j+3-3r-mp,\quad W=D(5,[r]_5,[u]_5),\quad
 K=20(3-m)^2-30(1-z)+6zW-240{\bf1}_{j<r}.
\]
The following is an exact Euclidean expansion, valid for every representative \(0\le j<p\):
\[
 30\big[D(p,r,j)-8p{\bf1}_{j<r}\big]=-4z R^2+pK.
\tag{5}
\]
For clarity, before subtracting the trefoil indicator, derive (5) as follows. Put \(x=2j+1-p-r\). In the \(z=1\) branch the next numerator variable \(y=2u+1-r-5\) satisfies \(y=x+(6-2m)r\). Two substitutions of (3) give
\[
  5D(p,r,j)=\frac{5x^2-py^2}{r}+pW.
\]
Completing the square with \(p=6r+5\), and using \(6x+p(6-2m)=2R\), proves (5). In the \(z=-1\) branch use the intermediate denominator \(r-5\). Before replacing \(m,u\), set \(y=2u+6-2r\), \(\ell=1-2e\); the next numerator variable becomes \(y+\ell(r-5)\). Then
\[
 5D(r,r-5,u)=-(y+r\ell)^2+5r+rW.
\]
After substitution into (3), \(y+r\ell=x+(6-2(m+e))r\), and completing the square with \(p=6r-5\) gives
\[
 30D(p,r,j)=4R^2+20p(3-m)^2-60p-6pW
\]
in the replaced \(m\). These two expressions establish (5) identically. The raw certificate also checks (5) and (4) against (3) at all 47,520 genuine indices with \(11\le r<100\), \((r,5)=1\), both signs.

At the central label \(j=c_0\), the above \(m_0=0\) for odd \(r\), and \(m_0=3\) for even \(r\), in both signs when \(r>10\). There is no intermediate extra division in either central position, and \(R=0\). Write \(K_0\) for the true \(K\) there. It is determined by \(r\bmod10,z\): the actual \(u\bmod5\), the parity, and indicator are fixed on this residue. Put \(s=1\) when \(c\) is even and \(s=-1\) otherwise. From (4) and (1) at \(c\),
\[
 -60{\bf1}_{c\ {\rm even}}=\epsilon K_0.
\tag{6}
\]
The index of \(t\) at \(c+1\) is the same as at \(c\) if \(c\) is odd and one less otherwise. Hence \(\tau=t_{\min(\lfloor(c+1)/2\rfloor,\lfloor(p-c)/2\rfloor)}\) is zero if \(c\) is odd, and 0 or 1 otherwise. Also \(D(p,2,c+1)-D(p,2,c)=2+2ps\). Comparing (1) at \(c,c+1\) with (5), for \(j=\phi_a(c+1)\) we obtain
\[
 \boxed{4R^2=A p-60\epsilon z,\qquad
 A=z\{K-K_0-30\epsilon(2s-8\tau)\}.}                  \tag{7}
\]
For a given residue \(r\bmod10\), \(z,\epsilon\), only finitely many \(A\) are possible: enumerate \(m=0,\ldots,6\) for \(z=1\), \(m=0,\ldots,5\) for \(z=-1\), the finite five \(W\)'s, the allowed \(\tau\)'s, and the indicator. When \(m=0\) the indicator is 1; when \(m=1,z=-1\) it may be 0 or 1; otherwise it is 0. The last range \(m=5\) in the negative branch is exhaustive, since an extra division at \(m=5\) would require original \(j\ge6r-5=p\). Equations (6)–(7) supply every genuine large candidate. For \(p>6000\) one has \(A>0\): \(A=0\) gives \(R^2=\pm15\), and \(A<0\) makes the right side strictly negative. For each allowed \(A\) enumerate the nonnegative integer magnitudes of \(R\) through
\[
 \left\lfloor\sqrt{(A\cdot31\,799\,039-60\epsilon z)/4}\right\rfloor .
\]
Obtain \(p=(4R^2+60\epsilon z)/A\) exactly, imposing all integrality, range and residue conditions; restore both signs of \(R\), and use \(j=(R-3+3r+mp)/6\). Verify the actual divisions of this \(j\), hence actual \(K\), and actual adjacency. Then \(a\) is the least positive absolute residue of \(j-c_0\), with its gcd test; simultaneous conjugation preserves the entire correction vector. This is a finite **exhaustive** candidate reduction, not a numerical approximation.

## 3. Full exact replay and output

The immutable [BigInt replay](poincare-r03-actual-half-integral-spherical-lspace-correction-vector-full-bound-replay.js) implements (3)–(7), with every square, division and modular equality exact, including integer square-root bounds. It examines all units up to conjugation for \(7\le p\le6000\), \((p,30)=1\). For the large range it examines the exhaustive grouped square register just proved. Every retained affine comparison is tested against (1) at every \(0\le i<p\); a short initial central scan only rejects candidates, never certifies them. The coefficient \(a_j=t_{j-1}-2t_j+t_{j+1}\) is recovered after the complete test, with the constant term fixed by reciprocity and augmentation one. Raw replay gives:
- 4,559,122 small unit/sign comparisons;
- 156 grouped square equations; 5,010,656 square-magnitude candidates, 30,935 numerator candidates, 51,188 marked candidates, and 25,594 distinct large affine tests;
- **no** passing row at \(6000<p\le31\,799\,039\);
- exactly the following ten marked rows. The table specifies full positive-index torsion register \(t_0,\ldots,t_{d-1}\) (all higher zero), so fixes the normalized reciprocal Alexander polynomial.

| \(p\) | \(r\) | \(\epsilon\) | \(a\) | \(d\) | \(t\)-register |
|---:|---:|---:|---:|---:|:---|
|7|2|+|1|1|1|
|17|2|−|4|2|1,1|
|17|2|+|1|1|1|
|23|3|+|6|2|1,1|
|43|8|+|2|7|3,2,2,1,1,1,1|
|53|8|+|2|8|3,3,2,2,1,1,1,1|
|77|12|−|29|13|5,4,4,3,3,2,2,2,2,1,1,1,1|
|83|13|+|31|14|5,5,4,4,3,3,2,2,2,2,1,1,1,1|
|103|18|+|3|19|7,6,5,5,4,4,4,3,3,3,2,2,2,1,1,1,1,1,1|
|113|18|+|3|21|7,7,6,5,5,5,4,4,4,3,3,3,2,2,2,1,1,1,1,1,1|

Here \(d=\deg_+\Delta\); it is positive for these ten rows. In the actual Floer application below it is also the genuine minimum genus by independent genus detection. The ten rows include the two known-sphere genus-one arithmetic possibilities (one is the second comparison at numerator 17), not removed inside the arithmetic. Li–Ni eliminate genus-one possibilities by genuine topology of the known sphere; that step has not been borrowed here. The raw reproduces the entire elementary register without accessing their supplemental bound or assuming any actual closed source is \(S^3\). ∎
