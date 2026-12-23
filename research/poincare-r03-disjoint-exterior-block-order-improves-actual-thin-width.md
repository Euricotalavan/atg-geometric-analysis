# Sequential exterior blocks improve the actual thin-width estimate

**Candidate pending independent review.** Use the genuine bordered recut \(M=Y\cup_F Z\) and its true complementary tunnel construction from [the bordered-carrier atlas](poincare-r03-actual-bordered-kernel-carrier-width-and-primitive-lid-gate.md), §1, or the actual chart remaining after [exterior collar/annexation](poincare-r03-exterior-compression-collar-reallocation-and-actual-width-drop.md). Assume \(Y\) is connected and \(M\) is an irreducible simply connected homology sphere of least Heegaard genus \(g\ge2\). Thus each actual exterior component \(Z_i\) has exactly one real frontier \(F_i\), by the \(H_0\) Mayer–Vietoris star. Let \(R_i\) be the total rank of the genuine connected shared faces in this component. Its true tunnel-complement handlebody has genus \(g(F_i)+R_i\), by the component Euler count of the atlas.

The disjoint exterior components can be built one at a time, adding their own genuine restoring \(2\)-handles immediately instead of first building all their high-genus handlebodies. This improves the actual Scharlemann–Thompson width estimate without changing the genuine splitting or requiring a new meridian.

## 1. The actual concatenated handle order

On a connected orientable frontier write \(c(S)=\max(2g(S)-1,0)\). For each component define
\[
 f_i=c(F_i),\qquad
 a_i=\max(2[g(F_i)+R_i]-1,0),\qquad
 s_i=a_i-f_i\ge0.
\]
These are the final boundary complexity, its early true tunnel-handlebody complexity, and their difference. The entire outside build from the empty boundary may begin with every actual \(0\)-handle already present, one for each actual tunnel-complement handlebody. Pending \(0\)-handles just contribute their spheres. Choose any sequence of the actual connected components. In the \(i\)-th block add exactly the true \(1\)-handles of its tunnel-complement handlebody and then all the true \(2\)-handles restoring its crosscut tunnels. Its actual frontier is now \(F_i\); leave it unchanged during each later block. These operations take place in actual mutually disjoint components of \(Z\), so none requires a handle from a different block. No positive-genus frontier is capped or removed while doing this.

The primary [Scharlemann–Thompson definition, printed pp. 232–234](https://web.math.ucsb.edu/~mgscharl/papers/thinpostn.pdf) starts with all \(0\)-handles, then allows alternating blocks of \(1\)- and \(2\)-handles, and counts the sum of the complexities of the positive-genus components (sphere components contribute zero, including those deleted because they bound an initial or final ball handle). In particular a disjoint actual frontier component persists through any block not using it; it contributes its own \(f_i\) to these thick levels rather than being joined to the current component. This is also the kind of persistence explicitly considered in their Rule 2. In the order \(\pi\), throughout block \(j\) the complexity is at most
\[
             \sum_{i<j} f_{\pi(i)}+a_{\pi(j)}
             =\sum_{i\le j} f_{\pi(i)}+s_{\pi(j)}.
\]
The block passes through its actual tunnel-complement boundary after its \(1\)-handles; the subsequent true compressions cannot increase complexity above that boundary. All initially unbuilt blocks contribute only sphere terms. Thus the maximum of the displayed numbers is the maximum estimate for the block chronology. If a positive-genus block has no \(2\)-handles, merge any successive runs of \(1\)-handles in the bookkeeping; this deletes potential intermediate thick levels but does not raise their maximum.

Reverse the whole ordered outside construction relative to the actual \(F\). In reverse the real tunnel-restoring \(2\)-handles are \(1\)-handles; the real handlebody \(1\)-handles become \(2\)-handles; all outside \(0\)-handles become actual final \(3\)-handles together. On the reverse path the intermediate frontiers are the same actual surfaces in reverse order, including the frozen components and harmless spheres. Concatenate this with the given actual inside order ending at that same \(F\); there is no added handle through a frozen component. Any adjoining runs of the same index can be grouped as before. This produces a genuine linear Scharlemann–Thompson decomposition of the original \(M\). If the old inside bound is at most \(2g-2\) and the displayed outside maximum is at most \(2g-2\), this width is strictly below \(2g-1\), contradicting the irreducible non-Haken least-genus formula. In particular an old inside total-genus peak at most \(g-1\) gives the required inside bound.

## 2. The optimal order among these blocks and the original reduced-chart consequence

Order the components by nonincreasing gap \(s_i\). For two adjacent components \(A,B\) with \(s_A\ge s_B\), disregard the fixed earlier prefix. The two peaks for \(A\) first are bounded by \(\max(f_A+s_A,f_A+f_B+s_B)\). Both expressions are at most \(f_A+f_B+s_A\), a peak for the reverse order. Later prefixes have the same total for the two orders. Thus interchanging any inversion cannot worsen the maximum. This finds the optimal maximum for these full-component block orders, not a minimal width among all genuine orders. For positive-genus \(F_i\) the gap is exactly \(2R_i\).

In the **original reduced carrier chart**, every actual compressed lid component meets an original cuff; every genuine frontier component therefore contains an actual cuff and has positive genus, by the [actual frontier graph calculation](poincare-r03-actual-bordered-frontier-incidence-graph-quotient.md), §3. Each such \(F_i\) is the sole frontier of its \(Z_i\), so the actual \(Q\) face incident to that cuff lies in that very component. An original genuine \(Q\) component is not a disk because its boundary is an essential cuff of the original carrier on the original splitting surface. Consequently \(R_i\ge1\) in every original component. This is an original-marking condition; the statement \(R_i\ge1\) is not asserted after arbitrary real exterior compressions.

Write \(\ell=\#\pi_0 Z\) and \(G_0=\sum_i[g(F_i)+R_i]\). The simultaneous outside maximum estimate would be \(2G_0-\ell\). Subtract the actual stage \(j\) bound in §1 from this sum. The missing contributions from already processed components are their \(s_i=2R_i\ge2\), and those from future components are their full \(a_i=f_i+s_i\ge3\). Thus every block saves at least
\[
                      2(j-1)+3(\ell-j)\ \ge\ 2(\ell-1).
\]
The actual exterior width is therefore at most \(2G_0-3\ell+2\), already **before** any exterior compression. With an old inside total-genus peak at most \(g-1\), no such reduced carrier chart occurs in the stated least-genus residual if
\[
                  2(G_0-g)\ \le\ 3\ell-4 .
\]
For example for two genuine outside components, even \(G_0=g+1\) is excluded: \(2G_0-3\ell+2=2g-2\). Neither the number of exterior components nor the inside peak hypotheses are forced for arbitrary carriers. For the terminal chart, use its actual individual \(f_i,s_i\) in §1; one may not substitute the pre-compression inequality \(R_i\ge1\) there.
