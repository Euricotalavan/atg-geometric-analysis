# Recognizing two-torus support by punctured annuli

Let $X,\phi,\rho_i,L,x,n=b-2$ be as in the [norm-one theorem](norm-one-classes-on-pure-planar-bundles.md). In particular $b\ge4$ and there is one rim on each torus. We give a sufficient condition for a two-torus direction, plus the exact remaining obstruction to the unit shear in that direction. No assumption on disks or on an integral homology sphere is needed until the meridian test.

## 1. A graph at one puncture

Fix a label $k$. Use all distinct norm-one classes $u$ with $L(u)=1$, supported on $k$ and two other ends, and satisfying $u_k=\phi_k$. These are precisely the positive classes of the first pattern $(0,1,1)$ with zero at $k$. Put an arrow $i\to j$ on the other labels when the corresponding evaluations on $\rho_i,\rho_j$ are $+1,-1$. One can use any subcollection.

Geometrically these arrows come from annuli in the page cap $X(\rho_k)$ which run between other tori and meet the inverse section just once. Indeed the pants cap at $k$ to such an annulus. Conversely drilling a single transverse intersection of such an embedded annulus gives pants of norm one, oriented by $u_k=\phi_k$. Their class is nonzero by the restriction at $k$. Either orientation has norm at most one, hence exactly one. The positive orientation is forced by the zero entry result in the norm-one proof.

**Support criterion.** If this graph is not a disjoint union of directed paths and isolated vertices, there are two arrows with the same head or the same tail. Their classes $u,v$ have difference
$$
                    \eta=u-v,\qquad x(\eta)=2,\qquad L(\eta)=0          \tag{1}
$$
supported on exactly the two noncommon endpoints. In particular at least $b-1$ arrows force such a pair.

For the proof there are no directed cycles, even of length two. Summing along a directed cycle of length $r$ gives zero on every rim, hence a multiple of $\phi$. Restriction at $k$ makes the sum $r\phi$, but $L$ takes value $r$ on the sum and $rn$ on $r\phi$. This is impossible. Duplicate arrows would be the same class by the same kernel calculation and the common restriction at $k$. A graph of indegree and outdegree at most one without cycles has the stated path form.

For two arrows with a common head, or a common tail, the classes agree on $k$. At their other common torus the two restrictions have determinant zero. Indeed the sum of the boundary determinants is zero and all the other determinants vanish. Since the restrictions are primitive and have the same nonzero rim evaluation, they agree there too. Thus $\eta$ is supported just on the two remaining endpoints, with opposite unit rim evaluations. It is primitive, has even norm by boundary parity, and has norm at most two by the triangle inequality. Hyperbolicity gives (1).

More generally on any connected component of the graph the arrows define an integral height difference of one from tail to head. The signed sum around an undirected cycle vanishes on the rims. Applying the same restriction at $k$ and $L$ comparison shows that the signed length of the cycle is zero. Hence heights can be assigned consistently. Any two distinct vertices at equal height give a two-torus direction by signed addition along a connecting path. Indeed at each internal vertex the restrictions cancel by the same determinant argument and the signed rim evaluations. At $k$ they cancel by equal height. For the norm-two conclusion use the two-arrow construction above.

## 2. A stronger bound using prongs

Let $D_l=k_l\delta_l$ denote the total oriented stable track, with primitive direction $\delta_l$. Write $p_l=\phi(D_l)$ for the number of prongs. For any vertex incident to two arrows the primitive kernel slopes of the two restrictions there coincide, even when one arrow enters and the other leaves. This follows from the boundary determinants as in §1. Call this slope $\beta_l$.

Each arrow at $k$ forces $p_k=1$. The capped annulus is essential between distinct tori by incompressibility of the boundary in the capped planar bundle. If $p_k\ge2$, capping the puncture would keep pseudo-Anosov return, contradicting the annulus by hyperbolicity. For the arrow with endpoints $i,j$, the relative Euler count gives
$$
       1=u(D_i)+u(D_j)+\sum_a (r_a-2)u(O_a),                           \tag{2}
$$
where $O_a$ are interior singular orbits of prong counts $r_a\ge3$. All terms are nonnegative integers. Indeed the positive ray result puts $u$ in the closed cone, $u(D_k)=\phi(D_k)=1$ and $2L(u)=2$. Use [the local index formula and positivity, §§2–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95a3024eed748ee33052c67b3e460caed802209c/research/return-cones-after-restoring-meridians.md).

At a vertex with both an incoming and an outgoing arrow the two restrictions are negatives of each other. Positivity then forces $\beta_l=\delta_l$. As $\Delta(\rho_l,\beta_l)=1$, this implies $p_l=k_l$, so the prongs are fixed individually there. Thus two distinct incident arrows at a vertex with nontrivial prong permutation already force (1).

