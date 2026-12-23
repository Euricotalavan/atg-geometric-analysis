# The actual reciprocal boundary map is a framing minus its signed edge chain

Use the actual maximal planar co-system reciprocal chart \(M=E\cup_T W\), its genuine old \(S,Q\) and cut banks, and the marked auxiliary standard sphere \(W\cup_T N(\Gamma)\). Retain the integral notation of [the original planar exterior homology theorem](poincare-r03-global-the-original-planar-exterior-has-an-exact-symmetric-longitudinal-matrix.md), §§1–2: \(H=H_1(\Sigma)=L_A\oplus L_B\), \(R=H_1(S)\subset H\), \(D=D_A\oplus D_B\), and the actual symmetric form \({\cal L}(y,r)=\omega(y_A,r_B)\) on \(R/D\). Orient \(\Sigma=\partial A\), give each old rim the coherent boundary orientation of \(S\), and orient the same actual graph edge from its \(A\) block to its \(B\) block. Use the established marked identifications
\[
     R/D\cong H^1(\Gamma;\mathbb Z),\qquad
     H_1(E)\cong(R/D)^*\cong H_1(\Gamma;\mathbb Z).
\]
The latter identification of a class represented by \(v\in D^\perp\) is \(y\mapsto\omega(y,v)\), exactly as in that theorem.

For a loop \(\xi\) on the actual \(T\), denote by \(r\in R/D=H_1(W)\) its true inside homology class and by \(z\in H_1(\Gamma)\) its actual graph edge chain, read by its signed transverse crossings of the named rims in \(T\). Then its actual outside image is
\[
                           i_{E*}[\xi]={\cal L}(-,r)-z .
\]
In particular an actual exterior compression rim has the exact integral constraint \(z={\cal L}(-,r)\) without imposing the longitudinal lattice condition. No existence of a compressor or its shortness is inferred.

## 1. Read both markings on the same true loop

Choose \(\xi\) transverse to the actual old rim circles. Regard the two collar halves at each crossing as giving one endpoint on the same marked original rim in \(S\), using the physical collar of that rim in the chart. Between successive crossings \(\xi\) is an arc of the actual \(A\)- or \(B\)-block with its collar halves; if there are no crossings it is a loop in one such block. Move these paths off the true cap spots within their respective blocks, relative to the marked rim endpoints. This is possible by pushing off disks through their boundary collars; equivalently make the move along the surface inside its actual block. The capped spots themselves are part of the same \(T\), so the move keeps the actual class on \(T\) and hence both its marked images.

An off-spot path in a genuine capped block comes from the corresponding cut component of \(S\) by that very cut-and-cap construction. Return it across the actual carrier product collar. Denote the resulting \(A\)-side and \(B\)-side oriented chains in \(S\) by \(\alpha,\beta\). The literal endpoints at every old rim agree after the common collar identification; a path which enters and leaves a single half collar without crossing the rim is simply retracted within it. Thus \(\alpha+\beta\) is a cycle in \(S\), even if the two returned sets of paths meet in \(S\). Collapsing the actual thick product toward \(S\) in \(W\) carries \(\xi\) to this cycle with the same collar endpoints; all pushes were through the actual product regions with cap spots avoided. Since the true \(W\) is \(S\times I\) with precisely the two prescribed meridian co-systems attached as 2-handles, \(H_1(W)=R/D\) and the required inside coordinate is exactly the class of \(\alpha+\beta\) modulo \(D\). Call its actual lift \(r_0=[\alpha+\beta]\in R\).

Independently, in the embedded auxiliary \(N\) model the same loop \(\xi\) collapses by vertex balls and the actual edge tubes to the directed crossing chain \(z\), as in [the physical graph reading](poincare-r03-global-one-actual-outside-disk-contact-gives-a-common-meridian-or-parallel-graph-edges.md), §1. In particular a crossing from an \(A\) segment to a \(B\) segment contributes the positive occurrence of that edge; the reverse crossing contributes the negative occurrence. Under \(R/D=H^1(\Gamma)\) the old coherent rim class of a named edge is its positive edge cochain, so evaluation of \(z\) on that rim is its exact net signed crossing number.

## 2. Compute the outside image and the resulting compressor test

