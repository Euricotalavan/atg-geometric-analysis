# Finitely many private fillings with fixed page trace

This strengthens the [original-page obstruction](private-tori-and-the-original-planar-page.md). It allows one to discard all strands *inside* a private torus and supply an arbitrary new tangle. For the matrix test in that note, the obstruction still holds for all sufficiently long [R836 fillings](poincare-r03-seat3-R839-the-actual-central-hyperbolic-piece-gives-an-arbitrarily-long-three-cusp-hyperbolic-peer-pencil-preserving-the-original-source-and-all-marked-principal-surgery-relations.md). There is a bound on the number of slopes using only the contact counts.

## 1. What is fixed

Use the hypotheses and minimizing position of the original-page note. Write $Q=A\cup_T B$, with $B$ the actual private knot exterior. Put $D=\{i:k_i>0\}$, where the original label $i$ hits $T$ in $2k_i$ points. Assume
$$
 \tag{1}
 (M{\bf1}_S)|_{L\setminus D}\ne0
 \qquad (\varnothing\ne S\subsetneq L).
$$
In particular (1) is automatic when just one label crosses. Keep the following marks in the single-port comparison.

- Keep $A$ with its oriented, labelled binding circles and intervals. Each touched label must again give one circle. All new inside strands have their ends at the given punctures with the given labels, with no new closed components.
- Keep the page angle on the punctured torus $T'$ up to identification isotopic to the identity relative to the puncture marks and oriented reparametrization of the base. Use the same regular meridional collars. This is the **trace** of the page on the torus. It allows the interiors of the pages on either side to change.

Glue an actual solid torus $V$ along $T$. Require the result to be an integral homology sphere carrying an ordinary planar book with these marks. There is no disk assumption on the new binding and no requirement that its full linking matrix be the old one.

**Theorem.** With the original endpoint pairing there is **no** such solid-torus filling, even if the inside strands are changed. Allowing arbitrary new pairings subject to the marks, there are at most
$$
 \tag{2}
 \prod_{i\in D}(k_i-1)!-1
$$
unoriented meridian slopes on the actual $T$. Each possible slope is computable from the marked trace and a pairing. Thus if every $k_i\le2$ no such replacement exists. If any replacement exists, at least one original label has at least six contacts.

This is a conditional restriction on carrying an actual page through surgery. R836 does not impose these marks on the new book. We first treat one replacement with the other side fixed.

## 2. The untouched rows survive

For each untouched $i$, there is an integral spanning **chain in $A$** for $L_i$. In fact for a spanning disk in the original $Q$, its part in $B$ has total boundary zero in $H_1(T)$ by §2 of the original-page note. Replace that part by a chain on $T$ and push the result slightly inside $A$ keeping $L_i$ fixed. The same chain computes linking with every original or new component other than $L_i$, by intersection in the unchanged part. All untouched rows of $M$ are preserved, including the diagonal by the row sum identity. Hence (1) holds in the new book.

More directly, every loop inside $V$ has zero linking with the untouched labels by the same chains. Any simple closed curve in the new page pushed into the drilled $V$ must be inessential on that page by planarity and (1). This uses the actual meridian basis of the new homology sphere. Matrix entries between two touched labels need not have been controlled.

## 3. Reconstructing a marked group from the trace

For a pairing, attach one annulus between each paired pair of puncture circles of $T'$. On an annulus take the circle-valued angle with interval fibres matching the two boundary angles. This gives a surface $\Sigma$ with section meridians $m_i$ indexed now by **inside arcs**, $1\le i\le k=\sum k_i$. The annuli are the walls of drilled arc tubes for any realizing book. Their interval fibrations are identified over the angle relative to the specified boundary data by matching oriented intervals fibre by fibre. An annulus twist does not change a section class or the marking of $T'$.

Form the directed graph $\Gamma$ of pieces of $\Sigma$ cut at regular levels, one level in each gap between consecutive critical angles, as in §3 of the original-page note. Write $q:\Sigma\to\Gamma$ for the collapse using collars at cuts. The following group and map use the trace and pairing alone:
$$
 \begin{aligned}
 U&=\pi_1(\Gamma)/\langle\!\langle q_*m_1,\ldots,q_*m_k\rangle\!\rangle,\\
 \rho:\pi_1(T)&\longrightarrow U .
 \end{aligned}
