# Actual Betti-one flat fillings have four torsion types and the second wall has exact cyclic homology

Keep the fixed genuine flat two-cusp parent \(V\), its actual peripheral bases \((\mu,\sigma),(\ell,\eta)\), and its actual \(H_1(V)=\mathbb Z^2\) basis \(y,t\). Every closed first-Betti-one double filling has torsion of order \(1,2,5,\) or \(10\), always cyclic. Each of these orders occurs in infinitely many actual pairwise distinct chiral hyperbolic surface bundles obtained by long double filling this same parent.

On the still-unresolved **fibering** wall filling \(Y=V(5\mu+3\sigma,\ell-5\eta)\) the genuine infinite cyclic Alexander module is \(\mathbb Z[s^{\pm1}]/(1+s+s^2+s^3+s^4)\). Thus its actual connected degree-\(m\) cyclic cover has first homology \(\mathbb Z\oplus C_5\) if \(5\nmid m\), and \(\mathbb Z^5\) if \(5\mid m\). If \(Y\) fibers, its closed fibre must have genus exactly two. This is not a fibering criterion and does not recognize \(Y\) as Seifert.

## 1. Exact torsion and actual long-filling realizations

Use the [true homology basis and peripheral words](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md), where \(\mu=(5,-2),\sigma=(-5,0),\ell=(-10,0),\eta=(-1,-1)\) in the named coordinates. For a first-Betti-one filling let \((a,b)\) be the pullback primitive character, unique up to simultaneous sign. As in the [actual filling and fibre theorem](poincare-r03-the-actual-flat-order-five-betti-one-fillings-fiber-off-two-marked-wall-pairs.md), put
\[
     c_o=\gcd(5a,2b),\qquad c_i=\gcd(10a,a+b),
\]
using positive gcd. The true filling directions \((5a,5a-2b)/c_o\) and \((-(a+b),10a)/c_i\) both have homology proportional to the same primitive vector \((b,-a)\): their images are respectively \(10(b,-a)/c_o\) and \(10(b,-a)/c_i\). Both gcd's divide ten by primitivity of \((a,b)\), so the genuine homology quotient is
\[
                      H_1=\mathbb Z\oplus C_{10/\operatorname{lcm}(c_o,c_i)} .
\]
This applies on either actual wall too.

For \(n=1,2,\ldots\), choose \(a=1\) and the following values of \(b\). The actual fibre genera follow by capping the corresponding genuine fibres, with
\(g=(2+7|a|+|b-a|-c_o-c_i)/2\):
\[
\begin{array}{c|c|c|c|c}
b&c_o&c_i&|\operatorname{Tor}H_1|&g\\ \hline
5+10n&5&2&1&3+5n\\
10n&5&1&2&1+5n\\
1+10n&1&2&5&3+5n\\
2+10n&1&1&10&4+5n
\end{array}
\]
Each character is off the two walls; both genuine primitive slopes escape every compact set of their Euclidean cusp lattices in all four families. The [long-double-fill hyperbolicity, chirality and marked distinctness theorem for \(V\)](poincare-r03-the-actual-flat-order-five-parent-and-every-long-double-fill-have-exactly-one-nontrivial-isometry.md), together with the actual tuple rigidity, gives the claimed properties for all sufficiently large \(n\); alternatively within each row distinct genera already distinguish because the character is unique up to sign, and different rows have different torsion.

## 2. Integral cyclic module of the true second wall

In the outer filled torus impose \(\mu^5\sigma^3=1\) with the old peripheral commutator. Set \(z=\mu^2\sigma\); in that actual peripheral quotient \(\mu=z^3,\ \sigma=x=z^{-5}\). This uses a primitive generator, as witnessed by the determinant of the two integral slope vectors, not a root presumed in an arbitrary group. Put \(w=yt,\ E=wxw^{-1},\ L=Ey^{-1}xy,\ N=Ex^{-1}w^{-1}\). The three surviving true relators on \(z,y,t\) are
\[
              txt^{-1}(yxy^3xy)^{-1},\qquad
              yt y^{-2}t z^3 xy,\qquad L N^{-5},
              \qquad x=z^{-5}.
\]
The \((1,1)\) character sends each of \(z,y,t\) to \(1\). On the genuine integral cyclic cover the degree-one boundary sends each cellular generator to \(s-1\); its kernel has a free Laurent basis represented by the \(y,t\) columns after eliminating \(z\). Thus take the two signed ordinary Fox columns for \(y,t\) after substituting \(x=z^{-5}\), with all \(z,y,t\) having weight one. If their two resulting kernel generators are \(Y_0,T_0\), put
\[
      B_0=T_0+(s^{-1}-1)Y_0,\qquad A_0=Y_0+(1-s)B_0 .
\]
Both changes are unimodular. Writing \(\Phi=1+s+s^2+s^3+s^4\), the relator rows in these generators, up to Laurent units, are exactly
\[
                    \Phi A_0,\qquad (1+s)B_0,\qquad
                    \Phi(A_0+s^2B_0).
\]
For reproducibility the raw rows in the \(y,t\) columns, before either basis change, are
\[
\begin{array}{c|l|l}
&y&t\\ \hline
1&-s^{-6}-s^{-4}-s^{-3}-s^{-2}-1&1-s^{-5}\\
2&s^{-1}-s&1+s\\
3&s^{-13}+2s^{-11}+s^{-10}+s^{-9}+s^{-7}-s^{-6}
   &s^{-12}+s^{-10}+s^{-9}+s^{-8}+s^{-6}.
\end{array}
\]
Each entry is the sum of \(s^{h}\) for positive occurrences of that letter after prefix exponent \(h\), minus \(s^{h-1}\) for its negative occurrences; the other letters update the same prefix exponent. Subtraction of the first and third new rows gives \(\Phi B_0=0\). Since \(\Phi(-1)=1\), it and \(1+s\) generate the unit ideal in the integral Laurent ring. Thus \(B_0=0\) with no further relation on \(A_0\) beyond \(\Phi A_0=0\), giving the asserted integral module.

The short exact cellular sequence from multiplication by \(s^m-1\) on the integral cyclic chain complex gives the degree-\(m\) first homology as an extension of the module quotient by \(\mathbb Z\) (the \(H_0\) of the connected infinite cyclic cover); this splits as abelian groups. In \(\mathbb Z[s^{\pm1}]/(\Phi)\) one has \(s^5=1\). If \(5\mid m\) the module quotient is the whole free abelian rank-four module. Otherwise the ideals \((s^m-1)\) and \((s-1)\) agree in this quotient, since some power of \(s^m\) equals \(s\); specializing gives \(C_5\). Finally any fibration character of the closed Betti-one manifold would be this primitive character up to sign, and its infinite cyclic cover would retract to the closed fibre. Its first homology rank four would then force genus two, independently of the separate genuine capped genus-three wall surface.