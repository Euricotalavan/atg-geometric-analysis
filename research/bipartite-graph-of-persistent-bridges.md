# A bipartite graph for persistent bridges

Use the [pure planar bundle and time](arc-periods-and-weighted-saddles.md) of the arc-period theorem. On each torus prescribe one primitive unoriented slope $\mu_i$ of positive time degree $m_i$, oriented to have $\phi(\mu_i)=m_i$. These may be the true meridians. The calculation only uses integral marked homology. In particular it can be repeated with different prescribed slopes.

**Claim.** A gap longer than one turn whose ends follow prescribed slopes requires an edge in an explicitly computable bipartite graph. Each such actual gap also gives a splitting of the page class into two integral norm-minimizing planar pieces. The converse to the edge test is not asserted.

## 1. The test

The oriented rims $\rho_i$ generate $\ker(\phi:H_1X\to\mathbb Z)$ with the single relation $\sum\rho_i=0$. Indeed the return acts trivially on the homology of the planar fiber, so this follows from the mapping-torus exact sequence. Take the unique time-one class $\tau_i$ in each boundary torus satisfying
$$
               \mu_i=m_i\tau_i+r_i\rho_i,\qquad 0\le r_i<m_i .
$$
For $m_i>1$ the residue is nonzero by primitivity. We use the same symbols for classes in $X$.

For distinct labels $i,j$ of degree at least two, form the unique character $\eta$ having
$$
      (\eta(\rho_k))_k=e_i-e_j,\qquad \eta(\tau_i)=0 .
$$
Join the pair exactly when
$$
     \eta(\tau_j)=1,\qquad
     \eta(\tau_k)\in\{0,1\}\quad(k\ne i,j),                           \tag{1}
$$
with both values represented among the spare labels. Reversing $i,j$ uses $\phi-\eta$ whenever (1) holds. Thus the graph is undirected.

For any zero-sum integral rim vector $D$, choose a character $\xi_D$ with that rim vector, unique up to an integral multiple of $\phi$. The pairing
$$
                  B(D,E)=-\sum_k D_k\,\xi_E(\tau_k)
$$
is well-defined, integral and bilinear. It is symmetric since the sum of the evaluations of $\xi_D\smile\xi_E$ on the oriented boundary tori vanishes. The bases $(\rho_k,\tau_k)$ have the same orientation sign on every torus.

Put $H(i,k)=B(e_i-e_k,e_i-e_k)$. Every edge has $H(i,j)=1$, and for any fixed root $o$,
$$
                 H(i,o)-H(j,o)=2\eta(\tau_o)-1 \in\{-1,1\}.          \tag{2}
$$
This follows by factoring the difference with the symmetric pairing and using the defining values. Thus $H(i,o)\bmod 2$ is a two-coloring. In fact the integer heights relative to every root change by exactly one.

When $X$ is a link exterior in an integral homology sphere, one may do this directly with the oriented meridians as basis, preferred longitudes given by the linking matrix, and actual oriented page rims. In a consistent orientation convention those rims are $c_i\mu_i-m_i\ell_i^0$ up to a common sign, with $c_i=\phi(\ell_i^0)$. Keeping the actual oriented rims in the computation avoids any sign choice at the different ends.

## 2. One turn of an actual arc

Suppose a long gap exists as in the claim. Its two distinct labels $i,j$ have degrees at least two. Choose a closed unit interval strictly inside the gap with regular end times. The initial arc $a$ and the final arc $a'$ on the same actual page are disjoint, including at their endpoints. Indeed these are distinct slots on each transverse circle and distinct arcs in the regular intersection. They are related by one return up to free endpoint isotopy.

There is an embedded rectangle in $X$ sweeping from $a$ to $a'$ with sides tracing exactly the two endpoint paths on the tori. Between events use the actual arcs. At a null-circle exchange use the arc isotopy across the page disk and band, over a small time interval with the prescribed endpoint motion. To do so one can first freeze the endpoint motion by a collar isotopy, interpolate the arcs relative to the fixed endpoints, and undo the collar change. All other events in the open interval leave this arc untouched. Times in the interior occur just once, and the two end arcs are disjoint. The rectangle need not avoid the surface that supplied the gap.

