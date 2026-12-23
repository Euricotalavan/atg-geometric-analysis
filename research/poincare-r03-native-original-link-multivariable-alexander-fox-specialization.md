# Exact two-variable Alexander polynomial for the original native two-core link

Use the genuine figure-eight six-hit branch, the genuine three-cusp manifold \(P=P_{BD}\), and \(R=P(\mu)\), the original native core link exterior. Let \(k=\epsilon q\ne0\) in \(\mu=\lambda+k\ell\). Orient the ambient linking conventions so the true \(\lambda=\beta'\beta^{-1}\) is the positive meridian for the oriented \(J=J_0\). Orient the two old cores by positive winding two for their respective halves. This fixes the convention for the signed page framing \(f\); an overall reversal of the ambient convention gives the corresponding sign changes, not a different relation.

Write \(\xi_B,\xi_D\) also for their actual abelian deck generators. Put \(z=\xi_D/\xi_B\), \(r=-f\), \(j=k+r\), and \(h=z^{2j}/\xi_B\) (the \(a\)-character on \(R\)). Let \(x_+,t_+\) be the real two upper-page words in the true lower basis \(x,t\) as in the [marked original compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md). Let \(C\) be the column homology matrix of \((x_+,t_+)\) in that basis, and define \((r,s)\) by
\[
       (C-I)^{\mathsf T}\binom{r}{s}=\binom{0}{1}.
\]
In the indicated convention its first entry really is \(r=-f\), as checked below. Define
\[
 {\cal D}(z)=
 \frac{z-1}{z^r-1}\left.\frac{\partial x_+}{\partial t}\right|_{x=z^r,\ t=z^s},
 \qquad S_e(z)=\frac{z^e-1}{z-1}\quad(e\in\mathbb Z).
\]
These are integral Laurent polynomials (in particular \(S_0=0\)); \({\cal D}(1)=1\). Then, up to one overall signed Laurent monomial,
\[
 \boxed{\displaystyle
   \Delta_R(h,z)\doteq (h-z)(h-1)S_k(z)
                           -h S_j(z){\cal D}(z). }\tag{1}
\]
The pair \(h,z\) is an actual integral basis of deck monomials: \(\xi_B=z^{2j}/h,\ \xi_D=z^{2j+1}/h\). There is no rational coefficient ambiguity. This formula is for the original **drilled** link, not for a closed-manifold Alexander polynomial or a recognition of \(M\).

## 1. Actual presentation and character normalization

On the unchanged Klein side of the true \(P_{BD}\), the drilled halves are the two \(T^2\times I\) factors joined on the actual sum disk. Call their old horizontal core longitudes \(u=u_1\) and \(u_2\), with the two actual tube meridians \(\xi_B,\xi_D\). On the horizontal \(T^\circ\) use the actual basis \(a,d,v\), where \(d=u_2^2\) in the undrilled group and \(v=v_A\). It is a free basis because in the actual Schreier basis \(a,b,c\) one has \(v=ba,\ d=bc\), so \(b=v a^{-1}, c=a v^{-1}d\). The known literal representatives give, **after drilling**,
\[
    a=u^2\xi_B^{p_B},\qquad d=u_2^2\xi_D^{p_D},
                     \qquad v=u_2u .
\]
Indeed the two half \(J\) paths closed in the true dividing disk are precisely the two \((2,p_i)\) curves in the product framings, so \(a,d\) read as the first two equations in their respective torus factors with the real divider stems. The lower \(A\) rim uses the \(D\) then \(B\) paths with their horizontal dividing-disk closures; neither such closure has a hidden meridional turn after drilling. This is the same based \(v=ba\) in the physical page chart. The exact linking formula is \([\ell]=p_B[\xi_B]+p_D[\xi_D]\) with \(p_D=-p_B\).

To fix the signs, in \(E\) the lower based contour gives \(x=\lambda u\) after abelianization: insert the old lower \(\beta\) between \(\beta'\) and \(\gamma_B^{-1}\). The image of the lower page group in \(H_1(E)\) is zero, because \(H_1(N)\to H_1(E)\) kills the actual longitude \(J\), so factors through \(H_1(X=N[J])\), and \(x,t\) lie in its genuine fibre. Thus \([u]=-[\lambda]\) there. Since \(\lambda\) is chosen positive, that coefficient is \(\operatorname{lk}_Y(J,k_B)=p_B\), the first identity of the true linking calculation. Hence \(p_B=-1,p_D=1\), and the actual \(\ell\)-character is \(z=\xi_D/\xi_B\). In \(H_1(P)\) the true lower \(u\) contour also has coefficients \(f,-f\) on the two core meridians, since it is the old \(B\)-core product pushoff in the actual \(Y\), with mutual linking \(-f\). Consequently \(x=z^{-f}\) after applying the actual abelian character of \(P\). The HNN relation and the equation \(J=a t_+a^{-1}t^{-1}\) now give \(x_+=x,\ t_+=zt\) in the abelianization. The matrix \(C\) is conjugate to the true trace-three monodromy or its inverse, so \(\det(C-I)=-1\) and these equations determine the monomials \(x=z^r,t=z^s\) as stated, with \(\gcd(r,s)=1\). In particular \(r=-f\ne0\). The remaining independent deck variables may be taken as the actual \(U\) (character of \(u\)), \(\xi_B,\xi_D\), since \(u\) has coefficient \(-1\) on the old meridian.

Amalgamate the true \(N\) group and the two-torus free product along this actual \(T^\circ\), eliminating \(a,u_2\) as named generators by
\[
              A=u^2\xi_B^{-1},\qquad u_2=v u^{-1},
             \qquad v=t x^{-1}t^{-1}x .
\]
Here \(A\) denotes the word for \(a\), not the old physical boundary cuff. The resulting five generators \(x,t,u,\xi_B,\xi_D\) have four relators, written as equations:
\[
  A x_+ A^{-1}=x,\qquad
  t_+ A^{-1}t^{-1}=u_2^2\xi_D,\qquad
  [u,\xi_B]=1,\qquad [u_2,\xi_D]=1. \tag{2}
\]
The second equation is precisely \(J=ad\) after cancelling the common left \(a\). This uses the true graph-of-spaces and the actual geometric placements of \(a,d,v\), not an extension of a free group by a guessed centralizer.

## 2. Fox cofactor in the full abelian variables

Over \(\mathbb Z[U^{\pm1},\xi_B^{\pm1},\xi_D^{\pm1}]\) put \(X_0=z^r,T_0=z^s\) and \(h=U^2/\xi_B\). Differentiate (2) using left Fox derivations, evaluated at these characters. Let \(F\) be the \(2\)-by-\(2\) row matrix of the derivatives of \(x_+,t_+\) with respect to \(x,t\), and let
\[
     \zeta=Dv=X_0^{-1}(1-T_0,\ X_0-1)
\]
as a row on the two page columns. The actual based return preserves \(v\). Its Fox identity is \(\zeta' F=\zeta\), where \(\zeta'\) is the same expression with \((X_0,zT_0)\). Also, by the standard Fox boundary identity, \(F c=c'\) for \(c=(X_0-1,T_0-1)^{\mathsf T}\) and \(c'=(X_0-1,zT_0-1)^{\mathsf T}\). These give \(\det F=1\): the row \(\zeta'\) is \(X_0^{-1}\) times the two-dimensional signed covector of \(c'\), so \(\zeta' F=(\det F)\zeta\), and \(r\ne0\). They also give
\[
        zF_{11}+F_{22}=z+1+(z-1)\frac{F_{12}}{X_0-1}.
\]
For integrality, the first row of \(Fc=c'\) gives \((X_0-1)\mid F_{12}(T_0-1)\). Since the two Laurent cyclotomic factors have gcd \(z-1\) for coprime \(r,s\) (up to unit), \({\cal D}(z)=(z-1)F_{12}/(X_0-1)\) is integral Laurent. This remains true when either exponent is negative, and \(r=\pm1\) only makes the divided factor a unit. In the orientation with \(z\) as chosen, \(F_{12}(1)=C_{21}=r\) by Cramer's rule and \(\det(C-I)=-1\). Hence \({\cal D}(1)=1\).

Delete the \(\xi_D\) column of the presentation Fox matrix, and work first in the universal fraction field so \(U-1\) and \(\xi_D-1\) are invertible. The last two rows of (2) give the eliminations
\[
      du=U\zeta,\qquad
      d\xi_B=\frac{(\xi_B-1)U}{U-1}\zeta .
\]
Their two pivot factors, up to a Laurent unit, are \(U-1\) and \(\xi_D-1\). In the resulting two page columns one has \(D(u_2)=0\) and \(DA=K\zeta\), with the exact coefficient
\[
 K=(1+U)U-h\frac{(\xi_B-1)U}{U-1}
                 =\frac{U(h-1)}{U-1}.
\]
With the second relator row multiplied by the allowed Laurent unit \(h\), the two remaining rows form
\[
        B_0+K\binom{1-X_0}{-zT_0}\zeta,
                  \qquad B_0=hF-\operatorname{diag}(1,z).
\]
Indeed the second differentiated left side is \(D(t_+)-(zT_0/h)DA-(z/h)Dt\), and its right side vanishes after the eliminations and the deleted column. The rank-one determinant correction is
\[
  \zeta\operatorname{adj}(B_0)\binom{1-X_0}{-zT_0}
   =X_0^{-1}\det\!\left(B_0 c,\binom{1-X_0}{-zT_0}\right)
   =X_0^{-1}(X_0-1)(z-h).
\]
Using the trace identity for \(F\) above gives
\[
 (U-1)\det\!\left(B_0+K\binom{1-X_0}{-zT_0}\zeta\right)
       =(h-z)(h-1)(U/X_0-1)-h(U-1){\cal D}(z). \tag{3}
\]
This expression is integral without either pivot denominator. For a deficiency-one group presentation the gcd of the maximal Fox minors is the multivariable Alexander polynomial. Here each signed minor is proportional to its deleted generator's character minus one by the Fox boundary equality, and these five factors have gcd one because \(H_1(P)\) has rank three. Thus dividing the chosen cofactor by \(\xi_D-1\) gives that polynomial up to exactly a signed Laurent monomial. Equivalently this is the ordinary abelian Reidemeister torsion; no presentation-dependent scalar remains. Equation (3) is that full three-variable polynomial, with \(h=U^2/\xi_B\).

## 3. True surgery specialization and one-variable comparison

The actual adjacent relation \(\mu=\lambda+k\ell\) sets \(\lambda=z^{-k}\), so \(U=X_0 z^k=z^j\). The true new filling solid torus has core character \(z\) or \(z^{-1}\), a nontrivial monomial because \(\ell\) meets \(\mu\) once and its image in the remaining two-meridian lattice is \(z\). Hence the [actual abelian filling formula, Turaev Lemmas 5.1 and 7.3.3](https://arxiv.org/pdf/math/0101108#page=19) divides the specialized polynomial (3) by \(z-1\) up to a Laurent unit. Equivalently the boundary torus with character \((1,z)\) has torsion one and the attached solid torus has torsion \((z-1)^{-1}\). This yields (1). In particular the universal elimination divided by \(U-1\) only before substitution, after which (3) is a polynomial identity; the case \(j=0\) needs no division by the specialized \(U-1=0\). The leading and final \(h\) coefficients of (1) are \(S_k(z)\) and \(zS_k(z)\), both nonzero, so the specialized torsion is nonzero in every case covered. Negative \(k\) has the literal Laurent value \(S_k=-z^k S_{-k}\).

At \(\xi_B=\xi_D\) one has \(z=1\), \(h=\xi_B^{-1}\), and \(S_e(1)=e\). Thus
\[
                      \Delta_R(h,1)\doteq k h^2-(3k-f)h+k.
\]
The true connected twice-punctured torus dual sends both oriented meridians to the same primitive class, up to a deck reversal. Its one-variable Alexander order recovers the factor \((h-1)\) relating rank-one torsion to polynomial, and this agrees, coefficient for coefficient after the harmless overall sign \(k/|k|=\epsilon\), with the [independent integral cut-and-cap cubic](poincare-r03-original-native-two-core-link-integral-alexander-cubic.md). The multivariable \(h\)-width is also exactly two, consistent with the geometric marked norm-two surface. No arbitrary claim that the whole Alexander norm ball is the Thurston norm ball is used.

For an optional individual-knot consequence, if \(j=k-f\ne0\), its absolute value is the true mutual linking in \(M\). The same Turaev formula on refilling the other tube by its true original meridian is the ordinary Torres specialization and divides by \(S_j\). Writing \(z=\xi_D\) for the \(D\)-knot and \(z=\xi_B^{-1}\) for the \(B\)-knot gives respectively
\[
 \begin{aligned}
 \Delta_{k_D}(z)&\doteq (z^{2j}-z)(z^j+1)(z^k-1)-z^{2j}{\cal D}(z),\\
 \Delta_{k_B}(z^{-1})&\doteq z(z^{2j+1}-1)(z^j+1)(z^k-1)-z^{2j+1}{\cal D}(z).
 \end{aligned}
\]
These follow by setting \(\xi_B=1\) or \(\xi_D=1\) in (1) and using \(z^{2j}-1=(z-1)S_j(z)(z^j+1)\). If \(j=0\) the two single-variable *specializations of the link polynomial* vanish; no individual knot polynomial is inferred by division by zero.
