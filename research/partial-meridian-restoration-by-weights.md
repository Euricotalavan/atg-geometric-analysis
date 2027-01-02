# Partial meridian restoration by weights

Let $X$ be a link exterior in a closed oriented integral homology sphere $Q$. Assume a connected planar fibration with pure pseudo-Anosov return on $b\ge4$ rims, one on each torus. Orient the true meridians to give positive degrees $m_i$ for its time $\phi$. Write $Z=(z_{ij})$ for the zero-diagonal linking matrix, $\ell_i^0$ for the preferred longitude and $c=Zm$. We consider actual meridian restorations on some labels $S$, retaining a nonempty set $R$ of the other labels. The result $M$ is the exterior of the retained link.

## 1. Two criteria using only the marked homology

Construct the [bipartite graph](bipartite-graph-of-persistent-bridges.md) on the true meridian slopes. For $d\ge3$ put
$$
  t(d)=
  \begin{cases}
          1 & d=3,\\
          1/2 & d=4,\\
          1/3 & d=5,\\
          4/h(d)-1 & d\ge6 ,
  \end{cases}
  \qquad h(d)=\lfloor d/2\rfloor+1 .
$$
Thus $t(6)=t(7)=0$ and $t(d)<0$ from eight on.

**Restoration theorem.**

* If all $m_i$ on $S$ are at least three, and every graph edge $ij$ inside $S$ satisfies $t(m_i)+t(m_j)\le0$, then $M$ is irreducible and boundary incompressible.
* If all $m_i$ on $S$ are at least four, and the edge sums inside $S$ are strictly negative, then the interior of $M$ is hyperbolic.

In particular the first statement always holds for restoration in degrees at least six, the second in degrees at least eight. Within **one color** of the bipartite graph the thresholds are three and four respectively. For a mixed example, a degree-five label may be adjacent in the first statement to a degree-ten label, as the sum is zero.

Equivalently, keep all labels of degree at most two and any vertex cover of the edges with positive sum among the remaining labels. Whenever the retained link is nonempty and $Q$ is not the standard sphere, this link cannot lie in a ball. The same holds for any larger retained set. Indeed a ball containing it would have essential boundary sphere in the retained exterior, with the ball side punctured by the removed link and the other side unable to be a ball. These assertions make no inference about a filling in which **all** labels are restored.

## 2. Proof on actual punctured surfaces

Use $W$ of [the two-end estimate](bipartite-graph-of-persistent-bridges.md). One has
$$
        W(d,t(d))=4 \quad(d\ge3),\qquad
        W(d,a)>4\quad(t(d)<a\le1,\ d\ge4).
$$
For the first criterion assign parameter $a_i=t(m_i)$ on $S$. For the strict criterion take $a_i=t(m_i)+\epsilon<1$ there, with $\epsilon>0$ so small that all required sums stay nonpositive. Give all other circles parameter $-1$. Thus a possible long interval reaching a retained torus is covered even if the boundary slope there is entirely different. Each meridian puncture on $S$ costs at least four in the first case and strictly more in the second.

Recall that $X$ is hyperbolic by fibered hyperbolization. We detail the puncturing argument as in the [short-meridian estimates, Sections 3–4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/57c0597fac21a404d314a91fd55711ea18b93ec5/research/strict-short-meridians-and-physical-contacts.md). Puncture an essential sphere in $M$ at the restored cores. Compress it in $X$ while possible, keeping a component essential after capping. Such a component exists since tubing two ball-bounding spheres together gives a ball-bounding sphere, using the disjoint or nested balls. Each compression separates two nonempty sets of punctures. The final capped sphere still separates in $Q$, so the counts on individual knots are even. Zero punctures contradict irreducibility of $X$. Two would give a boundary-parallel meridional annulus in $X$, yielding a ball after capping. For a compressing disk of a retained boundary use the same process keeping the disk with that boundary. No punctures contradict boundary incompressibility of $X$, and one would give an incompressible annulus joining distinct tori, impossible in $X$.

With $N$ remaining punctures the [arc-period theorem](arc-periods-and-weighted-saddles.md) and its two-end estimate now give
$$
                    4N\le4(N-2)\quad\text{or}\quad 4N\le4(N-1),
$$
respectively. This proves the first statement.

An essential annulus or torus in $M$ may now be isotoped to minimize intersections with the restored cores. Its punctured part is incompressible. Indeed a compression bounds a disk with punctures on the original surface. The two disks enclose a ball in $M$ with the rest of the surface outside, since it carries nontrivial fundamental group. Isotopy over the ball reduces the intersection count. The surface must have $N>0$ punctures, since otherwise it is already essential in $X$ (a torus parallel to a restored boundary would compress in $M$). Their strict cost exceeds $4N=4(-\chi)$, impossible. This proves atoroidality and absence of essential annuli. As $M$ has nonempty incompressible torus boundary, the Seifert alternative is excluded by the vertical annulus classification, and Haken hyperbolization gives the assertion.

**Combining with length.** Fix disjoint horocusps in $X$, and let $L_i$ be the length of the true meridian. More generally choose any $a_i\in[-1,1]$ on $S$ with nonpositive edge sums and a single $0\le\theta\le1$. The proof gives the first conclusion if
$$
              \theta\, W(m_i,a_i)/4+(1-\theta)L_i/6\ge1
                      \qquad(i\in S),