The page cut by $a,a'$ has two sectors with nonempty spare sets $A,A'$ by the two-turn argument. Each sector is a disk with its indicated spare holes, with the two arcs on the outer boundary. Glue the rectangle along the two arcs to each sector separately. The sector boundary traverses the arcs in opposite directions between $i$ and $j$, so its page orientation extends. Each result is planar, with the spare holes and one boundary on each of $T_i,T_j$. After rounding these are properly embedded surfaces. Their rectangles have opposite orientations, hence their dual integral classes $\eta,\eta'$ satisfy
$$
                     \eta+\eta'=\phi .
$$
Their negative Euler characteristics sum to $|A|+|A'|=b-2=x_X(\phi)$, where $x_X$ is the Thurston norm. Thus each realizes its norm and both lie in the closed cone on the original fibered face, by equality against a supporting functional at $\phi$.

## 3. Recovering the normalized character

On a spare torus the first class restricts to $\phi$ or zero according as its rim belongs to $A$ or $A'$. Its two other rim evaluations are units since each of those boundaries uses a rectangle side of time length one and a page rim interval. They sum to zero. Choose the sector giving $+1$ at $i$ and $-1$ at $j$.

On $T_i$ the boundary of this sector with rectangle runs along a fraction $u$ of the oriented page rim and a straight one-turn segment along the prescribed slope, in one direction or the other. In affine torus coordinates its displacement is
$$
                     u\rho_i\ \pm\ \mu_i/m_i,\qquad 0<u<1 .
$$
Here the rim fraction is strict by distinctness of the slots. Intersecting with $\mu_i$ gives $|\eta(\mu_i)|=u m_i<m_i$. The complementary sector gives $|\eta'(\mu_i)|<m_i$ as well. Their evaluations sum to $m_i$, so both are strictly positive. The same holds on $T_j$.

Now $\eta(\mu_i)=m_i\eta(\tau_i)+r_i$ forces $\eta(\tau_i)=0$, while $\eta(\mu_j)=m_j\eta(\tau_j)-r_j$ forces $\eta(\tau_j)=1$. The spare restrictions prove all of (1). If the norm or the supporting functional at $\phi$ is supplied, the test can be sharpened by requiring
$$
            x_X(\eta)=\#\{k\ne i,j:\eta(\tau_k)=1\}
$$
and the complementary equality for $\phi-\eta$, or just their necessary linear equalities with that functional. The bipartite conclusion survives deletion of edges.

## 4. Using both ends of each long interval

For a transverse circle of degree $d$ and a real $-1\le a\le1$ define
$$
\begin{split}
       W(0,a)&=0,\qquad W(1,a)=1,\\
       W(d,a)&=(1+a)h(d) \qquad(d\ge2,\ a\le0),\\
       W(d,a)&=(1-a)h(d)+a\,k(d) \qquad(d\ge2,\ a\ge0),
\end{split}
$$
where $h(d)=\lfloor d/2\rfloor+1$ for positive $d$, $k(2)=2$, and $k(d)=d+1$ for $d\ge3$.

Give each boundary circle $p$ of the arc-period theorem a parameter $a_p$ in this range. Whenever a long interval can join two circles, require $a_p+a_q\le0$. It suffices to impose this on distinct end labels connected by (1), using their actual boundary slopes, and only on opposite crossing signs. On unused or horizontal tori choose any time-one slope when setting up the test. This cannot affect (1) at two other labels, since the character vanishes on all spare rims. Then
$$
                   \sum_p W(d_p,a_p)\le4(-\chi(F)).                 \tag{3}
$$
Indeed $s_p\ge h(d_p)$ and $0\le l_p\le s_p$ give $s_p+a_p l_p\ge W(d_p,a_p)$ for nonpositive $a_p$. For nonnegative parameters interpolate between $s_p\ge h(d_p)$ and $s_p+l_p\ge k(d_p)$ in degrees at least two. At degree one no long interval occurs. Sum over all circles. Each long interval has matching ends and contributes a nonpositive parameter sum. The saddle count gives (3).

In particular, on an independent set of labels of degrees at least three one can charge **degree plus one** per circle, giving those labels parameter one and every other label parameter minus one. This still pays for long intervals reaching an arbitrary outside circle. The parameter need not be constant across an independent set.
