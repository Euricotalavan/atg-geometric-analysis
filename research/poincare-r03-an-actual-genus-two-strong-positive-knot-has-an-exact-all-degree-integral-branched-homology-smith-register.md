# An actual genus-two strong-positive knot has an exact all-degree integral branched-homology Smith register

**R570 — genuine marked symmetry, not occurrence.** Supply an actual knot \(K\) of Seifert genus two in an oriented integral homology sphere with a smooth orientation-reversing involution preserving and acting freely on \(K\). Let \(W_m\) be the actual full cyclic branched cover of positive degree \(m\), with its true meridional deck operator \(t\). If the genuine normalized Alexander polynomial is \(1\), all these \(W_m\) are integral homology spheres. Otherwise use the [actual genus-two polynomial register](poincare-r03-an-actual-genus-two-strong-positive-knot-has-only-two-ramified-alexander-jordan-registers.md):
\[
 \Delta(t)=\bigl(1+a(t+t^{-1}-2)\bigr)^2,\qquad
 a\in\mathbb Z\setminus\{0\},\qquad s_0=2-\frac1a .
\]
Write the genuine branched double-cap homology as
\[
 H_1(W_2;\mathbb Z)\cong
   (\mathbb Z/u)^2\oplus(\mathbb Z/v)^2,\qquad
 u,v\in\mathbb Z_{>0},\quad u\mid v,\quad uv=|1-4a|.
\]
The actual \(u,v\), including unit invariant factors, are uniquely determined. For each \(m\), define a monic integer polynomial \(P_m(s)\) by the symmetric Laurent identities
\[
\begin{array}{ll}
 m=2k+1:&P_m(t+t^{-1})=\displaystyle\sum_{j=-k}^{k}t^j,\qquad \deg P_m=k,\\[2mm]
 m=2k\ (k\ge1):&P_m(t+t^{-1})=\displaystyle\sum_{j=0}^{k-1}t^{\,k-1-2j},\qquad\deg P_m=k-1 .
\end{array}
\]
Both have degree zero and value one in the initial cases \(m=1,2\). Set
\[
 b_m=a^{\deg P_m} P_m(s_0)\in\mathbb Z.
\]
Then the entire actual integral homology register is
\[
 H_1(W_m;\mathbb Z)\cong
 \begin{cases}
 (\mathbb Z/|b_m|)^4,&m\text{ odd},\\
 (\mathbb Z/(|b_m|u))^2\oplus
  (\mathbb Z/(|b_m|v))^2,&m\text{ even}.
 \end{cases}
\]
Here \(\mathbb Z/0\) means \(\mathbb Z\) and \(\mathbb Z/1=0\). The only zero of \(b_m\) among these nonconstant polynomial rows is at \(a=1\) and \(6\mid m\), giving precisely free rank four with no torsion. In all other rows \(b_m\ne0\) and the actual branch homology is finite. This determines every integral elementary divisor from a single true double-cap group and a scalar integer recurrence; no realization of the remaining \(a,u,v\) is asserted.

## 1. The actual Alexander lattice over an elementary localization

Let \(A=H_1(\widetilde E;\mathbb Z)\) be the actual integral Alexander module, with a true square Seifert presentation over \(\Lambda=\mathbb Z[t^{\pm1}]\). If \(\Delta=1\), that presentation is invertible by its adjugate and \(A=0\), proving the first statement by the actual branched-cap homology formula.