$$
and the second if all these inequalities are strict. Indeed apply the two-end and simultaneous length estimates to the same punctured surface, taking a convex combination after division by four and six respectively. Retained boundary contributions are nonnegative.

## 3. Actual contact counts

Without any edge test take all parameters zero, so $W=h$ with $h(0)=0$. For a sphere essential in the exterior of any nonempty retained link, let $n_j$ be its transverse hits on the remaining knots. Then
$$
                \sum_{j:\ m_j\le5}(4-h(m_j))n_j \ \ge\ 8 .          \tag{1}
$$
For an embedded spanning disk of an individual component $i$, count transverse hits on other components. One has
$$
 \sum_{j\ne i:\ m_j\le5}(4-h(m_j))n_j
     \ \ge\ 4+h(|c_i|)
         +\sum_{j\ne i:\ m_j\ge8}(h(m_j)-4)|z_{ij}| .              \tag{2}
$$
In fact use the compressed counts $n'_j\le n_j$ of Section 2. The sphere has $\sum(4-h(m_j))n'_j\ge8$. For the disk remove its longitude collar first. That costs $h(|c_i|)$, and the surviving disk gives $n'_j\ge|z_{ij}|$. This proves both inequalities. The [simultaneous length estimates](https://github.com/Euricotalavan/atg-geometric-analysis/blob/57c0597fac21a404d314a91fd55711ea18b93ec5/research/strict-short-meridians-and-physical-contacts.md) hold on the very same $n'_j$ for any disjoint cusp system in $X$.

In particular a sphere as in (1) hits degree at most five at least four times by evenness. If exactly four, at least two hits have degree at most three. A spanning disk needs at least two hits in degrees at most five. If any component is local and $Q$ is not the standard sphere, there exists a label of degree at most five by (1), and the entire sublink of those labels is nonlocal by Section 1.

## 4. A finite integral search after strict restoration

Assume the strict criterion and $S\ne\varnothing$. For an integral character $v$ on $M$ let $u$ be its pullback to $X$, given by zero extension in meridian coordinates. Use $x_M,x_X$ for Thurston norms. Put
$$
  e_i=(Zu)_i\quad(i\in S),\qquad
  q_j=\gcd(|u_j|,|(Zu)_j|)\quad(j\in R).
$$
For $q_j>0$ define
$$
                 d_j=\frac{|m_j(Zu)_j-c_j u_j|}{q_j} .
$$
Skip summands with $q_j=0$. Use the strict parameters $a_i<1$ above and let $a_j=-1+\delta$ on $R$ for sufficiently small $0<\delta<1$, chosen so $a_i+a_j\le0$ for every mixed pair. Set
$$
\begin{split}
      C_i&=W(m_i,a_i)-4>0\quad(i\in S),\\
      H(v)&=4x_M(v)-\sum_{j\in R}q_j W(d_j,a_j)
                            -\sum_{i\in S}C_i |e_i| .
\end{split}
$$
Then
$$
 \begin{split}
      H(v)&\ge0,\\
      0\le x_X(u)-x_M(v)-\sum_{i\in S}|e_i|
                 &\le 2\left\lfloor\frac{H(v)}{2\min_{i\in S}C_i}
                                                        \right\rfloor .
 \end{split}\tag{3}
$$

Take a coherent minimizing surface in $M$ without null components, minimizing transverse core hits by isotopy. Its punctured pieces are incompressible by the disk argument in Section 2. For disconnected surfaces an innermost essential intersection on a compressing disk after disk exchanges gives a compression disjoint from the other pieces, and none of the other components can lie in the ball since they have nonzero class. The actual hit counts are $n_i=|e_i|+2s_i$, $s_i\ge0$. Coherence gives $q_j$ parallel circles of degree $d_j$ at $j$. Apply the two-end estimate to obtain
$$
              2\sum_{i\in S} C_i s_i\le H(v).
$$
Indeed the punctures add $\sum n_i$ to negative Euler characteristic. They yield a representative of $u$, giving the upper bound. Conversely a coherent minimizing surface for $u$ without null components caps across the restored tori, using exactly $|e_i|$ meridian disks there. Every component has some nonzero retained meridian value since it vanishes on all the restored meridians. No capped component can therefore be a sphere or disk in $M$. The Euler calculation gives the lower bound. These are the same capping and minimal-position arguments as for [long metric fillings](https://github.com/Euricotalavan/atg-geometric-analysis/blob/57c0597fac21a404d314a91fd55711ea18b93ec5/research/norm-bounds-after-filling-long-meridians.md), now with integral slope data.

For a pure planar time on $M$ one needs $x_M(v)=|R|-2$ and $q_j=1$ on every retained label. Only finitely many integer candidates satisfy the first inequality in (3) at that prescribed norm. In fact $W(d_j,a_j)\ge\delta d_j/2$, bounding all $|u(\rho_j)|$ on $R$. On $S$ one has $|u(\rho_i)|=m_i|e_i|$, bounded because $C_i>0$. The rim evaluations determine $u$ uniquely among characters vanishing on the restored meridians. Their common kernel in cohomology is spanned by $\phi$, nonzero on every one of those meridians. Thus the search uses only marked homology and the candidate norm. Passing it does not establish fibering.
