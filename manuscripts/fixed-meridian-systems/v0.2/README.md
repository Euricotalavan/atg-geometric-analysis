# Slide distance to a primitive meridian in genus two

**Working draft 0.2 · 23 December 2026**

- [fixed-meridian-systems.pdf](fixed-meridian-systems.pdf)
- [fixed-meridian-systems.tex](fixed-meridian-systems.tex)
- [Previous draft](../v0.1/README.md)

## Results

For every integer $m\ge 2$, the signed-slope diagram $D_m$ of the three-sphere has $5m+7$ displayed intersections. Exactly $m$ ordinary slides of the complete $B$ disk pair are needed to expose a disk primitive in $A$. A shortest path uses bands disjoint from the marked $A$ meridians. The dual disk need not belong to the marked system in $A$.

This revision adds a geometric proof of the exact minimum for all $m$. In the [Cho–McCullough tree of disk pairs and triples](https://doi.org/10.2140/gt.2009.13.769), the union of links of primitive disks is connected. The displayed slide path first reaches this subtree after $2m-1$ incidence edges. Each ordinary slide traverses two edges. The proof first identifies the splitting by explicit destabilization.

A separate free-group argument allows arbitrary conjugators. It proves $F_{d+1}\ge m$ for any successful sequence of $d$ product moves, and $F_{d+1}\ge 2m+1$ for a primitive entry with the original short exponent vector up to sign. Here $F_0=0$ and $F_1=1$. The exact geometric minimum need not follow from these inequalities alone. A third result gives a finite decision procedure for a prescribed depth in the marked model.

## Provenance and scope

- [R34](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3e1035382712302039b58c72691b8e057b65e224/research/R34-uniform-first-slide-obstruction.md) provides the signed-slope construction and repeated embedded bands. The right-hand generator in this manuscript is oriented so that its positive letter corresponds to the inverse generator in R34.
- [R37](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3e1035382712302039b58c72691b8e057b65e224/research/R37-no-single-slide-with-any-band.md) treats one unrestricted slide.
- [R40](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3e1035382712302039b58c72691b8e057b65e224/research/R40-fibonacci-unrestricted-slide-bound.md) supplies the Fibonacci estimate, the planar argument and the exact quotient lengths. The incidence-tree proof of the geometric minimum is new to this draft.

The results concern fixed genus-two splittings and specified moves. They give no general sphere-recognition theorem. The proofs in this draft are mathematical arguments independent of the small-case replay scripts. No formal verification of the topological results is claimed.

## Review checks

The incidence-tree proof uses the original disk complex before quotienting by the Goeritz group. Its target contains every pair or triple with **at least one** primitive disk. Connectivity follows from the individual links and the connected primitive disk complex. The quotient by the normal closure of a candidate word rules out every earlier disk on the explicit path. The final triple already belongs to the target, one edge before the final pair.

The algebraic estimate counts occurrences before cancellation, outside the conjugators. The finite search treats marked diagrams only. Its reduction to finitely many arcs uses boundary-fixing homeomorphisms on each planar face that extend over both handlebodies.

## Build

Run twice from this directory with a TeX distribution providing AMS-LaTeX, Latin Modern, geometry, TikZ, microtype, hyperref and bookmark. Repeat if the compiler requests another run.

```sh
pdflatex -interaction=nonstopmode -halt-on-error fixed-meridian-systems.tex
pdflatex -interaction=nonstopmode -halt-on-error fixed-meridian-systems.tex
```

The project initiator posed the question and directed the research and verification. AI agents developed and reviewed the arguments and prepared the manuscript. Authorship and journal submission remain for human review.
