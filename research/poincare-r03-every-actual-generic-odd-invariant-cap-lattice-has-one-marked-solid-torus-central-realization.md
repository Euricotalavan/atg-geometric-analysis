# Every actual generic odd invariant cap lattice has one marked solid-torus-central realization

Let \(P=P(p,q)\) be a supplied actual generic opposite-lid product parent, with \(2\le q\le p-2\), \(\gcd(p,q)=\gcd(p,q-1)=1\), and \(p>1\) odd. Fix its literal single-arc involution \(r\) and actual central curve \(C=\partial(F\times\{1/2\})\), transporting all marks together if the action is conjugated by an actual annulus twist. Taking the genuine meridian lattice is a bijection from the **marked disk sets of equivariant integral-homology-sphere caps with \(H[C]\) a solid torus** to all \(r\)-invariant integral Lagrangian complements of \(L_P\) on the old level. This does not determine arbitrary equivariant disk sets by homology, and does not assert that an arbitrary equivariant cap has a solid-torus central cap.

## 1. Identify the first integer by the genuine signed charge

Use the [actual invariant-cap atlas](poincare-r03-every-actual-odd-opposite-lid-parent-has-an-exact-invariant-cap-lattice-atlas.md) for this same boundary marking. Write its actual basis as \((e_0,e_1,s_0,s_1)\), \(e=e_0-e_1=[C]\) up to sign, and write \(b\) for the atlas's fixed integer denoted there by \(k\) (not a twist parameter here). Every complementary lattice has unique integral lifts \(U,V\) of the atlas's ambient basis \(u,t\). Its invariant lifts have the exact form
\[
\begin{split}
 U&=(x,y,w,-w),\qquad x-y=w,\qquad -2px+(p+2b)w=1,\\
 V&=(X,Y,(1+pw)/2,(1-pw)/2),\qquad
 X+Y=(1-pw)/2+px .
\end{split}
\]
Thus the allowed signed \(w\) are exactly the odd integers with \(2bw\equiv1\pmod p\); they form one full residue class modulo \(2p\). For fixed \(w\), \(U\) is determined and \(X\) in \(V\) is any integer, with all other coordinates determined by it.

The [actual equivariant existence construction](poincare-r03-every-actual-odd-opposite-lid-parent-with-integral-cap-lattice-has-equivariant-solid-torus-central-caps.md) supplies genuine caps of this central type, not just their lattices. Apply the [complete actual marked central-cap grid](poincare-r03-every-supplied-generic-odd-opposite-lid-central-cap-gives-an-exact-finite-group-grid.md#1-the-native-grid-hypotheses-hold-at-every-supplied-generic-parent) to such a seed \(H_0\). Its first action is the actual paired twist in the old \(b_+,b_-\) about the genuine compressed slope \(\bar f\). With the determinant-one meridian orientation used in the existence construction its \(j\)-th position has true central meridian \(\gamma_0\pm2j\bar f\), with one fixed sign. The signed winding \(w\) is \(\omega(\bar e_0,\gamma)\) as in that construction; \(|\omega(\bar e_0,\bar f)|=p\). Hence \(j\) enumerates exactly the indicated actual allowed signed \(w\), once each, rather than merely their absolute homology orders.

## 2. The actual central twist supplies every remaining lift and no duplicates

At fixed \(j\), write \(H_{j,0}\) for the actual cap provided by the paired twist. The genuine \(C\)-twist acts by a transvection about the physical \(e\), with one fixed sign \(\kappa=\pm1\) depending on the twist convention:
\[
       T_C^k(v)=v+\kappa k\,\omega(e,v)e .
\]
It acts trivially on the quotient \(H_1(P)\) because \(e\in L_P\). Thus it sends the two unique lifts \(U,V\) of this cap to the unique lifts in the transported lattice, with no change of the actual ambient basis. The genuine atlas pairings give
\[
      \omega(e,U)=w-w=0,\qquad
      \omega(e,V)=(1+pw)/2+(1-pw)/2=1 .
\]
Consequently the actual \(k\)-th twist fixes \(U\) and replaces \(V\) by \(V+\kappa k e\). It takes \(X\) to \(X+\kappa k\) and \(Y\) to \(Y-\kappa k\), so at this signed charge it reaches every allowed split of the fixed sum \(X+Y\), once. Both actions are literal old boundary maps commuting with \(r\) and the grid's central solid-torus property and true integral homology condition persist by the marked grid theorem. No equivariant extension is inferred solely from a homology computation.

Different \(j\)'s have different \(w\), and different \(k\)'s at the same \(j\) have different \(X\). Conversely the grid theorem says these are all marked disk sets with the stated actual central property. This proves the bijection on the original level, independently of any homeomorphism between unmarked closed daughters or any finite-group test.