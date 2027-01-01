# Actual short sublinks can require all six high labels

Consider a pure planar pseudo-Anosov fibration with one rim per torus and positive degrees on the actual meridians $\mu_i$. Write $D_i$ for the full stable boundary track and
$$
              d_i=\Delta(\mu_i,D_i),\qquad E=\{i:d_i\le1\}.
$$
When retaining labels we fill the others along their **actual meridians**.

**Theorem.** There is a nine-component example in the ordinary $S^3$ with all meridian degrees one and every component individually bounding an embedded disk. There are just three labels in $E$. For **every** proper $C\supseteq E$, the exterior of the actual sublink on $C$ has no connected planar fibration with one rim per torus. Thus even allowing five extra labels does not suffice. This excludes all choices of character, all cones and every presentation for the [tight height test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95a3024eed748ee33052c67b3e460caed802209c/research/actual-sublinks-by-height-elimination.md).

We verify the geometric hypotheses here. The [Alexander width calculation](alexander-width-after-actual-restoration.md) proves the obstruction. It includes a five-component example by hand, the nine-component example with a finite integer verifier, and two seven-component cases. In one of the latter $E$ includes both intersection-zero and intersection-one labels. There is also a four-component example in §5 with one high label and an elementary obstruction on $E$.

These statements concern the specified sublinks. In the ordinary sphere one has many smaller books. The examples impose neither a minimum among books nor a positive lower bound on the Heegaard genus of the source. They do not settle a forcing question with those extra hypotheses.

## 1. A signed path with its actual markings

Use a disk with $n\ge3$ punctures in linear order. Take the braid axis $y$ and the closure of the pure braid
$$
 \beta=A B,\qquad
 A=\prod_{j\ {\rm odd}}\sigma_j^2,\qquad
 B=\prod_{j\ {\rm even}}\sigma_j^{-2},\qquad 1\le j<n.
$$
Use composition of maps, with $B$ applied first. The positive full twist about a consecutive pair rotates the enclosed disk by one positive turn. Denote strand meridians in this initial $S^3$ by $\rho_i$ and zero longitudes by $\lambda_i^0$. The axis meridian is the disk book time $T$. The time degree is one on $T,\lambda_i^0$ and zero on the $\rho_i$. Write $s_j=(-1)^{j-1}$ for $1\le j<n$, and $s_0=s_n=0$. The strand pair linkings are $s_j$ on consecutive pairs and zero otherwise, by additivity of pair windings.

Keep $T$ as the axis marking. Fill the strands at the slopes
$$
               \mu_i=p_i\rho_i+\lambda_i^0.
$$
Our principal choice for even $n\ge4$ is
$$
                         p=(1,3,2,\ldots,2,1).                         \tag{1}
$$
There are $n-3$ entries equal to two. At $n=4$ we also use its reverse. We use (1) for the nine-component theorem at $n=8$. The resulting closed manifold is $Q$. Take the $n$ filling cores together with the axis as the actual link. Thus the original braid exterior with its indicated markings is exactly the exterior in question. The old disk time gives a connected planar page with $n+1$ rims, one per torus, and all the actual degrees are one.

## 2. Stable directions in the specified framing

For this signed path the pseudo-Anosov suspension has
$$
       D_y=(n-2)T,\qquad D_i=\lambda_i^0+e_i\rho_i,\qquad
                        e_i=s_{i-1}+s_i,                               \tag{2}
$$
up to the simultaneous choice of flow orientation. In particular $d_i=|p_i-e_i|$. The meridian coefficient in (2) matters even at an end strand with only one incident pair.

Here are details. Use circles of radius $3/5$ around successive midpoints of points spaced one unit apart. The circles of each parity are disjoint. Adjacent circles meet twice. The lenses are once-punctured bigons, the two end disks after removing their lenses are once-punctured bigons too, and the remaining inner regions are unpunctured quadrilaterals. The outside region contains just the marked point obtained by shrinking the disk boundary. It has $2(n-2)$ corners. This describes filling multicurves for Thurston's two-multicurve construction.

For precision take a positive eigenvector $w$ of the intersection adjacency matrix of the path of curves (weight two on each edge), with eigenvalue $c>0$. At each crossing put a rectangle of horizontal length the weight of the vertical curve and vertical length the weight of the horizontal curve, taking the odd curves horizontal. Side gluings along the curves are translations or half turns. The circumference of each cylinder is $c$ times its height. Collapsing the complementary polygons to vertices gives a half-translation sphere. A polygon of $r$ corners gives angle $r\pi/2$. In particular the strands have one prong apiece and the axis has $n-2$.

The affine horizontal twist and the opposite vertical twist have derivatives, with the axes chosen consistently,
$$
             H=\begin{pmatrix}1&c\\0&1\end{pmatrix},\qquad
             V=\begin{pmatrix}1&0\\c&1\end{pmatrix}.
