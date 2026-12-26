# Actual fibre-meridian splice surgery labels have density zero when ordered by homology order

**R604 — separate order-weighted density upgrade.** Use precisely the actual source, recipient, positive absolute products, labelled genuine coprime parameter quadruples and formal linking-condition subsets \(\mathcal S_2,\mathcal S_4\) of [the general actual box-density theorem](poincare-r03-general-actual-fibre-meridian-splice-surgery-products-and-coprime-parameter-tuples-have-density-zero-over-a-nonstandard-source.md). Keep its genuine uniform terminal denominator \(b\le10\) and its exact finite prime CRT exclusions; those provide the actual surgery inclusion without any known-sphere recognition of the nonstandard original \(Q\).

Then \(\mathcal S_2\) has density zero among positive product pairs \(m,n\ge6\) counted by \(mn\le X\). The set \(\mathcal S_4\) has density zero among the genuine labelled coprime quadruples \(2\le c<d,\ 2\le u<v,\ \gcd(c,d)=\gcd(u,v)=1\) counted by \(cd\,uv\le X\), whose full number is asymptotic to \(X(\log X)^3/(24\zeta(2)^2)\). For each fixed choice of actual product signs, both density conclusions still hold if the cutoff uses the genuine recipient homology order \(|LU-1|\le X\); finite unions over oriented sign choices preserve the assertions. These are densities of labelled positive integer parameters, not of distinct homeomorphism types, and no classification or occurrence of the other labels is inferred.

We prove a separate uniform fixed-modulus counting lemma, then the exact relative density among coprime parameter labels.

## 1. Product-weighted residue equidistribution

We give a direct proof that the same prime-sieve fractions apply when tuples are counted by the product of their coordinates rather than coordinatewise cutoff. For fixed \(M\ge1\), fixed residue tuple \(\mathbf r=(r_1,\ldots,r_k)\bmod M\), let
\[
 N_{\mathbf r,k}(X)=\#\{(x_1,\ldots,x_k)\in\mathbb N^k:
                 x_i\equiv r_i\bmod M,\ x_1\cdots x_k\le X\}.
\]
For each fixed \(k\ge2\) and \(X\to\infty\),
\[
 N_{\mathbf r,k}(X)
   =\frac{X(\log X)^{k-1}}{(k-1)!\,M^k}
      +O_{M,k}\bigl(X(\log(2X))^{k-2}\bigr).
                                                               \tag{2}
\]
The constant can be taken uniform over the finitely many residues \(\mathbf r\bmod M\). For a single coordinate the exact elementary estimate is \(N_{r,1}(y)=y/M+O(1)\). Also ordinary partial summation from \(\#\{x\le t:x\equiv r\bmod M\}=t/M+O(1)\) gives, for every fixed nonnegative integer \(a\),
\[
 \sum_{\substack{x\le X\\x\equiv r\bmod M}}
     \frac{(\log(X/x))^a}{x}
  =\frac{(\log X)^{a+1}}{(a+1)M}
                +O_{M,a}((\log(2X))^a).
\]
Indeed the continuous main integral is \(M^{-1}\int_1^X(\log(X/t))^a\,dt/t\); the bounded count error contributes at most a constant times the initial value plus total variation of the nonincreasing nonnegative summand as a function of \(t\), bounded by the stated error. For \(a=0\) this is the familiar progression harmonic estimate. Summing the one-coordinate estimate over the other coordinate proves (2) for \(k=2\) by this \(a=0\) case, the count of summand errors being \(O(X)\). Inductively sum (2) for \(k-1\) at \(y=X/x\), with \(x\equiv r_1\bmod M\); its leading term is summed by the displayed partial-summation formula with \(a=k-2\), and its error sums to \(O_{M,k}( X\sum_{x\le X}x^{-1}(\log(2X/x))^{k-3})=O_{M,k}(X(\log(2X))^{k-2})\) by an elementary integral comparison. This proves the expression for \(k\), in particular \(2,4\). All estimates can be taken for \(X\ge1\) with the indicated \(\log(2X)\) error, enlarging a constant on the bounded initial interval.

Taking \(M=1\) shows the full \(k\)-tuple count under product bound is
\[
 D_k(X)=\frac{X(\log X)^{k-1}}{(k-1)!}
                        +O_k(X(\log(2X))^{k-2}).
\]
For every fixed CRT modulus, (2) proves **actual equidistribution of the labels modulo that modulus** under this weighted count. Hence exactly the same finite prime-sieve fractions as in §2 of the box-density theorem bound the upper density of each necessary arithmetic set under the product cutoff. Letting the number of primes grow proves that the unrestricted product-weighted pair and quadruple densities are zero. Requiring the two pair products to be at least six discards only \(O(X)\) pairs, since each missing small coordinate is fixed, and so cannot change the two-coordinate conclusion.

## 2. Relative density in the genuine coprime labelled roster

For the product cutoff, let \(C_4(X)\) be the number of ordered quadruples of **positive** coordinates with \(cd\,uv\le X\) and the two genuine pair coprimality conditions. The exact Möbius identity is
\[
 C_4(X)=\sum_{a^2 b^2\le X}
         \mu_{\mathrm{Mob}}(a)\mu_{\mathrm{Mob}}(b)
                        D_4(X/(a^2b^2)).
\]
Here \(a\) divides both first-pair coordinates and \(b\) both second-pair coordinates; this is a genuine integer label identity. The notation \(\mu_{\mathrm{Mob}}\) denotes the Möbius function, not a boundary meridian. By the \(M=1\) form of (2), the sum of the error terms is \(O(X(\log(2X))^2\sum_{a,b}a^{-2}b^{-2})=O(X(\log(2X))^2)\). After dividing the leading term by \(X(\log X)^3/6\), it is
\[
 \sum_{a^2b^2\le X}\frac{\mu_{\mathrm{Mob}}(a)\mu_{\mathrm{Mob}}(b)}{a^2b^2}
       \left(\frac{\log(X/(a^2b^2))}{\log X}\right)^3 .
\]
Its limit is \(\zeta(2)^{-2}\) by dominated convergence, the factor on the right being between zero and one on its support and tending to one for every fixed \(a,b\). Thus
\[
                         C_4(X)\sim \frac{X(\log X)^3}{6\zeta(2)^2}.
\]
Discarding the tuples with any coordinate one costs at most \(4D_3(X)=O(X(\log(2X))^2)\), negligible. Again each remaining pair cannot have equal coordinates, and imposing \(c<d,\ u<v\) divides the remaining exact roster by four. Consequently the genuine coprime labelled quadruples have the asserted positive asymptotic proportion in this product weighting too, so the zero-density unrestricted inverse image of §1 has density zero in that relative roster.

Finally, for every fixed choice of actual product signs, and any genuine pair of nontrivial torus parameters, \(|LU-1|=cd\,uv-1\) for same signs and \(cd\,uv+1\) for opposite signs. Replacing \(X\) by \(X+1\) or \(X-1\) in the above asymptotic counts and bounds does not affect their limits. Finite unions over both signs and mirrored orientations retain zero relative density. No assumption of a classification or count of unmarked manifold types is needed. The genuine surgery theorem remains the scoped inclusion established in §1 of the box-density theorem. \(\square\)
