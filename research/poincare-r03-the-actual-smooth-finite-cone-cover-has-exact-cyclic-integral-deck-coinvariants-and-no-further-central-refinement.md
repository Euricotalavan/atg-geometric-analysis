# The actual smooth finite cone cover has exact cyclic integral deck coinvariants and no further central refinement

**R569 — actual integral group homology of the selected marked meridional cone quotient.** In the genuine setting of [the actual central-product cover](poincare-r03-an-actual-meridional-cone-quotient-has-a-marked-central-product-cover-and-an-exact-even-degree-lift-obstruction.md), keep its actual groups \(\Gamma,N,K,L,L_0\). Here \(N=\pi_1W_m\) is the genuine full degree-\(m\) meridional branch group of an actual integral homology sphere; \(K\) is the genuine smooth kernel of an actual marked prime-field simple quotient \(\Gamma\to S=PSL_2(\mathbb F_\ell)\), \(\ell>5\); \(L=N\cap K\) and \(L_0=\ker\rho\) for the unique actual full linear lift \(\rho:N\twoheadrightarrow\widetilde S=SL_2(\mathbb F_\ell)\). Write \(V=\mathbb H^3/K\), \(\widehat V=\mathbb H^3/L\), \(V'=\mathbb H^3/L_0\). The exact genuine integral deck-coinvariant groups are
\[
 \big[H_1(\widehat V;\mathbb Z)\big]_{S}=C_2,\qquad
 \big[H_1(V;\mathbb Z)\big]_{S}=C_{2m},\qquad
 \big[H_1(V';\mathbb Z)\big]_{\widetilde S}=0.
\]
In the first and third groups the actions come from the actual respective ordinary deck covers of \(W_m\), and in the middle group from the genuine \(S\)-action with the actual geometric cone orbifold as quotient. The natural middle exact sequence is the intrinsic quotient \(C_{2m}\to C_m\) with kernel the genuine central double-cover sign. These are integral coinvariants, not claims that the integral first homology groups themselves are the indicated cyclic groups or are finite.

## Proof

Since the supplied actual full branch \(W_m\) is closed hyperbolic, it is aspherical. Its actual integral homology-sphere hypothesis therefore gives \(H_1(N;\mathbb Z)=H_2(N;\mathbb Z)=0\), with no sphere recognition. The standard group-homology five-term exact sequence for the genuine extension \(1\to L\to N\to S\to1\) consequently identifies
\[
              L/[N,L]\simeq H_2(S;\mathbb Z).
\]
We use the original Schur multiplier calculation in [Steinberg, *Generators, Relations and Coverings of Algebraic Groups, II*, Theorem 1.1, printed p.527, physical p.1, and §2 giving the \(SL_2\) case to Schur](https://www-users.cse.umn.edu/~reiner/REU/REU2019notes/steinberg-covering-groups.pdf#page=1): the simply connected split algebraic group \(A_1\) has \(H_2(SL_2(\mathbb F_\ell);\mathbb Z)=0\) at every prime \(\ell>5\) (the \(A_1(4),A_1(9)\) exceptions are absent). The actual finite group \(SL_2(\mathbb F_\ell)\) is also perfect. For clarity this follows because upper and lower unipotent elementary matrices generate it by row reduction, and each upper (respectively lower) elementary matrix is a commutator with a diagonal matrix \({\rm diag}(a,a^{-1})\), choosing \(a^2\ne1\) in the field; conjugation scales its off-diagonal entry by \(a^2\) (respectively \(a^{-2}\)), so the commutator realizes each parameter. Apply the integral five-term sequence to its central extension of \(S\) with kernel \(\{\pm I\}\). Its \(H_2\) and \(H_1\) vanish, the action on the central kernel is trivial, and hence \(H_2(S;\mathbb Z)=C_2\).

The actual sign character \(\chi:L\to\{\pm I\}\) is onto by the preceding genuine central-product theorem. Its kernel is \(L_0\), and it kills every commutator \([n,l]\) with \(n\in N,l\in L\), because \(\rho(l)\) is central. Thus \(L_0\supset[N,L]\). Both subgroups have index two in \(L\), by the first five-term calculation and the actual character, so
\[
                           L_0=[N,L].
\]
In particular, this *particular* actual double refinement is intrinsic for the selected projective quotient; it is the maximal quotient of \(L\) on which the true \(S\)-deck conjugations act trivially. Also the first genuine deck coinvariants are \(H_1(L)_S=L/[N,L]=C_2\), exactly.

The actual quotient calculation in the central-product theorem shows that \(K/L_0=C_{2m}\) is central inside \(\Gamma/L_0\), with its image in the genuine degree \(C_m\) and its order-two kernel precisely marked. It gives \([\Gamma,K]\subseteq L_0\). The reverse inclusion is forced by the just-proved \(L_0=[N,L]\) and the actual inclusions \(N\subseteq\Gamma,L\subseteq K\). Hence
\[
                  [\Gamma,K]=L_0,\qquad K/[\Gamma,K]=C_{2m}.
\]
The genuine \(S=\Gamma/K\) action on \(H_1(V;\mathbb Z)=K/[K,K]\) is the action by conjugation of lifts in the actual orbifold group (well-defined because inner conjugation by \(K\) acts trivially on abelianization). Its integral coinvariants are exactly \(K/[\Gamma,K]\), proving the second statement, not just a cyclic quotient of some possibly larger coinvariant group.

Finally apply the genuine five-term sequence to \(1\to L_0\to N\to\widetilde S\to1\). Both \(H_2(N)\) and \(H_2(\widetilde S)\) vanish and \(H_1(N)=0\), so \(L_0/[N,L_0]=0\). This gives the third asserted actual ordinary-cover coinvariant identity. In particular \(L_0=[N,L_0]\) also implies \(L_0=[\Gamma,L_0]\); no further nonzero abelian quotient of this last actual common cover group can carry trivial conjugation by all of \(\Gamma\). Thus the stated central refinement terminates canonically for this selected actual cone quotient. The parity obstruction of the preceding theorem remains the genuine one: the map \(K/[\Gamma,K]=C_{2m}\to C_m\) is nonsplit at even \(m\), split at odd \(m\), and its order-two subgroup is exactly the actual lift character. No conclusion about the old manifold beyond the supplied hypotheses is inferred. \(\square\)