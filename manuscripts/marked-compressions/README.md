# Minimal marked compression bodies for finite families of surface loops

[Read the paper (PDF)](marked-compressions.pdf) · [LaTeX source](marked-compressions.tex)

**Anonymous manuscript in low-dimensional topology, eight pages.** Prescribe finitely many loops on a marked closed orientable surface of positive genus. Which marked handlebodies make all these loops contractible? The answer can be infinite, even for one simple loop.

## Results and scope

- Theorem 1.1 gives an algorithm to compute all minimal marked compression bodies in which the loops contract. They form a finite antichain under embeddings respecting the positive boundary. Every solution contains a member of this list.
- Theorem 1.2 decides whether the set of marked handlebody solutions is empty, finite and nonempty, or infinite. In the infinite case it constructs solutions with pairwise distinct integral meridian lattices. It can also require every member of a second finite family to stay nontrivial in one solution.
- Section 6 illustrates the three outcomes by varying one cut system. The construction keeps the surface marking fixed. A single unknown change of marking for two prescribed handlebodies is a separate problem.

This is a proof of a terminating algorithm. The paper gives no running-time guarantee or software implementation.

## Proof and research notes

The [first construction](../../research/poincare-r03-a-finite-packet-of-surface-loops-has-a-finite-actual-compressionbody-atlas.md) reduces the problem to finding one disk from a finite list. The [whole return argument](../../research/poincare-r03-the-entire-actual-return-sharpens-meridian-contact-and-fixed-packet-bounds.md) bounds the intersections of this disk boundary by $2Q$ for the combined graph and by $2q-2$ for a lone primitive trace with $q>0$. The counts use unordered pairs of visits. Section 2 treats separately the case of an empty disk-crossing word.

Section 3 explains how to [compute the list on the original surface](../../research/poincare-r03-the-finite-marked-compressionbody-atlas-is-effectively-constructible.md). The remaining steps pass equations through each compression, [preserve finitely many nontrivial elements under a single filling](../../research/poincare-r03-marked-handlebody-discrimination-gives-the-finite-minimal-compressionbody-atlas.md) and [classify the marked handlebody solutions](../../research/poincare-r03-a-fixed-loop-packet-has-a-decidable-finite-or-infinite-whole-marked-handlebody-roster.md).

## Reproduction and review

Run the following command here with TeX Live. The bibliography is in the source.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error marked-compressions.tex
~~~

Internal review checked the empty crossing word, crossings at multiple points, the genus-one base case, free product reductions and simultaneous survival under filling. AI assistance included drafting, proof development and verification. Authorship, priority and external review remain open.
