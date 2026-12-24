# Meridian intersection and the common-kernel systolic ratio

[Read the paper (PDF)](meridian-intersection.pdf) · [LaTeX source](meridian-intersection.tex)

**Anonymous manuscript in low-dimensional topology and systolic geometry, six pages.** For a closed orientable Heegaard splitting of genus at least two, let $P$ be the smallest geometric intersection number of a meridian on each side. In a single metric, divide the shortest length of an essential loop contracting on both sides by the ordinary systole. Let $I_K$ be the infimum of this ratio over smooth negatively curved metrics on the marked surface.

## Results and scope

- Theorem 1.1 assumes distance at least three. It gives $P\le\lfloor I_K\lfloor 2I_K\rfloor\rfloor$ and $I_K\le4(P-1)$. Allowing smooth nonpositively curved metrics gives the same infimum. The proof requires neither simple connectivity nor attainment of the infimum.
- Proposition 2.3 counts unordered pairs of visits to a point, including multiple points. Corollary 3.3 gives $I_K\le 2(p-1)$ for a filling pair of separating opposite meridians with $p$ intersections.
- Theorem 4.1 treats sequences at fixed genus. The ratio diverges exactly when every subsequential limit of the two kernels under common changes of marking has at least one trivial member.

The estimates turn an upper bound on one invariant into a bound on the other. Obtaining a bound from the genus and simple connectivity alone remains a separate problem.

## Proof and research notes

The [original comparison](../../research/poincare-r03-optimized-common-kernel-ratio-and-actual-opposite-disk-intersection-have-two-sided-explicit-bounds.md) gives $P\le\lfloor2I_K^2\rfloor$ and $I_K\le4P$. The paper uses Lackenby's argument for a shortest meridian and refines a parameter-torus method of Torkaman. Slicing the packed squares retains integer information. In the reverse direction, shifting four strands of the commutator shortens each of its four circuits by almost one unit. Figure 1 shows the shift. Smoothing the cone points away from the path preserves the systolic lower bound.

Related notes treat [self-intersection packing](../../research/poincare-r03-packed-actual-contact-addresses-separate-high-distance-kernel-width-from-the-standard-sphere-bound.md) and [simultaneous limits of the kernels](../../research/poincare-r03-global-growing-optimized-kernel-ratio-is-exact-simultaneous-marked-kernel-degeneration.md).

## Reproduction and review

Run the following command here with TeX Live, including TikZ. The figure and bibliography are in the source.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error meridian-intersection.tex
~~~

Internal review checked the fiber periods, the limiting floors, the orientations of all four turns, the parity argument and the radial map used in smoothing. AI assistance included drafting, proof development, diagrams and verification. Authorship, priority and external review remain open.
