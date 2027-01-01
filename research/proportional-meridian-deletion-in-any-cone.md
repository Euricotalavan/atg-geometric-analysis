# Proportional meridian deletion in any cone

Let $X$ be a marked link exterior in a closed oriented integral homology sphere $Q$ of Heegaard genus $G\ge2$. Give $X$ a connected planar fibration with one rim per torus and positive actual meridian weights $m_j$. Use $b\ge4$ tori, $n=b-2$, time $\phi$, and norm functional $L$ on its open fibered cone.

Fix a label $i$. With $e_j$ the actual meridian coordinates put
$$
       a=m_i,\qquad d=\gcd_{l\ne i}m_l,\qquad
       E=e_i,\qquad U=\sum_{l\ne i}(m_l/d)e_l,\qquad
       \phi=aE+dU .
$$
Here $(a,d)=1$. Write $z_l=\operatorname{lk}(K_i,K_l)$ and $h=\sum_{l\ne i}(m_l/d)z_l$. The plane of $E,U$ has full integral basis $E,U$.

We ask for a **pure planar time on $X$** killing $\mu_i$ and keeping the other meridian values in their original ratios. This is exactly the test for $U$ to be pure planar, after overall orientation. It does not cover a refibration that exists only after restoration or a lift requiring several rims on $i$. If successful, $|h|=1$ by primitivity on $T_i$. The rim there is the true meridian, so capping gives a pure planar bundle with the entire actual remaining link unchanged in $Q$. This strictly lowers both the rim count and the rim count plus number of knots without spanning disks.

## 1. Weights at least three need only the original cone up to sign

**Theorem.** For $a\ge3$ the test succeeds if and only if one of $U,-U$ lies in the original open fibered cone and has $L$-value $n$. For the successful sign $\epsilon$,
$$
            d=\epsilon+as,\quad s\ge0,\qquad L(E)=-\epsilon sn.             \tag{1}
$$
The segment $\epsilon U+t(E+sU)$ for $0\le t\le a$ is entirely pure at integer times. The sign must be positive if $K_i$ is local, or if its Alexander polynomial is one. For pseudo-Anosov return, if $d>1$ then
$$
                         a=3,\qquad b\ge16,\qquad d\ge4 .           \tag{2}
$$
At the [local critical bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/uniform-weights-at-the-divisibility-bound.md) with $d>1$ and $b-2=dG$, the test fails for every $a\ge3$, even without pseudo-Anosov.

For necessity, $\phi\equiv dU\bmod a$. Apply [the separation lemma](integral-planes-of-pure-planar-times.md) to obtain $\epsilon U$ in the same cone and $d\equiv\epsilon\bmod a$, where $\epsilon=\pm1$. Indeed $a L(E)=n-d\epsilon n=-a\epsilon sn$, giving (1). Convexity and the boundary count give the assertion on the segment and the converse.

If $\epsilon=-1$, then the positive combination $\phi+d(-U)=aE$ is fibered and $x(E)=sn$. On each outside torus $E$ has $|z_l|$ rims and the kernel slope is the actual meridian. Each $z_l$ is nonzero, and capping these orbits gives a bundle on the actual knot exterior with one rim. Its connected page has genus $g_0$ with
$$
                  2g_0=sn+1-\sum_{l\ne i}|z_l|,\qquad 2g_0\ge G . \tag{3}
$$
Indeed restoring the last meridian gives an ordinary book of that genus with one binding component, hence a Heegaard splitting of genus $2g_0$. The disk case would already give a solid-torus exterior and is impossible. The knot cannot be local since its exterior would contain a punctured $Q$ across a separating sphere, contradicting irreducibility. Its Alexander polynomial has breadth $2g_0$ since its infinite cyclic cover retracts onto the fiber and the return acts invertibly on first homology. Formula (3) forces $s\ge2$, as there are $n+1$ outside labels.

For $d>1$, primitivity at $T_l$ gives $\gcd(d,z_l)=1$ since $\phi(\lambda_l)\equiv a z_l\bmod d$ for the preferred longitude $\lambda_l$. The step $E+sU$ is supported on all $b$ tori. It has value one on $\mu_i$, and $s(m_l/d)>0$ on each outside meridian. Apply [the no-pants bound](no-pants-in-a-long-planar-shear.md) with $D=a$. This gives $a=3$ and $b\ge16$. For the positive sign $d\ge4$ by (1), for the negative sign $d\ge5$ by (3). Finally at the stated local equality $L(E)=0$ by [the affine bound, §5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/finite-affine-genus-and-local-unlinks.md), contradicting (1) for $d>1$.

