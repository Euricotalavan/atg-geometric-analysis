# The actual distance-three middle metric is the sum of its two eligible disk-graph distances

In an original marked genus-two exact-distance-three splitting \(A\cup_\Sigma B\), contract endpoint-only changes among the original closest paths, as in the [actual middle forest theorem](poincare-r03-every-actual-genus-two-distance-three-middle-component-is-a-tree-with-an-effective-marked-route.md). In any connected middle component fix its actual marked \(C\). For \(X=A,B\), let \(G_X\) denote the genuine graph of nonseparating \(C\)-disks whose rims are at distance one from the old \(X\)-meridian set; edges mean actual disjointness of distinct classes. These graphs need not themselves be trees.

For any two reached states \((u,v)\) and \((u',v')\) in the same component, the minimum number of genuine middle changes is
\[
                 k=d_{G_A}(u,u')+d_{G_B}(v,v').
\]
Along the unique original middle route each projected nonstationary coordinate path is the **unique** geodesic in its own eligible disk graph. Each internal label on it separates the two coordinate endpoints in that graph. This concerns changes of middles; endpoint-matching costs are not counted here. No finite bound or original manifold recognition is asserted.

## 1. Every candidate single-bank path must visit the actual coordinate labels

Write \(x,y\) for the two state pair vertices in the genuine unquotiented pair–triple tree \(T_\Delta(C)\). The original middle component embeds after subdivision by the actual forest theorem, so its unique shortest route consists exactly of the ambient segment \([x,y]\), read at pair vertices. For an actual \(C\)-disk \(s\) the full link \(L_s\) consists of all true pairs and triples containing \(s\). It is a connected subtree (also [Cho–Koda, §6, physical pp. 18–19](https://arxiv.org/pdf/1206.6243#page=18)). If two state pairs on the segment have the same \(A\)-label \(s\), the entire intervening segment lies in \(L_s\), by convexity in a tree. Every intervening state pair therefore still contains \(s\) and has it as its \(A\)-label: no actual label can be eligible on both banks, since two old disjoint witnesses would shorten the original distance to at most two. Consequently, after suppressing repetitions due to stationary \(A\)-moves, the actual \(A\)-coordinate list
\[
                         s_0=u,\ s_1,\ldots,s_\ell=u'
\]
has no repeated labels. Consecutive distinct labels are genuinely disjoint by their actual move triple; this list is a path of length \(\ell\) in \(G_A\).

Now take any finite \(G_A\)-path from \(u\) to \(u'\), with no assumption that any of its edges can be taken as an original switch. The union of the **full** links of its listed labels is connected: each consecutive edge supplies an actual pair vertex in both successive links. This union contains both original pair vertices \(x,y\) and therefore their entire true segment. At every original state pair on that segment there is exactly one \(A\)-eligible label. To cover that pair the proposed \(G_A\)-path must include that very label. Hence every \(G_A\)-path between its endpoints visits every \(s_i\). It has at least \(\ell\) edges, and deleting any internal \(s_i\) disconnects the two coordinate endpoints in \(G_A\).

Equality in the lower bound forces any shortest candidate to use exactly the listed labels, with no repetitions. There can be no edge between two nonconsecutive labels of the displayed actual path, because that would shorten it and contradict the universal lower bound just proved. Thus its listed labels induce a path, fixing the order of any shortest candidate. This proves the exact and unique \(G_A\)-geodesic, including the cases \(\ell=0,1\) where there is no internal label.

## 2. Add the two independent move counts, not independent paths

The same argument with \(A,B\) exchanged gives the exact number of opposite middle changes. Every step on the original route changes exactly one bank label, so the two counts add to the original middle distance \(k\). The formula is for pairs already in one component; it does not assert that two individually eligible graph paths combine into an original path or bypass a forbidden move.

In particular no one original component can contain the four different states \((u_0,v_0),(u_1,v_0),(u_0,v_1),(u_1,v_1)\) with both coordinates changing. Otherwise the two coordinate distances \(a=d_{G_A}(u_0,u_1)>0,\ b=d_{G_B}(v_0,v_1)>0\) would give the three opposite-pair distance sums \(2a,2b,2(a+b)\) in its actual middle tree. The two largest such sums are equal in any tree, as follows by cutting the finite spanning subtree along its interior edges, whereas here \(2(a+b)\) is strictly largest. Thus the exact product-distance formula does not make the actual state component an unrestricted product of the eligible disk graphs.