The endpoints give \(\partial\alpha=-\partial\beta\) as an integral zero-chain on the actual rims, of total coefficient zero. Because the actual \(Q\) is connected, choose a chain \(P\) in \(Q\) with \(\partial P=-\partial\alpha\). Each path in this chain can approach its prescribed old rim endpoint from the interior of \(Q\); choose the signed endpoint multiplicities from \(-\partial\alpha\) and take the paths otherwise off the rims. Thus \(v=[\alpha+P]\) and \(w=[\beta-P]\) are classes on the old \(\Sigma\), with \(v+w=r_0\). They also give the closures in the genuine cut \(A\)- and \(B\)-bank boundaries, respectively: the actual Q face is the same, the returned \(\alpha,\beta\) paths avoid the respective cut rims and cap spots, and the chains are merely that actual original access in the cut-bank boundary. In particular their classes on the corresponding banks give projections \(v_B,w_A\). In the actual Mayer–Vietoris presentation of \(H_1(E)\), closing the \(\alpha\) paths by \(P\) and the \(\beta\) ones by \(-P\) cancels the shared chain. The sign convention of that presentation therefore gives the representing vector
\[
                         v_B-w_A=v-(r_0)_A
                        \quad\text{in }D^\perp/R^\perp.
\]
A different closing chain changes \(v\) by a genuine \(Q\) class in \(R^\perp\) so gives the same class. The chosen lifts are thus simultaneous, not separate shifts of the signed edge marking.

For an old coherently oriented rim \(y\), compute \(\omega(y,v)\) geometrically using that actual closed chain \(\alpha+P\). There are no crossings of \(y\) in the interiors of the chosen \(S\) and \(Q\) paths. At a positive graph crossing \(A\to B\), the \(\alpha\) segment **terminates** on the rim and the closing \(P\) leaves it into \(Q\); this crosses \(y\) from \(S\) outwards. The oriented boundary convention \((\text{outward normal},\text{positive rim tangent})\) gives the surface orientation, so the ordered intersection \((y,\alpha+P)\) has sign \(-1\) there. At a negative graph crossing \(\alpha\) starts on the rim and enters \(S\) from \(Q\), giving \(+1\). The paths and summands can be made transverse in these small collars without changing their end tracks. Thus \(\omega(y,v)=-z(y)\), first on every actual old rim and then on their full lattice. Also
\[
                  -\omega(y,(r_0)_A)
                      =\omega(y,(r_0)_B)
                      ={\cal L}(y,r)
\]
since \(R\) is isotropic. This gives the claimed signed formula. In particular in the auxiliary Mayer–Vietoris identification \(H_1(T)=H_1(W)\oplus H_1(N)\) (using the two actual inclusion coordinates), the true exterior kernel is the graph
\[
                    L_E=\{(r,{\cal L}(-,r)):r\in R/D\}.
\]

For example, let \(s_{\cal L}\) be the smallest sum of absolute edge coefficients of a nonzero integral graph cycle in the image of \({\cal L}\), or \(+\infty\) if that image is zero. This is a finite lattice test when the image is nonzero: a nonzero column supplies an upper bound, and only finitely many integral edge vectors lie in that coordinate norm ball. Let \(a_\Gamma\) be the shortest nonempty cyclically reduced zero-chain graph walk (abelian girth). Every actual exterior compressor with fewer than \(\min(s_{\cal L},a_\Gamma)\) rim crossings has zero graph chain by the exact formula, and then trivial graph word by cyclic reduction and the definition of \(a_\Gamma\). Its literal essential rim therefore bounds an actual disk in \(N\) by Dehn's lemma. This is not an old rim by the genuine \(Q\) injection. In particular a separating compression rim already has \(r=z=0\) in homology, so below \(a_\Gamma\) it is common without any longitudinal premise. Conversely a nonseparating compression rim has primitive pair \((r,z)\) in the actual direct sum; the graph formula forces \(r\) primitive. If \({\cal L}\) is nonsingular, such a rim necessarily has nonzero \(z\), so requires at least \(s_{\cal L}\) physical rim crossings. None of these thresholds assert that the disk exists or that a combinatorial graph word is realized by a disk.