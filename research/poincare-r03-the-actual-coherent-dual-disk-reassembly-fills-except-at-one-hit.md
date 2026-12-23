# The actual coherent dual-disk reassembly fills except at one hit

Keep the actual genus-two distance-three chart and marked genuine \(X_A\)-piece of [the Type-I replacement theorem](poincare-r03-an-actual-type-one-cusp-pair-forces-a-second-closest-distance-three-end.md). Let \(D\) be an actual \(X_A\)-disk meeting \(x_A\) once and meeting \(z_A\) in \(r\ge1\) actual **coherent** crossings, simultaneously. Assume the real old restoring winding is \(n=\Delta(\delta_A,u)\ge2\). Form the actual original \(A\)-disk from one original \(V_A\)-meridian disk and the \(n\) parallel genuine copies of \(D\) attached along their actual \(E_A\)-spans, exactly as in the Type-I construction. Call its original rim \(e\).

Then \(e,c_2\) have exactly \(nr\) coherent actual contacts, and they fill the original level if and only if \(r\ge2\). When \(r=1\) the genuine closest-end replacement holds as previously proved; when \(r\ge2\) this very disk cannot be the new end of a length-two subpath to the same \(c_2\). In particular the actual minimal coherent \(x_A\)-dual disk from [the spot-family contact minimum](poincare-r03-the-actual-coherent-opposite-cusp-has-an-exact-dual-disk-contact-minimum.md) passes this replacement test precisely in the Type-I case. This is a statement about the specified real disk assembly, not all other repairs, all dual disks without coherence, or shortest paths with another suffix.

## 1. The two actual permutations of the stacked contact sites

The construction in the Type-I proof, §1, needs just one \(E_A\)-span of the true disk, not one \(z_A\)-contact. The \(n\) copy spans match in their actual cyclic spatial order with the \(n\) actual meridional spans. This match is supported away from all the \(z_A\)-contacts. Each actual disk copy now contributes its \(r\) contacts on its one complementary boundary arc, and the rest of the rim through the physical old \(J_A\)-collar is disjoint from \(c_2\). All attached copies have the same orientation from the actual meridian arcs; the given coherent signs on \(D\) therefore stay coherent on \(e\). This proves geometric equality with the \(nr\) signed absolute count.

Label a contact by \((i,j)\), with \(i\in\mathbb Z/n\) the true disk-stack label and \(0\le j<r\) its site in the order along the complementary arc of \(\partial D\) as followed by \(e\). Orient the stack label so that along \(c_2\) the \(n\) copies of **one** site are met in order \(0,1,\ldots,n-1\). The same order holds at **each** site: in the same actual lateral collar of \(D\times[-\epsilon,\epsilon]\) the crossing direction of the coorientation is constant precisely by coherence. The true spatial order in \(E_A\) is this stack order or its reverse, so the genuine meridian visits its copies by a fixed step \(d\bmod n\), with \(\gcd(d,n)=1\), in these labels also. Let \(R\) be the actual cyclic order permutation of the \(r\) distinct sites on the single \(c_2\), not its order along \(\partial D\). Each site is in its own thin crossing neighborhood; traversing \(c_2\) leaves the last copy in one such neighborhood and enters the first copy at the next real site. Thus the two true long cycles on the full contact set are
\[
 P(i,j)=
 \begin{cases}(i,j+1)&j<r-1,\\(i+d,0)&j=r-1,\end{cases}
 \qquad
 Q(i,j)=
 \begin{cases}(i+1,j)&i<n-1,\\(0,R(j))&i=n-1.\end{cases}
\]
Here \(P\) follows \(e\), and the first coordinate is read modulo \(n\) when it changes across the original torus. The same formulas apply if the two curves are reoriented to make all crossings positive, after renaming the copy and site orders.

## 2. The nontrivial ribbon commutator forces filling in genus two

For coherent crossings the true boundary-cycle count of a regular neighborhood of the two curves is the number \(c\) of cycles of \(Q P^{-1}Q^{-1}P\): track the four outgoing types \(e^+,c_2^-,e^-,c_2^+\) as in [the physical ribbon return, §2](poincare-r03-an-actual-type-one-cusp-pair-forces-a-second-closest-distance-three-end.md). The connected graph has Euler characteristic \(-nr\), so the ribbon genus is \(1+(nr-c)/2\).

If \(r=1\), the displayed \(P,Q\) are two rotations on the same stack, so the commutator is the identity and the ribbon genus is one. This is the previous nonfilling case. For \(r\ge2\), \(R\) is a single \(r\)-cycle, so \(R(r-1)\ne r-1\). At the actual joint wrap label \((n-1,r-1)\) the two orders of applying \(P,Q\) give
\[
 P Q(n-1,r-1)=(0,R(r-1)+1),\qquad
 Q P(n-1,r-1)=(d,0).
\]
In the second formula the incoming first coordinate after \(P\) is not \(n-1\), because \(d\ne0\bmod n\). Thus the two results are distinct for every allowed \(n,d\), even if the second site in the first formula is \(r-1\). The commutator is nontrivial. A nontrivial even permutation has cycle deficit at least two, and a commutator is even. Thus the real ribbon genus is at least two. Since it embeds in the original genus-two level, it is exactly two, whence \(c=nr-2\).

Now the genuine complementary components have total Euler characteristic \(nr-2\) and a total of \(c=nr-2\) boundary circles. Each has nonempty boundary, and a connected compact orientable surface whose Euler characteristic equals its number of boundary circles is a disk; for every other such surface the Euler characteristic is strictly smaller than its number of boundary circles. Therefore every complementary component is a disk. The two actual curves are already in minimal position by the coherent signed count, so no essential curve class is disjoint from both. This proves the claimed distinction for the specified original disk assembly.