# Active tori in a long interval of pure planar times

Let $X$ be a compact oriented surface bundle with a pure planar time $\phi$ on $b\ge3$ tori. This means a connected planar fiber with one oriented rim $\rho_j$ on each torus. Suppose
$$
             \phi_t=\phi+t\lambda,\qquad t=0,\ldots,D
$$
are pure planar times, with $\lambda$ nonzero and integral and $D\ge2$. This holds if just the endpoints are pure planar in one open fibered cone. Indeed every intermediate integral point fibers and has norm $b-2$, hence is primitive with a planar page by the boundary count.

Call a torus active if $\lambda$ has nonzero restriction and neutral otherwise. Write
$$
     d_j=\lambda(\rho_j),\qquad
     g_j=\operatorname{div}(\lambda|_{T_j}),\qquad
     r=\#\{j:g_j>0\},\qquad B=\sum_j g_j
$$
with divisibility zero for a zero restriction. In fact the active labels are exactly those with $d_j\ne0$. Otherwise $\lambda_j$ is an integral multiple of $\phi_j$, and primitivity at times $0,1,2$ forces this multiple to be zero. The $d_j$ sum to zero, and $r\ge2$ since the rims generate the kernel of $\phi$ on homology.

**Theorem.** Assume any one of the following ranges.
$$
 \begin{array}{c|c}
       D & \text{active count}\\ \hline
       \ge4 & \text{arbitrary}\\
       3 & r\le15\\
       2 & r\le7
 \end{array}                                                       \tag{1}
$$
Then
$$
                         |d_j|=g_j\quad\text{for every }j.          \tag{2}
$$
In other words, on every active torus $\phi_j$ and $\lambda_j/g_j$ form an integral basis. There is a topological reduction behind this assertion.

1. Cap all neutral tori at their common rim slopes, leaving $Y$ on the $r$ active labels.
2. If $Y$ is not already a product with a circle, some JSJ torus has zero restriction of $\lambda$. Split there and cap the two resulting ports at their common rim slope. Repeat separately on both sides.
3. This terminates in products of planar surfaces with a circle, with circle class of time one annihilated by $\lambda$. The active labels are partitioned among the products, each part of size at least two and of signed sum $\sum d_j=0$.

In particular if there is no nonempty proper zero-sum subset, $Y$ itself is a product. The intermediate fillings are auxiliary. A torus used after a cap need not have been a JSJ torus before it.

The reduction gives [restrictions on actual marked links and local sets](long-planar-intervals-and-local-sublinks.md) and an [exact Alexander specialization on the entire plane](alexander-polynomials-on-a-long-planar-interval.md). There is also a bound using only one-prong neutral punctures in §4 below.

## 1. Cutting pure planar fibrations

We use the usual description of the JSJ pieces of a pure planar bundle with at least three tori. For clarity, apply Nielsen–Thurston reduction, with boundary parametrizations forgotten. Every curve in the invariant reduction system is fixed up to isotopy. It separates a labeled set of holes from its complement, and two disjoint curves with the same separation are parallel. Both sides are preserved. The complementary pages are planar with at least three holes, and the first return on each is pure. A periodic pure sphere map with at least three marked points is trivial up to free-boundary isotopy.

Thus one obtains pseudo-Anosov bundles and products of planar surfaces with a circle. The suspension tori are incompressible, and each has just one rim. The pseudo-Anosov interiors are hyperbolic by fibered hyperbolization. Between neighboring products amalgamate across a torus if their circle slopes coincide. The union is again a product with its pure section, since the common circle has time one after orientation. More explicitly, a time-one circle and a time-zero rim give matching bases up to orientations along the seam. The remaining decomposition is the JSJ decomposition by the torus decomposition theorem. Product bases here have negative Euler characteristic, so their fiber slopes are intrinsic.

Apply the description separately to every pure time and use JSJ uniqueness up to isotopy. Thus on the same pieces the restricted times are pure planar and are primitive on every seam. The dual graph is a tree. A piece with $a$ boundary tori has $a\le b$, as is also seen by adding the negative Euler characteristics of the pages. If a torus cutting the tree has zero $\lambda$ restriction, all times have the identical restriction there. Cutting and capping by those rims therefore retains the whole interval. Each side has at least two of the original labels by essentiality.

