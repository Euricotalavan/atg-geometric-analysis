# The actual flat order-five parent has an exact two-variable Alexander parallelogram

In the actual \(H_1(V)\) coordinates \(Y=[y], T=[t]\), the maximal free abelian Alexander polynomial of the fixed marked hyperbolic parent \(V\) is, up to its usual sign and Laurent unit,
\[
\begin{split}
P(Y,T)={}&Y+1+2Y^{-1}+Y^{-2}+Y^{-3}-Y^{-6}\\
 &+T\bigl(-1+Y^{-3}+Y^{-4}+2Y^{-5}+Y^{-6}+Y^{-7}\bigr).
\end{split}
\]
Its Newton parallelogram gives the exact Alexander norm \(7|a|+|b-a|\), agreeing everywhere with the [separately proved actual Thurston norm](poincare-r03-the-actual-flat-order-five-parent-has-an-exact-thurston-diamond-with-all-four-faces-fibered.md). Nonetheless the two primitive wall covers have different literal cancellation behavior: at \((a,b)=(0,1)\) the cyclic-cover rational first Betti number is \(2\) and the mod-five first Betti number is infinite; at \((1,1)\) the rational first Betti number is \(6\), two less than the limiting fibre rank expression \(7|a|+|b-a|+1\). No fibration is inferred from a monic specialized polynomial.

## 1. Compute the full ideal on the original presentation

Use the [actual four-generator three-relator presentation](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md), with generators \(x,y,t,\mu\). The abelian images of \(x,\mu\) are \(X=Y^{-5}\), \(M=Y^5T^{-2}\). Order the three Fox rows as the signed HNN relator, the commutator \([x,\mu]\), and \(yt\,y^{-2}t\mu xy\). In the \(y,t\) columns, the first and third rows are exactly
\[
\begin{pmatrix}
 -(1+Y^{-2}+Y^{-3}+Y^{-4}+Y^{-6})&1-Y^{-5}\\
 (1+Y^{-1})(1-T)&Y+T/Y
\end{pmatrix}.
\]
The first row is the ordinary prefix sum of \(txt^{-1}(yxy^3xy)^{-1}\). In the third row the final \(y\) prefix is \(Y T Y^{-2} T M X=Y^{-1}\) and the two inverse \(y\)'s contribute \(-T-T/Y\). Thus the determinant is \(-P(Y,T)\). The commutator row at the true \(x,\mu\) columns is \((1-M,X-1)\) and elsewhere is zero. In particular the minor omitting \(\mu\) is \(\pm(1-M)P\).

All four signed three-minors, in the fraction field, form a multiple of \((X-1,Y-1,T-1,M-1)\): the Fox identity makes this vector orthogonal to all rows, which have rank three by the nonzero minor just computed. Comparing the \(\mu\) coordinate gives their common factor \(\pm P\), hence their ideal over the Laurent ring is \(P\,(Y-1,T-1)\). Here \(X-1,M-1\) already belong to that augmentation ideal. The Alexander polynomial, as gcd of the original Fox minors [in McMullen's definition, §2](https://people.math.harvard.edu/~ctm/papers/home/text/papers/alex/alex.pdf#page=5), is \(P\) because \(Y-1,T-1\) are relatively prime. The four actual Newton vertices are \((1,0),(-6,0),(0,1),(-7,1)\), a translate of the parallelogram spanned by \((7,0),(-1,1)\). Its width is the stated norm.

## 2. Specialize the whole ideal, including at the old walls

A primitive \(\phi=(a,b)\) sends \((Y,T)\) to \((s^a,s^b)\). Its cyclic-cover integral Laurent polynomial (up to units) is the gcd of the specialized Fox minors; over \(\mathbb Q[s^{\pm1}]\) it is \( (s-1)P(s^a,s^b)\), since the gcd of \(s^a-1,s^b-1\) is \(s-1\). This gcd is the order of the actual first homology module: equivalently, the signed minors are the primitive normal to the boundary map on one-chains times its order, with the primitive normal obtained by dividing that boundary vector by \(s-1\). Over this PID the rational first Betti number is its breadth. At \((0,1)\), \(P(1,s)=5(1+s)\). Thus the rational breadth is 2, while reduction mod five makes every three-minor zero. The first boundary map still has rank one over \(\mathbb F_5(s)\) because \(T=s\). Hence the first homology Alexander module over \(\mathbb F_5[s^{\pm1}]\) has positive free rank, and its ordinary \(\mathbb F_5\) vector space is infinite dimensional. At \((1,1)\) the two extremes cancel and
\[
      P(s,s)=(1+s^{-1})(1+s^{-1}+s^{-2}+s^{-3}+s^{-4}),
\]
giving total breadth \(6\) with \(s-1\). These cover computations refer to \(V\) itself, before filling either wall pair. Off the walls each supporting extreme of the parallelogram is a unique term, so the specialized breadth instead gives \(7|a|+|b-a|+1\), matching the free kernel rank from the independent groupoid calculation.
