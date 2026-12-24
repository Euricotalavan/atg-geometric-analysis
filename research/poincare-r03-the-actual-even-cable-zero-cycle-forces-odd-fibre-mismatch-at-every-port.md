# The actual even-cable zero cycle forces odd fibre mismatch at every port

R496. Suppose a genuine preferred-zero filling \(Q\) of a knot in an integral homology sphere is cut along actual tori into genuine cable spaces, each over an annulus with one cone of even order. Then the two actual regular fibre slopes on **every** gluing torus have distinct reductions modulo two. This does not impose a condition on intersections of the actual inverse core with those tori. If that core is separately known to cross each once, no fibre-mismatch hypothesis needs to be added to the [actual even-order trace theorem](poincare-r03-the-actual-once-through-core-of-an-even-order-cable-cycle-has-negative-dyadic-trace-valuation.md) or the [actual even-order character and rank theorem](poincare-r03-an-actual-even-order-cable-cycle-has-product-many-dense-odd-characters-and-exact-instanton-rank.md).

## 1. The actual block kernels and the actual edge ranks

Use coefficients \(\mathbb F_2\). In each genuine cable block delete the exceptional tube and choose a section of its actual pair-of-pants product. The real exceptional meridian gives \(q c+\beta h=0\) in homology, with \(q\) even and \(\beta\) odd by primitivity. Thus the block \(H_1\) is two-dimensional and the regular fibre \(h\) dies. An incoming base section \(x\) and the exceptional section \(c\) give an actual basis; the other base section has class \(x+c\) modulo two. In particular each genuine boundary torus maps with rank one and has kernel exactly its own true fibre line. This is a longitude on the local torus, not a prescribed vector in some unrelated common manifold.

Every piece has exactly two actual boundary tori and the original closed target is connected. Hence its genuine incidence graph is a single cycle, allowing one actual self-edge or two parallel edges. If there are \(m\) cable blocks there are \(m\) tori. Mayer–Vietoris on their collars gives
\[
 \bigoplus_e H_1(T_e;\mathbb F_2)\xrightarrow{\ \Psi\ }
 \bigoplus_i H_1(C_i;\mathbb F_2)\longrightarrow
 H_1(Q;\mathbb F_2)\longrightarrow
 \bigoplus_e H_0(T_e;\mathbb F_2)\longrightarrow
 \bigoplus_i H_0(C_i;\mathbb F_2).
\]
The kernel of the last map is one-dimensional because it is the actual cycle incidence map. The actual preferred-zero \(H_1(Q;\mathbb Z)=\mathbb Z\), so the intermediate \(H_1(Q;\mathbb F_2)\) is already one-dimensional. Exactness forces \(\Psi\) onto. Its source and target each have dimension \(2m\). Each individual edge summand can contribute rank at most two; since their sum is onto, each must have rank two.

## 2. Read each true fibre pair in its own marked gluing torus

On a genuine gluing torus pull its second block's fibre line back by the actual gluing identification; compare it with the first block's fibre line in that **one true torus**. If these were the same line, a nonzero vector on it would map to zero under each of the two boundary maps. It would therefore lie in the kernel of that edge's map under \(\Psi\), contradicting rank two. This remains true for a **self-edge**: its two maps land in the same block summand and are added (or subtracted before reduction), but a vector killed by both is still killed by their resulting map. Parallel edges likewise have separate two-dimensional source summands and do not affect the argument. Thus the two fibre lines differ at every actual torus. Since both true fibre slopes are primitive, this is exactly odd algebraic intersection (and hence odd geometric distance) on that torus. No cyclic crossing word for \(J\) was needed or inferred.
