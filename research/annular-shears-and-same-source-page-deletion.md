# Annular shears and same-source page deletion

Let $X$ be the exterior of a marked link with $b\ge4$ components in a closed oriented integral homology sphere $Q$. Write $\mu_l,\lambda_l$ for the actual meridian and preferred longitude, and $Z$ for the linking matrix with zero diagonal. Suppose $\phi$ is a fibration with connected planar page, one rim per torus, and $\phi(\mu_l)=m_l>0$ after orientation. Put $n=b-2$.

The aim is to delete page holes by **restoring actual meridians**, preserving the entire remaining link in $Q$. No disk hypotheses are needed. The main criterion uses one properly embedded annulus in a thickened torus. There is also a [finite diagram test](circuits-of-an-annular-braid-diagram.md) and a [twelve-rim example](examples-of-actual-annular-page-deletion.md).

## 1. Which two tori to use

Choose two labels $i,j$. Look for relatively prime integers $a_i,a_j$, allowing one to be zero, such that
$$
                          z_{li}a_i+z_{lj}a_j=0\qquad(l\ne i,j).         \tag{1}
$$
Equivalently the two columns restricted to the other rows have rank less than two. Let $\eta$ be the character with meridian values $a_i,a_j$ there and zero elsewhere. Condition (1) says it vanishes on **both** directions of every other torus.

For any positive integer $k$ keep track of the two numbers
$$
                            m_i+k a_i,\qquad m_j+k a_j.                 \tag{2}
$$
One may first negate $\eta$. The cases of interest have at least one zero in (2). A leaf $i$ of the nonzero linking graph, with neighbor $j$, always gives the choice $\eta=-e_i$ and $k=m_i$, where $e_i$ is the linking character with $K_i$. The [unit leaf statement](poincare-r03-seat4-R833-the-actual-algebraic-linking-graph-of-every-pure-rational-planar-chart-is-connected-and-excludes-an-isolated-universal-hopf-block.md) alone does not address what happens to the other marked knots under a surgery.

First, $\eta$ has absolute value one on the page rim of each of $i,j$. Indeed the oriented page rims generate the full kernel of $\phi$ on integral first homology by the bundle sequence and planarity. Their sum is zero. The other rims have value zero. Any integer dividing the two remaining values divides all values of $\eta$, since there is a time-one element on a third torus on which $\eta$ vanishes. This proves the assertion by primitivity.

For the moment cap the other $n$ page rims, retaining their inverse sections as marked curves $\gamma_1,\ldots,\gamma_n$. The result before filling the two end tori is
$$
             W=(\mathbb R/\mathbb Z)_x\times [0,1]\times
                                   (\mathbb R/\mathbb Z)_t.
$$
Indeed the annulus bundle has return isotopic to the identity when boundary parametrizations are free. The original time is $t$ and $\eta$ extends since it vanishes on the capped slopes. Choose the angular sign and an integral change $x\mapsto x+u t$ so $x$ represents $\eta$, using its primitive restriction to the annulus. Each $\gamma_l$ has degree one in $t$ and zero in $x$. The markings for the original fillings are saved. These page caps only describe $X$ as the exterior of the moving points in $W$.

## 2. The annulus criterion

Use $t,x$ also for the corresponding integral cohomology classes. Suppose the given return is pseudo-Anosov. Then the following are equivalent.

1. The class $t+kx$ fibers $X$.
2. For some relatively prime integers $A>0$, $B>kA$, there is an oriented proper annulus in $W$ dual to $A t+B x$, transverse to the $\gamma_l$, with precisely $A$ intersections on **each** $\gamma_l$.
3. For some such $A,B$ there is an oriented proper annulus in that class on which the **total number of negative hits** over all $n$ strands is less than $B-kA$. Orient for positive algebraic count $A$ on each strand.

These are existence conditions on a single annulus. It need not be a page of a fibration respecting the moving points. If they hold, the classes $t+u x$ for all integers $0\le u\le k$ give connected planar pages with one rim per torus.

