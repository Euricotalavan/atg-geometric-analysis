# An actual nonflat rank-one port is larger, and nearby orders fix its centered Alexander quotient

Supply a genuine knot \(K\) in an oriented integral homology sphere \(Y\) of framed instanton rank one and a genuine preferred integer filling \(Y_{\pm pq}(K)=N_p\#N_q\) with \(p,q>1\), \((p,q)=1\). Each true rational homology sphere \(N_d\) must have both homology order \(d\) and **supplied** framed instanton rank \(d\). No lens topology is required. Let \(D\) be the actual symmetric normalized Alexander polynomial, \(T_{\rm sym}\) the symmetric form of the genuine mixed-root divisor
\[
                    T=\frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)},
\]
and \(B=D/T_{\rm sym}\) the centered integral quotient. Assume that the actual \(p\)-port is nonflat: at least one genuine nontrivial pure \(p\)-character has \(|B|\ne1\) (a zero also counts as nonflat).

Then \(p>q\). If \(q<p<2q\), set \(B_0=t^q+t^{-q}-1\). The actual centered \(B\) agrees with \(B_0\) at every \(p\)-th and every \(q\)-th root, including \(1\). If one order is even, in particular if \(p=q+1\), then \(B=B_0\). If both are odd, the only possibilities are
\[
                    B=B_0+\eta\,t^{-(p+q)/2}(t^p-1)(t^q-1),
                         \qquad \eta\in\{0,1\}.
\]
These are necessary actual polynomial identities, not occurrence, recognition, or any asserted lens marking on either piece.

## 1. The only possible short-grid reversal

The [actual two-QHS binary argument](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md#1-the-pure-flat-port-does-not-use-a-lens-model) applies on these same actual rank and homology assumptions. It gives true binary sequences \(R_i,S_j\) on the ordinary grids \(i/p,j/q\), and the actual array entries \(R_i+S_j-\lfloor i/p+j/q\rfloor\). A nondecreasing sequence makes its own port flat by the [pure Fourier bracket](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md#2-one-ordered-binary-sequence-is-a-step-determine-its-actual-lens-mark), before any lens-specific interpretation. Thus \(R\) must have a decrease, and \(S\) is a step. For a nonconstant step, write \(J\in\{1,\ldots,q-1\}\) for its first one. The true zero-zero and one-one inequalities force \(R_i\) to be zero below \(L=p(1-J/q)\) and one at or above \(U=p(1-(J-1)/q)\). The ambiguity is precisely confined to the **half-open** interval \([L,U)\). If \(p\le q\) this interval has width at most one and contains at most one integer; \(R\) could not decrease. If \(S\) is constant zero, the last \(q\)-grid point forces \(R_i=1\) once \(i\ge p/q\). If \(p\le q\) only its initial position can then be free. If \(S\) is constant one, its pairing with \(j=0\) forces all \(R_i=0\). Every case rules out a nonflat port with \(p\le q\).

Now assume \(q<p<2q\). To decrease, \(R\) must have two consecutive uncertain indices \(s-1,s\), with the values \(1,0\). In the nonconstant-step case there can be at most two such indices because \(U-L=p/q<2\); the conditions \((s-1)\ge L\), \(s<U\) give
\[
                             q\le \tau:=qs+pJ-pq<p .
\]
The earlier indices are zero and the later ones one. If \(S\) is constant zero, the unique decreasing possibility is \(R=(1,0,1,\ldots,1)\); use \(J=q,s=1\), which gives \(\tau=q\) in the same interval. Constant-one remains impossible. In all cases the Far bracket, in \(z=\zeta^q\) at a pure \(p\)-character \(\zeta\), is
\[
                z^{s+1}+(1-z)z^{s-1}=z^s(z+z^{-1}-1).
\]
Indeed \(R\) is the tail beginning at \(s+1\), plus its extra one at \(s-1\); the tail may be empty, with \(z^p=1\). This handles a reversal at the last two indices without dropping the cyclic wrap coefficient. On the other grid the bracket is \(w^J\), \(w=\xi^p\) at a pure \(q\)-character \(\xi\), including \(J=q\).

## 2. The actual centering removes both phases at once

In the genuine binary construction \(D_+=t^{\lceil pq/2\rceil}D\), and the half-degree of \(T\) is \((p-1)(q-1)/2\). Thus \(B=t^{-c}D_+/T\) with \(c=\lceil(p+q-1)/2\rceil\), and its Laurent degree is at most \(c\). Combining the two true pure brackets with this centering yields
\[
 \begin{split}
 B(\zeta)&=\zeta^{\tau-c}(\zeta^q+\zeta^{-q}-1)\quad(\zeta^p=1),\\
 B(\xi)&=\xi^{\tau-c}\quad(\xi^q=1).
 \end{split}
\]
Both formulas hold at one by augmentation. Symmetry of the actual \(B\) makes both cyclic coefficient vectors symmetric. In the first vector the unique coefficient \(-1\) is at residue \(\tau-c\): the two \(+1\) entries are distinct because \(p>q>1\) and \((p,q)=1\). Hence \(2(\tau-c)=0\bmod p\). The second vector has one unit coefficient, so \(2(\tau-c)=0\bmod q\). But \(\tau,c\in[q,p-1]\), giving \(|\tau-c|<q\), and \(p\ge3\). Thus \(2(\tau-c)=0\) integrally, and \(\tau=c\). There is no assumption of nonvanishing of the pure \(p\)-register at the roots.

For the actual full polynomial, \(F=t^c(B-B_0)\) is integral, reciprocal about degree \(2c\), and vanishes at every root of
\[
                                 L=\frac{(t^p-1)(t^q-1)}{t-1}.
\]
This is the monic least common multiple, of degree \(p+q-1\), and it is skew reciprocal in that degree. When one order is even, \(2c=p+q-1\), so \(F\) could only be a constant times \(L\). Reciprocity forces zero. For both orders odd, \(2c=p+q\), so \(F=(u t+v)L\) with \(u,v\in\mathbb Z\), and reciprocity forces \(v=-u\). Thus the difference has the stated form with \(\eta=u\). If \(u\ne0\), the difference in \(D\) contributes \(u\) at its highest allowed exponent \((pq+1)/2\), whereas \(T_{\rm sym}B_0\) has strictly smaller degree because \(p-q\ge2\). The actual normalized alternating polynomial has leading coefficient \(+1\), so \(u=1\).

In particular \(p=q+1\) forces the even-case identity, with the exceptional bracket coming only from the constant-zero other step: for \(1\le J\le q-1\) the interval \([q+1-J-J/q,\ q+2-J-(J-1)/q)\) contains just one integer (the endpoint for \(J=1\) is excluded). No finite search or asserted occurrence is needed for the general conclusion.
