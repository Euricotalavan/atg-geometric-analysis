# A mod-two-isomorphic actual torus makes the far Klein-four character locally rigid

Let \(W\) be a supplied compact connected manifold with an actual torus \(T\) whose inclusion induces an isomorphism
\[
                  H_1(T;\mathbb F_2)\ \longrightarrow\ H_1(W;\mathbb F_2).
\]
Map the latter two-dimensional vector space isomorphically to the orthogonal Klein four in \(SO(3)\), and use the actual mod-two Hurewicz map to obtain \(\rho_0:\pi_1(W)\to SO(3)\). Then \(H^1(W;\mathfrak{so}(3)_{\mathrm{Ad}\rho_0})=0\) and the same holds in degree one for the group. In particular all actual representations sufficiently close to \(\rho_0\) are conjugate to it; one cannot bend this particular odd abelian character into a nonabelian far sector. This excludes no other components and asserts no corresponding rigidity of a gluing or filling.

## 1. The actual torus accounts for the only mod-two slot in each twisted line

For each of the three nontrivial signs \(\chi:\pi_1(W)\to\{1,-1\}\) obtained from this quotient, take the integral rank-one local system \(\mathbb Z_\chi\). Use its natural exact multiplication sequence
\[
           0\longrightarrow\mathbb Z_\chi
             \ \xrightarrow{\ 2\ }\ \mathbb Z_\chi
             \longrightarrow\mathbb F_2\longrightarrow0 .
\]
The bottom term has trivial monodromy. Here \(H_0(W;\mathbb Z_\chi)=\mathbb Z/2\). The connecting map \(H_1(W;\mathbb F_2)\to H_0(W;\mathbb Z_\chi)\) takes a genuine based loop \(g\) to \((\chi(g)-1)/2\) modulo two: lift the loop to the coefficient-one twisted chain, whose boundary is the signed endpoint difference, then divide by two. Thus the connecting map is the nonzero sign character written additively. Exactness identifies
\[
           H_1(W;\mathbb Z_\chi)/2H_1(W;\mathbb Z_\chi)
              \ \cong\ \ker(\chi:H_1(W;\mathbb F_2)\to\mathbb F_2).
\]
This quotient has dimension one.

The sign on the actual torus is nontrivial by the supplied mod-two isomorphism. Choose an integral torus basis in which its signs are \((-1,+1)\). The ordinary square torus cell complex has twisted degree-one and degree-two maps \((-2,0)\) and \((0,\pm2)^{\mathsf T}\), respectively, hence \(H_1(T;\mathbb Z_\chi)\cong\mathbb Z/2\). Its nonzero element reduces to the nonzero vector in the true torus sign kernel, by the same exact sequence. Naturality and the supplied inclusion isomorphism carry that vector nontrivially into the far sign kernel. In particular the far twisted integral group has a nonzero element of order two. It is finitely generated, and its quotient by doubling has dimension one; the order-two element forces at least one even-primary finite summand. There is therefore no free rank. Consequently \(H_1(W;\mathbb R_\chi)=0\), and \(H^1(W;\mathbb R_\chi)=0\) as well, by local-system duality of the real chain and cochain complexes for this self-dual sign.

## 2. What exact local rigidity does and does not say

In the frame of the three orthogonal axes, conjugation by the Klein four on \(\mathfrak{so}(3)\) is the direct sum of precisely these three nontrivial sign lines. Thus the far adjoint first cohomology vanishes. The same degree-one group cohomology is computed on \(W\), since its universal cover is simply connected (no degree-one cohomology of the cover).

For an explicit local consequence, choose any genuine finite presentation of the actual group and impose its relators on the generator matrices in \(SO(3)^r\). By differentiating products and inverses, the kernel of the relator differential is exactly the space of adjoint 1-cocycles; the tangent space to the conjugation orbit is its subspace of coboundaries. The vanishing just proved makes these spaces equal. Choose a local smooth slice in the ambient product transverse to this orbit. The orbit has dimension three because the actual Klein four has finite centralizer. The action near identity times that slice is a local coordinate chart, by the inverse function theorem on the complementary tangent spaces. On the slice, the relator differential is injective; selecting an invertible minor and applying the inverse function theorem to those relator coordinates makes \(\rho_0\) isolated there. Therefore every actual representation sufficiently close is conjugate to \(\rho_0\). This uses the actual representation equations even if the whole representation set is singular elsewhere, and does not preclude a separated nonabelian component.
