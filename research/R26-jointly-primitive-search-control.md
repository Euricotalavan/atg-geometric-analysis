# R26 — A classical certificate gate for changing A while keeping B fixed

**Promise.** The two disjoint embedded B-meridian curves on the boundary of a genus-two handlebody \(A\) have conjugacy classes admitting representatives that form one free basis of \(\pi_1(A)\). Given this promise, a fair search that changes the A disk system can halt at a diagram with a verifiably valid R21 seam while keeping the B curves literally fixed. This is a classical comparison and a certificate design, not an implemented general recognizer or a result from \(\pi_1(M)=1\) alone.

## Genuine dual disks without using Poincaré

[Gordon, *On primitive sets of loops in the boundary of a handlebody*, pp. 285–286](https://doi.org/10.1016/0166-8641(87)90093-9) gives the all-subsets criterion for a geometric primitive system and states the equivalent common free-basis criterion, attributed there to Zieschang. Both involve the actual disjoint boundary curves. The all-subsets criterion includes the entire set; it is not the paper's separate result about proper subsets for a different setup.

For clarity the attachment check here needs no recognition theorem. Attaching along either one of the primitive curves cancels one 1-handle and gives a solid torus. In its fundamental group the other curve represents a generator, since we have killed one element of the common free basis. A simple essential boundary curve generating the solid torus group has slope \(m\mu\pm\lambda\). An extending meridian twist and reorientation turn it into a longitude. Attaching a 2-handle along a longitudinal annulus in \(S^1\times D^2\) gives a ball: write the meridional disk with the attaching interval \(J\) as \((J\times I,J\times\{0\})\); the attachment is the product with \(J\) of capping one end of the annulus \(S^1\times I\). Apply Gordon's criterion to obtain two disjoint, simultaneous geometric dual disks in the original \(A\). This is stronger than a sequence of two algebraic cancellations in a presentation.

They form a complete disk system. On cutting along them, each B curve gives a path from one spot of its corresponding A disk to the mate and misses the other disk. In the graph of cut-ball components and mate gluings both edges are therefore loops. The graph is connected since \(A\) is connected, so there is one component. Cutting a genus-two handlebody along these two disks with connected complement gives a ball. The visible target is a \(2\times2\) **geometric** intersection matrix \(I_2\), not just the signed matrix.

## From a geometric dual chart to a marked seam

Cut at the A disks and then at the two disjoint B arcs, each of which connects its own mate spots; the result is an annulus. Each boundary of the annulus contains the two banks of one B arc and the gaps marking its two A spots. Choose two crossing locations on each B arc. In a common angular parametrization write their four bank pins as \(p_0,\ldots,p_3\) and \(q_0,\ldots,q_3\). On each boundary the pairs glued are indices \(0\leftrightarrow3\), \(1\leftrightarrow2\), and the A spots lie in the two odd gaps. This is the boundary pattern of cutting along an arc joining two holes: its two banks are encountered with opposite orientations.

Draw four disjoint spanning arcs in the annulus from \(p_i\) to \(q_{i+1\bmod4}\) (a cyclic shift realized by parallel helices in product coordinates). Sewing the banks gives one circle; e.g. its traversal is
\[
p_0\to q_1\sim q_2\to p_1\sim p_2\to q_3\sim q_0\to p_3\sim p_0.
\]
Its B crossings alternate. The four annular sectors alternate sides; the shift places both marked A spots from one boundary together opposite the two from the other boundary. By the cut-ball criterion this is a separating A disk boundary with the required cap bases. All choices are made on the cut surface of the actual chart; the B curves do not move. This is also an annular-face positive control for [R23](R23-planar-face-seam-search.md).

## What the fair search proves

Use the classical connectedness of the disk-system exchange graph (e.g. [Hamenstädt–Hensel, Lemma 2.4](https://www.math.lmu.de/~hensel/papers/dehn14.pdf#page=4)); when only a representative disjoint from the target has been reached, insert a target disk in the cut ball. It splits some old mate pair or else is separating in the handlebody. Choose such a pair not already retained as a target disk: a common disk's mate spots lie on the same side of the pushed-off new target. Re-glue the selected separated old pair alone to get a ball, giving an exchange. Repeat to obtain the target system.

For an algorithmic interface, enumerate finite marked PL exchange and isotopy witnesses at increasing encoding bounds, allowing subdivisions of the surface charts; validate every exchange's separating-cap/spot bookkeeping, and look for the geometric dual endpoint in minimal/general position with the fixed B curves. Isotopy steps on A curves may cross B during the path; B stays fixed. The existence of a finite sequence plus rational PL realizations gives termination under the stated promise, not an estimate in terms of the length of a Nielsen certificate or a stopping criterion for arbitrary inputs. This section is a termination proof and interface specification, not a claim we implemented this fair search.

## Why the promise cannot just be normal generation

Once one of the original disjoint curves is primitive, once-around attachment reduces the remaining question to the solid torus, so normal generation can force the **second** handle cancellation via the slope as above. For simultaneous fixed-B dual disks, the other singleton also has to pass the all-subsets criterion. On embedded genus-two inputs, both singleton curves individually primitive together with joint normal generation is an alternative sufficient test for that criterion. By contrast [R20](R20-embedded-seam-slide-control.md) gives two normally generating embedded relators neither of which is primitive. They do not have a simultaneous geometric dual system with B fixed although that diagram can have a valid seam and can be simplified by other moves. [R25](R25-same-words-no-fixed-seam.md) shows that the promise does not even answer the **fixed-A** seam query: the same words can give both answers.

Thus the gate sorts restricted inputs and separates three objectives: simultaneous duality after changing A, a seam for the original diagram, and a reduction from unqualified simple connectivity. Only the restricted first objective is settled here. The geometric proof and ordinary topology are not Lean claims.
