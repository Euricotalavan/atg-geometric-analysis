# Actual honest degree-three double-slope matches with a repeated semisimple sleeve have two marked forms

Keep the genuine supplied three-product switched chart and its actual common double-slope group \(\Omega\). In a nontrivial **honest** \(\Omega\to\operatorname{SL}_3(\mathbb C)\) representation, the actual sleeve cannot be scalar. If its value \(A\) is semisimple with one repeated eigenvalue, the actual \(B=\rho(b_-)\) and true outside longitude \(K=\rho(\kappa)\) have precisely the following two possible types **as necessary normal forms**:
* if \(B\) commutes with \(A\), the actual sleeve is an involution: up to a common basis change \(A=\operatorname{diag}(-1,-1,1)\), \(B=\operatorname{diag}(u,-u,u)\) with \(u^3=-1\), and \(K=A\);
* if \(B\) does not commute with \(A\), it becomes the genuine cyclic permutation of three lines in a common basis in which \(A\) is diagonal, and \(K=A^{q(\tau+1)}\).

The actual spanning-path value lies in the indicated honest centralizer cosets below. These are constraints on the actual group and real marks, not examples of points satisfying the remaining marked words. Together with the [regular semisimple theorem](poincare-r03-actual-honest-degree-three-double-slope-matches-with-a-regular-semisimple-sleeve-have-three-marked-weyl-forms.md), they cover the semisimple sleeve in the honest sector, hence every honest compact \(\operatorname{SU}(3)\) input. Nonlifting projective actions and nonsemisimple sleeves are separate.

## 1. The same actual word constraints: scalar and commuting cases