If there is **no interior three-pronged singularity**, then (2) forces exactly one endpoint to have value one and the other zero. A directed path of three edges on distinct vertices is impossible since both ends of its middle edge would be through vertices. Consequently, unless (1) occurs, there are at most
$$
                           \left\lfloor 2(b-1)/3\right\rfloor
$$
arrows at $k$. This includes the case with all singularities at the marked points. In general every edge between two through vertices requires a three-pronged interior orbit with value one on that edge class.

## 3. Exact interval for a norm-two direction

Consider a primitive two-torus direction $\eta$ as in (1). It vanishes on all the other tori and has opposite unit rim evaluations on its two ends. Even without the graph, $L(\eta)=0$ follows from the annulus bundle description below whenever the direction has such support.

There are positive integers $p,q$ with $p+q\le n$ such that
$$
       x(\phi+s\eta)= n+2\max(0,s-p,-s-q)\qquad(s\in\mathbb R).          \tag{3}
$$
The open interval $-q<s<p$ is exactly the fibered interval. The endpoints have norm $n$ but do not fiber.

For the norm graph, every top-face piece $H$ evaluates on $\eta$ in $\{-2,0,2\}$ by parity and the norm bound. Both extreme values occur by symmetry. Among those with value $2$, the largest $H(\phi)$ is $n-2p$, the smallest $-n+2q$ by parity and strict inequality at $\phi$ and $-\phi$. This proves (3) and the bound on the sum.

For the fibration claim, cap all $n$ other page rims temporarily to give an annulus bundle $W$, a thickened torus. The inverse sections have degree one for $\phi$ and zero for $\eta$. A primitive fibration in a class $A\phi+B\eta$, $A>0$, has $A$ rims at each other torus and caps to an annulus fiber on $W$, since the kernel of the primitive class on $\pi_1 W$ is infinite cyclic. It has norm $nA$. Applying this to large $A$ and $B=\pm1$ proves $L(\eta)=0$ in general. Any rational fibered parameter therefore has norm $n$ on the displayed line. After division by $n$, the interior of the constant interval is in the relative interior of the original fibered face, and the endpoints are on its boundary. This proves the assertion for rational rays, or for real classes interpreted as membership in open fibered cones.

In particular success at a positive integer $s$ is equivalent to
$$
                      x(\phi+(s+1)\eta)=n.                            \tag{4}
$$
This is stronger than testing a fixed braid drawing. It also gives a **fixed slope** for the annulus witness. A coherent minimizer of $\phi+(s+1)\eta$ at norm $n$ has one circle per torus and is connected. Indeed the two end circles must occur together, by the opposite nonzero rim evaluations. A component missing both would be a multiple of $\phi$ vanishing on an entire end. Discard zero classes as usual. The connected minimizer is planar and caps to one proper annulus in $W$ crossing each inverse strand just once. Conversely such an annulus establishes the norm bound. This specializes the [annular criterion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1585d72234f39906ea4bf69e0c87271dbc321694/research/annular-shears-and-same-source-page-deletion.md) without a search over steeper rational slopes.

## 4. A single test slope even when the norm is larger

Let $\eta$ now be **any** primitive two-torus direction, with zero restriction on every other torus. Its evaluations on the two rims are opposite units by the kernel argument of the norm-one theorem. Choose any integer $h$ with $2h\ge x(\eta)$. An upper bound from a surface suffices. For an integer $s\ge1$, the following are equivalent.

1. $\phi+s\eta$ fibers.
2. $x(h\phi+(sh+1)\eta)=hn$.
3. There is an oriented properly embedded annulus in $W$ dual to $h\phi+(sh+1)\eta$ meeting each moving strand transversely in exactly $h$ points.

Indeed each positive slope of a top-face piece on the line is $2l$ with $1\le l\le h$. Its value at $\phi$ is $n-2a$ for an integer $a\ge1$. Thus the right endpoint of the constant interval is the minimum of the ratios $a/l$. If strictly greater than $s$, it is at least $s+1/h$. Conversely constancy through $s+1/h$ puts $s$ in the open interval. This proves the first equivalence by the same fibered face argument as in §3.

For the second equivalence note that $h$ and $sh+1$ are coprime, so the character is primitive on both end tori. A coherent minimizer has one circle on each end and $h$ at every other torus. The two end circles again belong to one component and no other nonzero component is possible. Thus norm $hn$ means this connected surface is planar. Capping the other rims by the prescribed meridian disks gives the annulus, with each intersection positive. Conversely drilling the annulus at these hits gives the upper bound $hn$, and $L$ gives the lower bound. This proves the fixed-slope test without assuming that the annulus itself is a fiber. It does not supply such an annulus automatically.