Otherwise put
\[
       Q_a(t)=a(t-1)^2+t=a t^2+(1-2a)t+a .
\]
The actual rational Laurent order is \(t^{-2}Q_a(t)^2\), and \(Q_a\) has nonzero discriminant \(1-4a\): no integral \(a\ne0\) makes it vanish. It is therefore squarefree over \(\mathbb Q\), whether irreducible or split. The [actual rational Hartley–Kawauchi double theorem, §2](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md#2-the-actual-alternating-torsion-pairing-and-its-elementary-divisors) gives even multiplicity of each primary elementary divisor of the actual rational Alexander module. Since each irreducible factor of \(Q_a\) occurs exactly twice in its order, these are exactly two elementary divisors of exponent one at each factor, not one of exponent two. Consequently \(Q_a(t)\) annihilates \(A\otimes\mathbb Q\), which has dimension four over \(\mathbb Q\).

The actual abelian group \(A\) is torsionfree over \(\mathbb Z\). Indeed the square integral Laurent presentation gives a short exact sequence of free abelian groups onto \(A\): its square map is injective by the nonzero determinant in the Laurent domain. Tensor this sequence over \(\mathbb Z\) with \(\mathbb F_\ell\) for every prime \(\ell\). The reduced square Laurent matrix remains injective, since its determinant is nonzero (its value at \(t=1\) is a unit modulo \(\ell\)). Thus
\(\operatorname{Tor}^{\mathbb Z}_1(A,\mathbb F_\ell)=0\) for every prime, equivalently \(A\) has no prime torsion and hence no integer torsion. It follows that \(A\hookrightarrow A\otimes\mathbb Q\) and the actual \(Q_a(t)\) itself annihilates \(A\).

The genuine relation \(a(t-1)^2=-t\) on \(A\) makes multiplication by the integer \(a\) invertible, with inverse the operator \(-t^{-1}(t-1)^2\). This extends the actual \(\mathbb Z\)-module structure uniquely to \(R=\mathbb Z[1/a]\), also for negative \(a\). Moreover \(t-1\) acts invertibly, since its square is a unit. Dividing \(Q_a(t)=0\) by \(at\) gives the true scalar operator
\[
                   t+t^{-1}=s_0
\]
on \(A\). In particular \(t^2=s_0 t-1\), \(t^{-1}=s_0-t\), so all Laurent translates of a finite actual set of Alexander generators lie in the \(R\)-span of those generators and their first \(t\)-translates. Thus \(A\) is a finitely generated torsionfree module over the PID \(R\), of rank four by its rational dimension. It is free of that rank. This does not assert a free \(\mathbb Z\)-lattice when \(|a|>1\).

## 2. True double-cap invariant factors and every actual covering degree

Use the true Wang/meridian formula
\[
                     H_1(W_m;\mathbb Z)=A/(t^m-1)A
\]
from the genuine ordinary cyclic exterior cover and the real meridional cap, as in [the actual integral resonance pairing proof](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). The operator \(h=t+1\) is invertible over \(\mathbb Q\) because \(Q_a(-1)\ne0\). Its cokernel over \(R\) is \(H_1(W_2;\mathbb Z)\), since \(t-1\) is invertible on \(A\). This group is finite of order \((1-4a)^2\), either by substituting \(t=-1\) in the actual integral Seifert presentation or by the determinant calculation in the actual genus-two register. Every prime dividing it is prime to \(a\). Its genuine linking transform using \(U\) is perfect alternating by the actual integral resonance pairing theorem (or the odd determinant split), so it is a double of one finite abelian group. The \(R\)-presentation by the actual injective operator \(h\) on \(R^4\) proves that at most four generators occur at each prime, hence its homology half has at most two generators. In its unique invariant factor form the half is \(\mathbb Z/u\oplus\mathbb Z/v\), with \(u\mid v\) and \(uv=|1-4a|\). Since these factors are prime to \(a\), the Smith form of \(h\) over the PID \(R\) may be taken to be
\[
                        \operatorname{diag}(u,u,v,v).
\]
This uses the exact paired integral determinant linking result, not merely even ranks over prime fields.

The polynomials \(P_m\) are well defined since symmetric integral Laurent expressions in \(t\) are polynomials over \(\mathbb Z\) in \(s=t+t^{-1}\); the recurrence \(t^{j+1}+t^{-j-1}=s(t^j+t^{-j})-(t^{j-1}+t^{-j+1})\) gives their asserted degrees and monicity (with initial constants explicitly one). Actual Laurent multiplication satisfies the exact identities
\[
 t^m-1=
 \begin{cases}
  t^k(t-1)P_{2k+1}(s),&m=2k+1,\\
  t^k(t-t^{-1})P_{2k}(s),&m=2k .
 \end{cases}
\]
Since \(s=s_0\) on \(A\), the last factor is the scalar \(P_m(s_0)\). Clearing its actual denominator \(a^{\deg P_m}\), a unit of \(R\), gives the integer \(b_m\). For each prime dividing \(|a|>1\), monicity shows
\[
 b_m\equiv (2a-1)^{\deg P_m}\not\equiv0
 \quad\bmod\ell;
\]
the degree-zero case is \(b_m=1\). Hence \(\gcd(a,b_m)=1\) whenever \(|a|>1\); the same coprimality is automatic for \(a=\pm1\). Negative \(a\) does not change the argument or the absolute invariant factors.

For odd \(m\) the other factors \(t^k\) and \(t-1\) are units, so the true quotient is \(R^4/b_m R^4\). For even \(m\), the factor \(t-t^{-1}=t^{-1}(t-1)h\) is \(h\) times a unit, so it is the cokernel of \(b_m h\), whose \(R\)-Smith form is obtained by multiplying all four entries of the preceding form by \(b_m\). For a nonzero integer \(c\) prime to \(a\), \(R/(c)\cong\mathbb Z/|c|\) by the natural map, since every inverted prime is already a unit modulo \(c\). This proves the displayed entire integral group for \(b_m\ne0\), at the ramified determinant primes as well as every other prime, including two. No choice of a different meridional mark or arbitrary finite group of the same order is involved.

## 3. Exact resonance and the actual \(a=1\) periodic register

If \(b_m=0\), monicity and the preceding coprimality already force \(|a|=1\). A root \(\xi\) of \(Q_a\) is neither \(1\) nor \(-1\). The exact \(P_m\) identity then gives \(\xi^m=1\). In fact \(\xi+\xi^{-1}=2-1/a\), so for \(a=-1\) this equals \(3\), impossible for a root of unity. For \(a=1\) it equals \(1\), making the true two roots the primitive sixth roots of unity. Conversely, in that row \(P_m(1)=0\) precisely when \(6\mid m\), by the same identity and absence of \(\xi=\pm1\). Here \(R=\mathbb Z\), so \(A\cong\mathbb Z^4\); the actual operator \(t^m-1\) is zero and the branched homology is exactly \(\mathbb Z^4\), with no torsion. No zero can occur for odd \(m\).

For completeness \(a=1\) forces \(uv=3\) and \(u\mid v\), so \(u=1,v=3\). Evaluating the exact Laurent identities on a primitive sixth root of unity gives \(|b_m|=1\) for \(m\equiv1,2,4,5\pmod6\), \(|b_m|=2\) for \(m\equiv3\pmod6\), and \(b_m=0\) for \(m\equiv0\pmod6\) (the magnitudes of \(\xi-1,\xi-\xi^{-1}\) are \(1,\sqrt3\)). Thus the actual \(a=1\) branch groups have the complete period-six register
\[
\begin{array}{c|c}
m\bmod6&H_1(W_m;\mathbb Z)\\\hline
1,5&0\\
2,4&(\mathbb Z/3)^2\\
3&(\mathbb Z/2)^4\\
0&\mathbb Z^4.
\end{array}
\]
All claims are about a supplied actual knot and its genuine symmetry. They do not supply an occurrence of any polynomial or any double-cap invariant factor row and do not recognize the ambient homology sphere. \(\square\)
