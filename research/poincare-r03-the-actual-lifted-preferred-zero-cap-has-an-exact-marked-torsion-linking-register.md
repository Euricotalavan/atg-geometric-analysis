# The actual lifted preferred-zero cap has an exact marked torsion linking register

Supply the actual simple threefold cover of the known sphere over a knot, with integral homology sphere source Q and actual oriented ramification B and pseudobranch J, as in [the marked preferred-zero lifting theorem](poincare-r03-the-actual-two-core-threefold-exterior-lifts-the-preferred-zero-cap-and-detects-the-base-fibre-class.md). Put ℓ=lk_Q(B,J)=2k, with its actual signed integer, and write W for the genuine ordinary degree-three cover of the base preferred-zero surgery obtained by capping the actual two-core exterior X on the two marked slopes

```
s_B = λ_B − k μ_B,      s_J = λ_J − 4k μ_J.
```

Then the actual integral homology and its genuine marked torsion class are exactly

```
H_1(W;Z)=Z⟨[μ_J]⟩ ⊕ (Z/kZ)⟨t⟩,   t=[μ_B]−2[μ_J].
```

Here Z/0Z means Z. The ordinary covering pushforward to the actual H_1(S³_0(K);Z)=Z sends [μ_J] to the positive generator and t to zero. For k nonzero, the induced torsion linking form on T=⟨t⟩ has

```
b_W(t,t) = 1/k mod Z
```

with the convention that b(x,y)=(C·y)/n mod Z for an oriented integral 2-chain with boundary n x, n>0, and the inherited oriented surgery recipient W. For k=0 the torsion subgroup is zero. In particular the marked torsion-linking form is fixed by the actual signed linking of B and J; this is not a closed-manifold recognition or an assertion about other cap slopes.

## 1. Actual filled relations

The true H1(X;Z) is Z μ_B ⊕ Z μ_J. Its actual preferred longitudes represent 2k μ_J and 2k μ_B respectively. The genuine fillings above impose the two relations
\[
 -k\mu_B+2k\mu_J=-k(\mu_B-2\mu_J),\qquad
 2k\mu_B-4k\mu_J=2k(\mu_B-2\mu_J).
\]
No extra generators or relations survive: each actual attached solid torus contributes its core generator, eliminated by the genuine longitude complementary to its primitive attaching meridian, by Mayer–Vietoris. The primitive change of basis to (μ_J,t) thus gives the indicated direct sum, including the rank-two k=0 case. The actual exterior boundary maps send μ_B to twice the base meridian and μ_J to the base meridian. The induced map after zero cap has precisely the claimed marked kernel and surjectivity.

## 2. Direct oriented chain calculation even though the surgery matrix is singular

Assume k≠0. In the actual IHS Q, take an oriented Seifert surface C_B for B (possible because its integral homology class vanishes), transverse to J, with the given actual preferred longitude on the removed B tube. Its puncturing in X is a 2-chain C with oriented outer boundary λ_B and total inner meridional boundary −2k μ_J on the J tube. Here the latter sign is the negative intersection sign of C_B with J because one removes an oriented small disk at each transverse contact. If necessary add 2-chains on the J boundary torus to identify those parallel signed meridional rims with the single chosen chain representative of their total class. We can choose the resulting actual representative on the torus and use its inward collar push, with all auxiliary chains supported on the boundary. Thus

\[
  \partial C=\lambda_B-2k\mu_J.
\]

Orient an actual meridian disk E of the B filling torus so that its boundary is the genuine slope s_B=λ_B−k μ_B. Adjust by a 2-chain on that gluing torus to make this equality hold for the same chosen chain representatives of λ_B and μ_B. In W the oriented chain C−E consequently has boundary

\[
 (\lambda_B-2k\mu_J)-(\lambda_B-k\mu_B)=k t,
\]

where t is represented by the marked oriented meridian chain μ_B−2μ_J. Use disjoint representatives of t on the gluing tori and of t'≃t in the interior of their X collars. The Seifert-surface chain C intersects the inward push of μ_B with sign +1: the oriented positive meridian has linking +1 with B, and near that torus C_B has only its actual Seifert-framed collar. Choose the inward push of μ_J parallel to, and disjoint from, the finitely many meridional boundary curves of C at J; its intersection is zero. Boundary-supported adjustments and the actual filling disk E are disjoint from the interior X collar representatives. Thus the signed actual intersection (C−E)·t' is +1. If k<0, replace C−E by its negative so that the bounding multiple is positive. The stated convention now gives b_W(t,t)=1/k mod Z. Bilinearity gives the whole pairing on the cyclic torsion subgroup. This calculation avoids inverting the singular full surgery matrix, and also fixes the sign relative to the genuine orientations. □
