# No actual injected toroidal step survives in a two-torus-knot fibre–meridian splice over a nonstandard simply connected prime

**R603 — complete analytic elimination of the genuinely injected outside-pocket row, not general recognition.** Supply the genuine actual nonlocal knot in a hypothetical nonstandard simply connected irreducible source, genuine cyclically finite \(SU(2)\)-abelian surgery, genuine two-known-torus-knot fibre-meridian splice recipient, and actual suspended reducing torus injecting in that same recipient, of [the actual marked square-parameter theorem](poincare-r03-an-actual-injected-toroidal-step-in-a-two-torus-knot-fibre-meridian-splice-forces-an-integral-slope-and-square-pocket-parameters.md). Then this combination is impossible. More precisely the exact actual injected-square coefficient necessity in [the repeated Alexander block theorem](poincare-r03-an-actual-injected-splice-square-row-has-an-exact-repeated-alexander-block-and-a-balanced-square-root-obstruction.md) cannot hold for **any** genuinely possible pair of nontrivial coprime square-root parameters. The contradiction is an analytic integer coefficient calculation, without any upper parameter cut or numerical search. It does not exclude a toroidal knot with a different recipient, an actual compressible torus in this recipient, or an already hyperbolic old exterior.

The preceding genuine geometric and all-character proofs give positive coprime integers \(2\le s<t\), \(A=s^2,\ B=t^2,\ R=st\), and the actual root polynomial register requiring every coefficient of the ordinary integer polynomial
\[
        H(x)=S_R(x)^2\,\Delta^+_{T(A,B)}(x)
          =\frac{(1-x^R)^2(1-x^{AB})}{(1-x)(1-x^A)(1-x^B)}
\]
to be \(0,1,2\). In particular for \(0\le n<AB\), its coefficient is
\[
 H_n=F(n)-2F(n-R)+F(n-2R),\qquad
 F(j)=\#\{(i,k)\in\mathbb Z_{\ge0}^2:Ai+Bk\le j\},
 \quad F(j)=0\ (j<0).
                  \tag{1}
\]
The preceding theorem already excludes \(t/s>(1+\sqrt5)/2\): if \(t>2s\) the coefficient at \(2A\) is \(3\), and for \((1+\sqrt5)/2<t/s<2\) that at \(R+A\) is \(-1\). Equality at \(2\) is impossible by coprimality, and equality at the golden ratio is impossible by irrationality. It remains to disprove the necessary coefficient condition in the balanced range \(1<t/s<(1+\sqrt5)/2\). We now give the integer proof of this remaining range.

## 1. Exact cluster count

Define the positive integers
\[
     D=B-A,\qquad v=R-A,\qquad u=B-R,\qquad D=u+v.
\]
Since \(s<t\), one has \(u>v\): indeed \(u=t(t-s)\) and \(v=s(t-s)\). The balanced restriction gives \(D<2A,\ v<A,\ u<A\) (if \(z=t/s\), then \(D/A=z^2-1<2,\ v/A=z-1<1,\ u/A=z^2-z<1\)). Divide
\[
              A=\ell D+e,\qquad \ell\ge0,\quad 0<e<D .
\]
Here \(e\ne0\) because \(\gcd(A,D)=\gcd(s^2,t^2)=1\) and \(D\ge2s+1>1\). This includes \(\ell=0\) if \(D>A\).

Every represented number \(Ai+Bk\) with \(i,k\ge0\) can be written uniquely as a *labelled pair for a representation*, grouped by \(j=i+k\):
\[
                         jA+kD,\qquad 0\le k\le j .
\]
We count the pairs, even if represented numbers coincide. Let \(T(j)=j(j+1)/2\) for a nonnegative integer \(j\), and put \(m=\ell+3\). For \(0\le M\le m,\ 0\le y<A\), if \(\lfloor y/D\rfloor\le M\), the cumulative count is
\[
 F(MA+y)=T(M)+\left\lfloor y/D\right\rfloor+1
     -\max\!\left(0,M-1-\left\lfloor(A+y)/D\right\rfloor\right).
                  \tag{2}
\]
Indeed \(T(M)\) counts all pairs in clusters \(j\le M-1\). Every cluster \(j\le M-2\) is wholly below \(MA+y\): its largest member is \(jA+jD\), and \(jD\le(m-2)D=(\ell+1)D=A-e+D<2A\) when \(\ell\ge1\) (so \(D<A\)), while if \(\ell=0\) this bound is just \(D<2A\). The distance from \(jA\) to \(MA+y\) is at least \(2A+y\). In cluster \(M-1\), only terms with \(k>(A+y)/D\) are too large; their number is precisely the last maximum in (2). The current cluster contributes \(\lfloor y/D\rfloor+1\) by the stated clipping guard, and no higher cluster contributes since \(y<A\). When \(M=0\) the earlier clusters are empty and the maximum in (2) is zero; the formula still holds. Thus (2) is an exact count, not an asymptotic approximation.