$$
The product has trace $2+c^2$. Its two invariant line fields give the pseudo-Anosov foliations. The cylinder maps fix their boundary saddle connections pointwise. To keep track of the framing compare them to supported twists equal to the identity near the cylinder boundaries. Interpolate linearly between the supported displacement function across each cylinder and the affine one. At each cone vertex this gives on directions the shear path with parameter from zero to $c$, lifted with the horizontal, respectively vertical, boundary rays fixed. This can be seen in each adjacent half-plane separately by measuring transverse distance from the cylinder boundary. The displacements at the far boundary are taken modulo the full circumference.

The expanding eigenline has a ray in the open positive quadrant. Under the positive vertical shear and then the horizontal shear its direction stays inside that quadrant and returns to the same ray. Hence in the lifted angular coordinate there is **no extra turn** at any vertex. Equivalently interpolate the two factors one at a time in the product. The lifted eigenray stays in the same quadrant throughout. The stable ray gives the same slope by the cyclic ordering of the two invariant families on the blown-up circle. Thus the boundary tracks are in the framing of the supported twists, one time turn per prong. For that framing the outer boundary is fixed, and the small disk at each moving puncture rotates rigidly once with each incident positive full twist and once backwards with each negative one. A nearby parallel point has this relative winding, which is exactly the linking with its strand in the disk braid closure. This proves (2).

Put $q_i=p_i-e_i$. For (1) we have
$$
             q=(0,3,2,\ldots,2,0),\qquad E=\{y,1,n\}.                 \tag{3}
$$
The same set $E$ applies to the reverse choice at $n=4$.

## 3. The closed source and the strand disks

Forget the axis for this paragraph. The strand link is a linear connected sum of signed Hopf links. Indeed the last pair twist can be moved to the end of the braid word by commuting it past disjoint pairs and cyclically moving a block if necessary. Closing the last strand, which takes part only in this full twist, attaches a small signed meridian to its neighbor. Repeat on the remaining word, allowing the little meridian to slide along its component. This gives the asserted chain, with each added meridian in a separate little ball. In this argument the axis need not be kept in place.

Let $L_j$ be the determinant on labels $1,\ldots,j$ of the tridiagonal matrix with diagonal $p$ and consecutive entries $s_i$. Write $R_j$ for the determinant on $j,\ldots,n$. Empty determinants are one. Expansion gives $L_j=p_jL_{j-1}-L_{j-2}$ starting with $L_0=1,L_1=p_1$, and the reverse recurrence for $R$. For (1) we have
$$
\begin{aligned}
          L_0&=1,\quad L_j=j\ (1\le j<n),\quad L_n=1,\\
          R_1&=1,\quad R_2=2,\quad R_j=1\ (3\le j\le n+1).
\end{aligned}                                                          \tag{4}
$$

We recall why these determinants check the **actual** knot types. Rolling in a chain of integrally filled meridians from the left up through $j$ gives a solid torus at the place of that branch, with effective slope $(L_j,L_{j-1})$ on the last component, in meridian and zero longitude coordinates. To pass one step, take a tube of the next component containing its little meridian. Removing the two knots in this tube gives a pair of pants times a circle, the circle being the meridian of the next component and the zero longitude of the little meridian up to sign. The next integral slope meets that circle once, so filling there gives a thickened torus. Attaching the incoming solid torus therefore gives a solid torus. On the outside the new numerator and denominator are $(pD-N,D)$ for incoming $(D,N)$, by the two Hopf longitude relations with the same sign. This is the recurrence, including when a numerator vanishes. The right branch works in reverse.

Leaving an end unfilled gives a solid torus exterior. Closing it gives the ordinary $S^3$ by genus-one gluing since $|L_n|=1$. At any interior $i$, before attaching the two rolled-in tori one has the exterior of an unknot with two parallel cores removed, again a pair of pants times a circle. The two slopes have distances $|L_{i-1}|$ and $|R_{i+1}|$ from that circle. If either is one the result is a solid torus. In (4) this holds at every interior label, and the same follows on reversal. Thus every strand core is an unknot in the known sphere.

## 4. The full peripheral words and the axis disk

Use free disk meridians $x_1,\ldots,x_n$ representing the $\rho_i$, based in order from the boundary. Put
$$
           P_i=x_i x_{i+1}\ (1\le i<n),\qquad P_0=P_n=1.
$$
Let $a_i$ be the adjacent odd pair product and $b_i$ the adjacent even pair product, using one for a missing pair. The automorphisms $A_*,B_*^{-1}$ act on $x_i$ by conjugation by $a_i,b_i$, respectively. Use the suspension convention $T^{-1}vT=A_*B_*(v)$. Applying this to $B_*^{-1}(x_i)$ shows that the presentation on the $x_i,T$ has exactly the rows
$$
             [w_i,x_i]=1,\qquad w_i=b_i^{-1}T a_i x_i^{q_i}.           \tag{5}
$$
Indeed the $B_*^{-1}(x_i)$ form a free basis and the last power does not affect the commutator.