When $d=1$ success with $a\ge3$ forces $\epsilon=1$, $L(E)=0$ and the step is $E$. For a pseudo-Anosov bundle one obtains
$$
                a\left(\sum_{l\ne i}|z_l|-1\right)\le2n-4 .        \tag{4}
$$
In fact a coherent minimizer for $E$ is connected since it has only one boundary circle at $i$ and every component missing that circle vanishes on every meridian. Its negative Euler characteristic is at least $\sum |z_l|-1$. Now use the length bound. If this coordinate is a norm-two leaf, [the first escape test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1da390f3cb1979ed969d5b4493fee0b96df27c2b/research/first-escape-and-true-meridian-deletion.md) decides the original-cone condition from a single word.

## 2. The case of weight two in another cone

Let $a=2$, $d>1$ necessarily odd, and suppose $U$ is pure in a different cone even up to sign. Define
$$
            t_-=(d-1)/2,\qquad t_+=(d+1)/2,\qquad
            V_t=E+tU .
$$
Then
$$
          \boxed{\displaystyle
           \frac{d^2-1}{4}\ \bigg|\;
                    \operatorname{lcm}_{l\ne i}|z_l| .}             \tag{5}
$$
Both $V_{t_-}$ and $V_{t_+}$ have disconnected coherent minimizing surfaces after null components are removed. In particular the two directions already consume two of the exceptional lines in [the rank calculation, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/250be80d97e5f7b91fcb2bbe2679a0eb94a93d26/research/congruent-classes-and-connected-minimizers.md).

Indeed the two classes are $(\phi-U)/2$ and $(\phi+U)/2$. Each has norm strictly less than $n$ by the lack of a common maximizing functional. Each has nonzero actual meridian value on every torus, so a connected coherent minimizer would have norm at least $n$. Its meridian value one at $i$ gives exactly one boundary circle there. Choose a nonzero component that misses this torus, and write $v$ for its class. It is primitive since a connected oriented proper surface with nonzero relative class is nonseparating and admits a dual loop crossing it once.

For each prime power $p^e\mid t$, some $l\ne i$ has $p\nmid v(\mu_l)$ because the true meridians form a basis and $v(\mu_i)=0$. At that torus the restrictions of $v$ and $V_t$ are proportional. Thus
$$
 v(\mu_l)\big(z_l+tU(\lambda_l)\big)
                        = t U(\mu_l)v(\lambda_l).
$$
It follows that $p^e\mid z_l$. All $z_l$ are nonzero as in §1. Hence $t$ divides their absolute lcm, and the two consecutive values of $t$ are coprime. This proves (5).

If $\Delta_{K_i}=1$, the least possible absolute linkings in [the single exception rule](https://github.com/Euricotalavan/atg-geometric-analysis/blob/250be80d97e5f7b91fcb2bbe2679a0eb94a93d26/research/residues-of-linkings-and-simple-branch-covers.md) are one copy of $1$ and $b-2$ copies of $t_-$. They cannot all occur at once under the present hypotheses, since $t_+>1$ is coprime to $t_-$. More generally (5) is usable even without this Alexander assumption. If the midpoint test fails, it suffices to test the original cone up to sign. This conclusion concerns weight two and $d>1$.

## 3. An exclusion even without insisting on one rim at the deleted label

Suppose $a>1$ and $U$ is fibered, with the capping at $i$ giving a pure planar bundle on the remaining tori. Here the original page of $U$ may have several rims at $i$. Then
$$
                    d=\pm1\bmod a,\qquad |h|=\pm1\bmod a.         \tag{6}
$$
The signs may differ. Indeed $U$ is primitive and $U\equiv d^{-1}\phi\bmod a$. Its connected page is planar because capping does not change genus. It has restriction divisibilities $|h|$ at $i$ and $1$ at the other $b-1$ tori. The [planar multiset identity](https://github.com/Euricotalavan/atg-geometric-analysis/blob/250be80d97e5f7b91fcb2bbe2679a0eb94a93d26/research/normalized-alexander-congruence-after-capping.md) requires two copies of $1$ and $b-2$ copies of $d^{-1}$ modulo individual sign. Since $b\ge4$, this gives (6).

These necessary conditions use an actual fibration of the drilled exterior in the indicated direction. They do not exclude the existence of a pure planar page on the restored exterior for which the omitted knot cannot be put in braid position.
