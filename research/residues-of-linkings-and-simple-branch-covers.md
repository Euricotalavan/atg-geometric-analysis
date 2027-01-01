# Residues of linkings and cyclic branched covers

Let the pure planar bundle $X$ on $b\ge3$ tori be the exterior of an oriented link in a closed oriented integral homology sphere $Q$. Use actual meridians $\mu_j$, preferred longitudes $\lambda_j$, time weights $m_j=\phi(\mu_j)$, and the symmetric linking matrix $Z$ with zero diagonal. Signed weights are allowed. The return has one rim per torus. No locality assumption is needed through §4.

## 1. A single exception

Fix $D>1$ dividing all weights except $a=m_i$. Then $(a,D)=1$. Write $k=a^{-1}\bmod D$. For $l\ne i$ put $z_l=Z_{il}$. Each $z_l$ is a unit modulo $D$ since
$$
             \phi(\lambda_l)\equiv a z_l\pmod D,\qquad
                       \gcd(m_l,\phi(\lambda_l))=1.
$$

**Linking rule.** If the knot $K_i$ has Alexander polynomial one, in particular if it bounds a disk, the multiset of linkings up to individual sign modulo $D$ is
$$
             \{z_l:l\ne i\}=\{1,\underbrace{k,\ldots,k}_{b-2}\}.   \tag{1}
$$
Any spanning disk for $K_i$ thus has at least
$$
                   1+(b-2)\|k\|_D
$$
physical contacts with the other labels, where $\|k\|_D$ is the least absolute residue. If the degree-$D$ branched cover is formed along this knot it is an integral homology sphere, even without the Alexander hypothesis.

For (1) take $u=e_i$, the meridian coordinate of $K_i$. It is congruent to $k\phi$ modulo $D$. The restriction divisibilities are $1$ on $i$ and $|z_l|$ elsewhere. Its kernel filling $W$ restores the other meridians and performs zero surgery on $K_i$. The infinite cyclic cover has the knot Alexander module. Indeed the preferred longitude already bounds a lift of a Seifert surface in the knot cover, so the lifted filling adds no homology relation in degree one. Apply [the normalized congruence, (2)](normalized-alexander-congruence-after-capping.md) and remove the one entry for $i$. The contact bound follows by algebraic intersection. We give the covering computation next.

## 2. Actual branched homology for arbitrary support

Now let $D>1$ be arbitrary. Put $n_j=D/\gcd(D,m_j)$. Take the connected cyclic branched cover of $Q$ of degree $D$ defined by these time residues. Its first integral homology is exactly
$$
        \ker\left(\bigoplus_j\mathbb Z/n_j\longrightarrow\mathbb Z/D,
                        \quad y\longmapsto\sum_j m_j y_j\right) .   \tag{2}
$$
The deck action on it is trivial. In particular it has order $\prod_j n_j/D$. The formula includes unbranched labels $n_j=1$.

In fact $H_1(X_D)$ injects in the meridian lattice with image the kernel of the residue, by [the covering calculation, §3](congruent-classes-and-connected-minimizers.md). Each torus lifts to one connected torus. The primitive lifted meridian of the branched filling maps to $n_j\mu_j$ by the order of the meridian residue. Factoring by these vectors proves (2). When only $i$ is exceptional the kernel is zero.

## 3. Other Alexander polynomials at the exceptional label

Keep the data of §1 but allow any knot polynomial $\Delta_i$. With $[v]=(t^v-1)/(t-1)$, the full restriction is
$$
          \Delta_i(t)\prod_{l\ne i}[|z_l|]\doteq [k]^{b-2}
                                     \pmod{[D]}.                   \tag{3}
$$
In particular $\Delta_i$ is a unit there. For any divisor $r>1$ of $D$, multiplication by $\Delta_i$ in $\mathbb Z[t]/([r])$ has determinant of absolute value one. Over the complex numbers that determinant is the product at all nonidentity $r$-th roots.

**Breadth at most two.** The only possibilities are
$$
                1,\qquad t-1+t^{-1}\quad\text{with }(D,6)=1.
$$
In the second case $k=\pm6\bmod D$ and the linking multiset up to sign is $2,3$ and $b-3$ copies of $6$.