## 5. The unit step and actual markings

In (1), failure of $\phi+u-v$ to fiber is equivalent to the existence of a top-face piece $H$ with
$$
                        H(\phi)=n-2,\quad H(u)=1,\quad H(v)=-1.
$$
This is exactly $p=1$ in (3). Equivalently, among the finite orbit and prong directions of [the return-cone calculation, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95a3024eed748ee33052c67b3e460caed802209c/research/return-cones-after-restoring-meridians.md) there must be a direction $O$ with
$$
                              u(O)=0,\qquad v(O)=\phi(O).
$$
Indeed both $u$ and $\phi-u$ lie in the closed cone, by the positive ray and equation (3) of the norm-one theorem. Thus $0\le u(O)\le\phi(O)$ and likewise for $v$. The sum $u+(\phi-v)$ fails strict positivity exactly as stated.

For instance suppose several arrows have a common head or a common tail. For each write $u_i$ here for the **whole class** indexed by its noncommon end $i$. Form a set $A_i$ of all pieces $H$ with $H(\phi)=n-2$ and $H(u_i)=-1$. Then
$$
              \phi+u_j-u_i\ \text{fibers}
                      \quad\Longleftrightarrow\quad A_i\subseteq A_j .
$$
This gives a simultaneous check for all ordered pairs using just one layer of face data.

Now fix true meridian markings of positive degrees $m_l$. To kill an end meridian by $\phi+s\eta$ with integral $s>0$ one needs exactly $\eta(\mu_l)=-1$ and $s=m_l$. In fact $(\phi_l,\eta_l)$ is an integral basis by the unit rim evaluation. Hence $(m_l,\eta(\mu_l))$ is primitive. An integral cancellation forces the stated pair of values. When the shear succeeds, cap every end with zero meridian degree and retain the others with their actual markings. All other actual knots are preserved.

In particular, in a minimum admitting such same-source deletions, consider only the arrows of the preceding common-head or common-tail family with $m_i=1$ and $u_i(\mu_i)=1$. Their sets $A_i$ must be pairwise incomparable, since any inclusion gives a successful deletion at $i$. The same incomparability holds in the subfamily with $m_i=1$ and $u_i(\mu_i)=-1$ by reversing the ordered pairs. These tests distinguish forcing the two-torus direction, making a meridian cancellable, and realizing the required annulus.

## 6. Reproduction

Use [test_pants_support.py](test_pants_support.py) from the repository root with Python 3.10 or later. For input weights $m$ and signed linking matrix $Z$ with zero diagonal in an integral homology sphere, the page restrictions are $(m_i,c_i)$ with $c=Zm$. The coherent rim rows can be taken as
$$
                     A=\operatorname{diag}(c)-\operatorname{diag}(m)Z.
$$
For a class of meridian values $v$ the torus restrictions are $(v_i,(Zv)_i)$. The program checks that all page restrictions are primitive, then uses the first $b-1$ rim rows and a time-one row as an integral basis. For specified rim values it solves for a character and fixes the remaining multiple of $\phi$ by a spare torus.

The output uses zero-based labels. The two-torus list is a homology calculation and includes the signed integer step for each end that can be killed arithmetically. The pants list is only a list of candidates, filtered by the two patterns and the component partition in the norm-one theorem. The reported twist caps use coefficients in the actual meridian, preferred longitude basis under the hypotheses of the [annulus twist comparison](pants-annuli-and-actual-sublink-descent.md). Matched pairs are indices into the candidate list. A pair gives the norm-two conclusion only if both pants exist. One can use the [page arc tests](single-puncture-strips-and-two-arc-disk-tests.md) for geometric witnesses.

Here is a formal lattice example with the path $0,1,2,3,4$, all signs positive. The two supported pairs are $0,1$ and $3,4$. Among the candidates is the middle coordinate character with spare partition $\{0\},\{4\}$ and conditional slope $(1,-1)$ at label $2$. The matrix alone certifies neither hyperbolicity nor that this character has norm one.

~~~sh
python3 research/test_pants_support.py <<'INPUT'
{"weights":[1,1,1,1,1],
 "linking":[[0,1,0,0,0],[1,0,1,0,0],[0,1,0,1,0],
            [0,0,1,0,1],[0,0,0,1,0]]}
INPUT
python3 research/test_pants_support.py --test
~~~

The built-in test exhausts signed simple edge data on four labels for three weight lists and binary edge data on five labels for two weight lists. Of 4,235 arrays, 662 pass the lattice checks. The 1,824 two-torus pairs agree with a separate test of the outside two-column minors. There are 4,260 pants candidates including 264 with nonempty partitions in the second pattern and 1,972 conditional matches of arrows. These are arithmetic checks only.
