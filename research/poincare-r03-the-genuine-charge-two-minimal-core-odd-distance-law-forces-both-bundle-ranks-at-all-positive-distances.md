# The genuine charge-two minimal core odd-distance law forces both bundle ranks at all positive distances

Supply the exact hypotheses of the [actual charge-two odd-distance filling law](poincare-r03-a-genuine-charge-two-minimal-core-with-irreducible-comparator-has-exact-odd-distance-filling-ranks.md), in particular \(X\) an actual irreducible boundary-injected torus exterior with \(H_1(X)=\mathbb Z\), the actual primitive degree-two slope \(f\) and its **irreducible closed comparator** \(L=X(f)\) with core \(J\) of knot-instanton rank two. Let \(g\ge1\) be the true preferred genus. Then for every actual primitive slope \(\xi\ne f\), with positive distance \(v=\Delta(\xi,f)\) and absolute degree \(n=|[\xi]|\), the framed dimension in **every bundle class** on \(X(\xi)\) is exactly
\[
                         \boxed{\max\{n,(2g-1)v\}} .
\]
In particular its true preferred zero filling has both bundle ranks \(2(2g-1)\). The actual meridional comparator \(X(f)\) has unmarked framed rank two by the rank-two core assumption. For its possible nonzero mod-two class this proof gives only
\[
                         2\le \dim I^\#(X(f),\omega)\le 4g-2.
\]
There is no equality claim for that second bundle at \(f\) except when \(g=1\). The hypotheses and all slopes concern this same marked actual exterior, not arbitrary knot or manifold recognition.

## 1. The bundle classes in a true Farey triangle

Use the genuine meridian/framing coordinates \(\xi=-u f+v\lambda_1\) of the odd-distance theorem, with \(v>0\), coprime \((u,v)\), \(p_1=2\) and \(q_1=\partial F\cdot\lambda_1\) odd. Put \(b=2g-1\) and
\[
                    F(u,v)=\max\{|2u-q_1v|,bv\}.
\]
For positive \(v\), this function is linear on each closed interval of rays \(k\le u/v\le k+1\), \(k\in\mathbb Z\): its only possible interior break rays are actually integral, namely \((q_1-b)/2\) and \((q_1+b)/2\). The function on an entire such closed interval is the restriction of one homogeneous linear functional in \((u,v)\), including its endpoints. It is therefore additive for two vectors in the same interval cone. For odd \(v\) the absolute degree is odd, so the actual fill has odd-order cyclic first homology and a unique mod-two bundle class. The cited odd-distance theorem gives its rank exactly \(F(u,v)\).

For an even-distance slope, whether its degree is nonzero or zero, the actual mod-two homology is \(C_2\), since the filling relation kills an even multiple in \(H_1(X)\). Moreover the genuine inclusion \(H_1(X;\mathbb F_2)\to H_1(X(\xi);\mathbb F_2)\) is onto: the complementary fill slope identifies the new solid-torus generator in the old exterior, leaving exactly the slope relation on the exterior group.