Two endpoint equalities in the remainder \(e\) are impossible. If \(e=v\) or \(e=u\), then \(\delta=t-s\) divides both \(D\) and \(e\), hence divides \(A=s^2\). Genuine coprimality \(\gcd(s,\delta)=1\) forces \(\delta=1\). In that case \(D=2s+1,\ v=s,\ u=s+1\), so
\[
              4A\equiv1,\qquad 4v\equiv-2,\qquad 4u\equiv2
                           \pmod D.
\]
Since \(D\ge5\), neither possible equality \(A\equiv v,u\bmod D\) can hold. Therefore the three cases \(e<v,\ v<e<u,\ e>u\) exhaust the actual balanced parameters.

## 2. An explicitly forbidden coefficient in each remainder case

We will choose one integer \(x_0\) in \([0,A)\) and use \(n=mA+x_0\). In all cases the described offsets in (2) are in \([0,A)\) and satisfy the stated clipping guard; these details are recorded below. Also \(n<(m+1)A=(\ell+4)A\le AB\). To see the last inequality, \(D\ge2s+1\) gives \(\ell <s/2\) and \(B\ge(s+1)^2\), hence \(\ell+4\le B\) for all \(s\ge2\). Thus the exact coefficient identity (1) applies to the chosen \(n\).

**Case \(e<v\).** Here \(\ell\ge1\), since if \(\ell=0\) then \(e=A>v\). Thus \(D<A\). Set \(x_0=D\). The three arguments \(n,n-R,n-2R\) have cluster coordinates respectively
\[
                (m,D),\qquad(m-1,u),\qquad(m-2,D-2v).
\]
All offsets are in \([0,A)\) because \(0<u<D<A\) and \(D-2v=u-v=(t-s)^2>0\). Their respective floors of offset divided by \(D\) are \(1,0,0\), within the respective current cluster indices. In (2) the corresponding overflow counts are \(1,1,0\): indeed
\[
 \begin{split}
 &m-1-\lfloor(A+D)/D\rfloor=(\ell+2)-(\ell+1)=1,\\
 &m-2-\lfloor(A+u)/D\rfloor=(\ell+1)-\ell=1
       \quad(e+u<D\text{ by }e<v),\\
 &(m-2)-1-\lfloor(A+D-2v)/D\rfloor
                         \le\ell-\ell=0 .
 \end{split}
\]
The triangular terms \(T(m)-2T(m-1)+T(m-2)\) equal \(1\); the current-cluster counts \(2,1,1\) have alternating sum \(1\); and the minus-overflow contributions equal \(-1+2=1\). Consequently \(H_n=3\).

**Case \(v<e<u\).** Here again \(\ell\ge1\), because if \(\ell=0\) then \(e=A>u\) in the balanced range. Choose \(x_0=D+v<A\) (since \(A=\ell D+e,\ e>v\)). The arguments have cluster coordinates
\[
                      (m,D+v),\qquad(m-1,D),\qquad(m-2,u).
\]
The offsets are in \([0,A)\) and their floors divided by \(D\) are \(1,1,0\), all within the cluster indices. Their overflow counts from (2) are \(1,0,0\): the first uses \(e+v<D\) since \(e<u\), giving floor \(\ell+1\) in the overflow term; the second also gives floor \(\ell+1\), and the third gives at least \(\ell\). The triangular terms again contribute \(1\); current counts \(2,2,1\) contribute \(-1\); overflow contributes \(-1\). Thus \(H_n=-1\).

**Case \(e>u\).** Set \(x_0=\max\{D-e,2v-e,0\}\). All three quantities are strictly less than \(v\): \(D-e<D-u=v\), \(2v-e<2v-u<v\), and \(v>0\). Thus \(0\le x_0<v<A\). The cluster coordinates are now
\[
        (m,x_0),\qquad(m-2,A+x_0-v),\qquad(m-3,A+x_0-2v).
\]
The second offset is positive because \(v<A\), the third is nonnegative because \(A+x_0-2v=\ell D+e+x_0-2v\ge\ell D\); both are less than \(A\). The corresponding floors divided by \(D\) are \(0,\ell,\ell\): for the second, \(0\le e+x_0-v<D\) by \(e>u>v,\ x_0<v\); for the third, \(0\le e+x_0-2v<D\) by the choice of \(x_0\) and the same upper bounds. These current-cluster guards hold even at \(\ell=0\), because \(m-2=\ell+1\) and \(m-3=\ell\). The overflow counts are \(1,0,0\). The first follows because \(D\le e+x_0<2D\) and hence \(\lfloor(A+x_0)/D\rfloor=\ell+1\), while \(m-1=\ell+2\). The latter two are zero because their actual floors in the overflow terms are at least \(\ell\), and \(M-1\) for each is at most \(\ell\). This case therefore includes \(\ell=0\) without using an artificial negative cluster index. The triangular combination is now \(T(m)-2T(m-2)+T(m-3)=m+1\). The current cluster counts \(1,\ell+1,\ell+1\) contribute \(-\ell\); overflow contributes \(-1\). Consequently
\[
                             H_n=m+1-\ell-1=3.
\]

Each possible case has produced a forbidden genuine coefficient \(3\) or \(-1\). Combined with the already proved unbalanced cases, there is no coprime nontrivial square-root parameter pair satisfying the actual repeated Alexander-block coefficient necessity. Because that requirement was forced by a genuine marked injected outside-pocket surgery step with this actual spliced recipient, such a step is impossible. This does not classify a general potential remaining hyperbolic surgery or a compressible torus in the actual splice. \(\square\)