The word $w_i$ is the marked slope $\mu_i$. To check the peripheral identification, $b_i^{-1}T a_i$ centralizes $x_i$ and hence belongs to its peripheral subgroup. This also follows directly from the cusp stabilizer in the finite-volume hyperbolic interior of the bundle. Its degree is one. Its abelianization is $T+s_{i-1}x_{i-1}+s_i x_{i+1}+e_i x_i$ in additive notation, omitting nonexistent neighbors. The first three terms give the preferred longitude by linking. Restriction to this torus is detected injectively in homology by the independent time and $x_i$ coefficients. This proves the identification. For any omitted label replace the corresponding row (5) by $w_i=1$, since that relation implies its commutator.

For the exterior of $y$ in $Q$ impose every $w_i=1$. Equivalently read the recursion
$$
           P_i=T^{(-1)^i} P_{i-1}x_i^{(-1)^i q_i},\qquad
           x_{i+1}=x_i^{-1}P_i\quad(i<n),\qquad P_n=1 .                \tag{6}
$$
For (1) write $X=x_1$. Then $P_1=T^{-1}$ and $x_2=X^{-1}T^{-1}$. Put $Z_i=T P_{i-1}$ at even $i\ge4$. We have $P_2=x_2^3$, $x_3=x_2^2$, and $Z_4=P_2 x_3^{-2}=x_2^{-1}$. At each even $4\le i<n$,
$$
 \begin{aligned}
     P_i &=Z_i x_i^2,\qquad x_{i+1}=x_i^{-1}Z_i x_i^2,\\
     Z_{i+2}&=P_i x_{i+1}^{-2}=x_i x_{i+1}^{-1}=x_i^{-1}Z_i^{-1}x_i .
 \end{aligned}
$$
The last condition $P_n=1$ says exactly $Z_n=1$ since $q_n=0$. Thus $x_2=1$ and all generators reduce to powers of $T$. For the reversed row at $n=4$, $P_2=x_2^2$, $x_3=x_2$, $P_4=P_2x_3^{-3}=x_2^{-1}$ with the same conclusion. The group is infinite cyclic. In the already identified $S^3$ the preferred longitude therefore bounds an embedded disk by Dehn's lemma, and adjoining the collar gives the axis disk.

### A further example with some intersection-one labels

Take $n=6$, $p=(0,a,1,0,-1,3)$ with $a=3$. Then $q=(-1,a,1,0,-1,2)$ and $E=\{y,1,3,4,5\}$. The prefix determinants are $1,0,-1,-1,1,0,-1$ and the suffix determinants are $-1,a+3,1,-3,-4,3,1$ in increasing index order. Thus the same strand argument applies.

For the axis write $u=X^{-1}T^{-1}X=x_2$, $W=Xu^a=T^{-a}X$. Then (6) gives
$$
\begin{aligned}
    P_1&=T^{-1}X,& P_2&=W,& P_3&=T^{-1}u,\\
    P_4&=u,& P_5&=u^{-1}Wu,& P_6&=u T^{-1}W u .
\end{aligned}
$$
For example $x_3=u^{-1}W$, $x_4=W^{-1}u T^{-1}u$, $x_5=u^{-1}T u^{-1}W u$ and $x_6=u^{-1}W^{-1}u T^{-1}W u$. Hence $P_6=1$ is equivalent to $T^{-a-3}X=1$. This proves the axis disk as well. We use just $a=3$ for the Alexander obstruction.

## 5. A smaller obstruction visible just in linking

Take $n=3$ and $p=(1,1,2)$. Then $q=(0,1,3)$, so $E=\{y,1,2\}$. The prefix determinants are $1,1,0,-1$ and the middle component has a unit left determinant. Thus the closed source and the three strand disks follow as in §3. For the axis, (6) gives $P_1=T^{-1}$, $P_2=x_2$, $x_3=1$, $P_3=T^{-1}x_2=1$. Hence $x_2=T$, $x_1=T^{-2}$ and the axis also bounds a disk.

In the strand surgery matrix the inverse is
$$
                       \begin{pmatrix}
                        -1&2&1\\2&-2&-1\\1&-1&0
                        \end{pmatrix}.
$$
Up to sign its off-diagonal entries give core linkings, and its row sums give core linkings with the axis up to sign. Indeed use small meridians as parallels of the integral filling cores. The surgery correction to linking subtracts the product of the two linking vectors against this inverse, obtained by adding the required rational multiples of the surgery longitudes to a bounding surface. The old axis vector is $(1,1,1)$ and the small meridians have coordinate vectors. Thus in $E$ the first core has both linkings even.

For any $t$-component link in an integral homology sphere a pure planar fibration requires the graph of nonzero pairwise linkings modulo **every** prime to be connected. Indeed the oriented page rims generate a rank $t-1$ direct summand of first homology with just their sum as relation, by the homology sequence of the pure planar bundle. A graph partition modulo a prime into two nonempty sides would put the rim vectors of each side in disjoint coordinate subspaces of meridian homology, using the preferred longitude rows. This would split the sum relation into two independent ones modulo that prime. Applying this at two rules out such a fibration on $E$ here.