Use the genuine signs \(q=\pm1,\tau\in\{1,3\}, e=q(\tau-2)=\pm1\) and the same actual based \(X=\rho(x)\) of the [signed two-port elimination](poincare-r03-the-actual-common-double-slope-quotient-eliminates-both-inside-return-and-sleeve-in-the-two-old-book-generators.md) and the [true outside annular identity and generation](poincare-r03-every-nontrivial-honest-original-match-in-the-actual-three-product-branch-has-nonabelian-inside-and-a-perfect-outside-image.md#2-the-actual-band-co-core-closures-are-an-annular-conjugacy-pair). As in the regular theorem,
\[
              V=B^{-1}AB,\quad W=BAB^{-1},\quad [A,V]=I,\quad
              K=A^{q\tau}W^{-q}V^{-q},\quad
                          XBX^{-1}=BK^{-1},
\]
and \(A,B,X\) generate the represented image, a perfect group. The commutation with \(W\) also follows by conjugating \([A,V]=I\) by \(B\). All equalities in this note are **honest**. In particular equality of traces and inverse traces in the true annular relation holds without choosing signs.

If \(A=\alpha I\), then \(K=\alpha^e I\), with \(\alpha^3=1\). For \(\alpha=1\) the generated image is abelian. For \(\alpha\ne1\), the conjugacy of \(B\) to \(\alpha^{-e}B\) makes its spectrum a full orbit of size three under multiplication by this primitive cube root; hence \(B\) is regular semisimple. The actual \(X\) permutes the three \(B\)-eigenlines, and \(A\) is scalar, so the whole image is monomial and solvable. Perfectness excludes either scalar case in a nontrivial image.

Now let \(A|_U=\alpha I\) on its two-dimensional eigenspace \(U\) and \(A|_L=\beta=\alpha^{-2}\ne\alpha\) on its one-dimensional eigenspace \(L\). Suppose \(B\) commutes with \(A\). Then \(B\) preserves \(U,L\) and \(K=A^e\). Write \(s=\alpha^{-e}\) and \(t=\beta^{-e}=s^{-2}\), so \(s\ne t\), and \(BK^{-1}\) scales the \(U,L\) blocks of \(B\) by \(s,t\) respectively. If \(B\) has a size-two Jordan block it is in \(U\); it is the unique size-two block, with eigenvalue \(u\ne0\). The same block in \(BK^{-1}\) has eigenvalue \(su\), so conjugacy forces \(s=1\) and then \(\alpha=\beta=1\), impossible. Thus \(B\) is semisimple. If \(B\) has three distinct eigenvalues, its two bases of eigenlines for \(B\) and \(BK^{-1}\) are the same since the two matrices are diagonal in a common frame. Hence \(X\) is monomial in that frame, and so are \(A,B\), again impossible for a nontrivial perfect image. If \(B\) is scalar the annulus condition gives \(K=I\), also impossible. If the repeated eigenspace of \(B\) is all of \(U\), preserving the two distinguished eigenvalue multiplicities would again force both scales to be \(1\).

Consequently \(B\) has its repetition across one line of \(U\) and \(L\). In the indicated ordering \(B=\operatorname{diag}(u,v,u)\), \(u\ne v\), and \(BK^{-1}=\operatorname{diag}(su,sv,tu)\). The first and second entries cannot be equal, and neither can the first and third, since \(s\ne t\). Its repetition must be in the second and third slots. Equality of the actual two spectra now gives \(su=v\) and \(sv=tu=u\), hence \(s^2=1\). The nontrivial alternative is \(s=-1\), giving \(\alpha=-1,\beta=1,v=-u\), and \(\det B=1\) gives \(u^3=-1\). This is the stated involution form, with \(K=A\). An honest conjugator \(X_0\) is the permutation of the first two axes multiplied by \(-I\); the exact annular \(X\)-set is \(X_0 C_{\operatorname{SL}_3}(B)\), with the full \(2+1\) repeated-eigenvalue centralizer of this \(B\).

## 2. The noncommuting case forces the marked cyclic permutation

Write \(P_0\) for the rank-one projection onto \(L\) along \(U\), so \(A=\alpha(I+(\beta/\alpha-1)P_0)\). Similarly the true \(V,W\) use \(P_-=B^{-1}P_0B,\ P_+=BP_0B^{-1}\). Both commute with \(P_0\). In the case under consideration neither equals it, so \(P_0P_\pm=P_\pm P_0=0\): commuting rank-one idempotents with nonzero product have the same image and must agree. Thus \(P_\pm\) are rank-one projections in \(U\), each zero on \(L\), and no assumption that their images are initially different or orthogonal to each other is made. Set \(T_\pm=I_U+(\beta/\alpha-1)P_\pm|_U\). The true ordered slope word gives
\[
 K|_U=\alpha^e T_+^{-q}T_-^{-q},
 \qquad K^{-1}|_U=\alpha^{-e} T_-^q T_+^q .
\]
Let \(J\) and \(\widetilde J\) be the \(U\)-to-\(U\) compressions of \(B\) and \(B^{-1}\). The \(L\)-diagonal blocks of both \(B,B^{-1}\) vanish since \(B(L)=\operatorname{im}P_+\subset U\) and \(B^{-1}(L)=\operatorname{im}P_-\subset U\). Moreover \(J P_-=0,\ P_+ J=0\): the first exceptional line is carried by \(B\) to \(L\), and \(B(U)\) lies in \(\ker P_+\). Reversing \(B\) gives \(\widetilde J P_+=0,\ P_-\widetilde J=0\). It follows immediately by cyclicity of ordinary trace that
\[
 \operatorname{tr}(BK^{-1})=\alpha^{-e}\operatorname{tr}(B),
 \qquad
 \operatorname{tr}(K B^{-1})=\alpha^e\operatorname{tr}(B^{-1}).
\]
For example the first \(U\)-trace is \(\alpha^{-e}\operatorname{tr}(J T_-^q T_+^q)=\alpha^{-e}\operatorname{tr}(J)\), using \(J T_-^q=J\) and \(T_+^q J=J\). The second follows using the two reversed vanishing equations with the order in \(K|_U\). Since \(\alpha\ne1\) and \(e=\pm1\), the genuine annular conjugacy forces \(\operatorname{tr}(B)=\operatorname{tr}(B^{-1})=0\).

Choose the actual common basis of \(U,L\) starting with \(\operatorname{im}P_-\), then \(\ker(P_-|_U)\), then \(L\). Because \(B\) carries the first line to \(L\) and \(L\) into \(U\), in these coordinates
\[
             B=\begin{pmatrix}0&b_1&b_2\\0&b_3&b_4\\b_5&0&0\end{pmatrix},
                                  \qquad b_5\ne0.
\]
The trace identities give \(b_3=0\) and \(-b_2b_5=0\), the latter by summing the principal size-two minors of this determinant-one matrix. Thus \(b_2=0\), and precisely a weighted three-cycle remains. Its weights have product \(1\) by determinant one and can be rescaled to the literal cyclic permutation by a diagonal gauge preserving \(A\). Its eigenvalues are the distinct cube roots of unity. In the genuine \(A,V,W\) reads, cyclic traversal of all three lines gives \(AVW=I\), and hence \(K=A^{q(\tau+1)}\) exactly. As in the regular three-cycle form, take a true diagonal conjugator \(X_0\) with ratios \(c_{\sigma(j)}/c_j=K_j^{-1}\), consistent since \(\det K=1\); a common scale makes it determinant one. Its honest centralizer coset gives all annular solutions. Nothing here required \(U\) to have an orthogonal structure; in a compact input the same matrix reasoning can be performed with the usual unitary eigenframe.

Finally the other genuine words are still those of the actual outside HNN and exact old port register. They can be checked by the [same true four-port word recovery](poincare-r03-the-actual-nonlifting-degree-three-double-slope-register-has-four-scalar-variables-and-no-centralizer-exception.md#2-insert-the-actual-old-words-exact-remaining-equations-and-uniqueness), not by freely assigning \(X\) in a centralizer. The two marked types solve only the indicated necessary matrix restrictions until those actual old conditions are satisfied.