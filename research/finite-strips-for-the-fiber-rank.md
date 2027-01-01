# Finite strips for the fiber rank

Suppose the [one-sided height test](actual-sublinks-by-height-elimination.md) succeeds for a primitive integral character $\psi$. Use **all** the defining relations of the exterior, together with any proved extra ones used in the test. This note computes the exact rank of the fiber group from one finite strip and the two inclusions of its overlap with a translate. It also explains why the strip rank itself can overcount.

The homology calculation makes sense for any finitely presented group with this elimination, even without a manifold. Only the interpretation as the rank of a surface group uses the fibration theorem. All homology in the calculation is over $\mathbb Q$.

## 1. Two inclusions

Let $Y$ be the infinite cyclic cover of the presentation complex. Its vertices are the integers and its deck shift $z$ raises levels by one. Use the nonnegative generator degrees $w_i$, including zeros. For an interval $I$ of integers take the strip $Y_I$ consisting of its vertices and all edges and relator cells fully contained there. Put
$$
  H=\max\bigl(2\max_i w_i,\ \max_{\text{all rows}} h\bigr),\qquad
  U=H_1(Y_{[0,H]}),\qquad V=H_1(Y_{[0,H-1]}).
$$
Both graphs are connected by the residue argument of the height test. Define
$$
                    q,s:V\longrightarrow U
$$
by inclusion and by first translating up one level, respectively.

**The lower map $q$ is onto.** Indeed all chosen top rows fit with maximum $H$. For any loop based at zero use the elimination order backwards to remove edges incident to $H$ and then discard anchor backtracks. No move passes below zero. If the bottom also admits an order, $s$ is onto as well.

As a module over $\Lambda=\mathbb Q[z,z^{-1}]$ the full first homology is
$$
              H_1(Y)\cong
        (U\otimes_{\mathbb Q}\Lambda)/
          \langle z q(v)-s(v):v\in V\rangle_\Lambda .                   \tag{1}
$$
To prove this, glue successive translates of the finite strip. At each step the new intersection with the previous union is exactly a translate of the overlap. All are connected, so Mayer–Vietoris presents first homology by the two images of each overlap with opposite signs. Exhaust the integer line in both directions. Every cell occurs since its width is at most $H$. This proves (1), with the upper image in a strip identified with the lower image in the next one.

## 2. Remove the relations at the overlap and the transient dimensions

Choose any right inverse $a$ of $q$. Put
$$
       T=s a,\qquad d=\dim U,\qquad
       L=s(\ker q),\qquad
       J=\sum_{j=0}^{d-1} T^j L.
$$
Then the desired dimension is
$$
          \boxed{\ \dim_{\mathbb Q}H_1(Y)=
                    \dim(J+T^d U)-\dim J\ }.                          \tag{2}
$$
Indeed, writing $v=a q(v)+v_0$ with $q(v_0)=0$, the relations in (1) are exactly
$$
                             zu=Tu,\qquad L=0.
$$
The subspace $J$ is $T$-invariant by Cayley–Hamilton and dies in the quotient. Conversely the quotient is the module of the induced endomorphism on $U/J$ with $z$ inverted. The kernel of the $d$th power is then killed and the image of that power survives unchanged, since $T$ acts invertibly there. This proves (2), independent of the chosen right inverse. Equivalently, on that stable image send any negative power of $z$ to the corresponding power of the inverse operator. This gives the inverse to the natural map onto the localized module.

For a surface fibration with boundary, the kernel is free and (2) is its rank. It is enough to use the presentation complex because the fundamental group of its cyclic cover is this kernel. If the answer is $t-1$ for an exterior on $t$ tori, the page is planar with exactly one rim per torus.

## 3. Two-sided equality and a caution about one-sided estimates

Suppose exactly $m-1$ defining rows are used, with all of them giving elimination at both ends, possibly in different orders. The strip removal proof in §3 of the height test gives
$$
                         \dim V=\dim U=1+\sum h-\sum w_i .
$$
This holds even when a word of width $H$ has no copy in the overlap, since its count there is $H-H=0$. Both maps are onto, hence isomorphisms. Formula (2) gives exactly this dimension. In particular the right side of the width bound is the exact rank in this case.

For contrast in the calculation, add a generator $u$ of weight zero to any example and a single relation $y^j u y^{-j}$ for a generator $y$ of degree one and $j\ge1$. This is a redundant presentation of the **same group**. With $y$ available as anchor, the new generator is eliminated at the top. The strip contains $j$ extra loops surviving in its first homology, one at each of its first $j$ levels. In the full cover all the extra loops die. In (2) the extra shift is nilpotent. Even for arbitrarily large strips the single-strip dimension overcounts. This remains a useful consistency test if one would normally simplify this relation first.

## 4. Computing the two maps

[The verifier](check_filled_section.py) uses elementary rational linear algebra.

1. Find a tree in the overlap graph and extend it to a tree of the full strip by the final anchor edge. A graph cycle is recorded by its coefficients on the nontree edges. For each relation of width $h$ enter all $H+1-h$ translates of its boundary in these coordinates. Quotienting by these rows gives $U$.
2. For each nontree edge in the overlap take its tree cycle. Project it and its translate to $U$. These pairs span the image of $(q,s)$. One need not precompute a basis of $V$ since the missing relations have zero image on both sides.
3. Reduce the first coordinates by row operations applied simultaneously to the second coordinates. The independent first coordinates give a section of $q$. The second coordinates remaining with first coordinate zero span $L$. Use the same reduction to evaluate $T$ on a basis of $U$.
4. Close $L$ under $T$ until its span stops growing, giving $J$. Add the $d$th images of the basis vectors and subtract $\dim J$.

The implementation checks surjectivity of $q$ and compares the full rank, the single-strip rank and the width bound. It uses no finite approximation of an infinite cyclic Alexander matrix and no floating-point rank tolerance.
