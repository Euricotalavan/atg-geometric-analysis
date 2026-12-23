# Hyperbolicity of a genuine old-first N2 mother gives an effective fixed-winding roster

Use a **genuine** marked five-torus-boundary mother from the [actual both-onto reference-core drill](poincare-r03-native-N2-both-onto-reference-core-drills-give-a-finite-marked-five-cusp-family.md), §§1–2. Fix one of its actual old \(\lambda\) markings and one signed winding \(w\) with \(|w|=q\ge2\), so the old meridian is literally \(\mu=\lambda+w\ell\) after orienting its coefficient of \(\lambda\) to be one. Fill just that actual cusp with \(\mu\). **Assume** that the interior of the resulting compact four-torus-boundary manifold is complete finite-volume hyperbolic. Then the remaining genuine nonunit, two-nonzero-turn cases \(|x+y|\ge3\) in this marked chart with a trivial original group lie in a finite arithmetic list effectively obtained from any certified simultaneous horotorus metric on that actual four-cusp manifold. This does not certify the old-first hyperbolicity, assert it across all templates or slopes, or realize a single listed row.

## 1. One of the four actual slopes must be short

The named four slope families in this very old-first manifold, in the respective marked peripheral lattices of the actual drill, are
\[
                p\,a+b,\qquad a+t\,b,\qquad
                m_A+x l_A,\qquad m_B+y l_B .
\]
The two appearances of \(a,b\) use their own transported tori, and \(l_A,l_B\) are the true carried phase parallels, not assumed to be null longitudes. Filling the four independently marked tori recovers the same original \(\mu\)-fill, since the named attachments commute. Choose one simultaneous embedded horoball neighborhood, with its four disjoint horotori, in the assumed complete finite-volume metric. [Lackenby, *Word hyperbolic Dehn surgery*, §3 Theorem 3.1, arXiv v2 physical p.12](https://arxiv.org/pdf/math/9808120#page=12) applies to simultaneous fillings of **all** the boundary components of an orientable compact hyperbolic interior when every slope has length strictly greater than six on that **one** horoball neighborhood, and concludes the filled group is infinite. We use this last conclusion directly; neither individual maximal cusp lengths on four unrelated neighborhoods nor recognition of a closed sphere is needed.

If the original group is trivial, at least one of the four slopes therefore has length at most six. On its own fixed Euclidean horotorus a family \(v_0+k v_1\) satisfies \( |k|\,\|v_1\|\le6+\|v_0\|\) whenever it is short, by the triangle inequality. Here \(v_1\ne0\) is its indicated lattice vector. This gives a directly enumerable finite list of the possible short values of at least one among \(p,t,x,y\). The remaining three variables are not bounded by the length test alone.

## 2. Each genuine short coordinate leaves only finitely many arithmetic rows

Keep the exact signed arithmetic of the [oriented Walker roster](poincare-r03-native-N2-nonunit-reference-walker-roster-is-explicit.md), §4, and the [signed divisor test](poincare-r03-native-N2-signed-divisors-finite-both-onto-and-total-zero-recognition.md), §§1–2. Here \(S=x+y,\ N=\eta S,\ \eta=\pm1,\ A_0=p+t-2\ne0\), \(D_0=pt-1\) is odd with \(|D_0|>1\), \(\epsilon=D_0-A_0N=\pm1\), and \(u=2w-r\) with \(r=\pm1\). The winding choice fixes \(w\) and hence leaves only two possibilities for \(u\), both nonzero. The phases are in the stated residual \(|N|\ge3\).

**A fixed cut-meridian coefficient.** If \(p\) is fixed, the determinant is equivalently
\[
                  (p-N)(t+p-2)=(p-1)^2+\epsilon .
\]
If the right side is nonzero, enumerate its signed divisors \(p-N\); both \(N\) and \(t\) follow. If it is zero, then \(\epsilon=-1\) and \(p=0\) or \(2\). The first gives the already removed unit case \(D_0=-1\). The second gives \((2-N)t=0\), so either \(N=2\) outside the residual or \(t=0\) and again \(D_0=-1\). There is consequently no infinite zero-factor family in this scope. Exchanging \(p,t\) gives the identical argument for \(t\) fixed.

**A fixed phase.** Suppose \(x\ne0\) is fixed; the case of \(y\) fixed is symmetric. Write \(\widehat u=\eta u\), so the exact Walker equation multiplied by \(\eta\) has left side
\[
                \widehat u(N-4xy)
                    =\widehat u[(1-4\eta x)N+4x^2],
             \qquad y=\eta N-x .
\]
For \(\epsilon=-1\), the exact right side after multiplication by \(12\) is \(N[12-A_0(N-2)]\). Reducing the resulting integer equation modulo the nonzero signed \(N\) gives \(N\mid48\widehat u x^2\). This is a finite signed-divisor list since \(\widehat u,x\) are nonzero. For \(\epsilon=+1\), direct substitution of \(D_0=A_0N+1\) in the exact Walker formula gives
\[
 A_0(N^2-2N-2)
  =8N+4-6\,\operatorname{sign}(A_0)
     -12\widehat u\big[(1-4\eta x)N+4x^2\big].
\]
In particular put \(C=8+12|u|\,|1-4\eta x|\) and \(B=10+48|u|x^2\). For \(|N|\ge5\), since \(|A_0|\ge1\), this implies
\[
                   \tfrac12|N|^2\le C|N|+B,
                   \qquad |N|\le C+\sqrt{C^2+2B}.
\]
The values \(3\le|N|<5\) can be checked directly. This is an effective finite bound for the two signs of \(A_0\) and \(N\). At any such fixed \(N\), the exact determinant identity \((p-N)(t-N)=(N-1)^2+\epsilon\) again gives a finite signed-divisor list, since its right side is nonzero for \(|N|\ge3\).

For any remaining fixed \(p,t,N\) use the genuine signed Walker integer and the product-discriminant check of the signed divisor test to recover the finitely many possible ordered pairs \(x,y\), keeping the prescribed old \(w\). Its zero-Walker case cannot occur in this nonzero-total, two-nonzero-turn scope, as proved in that test. Zero phase, unit, zero coefficient, and low-total recognition or restrictions belong to the previously handled charts, not to this finite-list assertion. A particular fixed \(q\) has only finitely many genuine marked templates, signs and old slope choices; if the required hyperbolicity is proved for **each relevant** old-first manifold, their individual finite lists may be united. No theorem here claims that hyperbolicity input, an absolute bound uniform in \(q\), or triviality for any surviving row.