$$
To define $\rho$, restrict $q_*$ to $T'$ and pass to the quotient. Every puncture loop is killed there, so the map factors through $\pi_1(T)$. Basepoint choices affect the map only by conjugacy.

We claim that for **either** the original realization or a proposed solid-torus realization, $U$ is the fundamental group of the undrilled inside and $\rho$ is its boundary inclusion. For the original pairing in $B$ this was the disk system proof of (3) in the preceding note. For a new pairing in $V$ it is important that the punctured torus may have lost injectivity. Here are the details.

1. Every regular level circle lying in $T'$ bounds a disk on $T'$ by the *original* injection and (1). These circles are fixed by the trace. Thus they remain nullhomotopic on the boundary of the newly drilled inside.
2. A component of a new page in the drilled inside has at most one polygon boundary. An interior parallel separating two polygons would separate two points of the page boundary and be essential, contrary to §2. Cap all other boundary circles of such a component by the disks of step 1. Planarity now makes the polygon nullhomotopic in the drilled inside. This argument even allows a polygon with one interval.
3. All level cuts of $\Sigma$ are therefore nullhomotopic there. The drilled solid torus is irreducible since the arc ends lie on its boundary. As before the cuts off a spanning tree bound disjoint disks cutting the drilled inside into a ball. The kernel from $\pi_1(\Sigma)$ is exactly the kernel of $q_*$. The identification with $\pi_1(\Gamma)$ thus respects the entire boundary map. Restoring the tubes kills precisely the section meridians.

For the original pairing, $U$ contains $\mathbb Z^2$ from $T$. A proposed solid torus would give $U\simeq\mathbb Z$, impossible. For any other pairing admitting a solid torus, $\ker\rho$ must be its meridian subgroup. There is at most one slope. Concretely, choose a graph cycle basis, quotient the free integral cycle lattice by the section columns, and require this quotient to be infinite cyclic. Project the two curves of a torus basis using representatives in $T'$ and the marked graph map into this quotient. If their images are $a,b$ with $\gcd(a,b)=1$, the candidate meridian has coordinates $(b,-a)$ up to sign. Otherwise there is no candidate. This homology test gives necessary conditions only.

For each $i$ the $k_i$ oriented outside intervals must be connected in one cycle. The possible pairings are parametrized by cyclic orders on these **distinguishable** intervals, numbering $(k_i-1)!$. Multiplying and removing the original pairing proves (2). In particular the slopes $r+ns$ in a private pencil, with $r,s$ a basis, have only finitely many possible $n$ preserving the marks.

## 4. Simultaneous replacements

There is a corresponding finiteness result for the **entire** private pencil. Use disjoint outermost private banks $B_p$. Put the union of their tori in minimum total position with the spares. Take $D$ in (1) to be the union of touched labels. Keep the labelled outside tangle and every marked trace, and require an ordinary planar book on the resulting homology sphere as above. Write $2k_{ip}$ for the contacts of label $i$ at port $p$. The number of possible tuples of meridian slopes is at most
$$
 \tag{3}
 \prod_p\left(\prod_{i\in D}k_{ip}!-1\right).
$$

In detail, every original punctured torus still injects. If there is a compressing disk for some punctured torus, take its interior transverse to the others. An innermost intersection essential on one of them gives a compression for that one after clearing inessential intersections by disk surgery. If all intersections are inessential, clear them directly. Thus some compression misses all other surfaces. The ball used for the minimizing contradiction cannot contain another entire torus since it injects in $X$. The exchange is available for the union.

For every globally untouched label, do the chain replacements of §2 separately at all disjoint banks. The result is in the common outside. Condition (1) for this larger $D$ implies the old test separately at every port and the needed vanishing test for loops in each new port. Hence the marked group proof applies independently at each torus. At port $p$ there are at most $k_{ip}!$ matchings per label, as one pairs entering endpoints to exiting endpoints. The original entire local pairing is impossible at each port. Each remaining local pairing gives at most one meridian. This proves (3), even before requiring each global label to give one circle. If no label visits multiple banks, one may instead multiply the separate bounds (2).

## 5. Scope of the conclusion

Keeping the actual outside pages with their labelled binding fixes the trace. Keeping just the three original cusps, the Thurston norm or the primitive sphere minima does not fix it. In particular this theorem leaves open changing the pages on the seam, failing (1), or moving to a different position of the torus for different fillings. It is not a general obstruction to finding new books on the same source.