Suppose three actual slopes have pairwise absolute distance one, and exactly one of them has even degree (including possibly zero). Regard one of the genuine fillings as an ambient with its real attached core knot; the other two slopes are its integer zero and one surgeries for a choice of genuine framing, up to orienting the slopes/triangle and reversing the manifold orientation if needed. Indeed a pair of primitive distance-one slopes is a torus basis and the third is their signed sum. In the framed exact triangle [Baldwin--Sivek, *Framed instanton homology and concordance*, Theorem 2.4, physical p.11](https://arxiv.org/pdf/2004.08699#page=11), the multicurve \(\lambda\) can be any actual multicurve in the common core exterior \(X\). Its three bundle labels are \(\lambda,\lambda\cup\mu,\lambda\) on the actual three fills respectively, where \(\mu\) is the genuine meridian of the ambient core. On both odd-degree fills these labels have zero mod-two class regardless of \(\lambda\). On the even-degree one the label consists of the restriction of \(\lambda\) plus a fixed class (zero or the actual pushed-off \(\mu\)), and the surjection just proved allows its class to be chosen either zero or nonzero by changing \(\lambda\) in this same exterior. A true multicurve representing a generator, or the empty multicurve, suffices. Thus each specified bundle of the even-degree fill has an exact triangle with the two **unmarked** odd-degree ranks. Orientation duality preserves dimensions and the transported mod-two labels. In particular we may use both dimension inequalities in either chosen bundle on the even-degree fill. There is no assumption that a bundle chosen for one triangle is the same trace representative in a different triangle.

## 2. Exact parents and neighbors for every positive even distance

Take any primitive \((u,v)\) with even \(v\ge2\). Necessarily \(u\) is odd and \(u/v\) is not an integer. Write \(u=k v+r\), \(0<r<v\), with \(k=\lfloor u/v\rfloor\). Choose \(v_1\in\{1,\dots,v-1\}\) with \(r v_1\equiv1\pmod v\), put \(r_1=(r v_1-1)/v\), and put \(v_2=v-v_1,\ r_2=r-r_1\). Then
\[
     0\le r_1\le v_1,\quad 0\le r_2\le v_2,\quad
     r_1 v_2-r_2 v_1=-1.
\]
For the inequalities, \(r_1/v_1=r/v-1/(vv_1)\ge0\) and \(r_2/v_2=r/v+1/(vv_2)\le1\), using \(1\le r\le v-1\) and \(v_i\ge1\). Their signed determinant gives primitivity. Both \(v_1,v_2\) are odd because \(r\) is odd, \(v\) even, and \(r v_1\equiv1\). The vectors
\[
                    \alpha=(k v_1+r_1,v_1),\quad
                    \beta=(k v_2+r_2,v_2)
\]
are therefore actual odd-distance slope coordinates, lie in the same closed interval cone \([k,k+1]\), and sum to \((u,v)\), with absolute determinant one. This includes the case \(v=2\) (both denominators one) and parents on either possible break ray. Consequently \(F(\xi)=F(\alpha)+F(\beta)\). Their actual Farey triangle with \(\xi\), for either bundle label on \(\xi\) as in Section 1, gives
\[
                     \dim I^\#(X(\xi),\omega)\le F(\xi).
\]

For the reverse bound keep the actual odd-distance vector \(\alpha\). The vector \(\alpha+\xi\) is primitive by the same determinant-one relation, its positive distance \(v_1+v\) is odd, and its slope lies between \(\alpha\) and \(\xi\) in the same closed interval cone. It gives another real Farey triangle with \(\alpha,\xi\). On its two odd members the exact known ranks differ by \(F(\alpha+\xi)-F(\alpha)=F(\xi)\). Choosing the same desired class on the true even fill via the common exterior argument gives the opposite dimension inequality. This proves equality for both genuine bundle classes. The preferred zero slope is precisely the primitive degree-zero slope, which has distance two to the actual \(f\) of degree two because the actual boundary map is onto and the preferred kernel line is primitive. Substituting \(n=0,v=2\) therefore gives the two asserted equal zero ranks.

## 3. The comparator slope itself

The actual \(f\) has coordinates \((1,0)\) up to orientation. Its unmarked rank is two by Li--Ye Proposition 1.5 and the Euler lower bound, as in the charge-two theorem. For either bundle on that genuine fill, choose actual distance-one vectors \((U,1),(U+1,1)\) with \(U\) sufficiently large that \(2U-q_1>b\). They form a true Farey triangle with \(f\), their known unmarked ranks differ by two, and the same common-exterior bundle choice makes the lower bound two hold. For an upper bound let \(U=(q_1-1)/2\), an integer. The two distance-one vectors \((U,1),(U+1,1)\) then have degrees \(-1,+1\), both ranks \(b\) and difference vector \(f\). Their exact triangle with either genuine bundle on \(X(f)\) gives rank at most \(2b=4g-2\). These estimates give equality at that second bundle when \(g=1\), but not in general. The full positive-distance equality is independent of this remaining comparator-bundle uncertainty.