# An actual rank-one two-lens surgery has a marked core port and a short opposite coefficient register

Let \(K\) be an actual knot in an oriented integral homology sphere \(Y\) with \(\dim I^\#(Y)=1\). Supply the genuine preferred integer filling
\[
                          Y_{\pm pq}(K)=L_p\#L_q,
               \qquad p,q>1,\qquad (p,q)=1,
\]
with actual genus-one reference markings on both lens factors: on a factor of order \(d\), use an actual known-sphere \(d/r\) unknot comparison and mark the projected actual surgery dual by \(k\) times its reference unknot meridian, up to sign. Then **at least one** actual lens factor has \(k\equiv\pm1\) or \(kr\equiv\pm1\bmod d\). Equivalently its projected dual is, up to sign, one of the two true solid-torus core generators in this standard lens comparison.

Let \(B\) be the genuine centered Alexander quotient from the [actual marked lens-sum character argument](poincare-r03-an-actual-marked-lens-sum-filling-over-rank-one-has-an-explicit-peripheral-torsion-norm-bound.md), after dividing by the actual mixed-root torus-knot polynomial. Call a port *flat* if \(|B(\zeta)|=1\) at all its pure characters. If \(p>q\) and the \(p\)-port is not flat, its cyclic integral coefficient register has at most \(\lceil p/q\rceil+1\) nonzero coefficients. This is a further finite marked criterion, not a classification of the actual knot, its annuli, or any unmarked reducible surgery.

## 1. A genuine binary array and its mixed Fourier values

Put \(N=pq\). The actual lens-sum rank calculation and arbitrary-ambient Li--Ye theorem in the cited comparison give \(D(t)=D(t^{-1})\), \(D(1)=1\), with alternating nonzero coefficients in \(\{1,-1\}\), starting and ending with \(+1\), and Laurent degree at most \(\lfloor(N+1)/2\rfloor\). Write \(D_+(t)=t^{\lceil N/2\rceil}D(t)\), allowing leading and trailing zeros in the displayed degree window, and denote the cumulative coefficients of \(D_+/(1-t)\) by \(c_n\), which are all zero or one.

If \(N\) is even, put \(A(t)=\sum_{n=0}^{N-1}c_n t^n\). For every \(N\)-th root \(\xi\) one has \(D_+(\xi)=1+(1-\xi)A(\xi)\), because \(c_N=1\) and the omitted ordinary endpoint in the finite difference formula is \(t^N\). If \(N\) is odd, the permitted maximum degree is \(N+1\). Use the same truncation but change its constant coefficient from \(c_0\) to \(c_0+c_N-1\). This is still binary: at full span \((c_0,c_N)=(1,0)\), and at smaller span \((0,1)\), so it is zero in either case. The actual finite difference expression then gives the same identity at all \(N\)-th roots: before changing the constant, it is \(\xi+(1-\xi)(A(\xi)+c_N)\), because \(c_{N+1}=1\). Denote the resulting binary array by \(a_n=[t^n]A\) in either case.

All true mixed roots \(\xi\), nontrivial on both actual lens factors, satisfy \(D_+(\xi)=0\) by the actual sphere-sum Mayer--Vietoris and specialization argument in the cited comparison. Consequently \(A(\xi)=-1/(1-\xi)\) there. At every nontrivial \(N\)-th root, the cyclic array with coefficient \(n/N\) has exactly that Fourier value (differentiate the finite geometric sum before evaluating). Thus the real cyclic array \(a_n-n/N\) is supported in Fourier space only at the union of the pure \(p\)- and \(q\)-th roots. Inverse finite Fourier transform writes it as a sum of a real period-\(p\) array and a real period-\(q\) array; assign the common constant term to either array.

For \(n\bmod p=i\) and \(n\bmod q=j\), set
\[
           x=\frac{i q^{-1}\bmod p}{p},\qquad
           y=\frac{j p^{-1}\bmod q}{q},
\]
using representatives in the indicated ordinary intervals. The actual residue \(n/N\) equals \(\{x+y\}\). Denote the two real arrays by \(\alpha_x,\beta_y\). Integrality of the binary array on the slices \(x=0\) and \(y=0\) gives an exact separation in integers: set
\[
       R_x=\alpha_x+x-\alpha_0,\qquad
       S_y=\beta_y+y+\alpha_0.
\]
The first is the difference of the array values at \((x,0)\) and \((0,0)\), and the second is its value at \((0,y)\). Thus
\[
                       a_n=R_x+S_y-\lfloor x+y\rfloor.
\]
Translate \(R,S\) by opposite integer constants to make \(\min R=0\). The pair consisting of two minimum positions shows \(\min S\ge0\), because the binary value and the floor are nonnegative. The slices \(x=0\), \(y=0\) have floor zero and hence give \(R_x,S_y\in\{0,1\}\) for every position. This does not assume positivity of a Fourier coefficient or choose roots with omitted divisor orders.

## 2. One ordered binary sequence is a step; determine its actual lens mark

Consider increasing order in \(x\) and \(y\). If a zero in the first sequence occurs **after** a one, then \(\max X_0>\min X_1\) on its grid. The analogous obstruction for the second is \(\max Y_0>\min Y_1\). Both cannot occur: a zero-zero grid pair requires \(x+y<1\), so \(\max X_0+\max Y_0<1\); a one-one pair requires \(x+y\ge1\), so \(\min X_1+\min Y_1\ge1\). Thus at least one sequence is nondecreasing, including its possible constant cases.

To see the exact pure register, write \(R_j=R_{j/p}\), and let \(z=\zeta^q\) for a nontrivial \(p\)-th root \(\zeta\). The analogous statement holds at the other port. The pure \(p\)-character ignores the period-\(q\) array in the Fourier sum, since the orders are coprime. The sawtooth contributes \(-1/(1-\zeta)\) and cancels the \(1\) in \(D_+(\zeta)=1+(1-\zeta)A(\zeta)\). Now \(\alpha_{j/p}=R_j-j/p+\text{constant}\), and the \(p\)-root transform of \(-j/p\) is \(1/(1-z)\). Thus
\[
       D_+(\zeta)
          =q\frac{1-\zeta}{1-\zeta^q}
                    \left[1+(1-z)\sum_{j=0}^{p-1}R_j z^j\right].
\]
The leading ratio is exactly the value of the (uncentered) mixed-root polynomial \(T=(1-t^{pq})(1-t)/((1-t^p)(1-t^q))\), from the geometric series on this port. Centering changes only a monomial. The bracket has augmentation one and its coefficient vector modulo \(z^p-1\) is therefore the genuine cyclic register of \(B\), up to a cyclic shift and a permutation by a unit. In the nondecreasing case the nonzero \(R_j\) are exactly a tail \(J\le j<p\), including \(J=0,p\); the bracket is \(z^J\) on the cyclic register by the geometric sum. So that actual port is flat.

For a flat port of order \(d\), let \(s\) be the other order and \(\gamma=k^{-1}\), \(\delta=k^{-1}r^{-1}\bmod d\). By the actual pure character formula, flatness is equivalent to the equality of the two cyclic polynomials
\[
             F(1,s)=F(\gamma,\delta),\qquad
             F(u,v)=(2-t^u-t^{-u})(2-t^v-t^{-v})
                                      \quad\bmod t^d-1.
\]
Indeed equality holds at every nontrivial character by squared absolute values, and at the trivial character both sides vanish. For \(d\ge3\), the coefficient of residue \(1\) of \(F(1,s)\) is negative: its first linear contribution is \(-2\); the other linear terms can only subtract; and the four cross terms can add at most one, only for \(s\equiv\pm2\). Both such contributions could coincide only at \(d=4\), when the putative \(s\) is not a unit. But in \(F(\gamma,\delta)\) a negative coefficient at residue \(1\) is impossible unless one of \(\gamma,\delta\) is \(\pm1\), since the cross terms are nonnegative. The conclusion is immediate at \(d=2\) as well. Thus \(k=\pm1\) or \(kr=\pm1\). These are the actual two solid-torus core marks: in the unknot exterior basis the first is the genuine meridional generator, and a longitude of the attached solid torus has slope meeting \(d\mu_0+r\lambda_0\) once, so its image is \(\pm r^{-1}\mu_0\). Conversely either indicated mark is flat: the actual linking comparison gives \(s\equiv\pm\gamma\delta\bmod d\), by projecting the self-linking \(\pm1/(ds)\) of the true dual onto the actual \(d\)-summand and comparing its genuine reference pairing \(\pm r/d\). Cancel the common factors in the absolute character ratio. Thus the interpretation uses both the actual reference slope and actual dual, not merely their orders.

## 3. Locality of the nonflat register

Suppose \(p>q\) and the \(p\)-port is nonflat. Then \(R_j\) is not nondecreasing and in particular has both values. Hence \(S_j=S_{j/q}\) is nondecreasing. If the second step is nonconstant, let \(J\), \(1\le J\le q-1\), be its first one. The zero-zero and one-one inequalities force
\[
  R_j=0\quad\text{if } j/p<1-J/q,\qquad
  R_j=1\quad\text{if } j/p\ge1-(J-1)/q .
\]
The coefficients of the bracket in §2 in \(z\) are \(R_j-R_{j-1}\) in cyclic indices, with one extra at \(j=0\). If \(J\ge2\), the last grid point is in the forced one interval since \(p>q\), while the first is in the forced zero interval. Thus the extra at zero cancels the wrap difference. All possible nonzero entries lie from \(\lceil p(1-J/q)\rceil\) through \(\lceil p(1-(J-1)/q)\rceil\), at most \(\lceil p/q\rceil+1\) positions. If \(J=1\) the upper threshold is \(p\), and allowing the possible wrap entry at zero still gives at most \(\lfloor p/q\rfloor+1\) positions.

If the second sequence is constant, it cannot be one: taking \(y=0\) would prohibit every one of \(R\), contrary to this port's nonflatness. If it is zero then the largest \(y=(q-1)/q\) forces \(R_j=1\) for \(j/p\ge1/q\). All possible nonzero bracket coefficients lie between zero and \(\lceil p/q\rceil\), again giving the same bound. Cyclic rotation, a unit permutation, and centering do not change this count. This completes the necessary obstruction on the other actual port.