To verify the polynomial list write $\Delta_i(t)=1+A(t+t^{-1}-2)$ by symmetry and normalization. At order two the condition $|1-4A|=1$ gives $A=0$. Otherwise take an odd prime $p\mid D$ and a primitive root $\zeta$ of order $p$. The half-product
$$
          H(A)=\prod_{j=1}^{(p-1)/2}
                 \big(1+A(\zeta^j+\zeta^{-j}-2)\big)
$$
is integral as a polynomial by Galois invariance. It equals $\pm1$ at the proposed value of $A$ since its square is one. All nonconstant coefficients are divisible by $p$ by reduction modulo $1-\zeta$, and the linear coefficient is $-p$ by summing the roots. Thus $H(A)=1$, and for $A\ne0$ the integral polynomial $(H(A)-1)/(pA)$ has constant $-1$, forcing $A=\pm1$. Negative $A$ makes every factor greater than one. At $p=3$ even $A=1$ fails. The remaining polynomial is the $(2,3)$ torus-knot polynomial, so the next calculation proves its linking rule.

**Torus-knot polynomial.** Suppose $\Delta_i$ equals the polynomial of a $(p,q)$ torus knot with $p,q\ge2$ coprime. Then $(pq,D)=1$ and, still up to sign modulo $D$,
$$
                \{z_l:l\ne i\}\sqcup\{pq\}
                       =\{p,q\}\sqcup\{k\}^{\,b-2},               \tag{4}
$$
where the exponent means repeated entries. Unless one of $p,q$ equals $\pm1\bmod D$, this forces $k=\pm pq\bmod D$.

Indeed $\Delta_i\doteq[pq]/([p][q])$. At a prime order $r$ dividing both $D$ and $p$, cancel $[p]$ before evaluating. At a nonidentity $r$-th root the numerator remaining is $q$, while the product of the denominator values $[q]$ is one as $q$ permutes the nontrivial roots. This contradicts the unit determinant. Exchange $p,q$ to finish coprimality. Now insert the formula into (3), clear denominators and apply the equal-sized multiset argument of [§3 of the congruence proof](normalized-alexander-congruence-after-capping.md). This proves (4).

## 4. Genuine examples

Take the circle action $(z,w)\mapsto(t^p z,t^q w)$ on the unit sphere of $\mathbb C^2$ with $(p,q)=1$, $p,q>0$. Drill the two coordinate circles and $b-2$ regular orbits, all with positive orientations. The quotient of the remaining bundle of circles is a planar surface on $b$ rims. Indeed on the complement of the axes use the radius and the invariant angle $q\arg z-p\arg w$. The bundle is trivial since the surface has boundary. The axes link once, their linkings with a regular orbit are $q,p$ respectively in order $w=0,z=0$, and two regular orbits link $pq$ times by the torus framing. A meridian vector taking value one on a regular orbit gives a section fibration with pure planar page, by taking the circle coordinate plus a map from the base.

For $p=1$ and $q$ a positive representative of $k$, use $i$ the first axis. Give each regular orbit weight $D$ and the second axis weight $1-aq-(b-2)Dq$. Then the regular orbit evaluation is one and only $a$ is exceptional. This realizes (1), with the minimal absolute linking values if $q$ is the least positive representative up to sign and $a$ is adjusted accordingly. For example $q=3,D=5,b=4,a=2$ gives weights $(2,-35,5,5)$ and the actual linkings $1,3,3$ at the first axis.

For $p,q\ge2$ prime to each other and to $D$, take $i$ to be a regular orbit, $a$ an inverse of $pq$ modulo $D$, and assign multiples of $D$ to every other component. They can be chosen nonzero so that the regular orbit evaluation is one, since the two axis coefficients $p,q$ are coprime. These are actual realizations of (4) with $k=pq\bmod D$. The examples concern the residue tests alone. They impose no minimality or pseudo-Anosov condition.

## 5. A contact bound at the local genus equality

Assume now the [critical divisor equality, §§4–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/uniform-weights-at-the-divisibility-bound.md) with positive weights. Write $d=D$, $G=g_H(Q)\ge2$, $b-2=dG$, $a=m_i$ and $m_l=d$ for $l\ne i$. The selected label is an actual unknot with $\left|\sum z_l\right|=1$. Write $E=e_i$ and $U=\sum_{l\ne i}e_l$. The norm functional $L$ on the cone of $\phi=a E+dU$ satisfies $L(E)=0$ by [the affine slice argument, §5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/finite-affine-genus-and-local-unlinks.md), so $L(U)=G$.

