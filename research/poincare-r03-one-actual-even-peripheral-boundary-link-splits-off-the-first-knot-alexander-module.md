# One actual even peripheral boundary link splits off the first knot Alexander module

Use one supplied original integral-homology-sphere genus-three **even** peripheral chart and its [two actual disjoint genus-one boundary-link pages](poincare-r03-the-actual-even-peripheral-two-cuff-link-is-a-boundary-link-with-two-genus-one-pages.md) \(F_1,F_2\) for the original \(c_1,c_2\), both in its one near bank. Write \(E\) for the true drilled link exterior, \(E_1\) for the true individual \(c_1\)-exterior, and \(\mathcal A_1=H_1(\widetilde E_{1,\infty};\mathbb Z)\) for the individual integral Alexander module with its actual meridian variable \(x_1\). With \(\Lambda_1=\mathbb Z[x_1^{\pm1}]\), \(\Lambda=\mathbb Z[x_1^{\pm1},x_2^{\pm1}]\), the actual maximal abelian cover of the link satisfies
\[
        H_1(E_{\rm ab};\mathbb Z)
          \ \cong\ \Lambda\ \oplus\ (\mathcal A_1\otimes_{\Lambda_1}\Lambda).
\]
In the true free crossing quotient from these same pages, its kernel is perfect **if and only if** \(\mathcal A_1=0\). This uses one old bank only; it does not assume the impossible pair of simultaneous opposite sole-joining charts.

## 1. A genuine zero row against both actual pages

The actual \(F_1\) is constructed by joining the shortened native \(Z\)-page at an interior time \(t_0\) to the true even derivative annulus, which initially goes into the inner \(Z\)-side strictly towards lower time and then exits through the genuine lower face and old collar. Its only adjustment near the old \(t_0\) circle is a thin local rounding on the same inner side. Choose a slightly higher time \(t_1\) in the same clean mid-product interval of the real \(A_1\) of \(F_2\), beyond that rounding but well away from the upper page and any pants or handle attaching collar. The real shortened \(Z\)-page \(L_{t_1}\) is then disjoint from all \(F_1\): its \(Z\)-part was at time at most \(t_0\) except for the prescribed arbitrarily small rounding, and everything else of \(F_1\) lies in the lower actual residual collars. Let \(s_2\) be the actual midpoint-parallel circle of \(F_2\) at \(t_1\), and take as \(u_2\) a genuine transverse basis curve. Trimming \(L_{t_1}\) inward gives an actual spanning surface for the true normal push-off \(s_2^+\), disjoint from **both** \(F_1\) and \(F_2\). Orient \(F_2\) accordingly; reversing this choice merely inverts its genuine meridian variable.

Use any integral basis of \(H_1(F_1)\), and \((s_2,u_2)\) for \(H_1(F_2)\). Let \(V(x,y)=\operatorname{lk}_M(x^+,y)\) be the actual Seifert linking matrix on their disjoint union. The just constructed push-off gives the entire \(s_2\)-row zero. The skew part is the direct sum of the two oriented intersection forms, because cross-page cycles are disjoint and their actual normal collars can be chosen disjoint. Consequently the \(s_2\)-column is zero except for its \(\pm1\) entry at \(u_2\). No assumption is made on the first page's individual Seifert matrix \(V_1\), the other diagonal entry, or the remaining cross-page linking numbers.

Cut the actual exterior at the two proper pages and their true bicollars. Its cut complement \(Y\) is connected by the actual two independent meridian crossings of these genuine boundary-link pages. The old tube and the adjacent page bicollar together form a regular neighborhood of each untruncated page after rounding (in a true meridian disk they merely thicken the end of the page interval). Thus \(Y\) is the exterior of neighborhoods of \(F_1\sqcup F_2\) in the original integral homology sphere, and \(H_1(Y;\mathbb Z)\) is the integral dual of \(H_1(F_1\sqcup F_2)\) by linking duality. The positive and negative inclusions of a page cycle into those dual coordinates are the row and column of its actual Seifert pairing respectively, by moving the negative push to the other argument in the true normal collars.

## 2. Eliminate the second-color edge columns in actual covers

Use the genuine crossing map \(E\to R\) to the two-petal rose given by the two disjoint pages, with the actual meridian section, as in the even boundary-link theorem. For any connected cover \(\Gamma\to R\), the actual pulled-back \(E_\Gamma\) is a graph of spaces: a copy of \(Y\) at each vertex and a genuine page-cylinder of color \(i\) at each color-\(i\) edge. The graph-of-spaces Mayer–Vietoris map from edge to vertex first homologies is the direct sum of the two actual end inclusions with opposite signs. Order the edge columns as the first-page columns, then all \(s_2\) columns, then all \(u_2\) columns; order the vertex linking rows as first-page rows, \(s_2^*\), \(u_2^*\). The map has blocks
\[
                           \begin{pmatrix}
                                  D_1&0&P\\
                                  0&0&Q\\
                                  R&S&T
                               \end{pmatrix}.
\]
Indeed each \(s_2\)-column has only the indicated signed \(u_2^*\) entry at one end, and each \(u_2\)-column has exactly one signed \(s_2^*\) entry at the opposite end. Every vertex has exactly one incoming and one outgoing edge of color two. Hence \(Q,S\) are signed permutations even in an infinite graph, with finite-support inverses on the direct sums. Eliminate \(u_2\) columns by the \(s_2^*\) coordinates, then \(s_2\) columns by the unused \(u_2^*\) coordinates. This proves that the cokernel is exactly \(\operatorname{coker} D_1\), equivariantly for regular covers. The remaining matrix is the actual first-page edge map \(D_1\), with entries the two inclusions of the principal Seifert block \(V_1\) along color-one edges only; neither \(P,R\) nor \(T\) modifies it. The next part of Mayer–Vietoris gives
\[
   0\longrightarrow \operatorname{coker} D_1
    \longrightarrow H_1(E_\Gamma;\mathbb Z)
    \longrightarrow H_1(\Gamma;\mathbb Z)\longrightarrow0 .
\]

For the universal abelian rose cover, the pulled-back cover is the genuine maximal abelian link cover, since the crossing map is an isomorphism on the original meridian abelianization. In Laurent coordinates \(D_1\) is the ordinary Seifert operator for the individual \(c_1\) knot in \(x_1\), extended to \(\Lambda\): its two actual end maps use \(V_1\), and their linking in the original \(M\) is unchanged if the other old tube is restored. Thus its cokernel is \(\mathcal A_1\otimes_{\Lambda_1}\Lambda\). The geometric grid graph has first integral homology as a Laurent module equal to the kernel of \((x_1-1,x_2-1):\Lambda^2\to\Lambda\), freely generated by \((x_2-1,-(x_1-1))\), since \(x_1-1\) and \(x_2-1\) are nonassociate prime Laurent elements. The displayed short exact sequence therefore splits over \(\Lambda\), giving the claimed answer.

For the universal rose tree, its color-one subgraph is a union of actual bi-infinite lines. The remaining \(D_1\) on any such line is the same ordinary Seifert operator of \(c_1\) computing the individual cyclic-cover module as an abelian group. The tree has zero \(H_1\), so the integral \(H_1\) of the link's actual crossing-kernel cover is the direct sum over those lines of copies of \(\mathcal A_1\). It vanishes exactly when \(\mathcal A_1=0\). This is perfectness of the genuine crossing kernel, not triviality of that kernel and not a simultaneous-chart conclusion.
