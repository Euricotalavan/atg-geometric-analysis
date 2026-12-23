# Three cyclic pentagon words force a named generator to die in the rank-two free target

Let \(a,b,c,d,e\) generate a free group of rank two. Suppose these very five elements, with their given labels, satisfy
\[
  a b c d e=1,\qquad a c e b d=1,\qquad a d b e c=1 .
\]
Then after a cyclic relabeling of \(a,b,c,d,e\), they satisfy
\[
                 c=1,\qquad d=b^{-1},\qquad e=a^{-1}.
\]
In particular exactly one of the original five elements is trivial. The generating hypothesis is for the genuine rank-two free target; no claim is made for tuples with cyclic image or about arbitrary larger targets with only an ambient rank-two homology span. This proof uses exact third-degree identities and then a free formal-series argument, not a bounded search on word lengths.

## 1. Exact third-degree identities give a zero in target abelianization

Choose an actual free basis of the target and use the formal expansion sending its generators to \(\exp X,\exp Y\) in the completed noncommutative rational series algebra. Its degree-one terms are the ordinary rational abelianization. The five abelianization vectors span dimension two (the elements generate), and their sum is zero. There is an adjacent independent pair in their cyclic order. With at most one zero vector, the nonzero adjacency graph is connected, and dependence at every adjacent pair would make all its vertices collinear. With exactly two zeros the three nonzero vectors sum to zero and span dimension two, so every pair among those three is independent; among any three vertices of a 5-cycle two are adjacent. With three or more zeros their sum already implies rank at most one. These are all cases.

Cyclically relabel so the adjacent independent pair is \(a,b\). This keeps the three equations, since each is the product along a cyclic step on five labels and changing its initial label cyclically conjugates that product. Change the degree-one variables by an invertible rational linear basis change so that \(\log a,\log b\) have degree-one vectors \((1,0),(0,1)\), and write the degree-one vectors of \(\log c,\log d\) as \((x,y),(z,w)\). The degree-two term in each logarithm is a rational multiple of \([X,Y]\). Indeed the series are group-like for the coproduct making \(X,Y\) primitive; their logarithms are primitive, so in degree two only the antisymmetric multiple occurs. Conjugating all five series by \(\exp(\ell)\) for one rational linear form \(\ell\) adds \([\ell,u]\) to the degree-two term of any series with degree-one term \(u\); by the independence of \(a,b\) that can make their degree-two terms both zero. This is a simultaneous formal conjugation preserving all equations, not an assumed automorphism of the free target. Write \(p/2,q/2\) for the resulting degree-two coefficients of \(c,d\).

Use the middle equation to eliminate the actual word \(e=c^{-1}a^{-1}d^{-1}b^{-1}\). The other two relators are now the literal balanced words
\[
 R_1=a b c d c^{-1}a^{-1}d^{-1}b^{-1},\qquad
 R_3=a d b c^{-1}a^{-1}d^{-1}b^{-1}c.
\]
Their unknown individual degree-three terms cancel in the total, because every letter has signed exponent zero. For clarity, the following exact calculation specifies all needed coefficients. For a prefix store \(A\), its two-vector of degree one; \(s\), twice its coefficient of \([X,Y]\); and \(T\), twelve times its two-vector of coefficients in \(([X,[X,Y]],[Y,[X,Y]])\), omitting individual degree-three terms. Append a letter with degree-one vector \(u\) and scaled degree-two coefficient \(t\) (negate both for an inverse letter). Starting from zero, update simultaneously by
\[
 A\gets A+u,\qquad
 s\gets s+t+D,\qquad
 T\gets T+3(At-us)+D(A-u),\qquad D=\det(A,u).
\]
These follow by expanding \(\log(\exp U\exp V)\) through degree three, with the nested terms \(([U,[U,V]]+[V,[V,U]])/12\). The vectors for \(a,b,c,d\) are respectively \((1,0),(0,1),(x,y),(z,w)\), with scaled degree-two coefficients \(0,0,p,q\).

The two degree-two rows, divided by two, are \(1+w+xw-yz\) and \(1+w+xw-yz+x-y+z\). Hence
\[
                    z=y-x,\qquad (1+x)w=yz-1.
\]
After these substitutions, the third-degree check is the following small table (each entry is the indicated coordinate divided by six):
\[
\begin{array}{c|cc}
 & X\text{ coordinate} &Y\text{ coordinate}\\ \hline
 T(R_1)/6&
 (1+x)q-zp-(1+x)(1+w)-z&
 yq-wp-(1+w)(1+y)\\
 (T(R_3)-T(R_1))/6&
 -p+y(1+z)&
 -q-p+y+z(w+y).
\end{array}
\]
For example, before using \(xw-yz=-1-w\), the first entry's constant terms are
\(1+w+z(w+xw-yz)+(2+x)(xw-yz)\);
the second entry's are
\(1+2w+w^2+(2+w+y)(xw-yz)\).
In the differences, before both substitutions the first coordinate is
\(-p+2z+z^2-y-2xw+xy-x^2-2x(xw-yz)\)
and the second is
\(-q-p+z+zw-2y-2yw+y^2+x-xy-2y(xw-yz)\).
Thus the table uses only the two displayed degree-two identities and the update rule. All four entries vanish.