For coprime $p,q$ with $q>0$ and $s=|aq-dp|>1$, take $u=pE+qU$. It satisfies (1) of the connected minimizer theorem at modulus $s$, since the two primitive pairs are proportional by a unit modulo $s$. For instance extend $(a,d)$ to a unimodular basis, in which the second coordinate of $(p,q)$ is $\pm s$. The restriction counts are $1$ at $i$ and $\gcd(q,z_l)$ elsewhere. Hence
$$
              x(u)\ge B(u)-2+2h_*,\qquad
              B(u)=1+\sum_{l\ne i}\gcd(q,z_l),                    \tag{5}
$$
with $h_*$ computed at this new modulus. Even omitting $h_*$ gives $x(u)\ge dG$.

Whenever $q<d$, one obtains the further bound
$$
           s\,x(E)\ \ge\ d\big(B(u)-2+2h_*-qG\big)+2q .            \tag{6}
$$
Indeed $x(u)>qG=L(u)$. Choose an integral supporting linear piece $H$ maximal at $u$. It differs from $L$ on $u$ and so is strictly below it at the open cone point $\phi$. In fact $H(\phi)\le dG-2$ by [parity of the norm pieces, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md). The parity argument uses coherent minimizers and boundary incompressibility and applies here without hyperbolicity. Evaluate $H$ on $du=q\phi+(dp-aq)E$ to prove (6).

A spanning disk with $r$ contacts gives $x(E)\le r-1$ by puncturing. Thus if $e=\|a\|_d>1$, the nearest integer $p$ to $a/d$ with $q=1$ gives
$$
            r\ \ge\ 1+\max\left\{dG\|a^{-1}\|_d,\
                            \left\lceil\frac{d(d-1)G+2}{e}\right\rceil
                       \right\}.                                  \tag{7}
$$
The first term comes from (1), the second from (6) without the extra genus. For instance if $d=5$, $a=2\bmod5$ and $G=3$, then (7) gives $r\ge32$, and $r\ge33$ since the signed row sum is odd. This is conditional arithmetic, with no assertion of existence at equality.

## 6. Computing the inputs

Given a meridian vector $v$, set $c=Zv$. The restriction counts are $g_j=\gcd(v_j,c_j)$, and row $j$ of
$$
          \operatorname{diag}(1/g_j)
                   \big(\operatorname{diag}(c)-\operatorname{diag}(v)Z\big)
$$
is the primitive filling slope in the meridian basis whenever $g_j>0$. This computes $|T|$ in the congruence theorem directly from markings. The [checker](test_time_congruence.py) uses only integer arithmetic. Its tests include the actual circle bundles in §4, evaluation on a congruent higher-genus class, and direct comparisons in the cyclic coefficient ring.

The matrix has primitive right and left null vectors $v$ and $(g_j)$, respectively. The latter is primitive since $g_j$ divides $v_j$. Thus in corank one the adjugate is an integral scalar times $v(g_j)^t$, and the absolute scalar is the gcd of the cofactors. One nonzero principal cofactor suffices after division by $|v_i|g_i$.

For a sharp test take the keychain with one axis and four meridians. Its exterior is a circle times a disk with four holes. The circle factor is the axis meridian. Use the all-ones time and $u=(3,10,10,10,10)$. This class is a unit multiple of time modulo seven. It fibers since it evaluates to three on the circle factor and is primitive. Its connected page covers the planar base in degree three. There is one rim on each torus and the actual genus is three. The checker gives torsion order $27$, the unique residue vector $(7,6,3,1,1,3,6)$, and hence the same lower bound three.

~~~sh
python3 research/test_time_congruence.py <<'INPUT'
{"weights":[1,1,1,1,1],"class":[3,10,10,10,10],"D":7,
 "linking":[[0,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],
            [1,0,0,0,0],[1,0,0,0,0]]}
INPUT
python3 research/test_time_congruence.py --test
~~~

The built-in tests compare direct coefficient multiplication and all shifts with the faster interval products and symmetry shifts in 5,193 cases. They check 1,048 marked orbit examples against the torus-knot polynomial computed from the semigroup. These counts include repeated link types with different markings. The program assumes the supplied topology and never certifies a fibration from the linking data.