On a product $P\times S^1$ with $\chi(P)<0$, every pure planar time takes value $\pm1$ on the circle. Indeed the free nonabelian page kernel has trivial center, so the central circle has nonzero value $k$. The page group projects isomorphically onto a subgroup of index $|k|$ in $\pi_1 P$, by reduction of the base character modulo $k$ and primitivity. The two planar pages with the same number of rims have equal Euler characteristic, forcing $|k|=1$. Thus $\lambda$ kills the circle on every such piece, since the values are affine in $t$.

## 2. A piece with no neutral torus

Suppose a pseudo-Anosov piece has $a$ tori and $\lambda$ is nonzero at all of them. The interval on it belongs to a single open fibered cone. Indeed all norms are $a-2$, and a maximizing linear functional at the first interior time must attain that same value at both endpoints by convexity. A fibered point has a unique such functional. The [long shear bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/no-pants-in-a-long-planar-shear.md) gives
$$
                          D\lceil a/4\rceil\le a-4.                 \tag{3}
$$
Thus $D\ge4$ is impossible, $D=3$ requires $a\ge16$, and $D=2$ requires $a\ge8$.

At each stage after the caps in the theorem there are at most $r$ boundary tori, all active. Suppose there is no neutral JSJ torus. Then every piece has all its tori active, so (3) excludes every pseudo-Anosov piece in the ranges (1). All pieces are products. At a seam $\lambda$ kills both adjacent circle slopes, which are distinct by the JSJ description. This forces a neutral seam, a contradiction. Thus in the absence of a neutral seam there is a single product.

## 3. The annulus and the terminal labels

The initial caps extend all the fibrations by their disk mapping tori, since the restricted characters on each capped torus are the same primitive character. The same argument works after splitting on any neutral seam. All resulting pieces still have the original restricted times on their surviving physical tori. Splitting strictly reduces the number of surviving labels in each child, so §2 applies inductively.

A bundle with two surviving rims is the mapping torus of a pure annulus map, hence a thickened torus. Here there is an extra point about the slope. Such a terminal piece was formed by at least one cap at a neutral torus, either an original neutral port since $b\ge3$, or a cut seam. A time-one element there gives, after the cap, a class $F$ of time one with $\lambda(F)=0$. It and either surviving oriented rim give a basis of first homology, by the annulus bundle sequence. Thus $F$ can serve as the product circle, by changing it by an integral multiple of the rim from any initial section of time one. Without the neutral port a general thickened torus with two arbitrary independent characters would not justify this step.

On every terminal product, at each torus a time-one circle and a time-zero rim are a basis. This proves (2). The oriented rims on the surviving tori are the original ones with the induced orientation. Their sum vanishes in the product, giving the zero-sum assertion on each part.

## 4. Counting only one-prong neutral labels

Here suppose $X$ itself is pseudo-Anosov. This paragraph needs only $D\ge2$, with no upper bound on $r$. Let $h$ count the neutral tori whose punctures have **one** prong for $\phi$. Then
$$
              D\lceil B/4\rceil\le r+h-4 .                          \tag{4}
$$
In particular the two-active case costs at least $D+2$ such one-prong punctures. This is sharp by the [ordered pair twists](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1da390f3cb1979ed969d5b4493fee0b96df27c2b/research/ordered-pair-twists-and-exact-shear-endpoints.md) using even $n\ge4$ and the two extreme interior integers, so $D=n-2$ and there are just $n$ neutral labels.

Indeed cap all other neutral punctures. The original pseudo-Anosov foliations extend over all the capped punctures as regular points or singularities of at least three prongs, so the return remains pseudo-Anosov. The whole interval extends as before. The active restrictions are unchanged. On this bundle of $r+h$ tori the step has even norm $x'$ by norm parity and tangency. The no-pants and length estimates of the long shear bound give
$$
                   B\le 2x',\qquad D x'\le 2(r+h)-8.
$$
This yields (4). The same proof works starting at the other endpoint. If all labels are active this recovers the thresholds used in (3), while neutral regular or higher-prong labels cannot help satisfy (4).
