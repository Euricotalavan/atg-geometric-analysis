# First omitted-square lifts have a fixed tensor coefficient and dense kernel image

Assume the actual marked product \(\Phi:\Pi\to P=F_A\times F_B\) is onto, and the chosen omitted square \((a,b)\) has zero signed cup entry. Use the [one-square group \(E\)](R275-one-square-weak-reduction-lift-and-abelian-obstruction.md), \(J=\ker(E\to P)\), and \(E_1=E/[J,J]\). Orient \(M=J_{\rm ab}=\mathbb Z[P]\) as in the [higher lift note](R282-omitted-square-higher-lifts-and-common-cover-quadratic-adjustment.md), with \(e_1\) the class of \([a,b]=aba^{-1}b^{-1}\). Fix any actual first-stage lift \(f:\Pi\to E_1\) over the exact \(\Phi\), and put \(K=\ker\Phi\). Its restriction is a \(P\)-module map
\[
            \lambda_f:K_{\rm ab}\longrightarrow M ,
\]
because conjugation on the abelian kernel \(M\) is through \(P\). Write \(I=\ker(\epsilon:\mathbb Z[P]\to\mathbb Z)\).

## 1. The discrete augmentation is independent of \(f\)

Let \(q:K/[\Pi,K]\to (H_B\otimes H_A)/\mathbb ZT\) be the [marked Brown–Loday/five-term isomorphism](R288-common-kernel-coinvariant-tensor-and-actual-cutoff-lattices.md), with \(q([u,v])=[\beta u]\otimes[\alpha v]\bmod \mathbb ZT\) for \(u\in N_A,v\in N_B\). Here \(T\) is the signed orientation tensor, and the selected \((b,a)\)-coefficient of \(T\) vanishes. Then
\[
                 \epsilon\lambda_f(k)
                    =-(b\otimes a)\,q(k)                     \tag{1}
\]
with the stated ordering and choice of \(e_1\). A global opposite commutator orientation changes the same sign throughout.

Indeed \(E_1/IM=E/[E,J]\) has \(J/[E,J]=\mathbb Z\langle[a,b]\rangle\) central. In computing the image of \([u,v]\) there, replacing the lifts of the two pure projections by their genuine vertex-group representatives changes their individual values only by central elements, so does not change the commutator. All cross commutators other than the selected one are relations, and the selected commutator is central. The two commutator identities make the cross commutator bilinear in the two abelianized pure factors, with the value \(-1\) on the ordered pair \((b,a)\). This proves (1) for marked cross commutators. They generate \(K\) by the actual Brown–Loday pushout and vanishing of \(\pi_2\) in the full-onto case, hence (1) holds in all of \(K\).

Consequently \(\lambda_f(K_{\rm ab})\) contains an element \(r\) with \(\epsilon(r)=1\), by taking actual pure lifts of \(b,a\), then a commutator or its inverse. Its image is a left ideal of \(R=\mathbb Z[P]\) because the module is regular. For every \(n\ge1\) it maps onto \(R/I^n\): the finite geometric sum \(s_n=1+(1-r)+\cdots+(1-r)^{n-1}\) satisfies \(s_n r=1-(1-r)^n\), so the ideal contains \(1\bmod I^n\). Thus \(f\) is onto \(E_1/I^nM\) for each \(n\), projecting to the exact \(P\): first match any given \(P\)-value using full onto, then adjust the remaining abelian kernel value by \(f(K)\).

This does not give onto \(E_1\). A concrete module control is the left ideal \(\mathbb Z[P](2-a)\); it contains an element of augmentation \(1\), and is therefore dense modulo every \(I^n\) by the same argument, but is proper. Under \(P\to\langle t\rangle\) given by the \(a\)-exponent, its image is contained in the proper Laurent ideal \((2-t)\subset\mathbb Z[t^{\pm1}]\) (evaluate \(t\) at \(2\) in \(\mathbb Z[1/2]\)). This is an abstract control, not a claim that this ideal is an actual \(\lambda_f\) image.

## 2. Exact discrete adjustment is by deck intersection, not by arbitrary group-ring changes

Changing \(f\) to \(f_d(g)=d(g)f(g)\) for a crossed cocycle \(d\in Z^1(\Pi;M)\) changes \(\lambda_f\) by \(d|_K\). The latter depends only on the cohomology class of \(d\), since \(K\) acts trivially on \(M\). Identify \(H^1(\Pi;M)\) with \(H_c^1(\Sigma_K;\mathbb Z)\), and hence with compact homology of the common cover as in the higher lift note. Choose the orientation convention so the compact class \(C\) evaluates on a curve by oriented intersection. If \(\tilde k\) is the actual closed lift of the based \(k\) at the chosen vertex of the common cover, then
\[
          d(k)=\sum_{\rho\in P}\bigl(C\cdot[\rho\tilde k]\bigr)
                                  e_{\rho^{-1}} .             \tag{2}
\]
To see this use an equivariant finite marked cellulation of the surface. With left regular action the coefficient of \(e_{\rho^{-1}}\) of the integrated group-ring cocycle is the compactly supported cochain evaluated along the translate by \(\rho\) of the based lift. Since \(k\in K\) this is a closed loop, so the evaluation depends only on the compact cohomology class and is the dual intersection number. Proper discontinuity and compact supports make the sum finite. Thus the actual changes of the marked first-stage kernel map are the equivariant intersection functionals (2). They all have zero augmentation, also directly because the projection of each compact class to \(H_1(\Sigma)\) is zero under the full marked homology isomorphism. Formula (2) gives an exact discrete adjustment problem; it does not assert that its range is the whole augmentation ideal or that some adjusted lift is onto.
