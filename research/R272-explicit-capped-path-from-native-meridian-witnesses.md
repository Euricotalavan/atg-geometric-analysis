# Explicit capped moves from native disk-bounding witnesses

This is a local constructive supplement to the [bounded actual plateau search](R252-bounded-actual-heegaard-diagram-plateaus-by-relative-groupoid-equations.md). It gives computable intersection caps once suitable **actual** witnesses have been supplied, and a one-witness version for an actual opposite meridian with primitive marked word. It does not claim joint surjectivity supplies either witness.

Write \(i\) for geometric intersection and \(I(P,Q)=\sum_{p\in P,q\in Q}i(p,q)\). During a construction we bound displayed transverse counts, which are always upper bounds for \(I\). Any initial finite collection of simple curve classes can be realized simultaneously with each pair at its geometric minimum: take geodesic representatives on an auxiliary hyperbolic metric, resolve triple intersections by local transverse separation preserving the pair counts, and use close parallel tracks for repeated classes. When a marked opposite complete set is fixed, an ambient isotopy takes its chosen display to the reference display without changing any of those counts.

## 1. Controlled completion with one prescribed meridian

Let \(D\) be a complete disk system in one genus-\(g\) handlebody, \(d\) an actual nonseparating meridian of that same handlebody, and \(\mathcal P\) a finite collection of probe curves on its boundary; probes may intersect each other. Suppose the initial displays are generic. Put \(m=\#(\partial D\cap d)\), an even number. There is a sequence of at most \(m/2+1\) complete-system replacements, each moving only one component, ending in a system containing \(d\). At every stage, simultaneously for all \(p\in\mathcal P\), its displayed crossings with \(p\) are bounded by
\[
        \#(\partial D\cap p)+(m/2+1)\#(d\cap p).                 \tag{1}
\]

Take an actual disk \(E\) for \(d\). Arrange its intersections with \(D\) transverse, without circles, maintaining the boundary displays: for an innermost closed curve on a \(D_i\), the subdisk there has interior disjoint from \(E\); an interior disk replacement on \(E\) followed by a small push removes this curve and any contained intersections, or equivalently use the usual innermost-circle removal in the irreducible handlebody. There are then \(m/2\) proper intersection arcs on \(E\). An outermost one on \(E\) cuts off a disk \(\Delta\) with interior disjoint from all of \(D\). Its boundary segment on \(d\) is interior-disjoint from \(\partial D\). Surgery of the corresponding \(D_i\) along \(\Delta\) makes two disks, each disjoint from the other disks of \(D\), each with fewer intersection arcs with \(E\) than \(D_i\). Specifically, cut \(D_i\) at the arc and cap each fragment with a parallel copy of \(\Delta\); all arcs other than the removed one are inherited from the corresponding fragment. After pushing off \(E\) near the cap, the two new displayed boundaries have each inherited only a subarc of \(\partial D_i\) plus one copy of the segment of \(d\). Thin generic pushes therefore add at most \(\#(d\cap p)\) crossings with each probe to the count for the whole system. If a probe is parallel to \(d\), use a separate sufficiently close track and put the surgery still closer to \(d\) where needed; it is the displayed count with the fixed literal probe that this estimates.

Up to orientations, the two candidate classes sum to \([\partial D_i]\) in \(H_1(\Sigma;\mathbb Q)\). Therefore at least one is independent of the other \(g-1\) system classes; retain that disk. For disjoint circles, independence of the \(g\) classes implies the closed genus-\(g\) surface cut along them stays connected (a proper set of cut components would give a nonzero boundary relation), hence it is planar. Cutting the handlebody along the corresponding disks yields a connected manifold with sphere boundary by the same cut, and it is a ball by the standard handlebody disk-cut property. Thus every retained system is complete, and the actual arc count on \(E\) decreases at least by one. After at most \(m/2\) surgeries, \(d\) is disjoint from the resulting system. If not already represented, its nonzero homology class together with that basis of the meridian Lagrangian allows exchange of one component for \(d\), preserving independence and completeness. That last exchange costs at most \(\#(d\cap p)\) for every probe. This proves (1). No connecting handle-slide path with the same cap is inferred from a whole-system replacement.

## 2. Two actual witnesses give an explicit path cap

Start with actual complete systems \(D_A,D_B\), and suppose \(a,b\) are supplied actual nonseparating meridians on opposite sides with \(w=i(a,b)\le1\). Use the simultaneous minimum displays above. Set
\[
\begin{gathered}
 I_0=I(D_A,D_B),\quad
 n_A=i(D_A,a)/2,\quad n_B=i(D_B,b)/2,\\
 u=i(D_B,a),\qquad v=i(D_A,b),
\end{gathered}
\]
where a curve against a system denotes the sum. Complete \(D_A\) to contain \(a\), using each curve of \(D_B\) and also \(b\) as probes. Its new intersection counts are bounded by
\[
    I_1\le I_0+(n_A+1)u,\qquad
    v_1\le v+(n_A+1)w.
\]
Complete \(D_B\) to contain \(b\) while keeping the new A-system fixed, and track its curves as probes. The original display of \(D_B\) and \(b\) was untouched in the first stage. Every recorded diagram in the two-stage path now has displayed count at most
\[
        C=I_0+(n_A+1)u+(n_B+1)\big[v+(n_A+1)w\big].            \tag{2}
\]
The final pair contains the actual distinguished \(a,b\) with their original \(w\) intersections. In particular there is a weak reduction for \(w=0\) or an actual cancelling pair for \(w=1\). The formula bounds the specified disk replacements, or just the two whole-side half-steps. If a supplied disjoint witness is separating, there is always a nonseparating meridian on its side disjoint from the opposite witness: cut along that essential separating disk and take a meridian in the positive-genus component away from the opposite boundary curve (either component if that curve is parallel to the separator). Then do the same on the other side if needed. Formula (2) uses the counts of the new nonseparating witnesses, not the counts of the old separators.

## 3. One native primitive meridian is enough

Suppose instead only one actual B-meridian \(b\) is supplied, with \(\alpha(b)\) primitive in the actual free group \(\pi_1(A)\). Find an actual Nielsen change giving a complete A-system \(D_*\) in whose basis the cyclic word of \(b\) is one letter. This is effective, for example by the Whitehead primitivity test followed by actual handlebody Nielsen moves as in the [fixed-simple-curve complete disk theorem](R272-fixed-simple-curve-complete-disk-counts-and-whitehead-search.md). The intermediate Nielsen moves need not stay under the cap below, because \(D_A\to D_*\) is one allowed whole-side half-step.

Display \(D_*,D_B,b\) simultaneously in pairwise minimum position, retaining \(D_B\) by ambient isotopy. Put \(m=i(D_*,b)\), \(t=i(D_B,b)\), and \(I_*=I(D_*,D_B)\). The colored word surgery of the cited theorem performs \((m-1)/2\) inverse removals along embedded subarcs of the simple \(b\), keeping the whole disjoint colored family. Each rectangle replaces its two transverse short segments by two parallel copies of a subarc of \(b\); it creates at most \(2t\) new displayed crossings with the fixed system \(D_B\). (Finitely many successive rectangles and push-offs can be chosen arbitrarily thin, avoiding the fixed probes except at the copied transverse crossings.) The independent-color selection therefore gives a genuine complete system \(D_A'\) with
\[
                 I(D_A',D_B)\le I_*+(m-1)t,\qquad
                 \#(\partial D_A'\cap b)=1.
\]
For the last equality, the selected system has at most one displayed crossing and cannot have zero, since a curve avoiding a complete system has trivial free image. This surgery is performed for the candidate system, not asserted to be a sequence of complete systems at every intermediate colored family. The replacement \(D_*\to D_A'\) is one whole-side half-step. Finally \(b\) is nonseparating (its primitive free image already has nonzero abelianization), so §1 inserts it into \(D_B\) with \(D_A'\) fixed, taking one total probe count per surgery. The following explicit cap suffices:
\[
                \max\{I_0,\ I_*+(m-1)t+t/2+1\}.                \tag{3}
\]
This gives a real cancelling pair and an auditable bound in terms of just one native primitive B-meridian and one actually realized Nielsen basis. A singular \(\beta\)-null loop whose \(\alpha\)-image is a generator does not satisfy the hypothesis; neither the rectangle construction nor its cap may be applied to such a loop in place of an embedded meridian.


## 4. A uniform computable cap for compiling whole-side moves into slides

For every \(g,C\) there is a computable integer \(U(g,C)\) with the following scope. Consider any path of oriented labeled complete-pair **types**, cut at displayed total \(C\), in the exact directed whole-side graph of the plateau theorem. At each used directed edge assume the relevant opposite cut-surface image is injective (in particular this holds throughout a strongly irreducible splitting). Then, from its given actual initial pair, the final type can be reached by actual single handle slides, with displayed count at most \(U(g,C)\) after every recorded slide. System permutations and orientation reassignments, if desired, cost zero. This is not the assertion that \(U=C\), nor that an independently prescribed exact marked final pair in the same type is reached.

To compute \(U\), globally enumerate the finite list of genus-\(g\) oriented complete-pair types with displayed count at most \(C\), by ribbon bands and attached complements as in the plateau theorem. Each type has a genuine representative: construct its surface model, then attach each of its two actual complete disjoint curve systems as the disk boundaries of a handlebody by the usual cut-to-a-sphere and ball construction. For every representative and possible fixed side, check the relevant relative injection by the subgroup rank. When it holds, use the exact planar groupoid solver to determine each available outgoing whole-side target type and recover one actual representative pair for that edge, with the fixed displayed side literal. This is a finite procedure, including recovery by the positive-case enumeration justified by the groupoid theorem.

For each such edge the starting and chosen ending systems on the moving side are complete systems in **one actual handlebody**. They are related by finitely many actual handle slides and isotopies, by the classical disk-system slide-connectivity theorem (the single-handlebody input used by the [exact elementary-move supplement](R260-exact-capped-singer-disk-moves-by-relative-arc-registration.md)). To find a path, enumerate finite sequences of embedded bands using a fixed PL triangulation of the boundary and refinements, test the resulting curve system by surface isotopy, and retain a successful sequence. The standard connectivity ensures termination. Put each recorded diagram in generic transverse display relative to the fixed standing opposite side; there is no claim about counts during the continuous isotopy between recorded diagrams. Take \(U(g,C)\) to be the maximum of \(C\) and all these finitely many recorded counts.

To lift a type path, at each source pair use the pair-type homeomorphism to transport the precomputed actual path on its representative to the present marked splitting. This homeomorphism extends over both actual handlebodies, so the bands remain genuine handleslides and preserve all surface counts. Its endpoint is of the required next type; continue there. The theorem bounds the maximum across any concatenation, not its total number of steps. In particular a reachable type needs at most the finite number of types minus one whole-side steps before compilation, by ordinary directed BFS. This is an effective conversion of a known capped path, not a guarantee that a new type or weak reduction is ever reached, and uses no property of the joint epimorphism.
