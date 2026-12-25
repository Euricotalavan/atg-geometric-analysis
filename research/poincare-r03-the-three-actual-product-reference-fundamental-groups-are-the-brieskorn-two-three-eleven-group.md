# The three actual product-reference fundamental groups are the Brieskorn `(2,3,11)` group

## 1. The actual common group and the signed comparator

Let `Y_{3,23},Y_{5,17},Y_{9,11}` denote precisely the three oriented originals of the genuine marked product references. Their [actual balanced presentations and reversible reductions](poincare-r03-the-three-actual-product-reference-originals-have-one-common-fundamental-group-with-three-marked-core-words.md) identify their fundamental groups with the same abstract group

```
G = < a,d | AAdaDAdadADad, ADAdaDAddddADad >,
```

where `A=a^-1` and `D=d^-1`. We identify `G` with the fundamental group of the actual Brieskorn sphere `Σ(2,3,11)`. This is an identification of groups, not a homeomorphism or a statement that any of the actual reference originals is irreducible.

Use the particular oriented knot diagram `K` in [Hakamata–Teragaito, §2, Figure 1 and the paragraph following it, PDF p. 2; the Dehn-filling convention is on p. 4](https://arxiv.org/pdf/1208.2087#page=2). In its actual meridian presentation,

```
π1(E(K)) = < x,y | w x = y w >,
w = x y x^-1 y^-1 x y,
w* = y x y^-1 x^-1 y x,
λ = x^-4 w* w.
```

The genuine (+1) filling in that paper kills `x λ=x^-3 w* w`. The two authors use the knot name `5_2` for the positive-exceptional chirality; it is important not to copy that name into another convention without checking the sign. [Brittenham–Wu, Theorem 1.1(3), PDF p. 1](https://arxiv.org/pdf/math/0011005#page=1) gives exactly one slope among `+1,-1` that is small Seifert for a fixed chirality of the nonfigure-eight twist knot `5_2`. Hakamata–Teragaito identify this as `+1` in their Figure 1. [Baldwin–Sivek, Figure 1 and Theorem 1.4, arXiv v2 p. 2; §9 opening p. 51](https://arxiv.org/pdf/2209.09805v2#page=51) give actual oriented identifications of their `+1` filling on the *mirror* of their displayed `5_2` with `-Σ(2,3,11)` (also with the actual `+1/2` right-hand trefoil filling). Their displayed `5_2` has its small Seifert slope at `-1`, so Hakamata–Teragaito's `K` is the mirror in Baldwin–Sivek's convention. This settles the actual signed comparator without using any group recognition theorem.

## 2. A reversible free-basis certificate

In the common presentation interchange the two generators. In the comparator presentation, express the old basis by `x=a, y=dA`; this is an invertible Nielsen change, with `a=x, d=yx`. The table records freely reduced words in the free group on the **new** letters `a,d`, then their representative obtained by inversion if shown and cyclic left rotation by the indicated zero-based offset. These exact operations preserve the normal closure of each relator.

| Source relator | Substituted word | Invert? | Left rotate | Result |
|---|---|---:|---:|---|
| common first | `DDadADadaDAda` | yes | 4 | `ADAdaDAddADad` |
| common second | `DADadADaaaaDAda` | yes | 4 | `AAAAdaDAdadADad` |
| comparator `w x w^-1 y^-1` | `adADadaDAdaDD` | yes | 6 | `ADAdaDAddADad` |
| comparator `x^-3 w* w` | `AAAdaDAdadADadA` | no | 14 | `AAAAdaDAdadADad` |

Thus the two marked bases give **identical** defining relators, not merely equal finite quotient statistics. Composing the basis changes, the original common generators are carried to `a ↦ yx`, `d ↦ x` in the Hakamata–Teragaito filling presentation. This also transports each of the three actual marked restoring-core conjugacy classes listed in the predecessor if needed, with no inference about isotopy of their physical curves.

The two actual oriented surgery comparators are used only to name the group. Orientation reversal does not change a fundamental group. No orientation or recognition of any original manifold is inferred from this identification.
