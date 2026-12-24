# Two actual opposite twists erase Moise pages without changing the marked homology

R494. An explicit countercontrol to the sufficiency of the vanishing relative surgery matrix: the original *abstract* two-handlebody diagram remains standard, but this particular new embedding of its old marked handlebody has no Moise pages.

## 1. Two genuine twists, and an exactly zero matrix

Use the braid convention of [De Wit–Kauffman–Links, *On the Links–Gould invariant of links*, §3.5, physical PDF 17](https://arxiv.org/pdf/math/9811128#page=17). The ordinary closure of the downward three-strand braid
\[
\beta=\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}\sigma_2^{-1}
\]
is the Whitehead link (the source writes \((\sigma_1\sigma_2^{-1})^2\sigma_2^{-1}\)). The two components have initial position labels \(a,b,a\), because the end permutation is \((13)(2)\). At crossings 3 and 5 the meeting physical strands have distinct labels, as seen by successively swapping positions; changing their signs does not change these labels. The changed braid is
\[
\beta'=\sigma_1\sigma_2^{-1}\sigma_1^{-1}\sigma_2^{-1}\sigma_2
      =\sigma_1\sigma_2^{-1}\sigma_1^{-1}.
\]
Its closure is the two-component unlink: conjugate to \(\sigma_2^{-1}\), one component is the unused strand and the other is the single-crossing two-strand unknot. Keep the actual unshortened \(\beta'\) picture so the two chosen crossing boxes remain named.

In disjoint small braid boxes immediately above slots 3 and 5, put transverse disks through the two indicated downward strands, one from each component. Their boundary circles \(J_3,J_5\) are an actual ambient unlink. Orient both disks to have positive intersection with each of the two downward strands. The disk-twist description of surgery on a true unknot inserts a full twist of the strands passing through its disk for coefficient \(1\) or \(-1\), with opposite coefficients giving opposite twists (see [Ince, *The untwisting number of a knot*, blow-down description, physical p. 6](https://msp.org/pjm/2016/283-1/pjm-v283-n1-p08-s.pdf#page=6)). In \(\beta'\), slot 3 is negative and slot 5 positive. Inserting a positive full twist on the slot-3 pair and a negative full twist on the slot-5 pair gives exactly \(\beta\): multiplication of the half twists by the appropriate same-generator squares reverses the indicated signs. Thus use the opposite integral coefficients \(\epsilon,-\epsilon\) on \(J_3,J_5\), with \(\epsilon\in\{1,-1\}\) fixed by the displayed convention, and perform actual surgery in their separate boxes. The known ambient manifold stays \(S^3\); the indicated identification twists the actual braid boxes of the link. No component need be homotoped across another.

Before surgery thicken the two unlink components to two actual thin solid tori and join them by a real single 1-handle. Pick its arc disjoint from the two unlink spanning disks and from the surgery circles. Such an arc exists: use the standard unlink and its standard unknotted joining arc disjoint from the disks, transport this setup to \(\widehat{\beta'}\), and perturb the arc off the two circles. Thin regular neighborhoods then make the two circles exterior to the resulting genuine genus-two handlebody \(A\). The arc need not miss the surgery *disks*. On the unaltered portions of the two solid-torus boundaries take the two actual zero longitudes \(c_a,c_b\) following the unlink components, with their trimmed spanning disks in the exterior of \(A\). They meet the true pair of \(A\)-meridians in the standard dual pattern; prescribe the abstract other bank using this exact pair as its complete meridian system. The abstract fill is the standard genus-two splitting of \(S^3\).

The marked longitudes are parallel in the two actual solid tori to the genuine core components, disjoint from the surgery circles; they remain parallel after surgery. Thus their new ambient embedded link is exactly \(\widehat{\beta}\), irrespective of what happens to the connecting arc under the displayed ambient identification. In the previous [relative surgery matrix](poincare-r03-actual-moise-pages-have-an-exact-relative-surgery-obstruction-and-tubing-move.md), the two columns are \(v=(1,1)^{\mathsf T}\) and \(v\), by actual linking with the two cores in the original boxes, and
\[
\Lambda=\operatorname{diag}(\epsilon,-\epsilon),\qquad V\Lambda^{-1}V^{\mathsf T}=0.
\]
In particular the two original rims remain individually nullhomologous in the marked new exterior. They also keep zero preferred framings there: each now has an oriented spanning surface in that individual exterior, so its port framing agrees with its page framing. No disjoint-page conclusion follows.

## 2. No replacement pair of disjoint exterior pages exists

Use the ordinary meridian presentation \(\langle a,b\mid awa^{-1}w^{-1}\rangle\) of the Whitehead link group, with \(w=bab^{-1}a^{-1}b^{-1}ab\); this is \(k=1\) of [Nguyen–Tran, *Twisted Alexander polynomials of twisted Whitehead links*, printed p.1241, physical PDF p.2](https://nyjm.albany.edu/j/2019/25-51p.pdf#page=2). Over \(K=\mathbb Q(u,v)\) with \(a\mapsto u,\ b\mapsto v\), the abelianized Fox derivative with respect to \(b\) of \(w\) is
\[
1-u-v^{-1}+uv^{-1}=(1-u)(1-v^{-1}).
\]
For the relator it is multiplied by \(u-1\), hence nonzero. The first differential of the two-generator presentation cover is \((u-1,v-1)\), with one-dimensional kernel over \(K\); the nonzero relator column is in this kernel and spans it. Thus the actual Whitehead link exterior's abelian-cover \(H_1\) has rank zero over \(K\). This uses only the fundamental group presentation for first homology of the cover, not a claim about asphericity of a presentation complex.

Any two-component boundary link with disjoint connected one-boundary Seifert pages in its actual exterior has a crossing epimorphism of its group onto \(F(x_a,x_b)\), sending suitably based true meridians to the corresponding basis. In detail, the dual graph of the cut exterior has two named page edges; each can be crossed just once by the true meridian near its own torus, without meeting the other page, so each edge is a loop and the connected dual graph has one vertex. This supplies the common old access off the pages. Choosing the two actual based meridians splits the epimorphism. It induces a split epimorphism on first homology of the abelian covers, with the deck groups identified by those meridians. The free rose-cover has rank one over \(\mathbb Q(u,v)\), by the same first differential and no relator. This contradicts the Whitehead rank-zero computation. So the new two marked rims cannot have pairwise disjoint pages even in their entire link exterior in the known \(S^3\), much less in the exterior of the actual embedded \(A\), where pages could be trimmed near their collars to give link-exterior pages.

Consequently a simultaneous pair of actual opposite unit surgeries can preserve the complete marked homology criterion and yet destroy the Moise property on that embedding. The countercontrol rules out replacing the genuine page or free-group condition by this exact homology matrix, not every possible re-embedding or all possible simultaneous surgeries.