In particular delete exactly the end labels whose numbers in (2) are zero. At such an end the primitive kernel slope is the **original meridian**. So the fibration at $k$ extends by disk capping across the original filling. The remaining meridian degrees are nonzero and signs may be oriented anew. This gives a pure planar chart on the same $Q$ with the literal remaining knots. The temporary caps used to define $W$ are not performed in $Q$. The number of knots without disks cannot increase, and a nonempty deletion strictly improves both $b$ and the lexicographic penalty $(b+\#\{\text{knots without disks}\},b)$. The result applies whether or not a deleted knot originally bounded a disk.

## 3. The norm on this plane

We use Thurston's fibered face theorem and the integral Thurston norm $\|\cdot\|$ of $X$. The interior is hyperbolic by fibered hyperbolization, so the norm is nondegenerate. We spell out two facts which use the exact two-torus support.

First, if $A t+B x$ is a primitive fibration with $A>0$, its norm is $nA$. On each moving-strand torus the restriction has image $A\mathbb Z$ and vanishes on the old page rim. Hence there are $A$ fiber circles there and capping them gives a fibration on $W$ with the same time class. The capped connected fiber is an annulus. Indeed the kernel on $\pi_1(W)=\mathbb Z^2$ is infinite cyclic and the fiber is orientable with boundary. Thus before capping the fiber is planar with $nA$ extra holes. Each end torus has one rim, since $A,B$ are coprime. This proves the norm assertion and also gives the transverse annulus of §2 for every such fibration.

Write $\mathcal L$ for the linear piece of the norm at $t$. The classes $N t\pm x$ fiber for all sufficiently large $N$ by openness, and are primitive on the ends. Thus the first fact implies $\mathcal L(t)=n$ and $\mathcal L(x)=0$. In particular
$$
                        \|t+u x\|\ge n\qquad(u\in\mathbb R).
$$
The set of equality is a closed interval with zero in its interior. Its interior is exactly the set of parameters in the open fibered cone of $t$. Indeed the line divided by $n$ contains a relative interior point of the supporting top face at zero. Every strict intermediate point toward either endpoint stays in the relative interior of that face. The endpoints are on its boundary and cannot be fibered. No primitive fibration on the line can have larger norm by the first fact and homogeneity.

Second, any linear piece $\mathcal H$ on a top face satisfies $\mathcal H(x)\in 2\mathbb Z$. For an integral class, the parity of its norm is the parity of the total number of essential boundary circles of a minimizing surface, taking no disk components or inessential boundary circles. One can remove inessential circles by capping on a boundary collar starting with an innermost one, discard spheres and use boundary incompressibility. Closed components contribute even Euler characteristic. On each torus the remaining circles are parallel, counted modulo two by whether the torus restriction is nonzero modulo two. Take an even integral class far enough inside the cone of $\mathcal H$ that adding $x$ stays there. The first class has even norm. Adding $x$ changes that boundary parity at precisely the two ends, so the second norm is even too. This proves the claim.

## 4. Proof of the criterion

If $t+kx$ fibers, the open interval of §3 contains a rational point $B/A>k$. Clearing denominators in lowest terms supplies the first annulus of §2 by capping its fiber. Condition 2 implies condition 3.

Suppose now that $t+kx$ does not fiber. There is a linear piece $\mathcal H$ with
$$
                    \mathcal H(t+kx)\ge n,\qquad \mathcal H(x)>0 .
$$
Indeed the norm graph has reached or passed the right endpoint of its constant interval. Take an active supporting functional with positive right slope. The parity argument gives $\mathcal H(x)\ge2$, so
$$
                       \|A t+B x\|\ge nA+2(B-kA).
$$
A transverse annulus with $q$ negative hits as in condition 3 gives an embedded representative on $X$ by drilling the $nA+2q$ hits. Its negative Euler characteristic is $nA+2q$, a contradiction. The assertion for every intermediate integer follows from the interval description and the planar fiber calculation.

Thus failure of this specific refibration gives a **linear lower bound** on the geometric cost of every steeper annulus. One need not infer failure from a particular braid drawing. Conversely the [diagram construction](circuits-of-an-annular-braid-diagram.md) can supply the desired fibration directly without computing the norm ball.

## 5. A boundary check, including one-pronged ends

Let $D_l$ be the full union of oriented stable prong circles at an original boundary torus, with the suspension orientation. Put $p_l=t(D_l)$ and $d_l=\Delta(\mu_l,D_l)$, where intersection counts all circles. For a successful shear in §2 one necessarily has
$$
                   p_l+k x(D_l)>0,\qquad
                   p_l+k x(D_l)=d_l\quad\text{at a deleted end}.       \tag{3}
$$
In particular a meridian with $d_l=0$ cannot be deleted this way. A meridian with $d_l=1$ must give value exactly one. The equality in (3) follows from primitivity of the torus restriction and its kernel slope once positivity is known.

We give details of the positivity input to clarify the use of punctures. All the classes in question lie in the open cone of $t$ by §3. One uses the common suspension theorem of Fried. See [Landry, Minsky and Taylor, §7.2 before Proposition 7.2](https://arxiv.org/pdf/2008.04836#page=47) for the inclusion into a single fibered cone after drilling **interior** singular orbits. In particular the old boundary classes can still be evaluated there.

For a reduction to the fully punctured flow statement with no low-prong exceptions, take the cyclic cover of the original page given by sending every oriented rim to $1\bmod b$. This respects the sole rim relation and the pure return lifts. Use the mapping torus of a lift as a cover of $X$. Each lifted end has $b p_l$ prongs. Pullbacks of classes in the open cone of $t$ lie in the same open fibered cone upstairs. Indeed rational points on any rational segment there pull back to fibered rays, since a fibration lifts, possibly with a disconnected fiber before taking the primitive class. A change of open cones along that segment would meet a rational wall at a rational parameter.

Drill the interior singular orbits upstairs as above. The resulting manifold is obtained from a **closed** pseudo-Anosov suspension by removing all singular orbits. To see this, fill the old punctures upstairs along their lifted page rims. The extended return has singularities of at least three prongs at each such point. The suspension has no perfect fits, as for a pseudo-Anosov surface suspension. Now apply [Landry, Minsky and Taylor, §§7 and 9.2](https://arxiv.org/pdf/2107.04066#page=68) with empty cutting surface. Positivity in that cone includes the oriented unstable prong curves. Their slopes and orientations agree with the stable ones by the boundary blowup model in [Remark 4.6](https://arxiv.org/pdf/2107.04066#page=26). Every lifted prong circle covers a downstairs circle with positive degree, proving (3).

This argument concerns the particular line of §2. It places no ban on changing to a different fibered face using some other class or on finding a chart only after a meridian filling.
