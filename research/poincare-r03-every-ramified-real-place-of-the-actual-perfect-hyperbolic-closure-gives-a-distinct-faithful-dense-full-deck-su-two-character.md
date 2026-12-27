# Every ramified real place of the actual perfect hyperbolic closure gives a distinct faithful dense full-deck SU(2) character

**R618 — an arithmetic strengthening of the actual determinant-three character register.** Retain exactly the actual normalized determinant-three hyperbolic simple-threefold presentation in [the genuine constrained minimum](poincare-r03-every-hypothetical-nonstandard-simply-connected-prime-admits-a-determinant-three-simple-threefold-knot-presentation-with-hyperbolic-ordinary-double-and-integral-homology-sphere-regular-closure.md). Write \(K=\pi_1(X)\) for its perfect regular-layer group, \(G=\pi_1(Y)\) for its index-three ordinary-layer group, \(\Gamma=\pi_1^{\rm orb}(S^3,L;2)\) for its lower orbifold group, and \(k,A\) for the actual common invariant trace field and quaternion algebra of \(K,G\). The genuine compatible hyperbolic structures identify \(K\triangleleft\Gamma\subset {\rm PSL}_2(\mathbb C)\) with \(\Gamma/K\cong S_3\), not an arbitrary chosen normalizing action.

For each real embedding \(\sigma:k\hookrightarrow\mathbb R\) at which \(A\) is ramified there is a faithful dense representation \(\rho_\sigma:K\to{\rm SU}(2)\), a faithful projective representation \(\overline\rho_\sigma:\Gamma\to {\rm SO}(3)\) extending its projectivization, and a full-\(S_3\)-invariant irreducible character of \(K\). Different ramified real embeddings give distinct such characters. The genuine \(\Gamma\)-meridian maps to an actual nonidentity half-turn in \({\rm SO}(3)\); thus this is *not* a representation of the ordinary group of the lower underlying \(S^3\) or the ordinary simply connected source \(Q\). In the conditional closed arithmetic case there are at least two distinct such characters. These are faithful Galois-conjugate characters from the actual geometry, in contrast to existence of a possibly nonfaithful character from the earlier gauge-theoretic argument.

## 1. The actual normalizer over the invariant quaternion algebra

