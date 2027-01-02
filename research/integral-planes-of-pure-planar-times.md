# Integral planes of pure planar times

Let $X$ be a compact oriented surface bundle on $b\ge3$ boundary tori. Call a primitive fibration class a **pure planar time** if its connected page is planar with one rim per torus. Fix one such time $\phi$. Let $x$ be the Thurston norm, $n=b-2$, and $L$ the integral linear piece on the open fibered cone of $\phi$. Thus $L(\phi)=x(\phi)=n$. We count times up to overall sign.

**Classification in a plane.** Choose any rational two-plane through $\phi$ in first cohomology, using its full integral lattice. Complete $\phi$ to a basis $\phi,\eta$ and change $\eta$ by an integer multiple of $\phi$ to arrange $0\le \ell=L(\eta)<n$.

* If $\ell=0$, the pure times are precisely the integral points of the line $\phi+t\eta$ inside the open cone, with the one additional possibility $\eta$ itself. Test that possibility by $x(\eta)=n$ and fibering. The interval is bounded unless $x(\eta)=0$, in which case the entire line works.
* If $0<\ell<n$, besides $\phi$ the only candidates are
$$
                     \eta,\qquad \phi-\eta,\qquad \phi-2\eta .    \tag{1}
$$
Test each for norm $n$ and fibering. The last one excludes the first two. When $n$ is odd at most one of the three can work.

In particular if there are at least four distinct times up to sign **anywhere in the plane**, they all belong up to sign to a single cone, and form exactly its interval of integral points as above. For the tangent case with $\eta$ itself pure, there are at most two points of that interval.

## 1. A separation lemma

For any integral nonzero $w$ congruent to a unit multiple of $\phi$ modulo an integer $D>1$,
$$
                                   x(w)\ge n.                     \tag{2}
$$
Indeed divide by the divisibility of $w$, necessarily coprime to $D$. The primitive class has nonzero restriction on all tori and a connected coherent minimizer by [the congruent class theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/04eca57ee0c3bff278f1ec17034387cb8e0e89db/research/congruent-classes-and-connected-minimizers.md). Its $b$ or more boundary components suffice. Also every integral class of norm $n$ in an open fibered cone is a pure planar time, since division by its divisibility and the boundary count force a single connected planar page with precisely $b$ rims.

**Lemma.** Suppose two pure planar times are proportional by a unit modulo $D\ge3$. After orienting the second one, $\psi$, we have
$$
          \psi\equiv\phi\bmod D,\qquad
          \psi\text{ is in the open fibered cone of }\phi .
$$
The congruence up to sign follows from the [normalized Alexander congruence and unit residues](https://github.com/Euricotalavan/atg-geometric-analysis/blob/04eca57ee0c3bff278f1ec17034387cb8e0e89db/research/normalized-alexander-congruence-after-capping.md). Put $\xi=(\psi-\phi)/D$. For distinct endpoints the interior integral point $\phi+2\xi$ has norm at least $n$ by (2) at modulus two. By convexity it has norm at most $n$. A norm functional attaining equality there must attain it at both endpoints. Each endpoint is in the interior of a top-dimensional face cone, with a unique maximizing functional. Hence these are the same cone. Every integral point on this segment is again pure. For $D=2$ the same argument works whenever the midpoint can independently be shown to have norm $n$.

In particular the projective reductions modulo three of the pure times in distinct unoriented fibered cones are disjoint. One may first divide the integral lattice by its intersection with the norm kernel. Indeed this subgroup is saturated, and every integral lift of a pure time in the quotient stays in the same cone with the same norm. A projected pure time is primitive by the lower bound $n$ for integral points in open fibered cones. A congruence in the quotient lifts to an actual one by translating a representative by a kernel element. In quotient rank $r$ this gives at most $(3^r-1)/2$ unoriented cones carrying a pure time. Lines represented by nonzero reductions of classes of norm below $n$ may be omitted by (2).

## 2. Proof of the classification

Write another time as $\psi=p\phi+q\eta$, with coprime coefficients. When $q=0$ we already have the given time up to sign. When $|q|\ge3$, apply the lemma with modulus $|q|$. After the orientation specified there, $p=1\bmod |q|$ and $pn+q\ell=n$. Thus $\ell=0$.

Suppose $0<\ell<n$. Even for $|q|=1,2$ we have $|pn+q\ell|<n$. Indeed equality for $|q|=1$ would make $\ell$ a multiple of $n$. For $|q|=2$ it would force $\ell=n/2$ and $p$ even. Choose $q>0$. The strict inequality leaves $p=0,-1$ for $q=1$ and just $p=-1$ for $q=2$, up to the sign in (1). If $\phi-2\eta$ is pure, each of $\eta,\phi-\eta$ is a midpoint between one orientation of that time and one of $\phi$. Each has norm strictly below $n$ since neither pair of endpoints has a common maximizing functional. In fact $|L(\phi-2\eta)|<n$. If both $\eta$ and $\phi-\eta$ are pure, the linearity of norm parity forces $n$ even. See [the boundary proof of parity, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md), which only needs coherent minimizers with no disk or sphere components.

Now suppose $\ell=0$. The inequality $|p|n\le x(\psi)=n$ leaves $p=0$ or, after orientation, $p=1$. The former gives $\eta$ up to sign. The latter yields $L(\psi)=n$ and hence the same open cone by uniqueness. Every integral point of the stated interval works by §1. If $x(\eta)>0$, convexity and the triangle inequality bound the interval. If $x(\eta)=0$, all linear pieces vanish on $\eta$ and the interval is the whole line. Finally if $x(\eta)=n$, two pure points of the interval at integer distance $s>0$ have difference of norm $sn<2n$ by strictness at the endpoints for opposite functionals. Thus $s=1$. This finishes the proof.

One useful extra test follows from (2). A primitive class of norm less than $n$ independent of a pure time spans a saturated rank-two lattice with it. Indeed in a basis starting with the pure time its second coefficient must have absolute value one. Two independent primitive short classes in a plane therefore leave at most two projective candidates for a pure time there, by imposing absolute determinant one with each.

## 3. Why modulus two is different

Take two copies of a pair of pants times a circle and join one boundary torus of each by exchanging the oriented base rim and circle factors. This is orientation reversing. Give the circle factors respective times $a,b'$ in $\{1,-1\}$. On the pants of the first piece assign the oriented boundary circles $b',-b',0$, with the first at the seam. On the second piece use $a,-a,0$. These integral characters match.

Realize each map by adding the signed circle coordinate to a map on the pants, linear on the boundary collars. Their seam maps can be taken literally equal in the given coordinates. The page consists of two sections glued along one circle and is planar on four tori. The choices $(1,1)$ and $(1,-1)$ give congruent times modulo two. They are in distinct cones even up to sign. Both half-sum and half-difference have norm at most one. For $(1,0)$ use a pants section on the first side and on the second side a vertical annulus over an arc from the seam to the other rim with nonzero evaluation, glued along the seam. Exchange the sides for $(0,1)$. A common cone would give norm two to the corresponding midpoint. This example uses a graph manifold and proves sharpness for the stated general lemma.

See [long shears](no-pants-in-a-long-planar-shear.md) for a bound on their supports in a hyperbolic exterior, and [proportional deletion](proportional-meridian-deletion-in-any-cone.md) for a marked application.