The difference row gives \(p=y(1+z)\), \(q=zw\). Insert these in the first row, using \((1+x)w=yz-1\), to get
\[
                 (1+2y)z=-y,\qquad (1+2y)w=-1-y .
\]
The first excludes \(1+2y=0\). Put \(z=-y/(1+2y)\), \(w=-(1+y)/(1+2y)\), \(x=y-z\) into \(1+w+xw-yz=0\). Multiplying by \((1+2y)^2\) gives exactly \(-y-y^2=0\). If \(y=0\) then \(c_1=(0,0)\) and \(d_1=-b_1\), where subscript 1 here denotes degree one. If \(y=-1\) then \(c_1=-b_1,\ d_1=-a_1\), and \(e_1=-a_1-b_1-c_1-d_1=0\). In the latter case rotate two places to \((c,d,e,a,b)\); the new first two vectors are independent and the new third is zero. The result is the first case in that marking. Thus after a genuine cyclic relabeling we may assume \(a_1,b_1\) independent, \(c_1=0,\ d_1=-b_1\).

## 2. The two higher-degree equations force genuine word triviality

In this last marking put \(u=c\) and \(v=bd\), so \(u,v\) each have zero degree-one part. Now \(d=b^{-1}v\), and the exact words in §1 become
\[
   a b u b^{-1}v u^{-1}a^{-1}v^{-1}=1,\qquad
   a b^{-1}v b u^{-1}a^{-1}v^{-1}u=1.
\]
The exponential formal expansion is injective in the actual free group. For a nonempty reduced word write its maximal free-basis runs as consecutive alternating nonzero powers of the two basis letters. In its expansion the alternating monomial having one variable from each run has coefficient the product of the nonzero run exponents. It cannot receive a different contribution, since keeping fewer runs produces fewer alternating runs, while keeping each run to reach this monomial requires exactly one variable from each. This proves injectivity without a separate residual-nilpotence theorem.

If either \(u\) or \(v\) is nontrivial, let \(k\ge2\) be the first degree at which one of its series differs from 1. Denote their degree-\(k\) terms by \(U,V\), allowing one to be zero. Both are primitive: their series are group-like since a free generator is the exponential of a primitive variable, and comparing total degree \(k\) in the coproduct identity for a series \(1+U+\) higher terms gives \(\Delta U=U\otimes1+1\otimes U\), likewise for \(V\).

Let \(A=a_1,B=b_1\) denote independent linear forms. In degree \(k+1\) the two literal relators above give respectively
\[
                 [B,U]+[A,V]=0,\qquad
                 [A-B,V]-[A,U]=0 .
\]
Indeed conjugating an element with leading term \(U\) by \(a\) adds \([A,U]\) in that next degree, similarly for \(b^{\pm1}\); all individual degree-\((k+1)\) terms cancel from the balanced products, and products of two degree-\(k\) terms have degree \(2k\ge k+2\). In the first relator the inner \(bub^{-1}\) contributes \([B,U]\) and the outer \(a\) sees net term \(V\). In the second \(b^{-1}vb\) contributes \(-[B,V]\) and the outer \(a\) sees net term \(V-U\). This is precisely the two equations displayed.

For either distinct root \(t\) of \(t^2=t+1\), add \(t\) times the second equation to the first, extending coefficients to \(\mathbb Q(\sqrt5)\). It becomes
\[
                         [B-tA,U-tV]=0 .
\]
The homogeneous degree-\(k\) centralizer of a nonzero linear form \(Z\) in a free associative algebra on two variables consists only of its scalar powers \(Z^k\). To see this, make an invertible linear change with \(Z\) as the first variable. In \(ZP=PZ\) no word of \(P\) can start with the other variable (compare terms starting that way on the right); write \(P=ZP_1\), cancel the common initial \(Z\), and repeat. But \(Z^k\) for \(k\ge2\) is not primitive in characteristic zero, by the nonzero mixed binomial terms of its coproduct. As \(U-tV\) is primitive and \(B-tA\ne0\), each of the two roots forces \(U-tV=0\). Subtracting implies \(U=V=0\), contrary to the choice of \(k\).

Consequently \(c=u=1\) and \(v=bd=1\) as actual words, so \(d=b^{-1}\) and the exact eliminated word gives \(e=a^{-1}\). Since the original five generate and the remaining image is generated by \(a,b\), both are nontrivial and this kills exactly one original label. In a geometric application the assertion can only be used after showing that the five physically marked words generate the genuine rank-two handlebody target and that the three displayed cyclic relations are its actual based words.