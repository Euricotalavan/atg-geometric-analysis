# The actual upper Whitehead cap core is a marked winding-zero satellite with an exact Alexander module

Supply the [actual native derivative cap comparison](poincare-r03-the-actual-whitehead-derivative-pieces-are-the-native-alpha-j-caps-with-the-upper-port-retained.md) and its genuine Whitehead \(C\)-piece, with
\[
        M[a]=C\cup_{T_k}D,\qquad D=B'(\alpha_j),\qquad
        Y=M[a](\eta)=D(\alpha_k),\qquad H_1(Y;\mathbb Z)=0 .
\]
Write \(U=\alpha_k\) for an oriented actual lower meridian of the attached companion cap, and \(f\) for the true lower companion from the marked Whitehead model. In the actual \(H_1(D)=\mathbb Z[U]\) write \([f]_D=k[U]\). Write \(U=a_\ell^{\epsilon}\), \(\epsilon=\pm1\), on the actual lower torus, where \(a_\ell\) is the lower longitude given by the marked Whitehead word. Use \(\psi\) for the meridional character of the actual **upper cap core in \(Y\)**, with \(\psi(\eta)=1\); it is not the derivative ambient character.

The actual upper \(\eta\)-cap core is a genuine Whitehead winding-zero pattern on the actual \(U\)-cap core in \(Y\), with specified longitude change \(f=(f-kU)+kU\) on the companion boundary. Its genuine knot exterior \(M[a]\) has
\[
 \ker\{H_1(T_C)\to H_1(M[a])\}=\mathbb Z[\gamma],\qquad
 H_1(\widetilde{M[a]}_\psi;\mathbb Z)
       \cong\Lambda/\bigl(1+\epsilon k(t+t^{-1}-2)\bigr),\quad
                   \Lambda=\mathbb Z[t,t^{-1}] .
\]
Thus its ordinary symmetric Alexander polynomial in this normalization is \(1+\epsilon k(t+t^{-1}-2)\). This is a knot and companion in the supplied actual \(Y\), which is **not** being identified with a known sphere.

## 1. The exact satellite and both true homology kernels

The genuine \(U\)-filling gives \(Y\), so it quotients \(H_1(D)\) by the actual \(U\) to zero. First Betti number of this connected one-torus-boundary \(D\) is at least one by oriented duality, hence its group \(H_1(D)\) is precisely infinite cyclic on \(U\). Since \((f,U)\) is an actual torus basis, the primitive lower homology kernel on \(D\) is exactly \(f-kU\). It is the intrinsic preferred companion longitude for the actual \(U\)-cap core in \(Y\).

In the [relative Whitehead identification](poincare-r03-the-actual-distinct-gap-four-return-piece-is-a-peripherally-marked-whitehead-link-exterior.md), filling the genuine upper meridian \(\eta\) restores the actual Whitehead component's standard tube. Its core inside the real remaining solid torus \(C(\eta)\) is precisely the ordinary Whitehead pattern, not a model inferred from a group isomorphism. This solid torus has actual meridian \(U\) and the true \(f\)-longitude; the pattern winds zero in it because the two actual components of the Whitehead link have linking zero. Gluing it to the actual \(D\) puts the very same pattern into the actual \(U\)-cap solid torus of \(Y\), with the displayed longitude change relative to \(D\). This retains the genuine upper cap core and its framing ambiguity precisely in the indicated lower companion coordinate.

Ordinary Mayer–Vietoris in \(M[a]\) kills \([U]_D\), since it is zero on the \(C\)-side, and then kills the lower \([f]_C\) by matching it to \(k[U]_D\). The actual upper \(\eta\) therefore freely generates its \(H_1=\mathbb Z\). The actual \(\gamma\) already vanishes in \(H_1(C)\), so it is the true primitive upper homological longitude in \(M[a]\). In particular the coefficient called \(s\) in the [signed two-level surgery calculation](poincare-r03-the-two-actual-whitehead-level-meridians-have-a-signed-surgery-matrix-and-a-true-sphere-splitting.md) is zero for this actual native model, so its \(1-ms\) is \(+1\). Here \(k\) is unrelated to the integer \(m\) from the other bank.

## 2. Read the actual lower slopes in the meridional cover

The [actual marked \(C\)-presentation](poincare-r03-the-actual-distinct-gap-balanced-four-return-ribbon-has-exactly-marked-two-torus-words-and-a-cyclic-module.md) is \(\langle f,q\mid[f,a_\ell]\rangle\), with \(q\) conjugate to \(\eta\) and
\[
                  a_\ell=q f^{-1}q^{-1}f q^{-1}f^{-1}q f .
\]
For the upper meridional character, \(q\) has degree one and \(f\) degree zero. In the real cyclic homology calculation for this presentation, the edge cycles are exactly the free \(\Lambda[\widetilde f]\): the \(q\)-edge has boundary \(t-1\). The genuine attaching relator has zero lifted chain because it is the commutator of two degree-zero words; the lifts of each word and its inverse cancel at the same heights. Thus this is the actual \(H_1\) of the \(C\)-cover. For the indicated based lower word \(a_\ell\), the four \(f\)-coefficients in prefix heights are \(-t,+1,-t^{-1},+1\). Hence at the **same real lower lift**
\[
                  [\widetilde U]
                    =\epsilon(2-t-t^{-1})[\widetilde f].
\]
Reversing this lower rim reverses precisely the indicated sign, rather than changing the deck coordinate.

On \(D\) the actual character \(\psi\) is zero, by the preceding integral calculation. Its lifted pieces are separate copies attached at the actual lifts of \(T_k\) to the one connected \(C\)-cover. In actual Mayer–Vietoris their first homologies contribute a free \(\Lambda\) on the respective real \(U\)-generators. The incidence map on \(H_0\) is injective because each such copy is an attached leaf. Matching the two real torus generators gives exactly
\[
             \widetilde f=k[U]_D,\qquad
             [U]_D=\epsilon(2-t-t^{-1})\widetilde f .
\]
These are based at the same chosen lifted lower torus; every other relation is its deck translate. Eliminating the \(D\)-generator gives the displayed single Laurent relation, and its symmetric representative already has value \(1\) at \(t=1\). No assertion about a known-sphere surgery on the companion, or about the Alexander module for a different ambient character, follows.