Use the genuinely compatible hyperbolic tower and actual deck action in [the marked orbifold metric theorem](poincare-r03-a-genuine-hyperbolic-ordinary-double-layer-induces-a-marked-hyperbolic-dihedral-orbifold-tower-with-equal-elevation-lengths.md), and the genuine norm-one lift in [the finite ramification theorem](poincare-r03-the-actual-determinant-three-hyperbolic-regular-closure-has-no-finite-ramification-in-its-invariant-quaternion-algebra.md), §1. In particular \(K\) is perfect, its unique holonomy lift \(\widetilde\rho:K\to{\rm SL}_2(\mathbb C)\) is faithful, \(k=\mathbb Q({\rm tr}\,\widetilde\rho(K))\), and \(A\subset M_2(\mathbb C)\) is generated as a \(k\)-algebra by \(\widetilde\rho(K)\), with reduced trace and norm agreeing with the indicated matrix trace and determinant. The precise classical source is Neumann--Reid, *Arithmetic of hyperbolic manifolds*, [Theorem 2.1 and §3.1, printed pp.276,279--280](https://www.math.columbia.edu/department/neumann/preprints/nrarith.pdf#page=4), with \(K^{(2)}=K\), and Culler--Shalen [Proposition 3.1.1](https://marc-culler.info/static/home/papers/CharacterVarieties.pdf) for the manifold holonomy lift. Uniqueness follows from \(H^1(K;\mathbb Z/2)=0\).

For \(\gamma\in\Gamma\), let \(g\in{\rm SL}_2(\mathbb C)\) be either lift of its actual projective holonomy. The representations
\[
 x\longmapsto g\widetilde\rho(x)g^{-1},\qquad
 x\longmapsto\widetilde\rho(\gamma x\gamma^{-1})\quad(x\in K)
\]
lift the same projective representation. Their ratio is a sign character of \(K\), hence trivial. This conjugation indeed preserves \(A\) and fixes its scalar field \(k\) **pointwise**, as it is actual matrix conjugation. Apply the classical Skolem--Noether theorem, [Stacks Project Theorem 11.6.1 and Lemma 11.6.2, tags 074Q and 074R](https://stacks.math.columbia.edu/tag/074P), for this central simple \(k\)-algebra: the automorphism is conjugation by some \(a_\gamma\in A^\times\), unique up to \(k^\times\). Consequently multiplicativity, and the fact that the centralizer of the whole algebra in itself is its centre, yield a homomorphism
\[
 \Gamma\longrightarrow A^\times/k^\times,\qquad \gamma\longmapsto [a_\gamma].
\]
It is faithful: \(a_\gamma^{-1}g\) commutes with all \(A\) inside \(M_2(\mathbb C)\); \(A\) spans the full matrix algebra after scalar extension, so this difference is a complex scalar. Thus \(a_\gamma\) has the same projective class as the genuine original holonomy of \(\gamma\). On \(K\) these elements are precisely the classes of \(\widetilde\rho(x)\). No determinant-one lift of the entire orbifold group is being assumed.

## 2. Transport at the real ramified place

For each given real ramified embedding \(\sigma\), \(A\otimes_{k,\sigma}\mathbb R\) is Hamilton's quaternion algebra \(\mathbb H\). Scalar extension embeds \(A\) faithfully into this algebra. Restrict the embedding to the actual norm-one lift \(\widetilde\rho(K)\); its image lies in \(\mathbb H^1\cong {\rm SU}(2)\), giving the required faithful representation \(\rho_\sigma\). Also
\[
 \Gamma\longrightarrow A^\times/k^\times
 \longrightarrow\mathbb H^\times/\mathbb R^\times
 \cong{\rm SO}(3)
\]
is faithful. Indeed if the image of \(a_\gamma\) is a real scalar, it commutes with every element of the embedded \(A\); injectivity then implies \(a_\gamma\) is central in \(A\), hence \([a_\gamma]=1\). This projectivizes \(\rho_\sigma\) on \(K\) and intertwines its actual action by every \(\gamma\), using the unit normalization \(a_\gamma/|a_\gamma|\) of its image in \(\mathbb H^\times\). The normalization is available because every nonzero Hamilton quaternion has strictly positive reduced norm. It gives a conjugating element of \({\rm SU}(2)\) up to sign, not a claimed splitting of the entire orbifold lift. Inner conjugations by \(K\) act trivially on characters, so the character is invariant under the genuine full deck group \(S_3=\Gamma/K\).

The actual image of \(K\) is perfect and infinite, because the representation is faithful and the closed hyperbolic manifold group \(K\) is infinite. A proper closed subgroup of the compact Lie group \({\rm SU}(2)\) is finite or has identity component a circle: the Lie algebra \(\mathfrak{su}(2)\) with its cross-product bracket has no two-dimensional Lie subalgebra. In the latter case that subgroup lies in the normalizer of the circle, an extension of the circle by \(C_2\) (or a subgroup of this extension), hence solvable. A perfect infinite subgroup is neither finite nor contained in a solvable group. Its closure is therefore all \({\rm SU}(2)\); in particular its character is irreducible. A genuine meridian of \(\Gamma\) is the actual nontrivial order-two inertia of the lower cone axis. By projective faithfulness it maps to a nontrivial order-two rotation of \({\rm SO}(3)\); every such rotation is a half-turn. Thus the original underlying-space cone relations that kill the meridian cannot be imposed on this representation.

Finally the matrix character at each embedding is
\[
 \chi_\sigma(x)=\operatorname{tr}\rho_\sigma(x)
              =\sigma\bigl(\operatorname{tr}\widetilde\rho(x)\bigr).
\]
The equality holds because reduced trace commutes with the indicated scalar extension and is ordinary complex matrix trace on the unit quaternion realization. Different real embeddings of \(k\) must differ on at least one of the generating actual traces of \(K\), by the displayed definition of \(k\); hence the resulting characters are distinct. The choice of realization of the real quaternion algebra changes the characters by no ambiguity, since its reduced trace is canonical.

The preceding finite-ramification theorem gives even cardinality of the ramified-real set and, in the conditional closed arithmetic case, at least two ramified real places. This supplies at least two distinct faithful dense full-deck-invariant characters in that case. Without the extra arithmetic hypothesis the theorem is a statement for *each place that exists*: it does not guarantee a ramified real place, establish arithmeticity or a nontrivial representation of the underlying simply connected \(Q\), or bound the entire character variety. \(\square\)
