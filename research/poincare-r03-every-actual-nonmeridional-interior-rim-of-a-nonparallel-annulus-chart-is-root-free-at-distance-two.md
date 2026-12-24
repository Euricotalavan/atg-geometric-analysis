# Every actual nonmeridional interior rim of a nonparallel annulus chart is root-free at distance two

Let \(H\) be a genuine genus-two handlebody, and \(J\subset H\) a supplied actual essential annulus with its two old rims \(r_1,r_2\) nonparallel on the level. Fix one actual boundary-compression disk, with resulting meridian \(E\), and use [the actual nonparallel-annulus cut](poincare-r03-an-actual-nonparallel-genus-two-annulus-has-one-longitudinal-and-one-winding-scar-side.md): cutting \(E\) leaves a solid torus of actual winding \(m\ne0\) for the two old rims, with one scar in each of their two complementary annuli. Let \(S\) be their real four-holed level complement.

Then **every essential nonperipheral simple curve \(\gamma\) in \(S\) other than the class of the actual \(\partial E\)** is nontrivial, not primitive, and not a proper power in \(\pi_1(H)\). It diskbusts \(H\), at actual curve-graph distance exactly two from its whole disk set. This holds for any original winding, even when both true annular rims themselves are proper powers. It is a local conclusion about this supplied chart and does not assert a restriction on an unsupplied opposite bank or recognize any original filling.

## 1. A genuine old pillowcase marks the two kinds of returns

The actual \(r_1,r_2\) complement is divided into two actual pants by \(\partial E\) (retaining harmless old collars). Cap the four cuff boundaries to once-marked disks, without filling either bank. Parametrize this four-marked sphere as the real pillowcase
\[
(\mathbb R^2/\mathbb Z^2)/(x,y)\sim(-x,-y)
\]
so the two pants contain the two branch points of rows \(y=0,\tfrac12\), respectively, and the old divider lifts to rows \(y=\tfrac14,\tfrac34\). This is a homeomorphism of the actual marked surfaces: match the two old cuff pairs to the two pairs of named points inside the two quotient disks, extend across each twice-marked disk with the same boundary parameter, and remove small marked branch disks again. Nothing is substituted for the old bank or for the old cuff access paths.

By [Cannon–Floyd–Parry–Pilgrim, §4, physical PDF p. 12](https://netmaps.math.vt.edu/papers/netmapsCFPP.pdf#page=12), an essential nonperipheral curve has two parallel degree-one lifts; their unoriented primitive slope gives its entire isotopy class in the marked sphere. The only horizontal slope (\(n=0\)) is the actual divider class. Otherwise orient one lift in direction \((p,n)\), \(n>0\), with \(\gcd(p,n)=1\), and represent it by the straight translate through \((x_0,0)\). Choose \(2n x_0\notin\mathbb Z\), so this lift and its involute are disjoint, and neither meets any branch point. The projection is the actual isotopy class in \(S\); a compact representative may be used off small old cuff collars. In one traversal this lift meets the centers of the alternating strips at
\[
                      (x_j,j/2),\qquad
                    x_j=x_0+\frac{jp}{2n},\quad 0\le j<2n,
\]
with \(x_j\) read modulo one. Each strip projects to one of the two actual pants after the two small branch disks are removed. Its constituent arc is a genuine return from the old \(\partial E\) to itself, cutting off one old cuff on each side.

The oriented sign of this return in its **actual capped annulus** is, up to a fixed sign for that pant, plus for \(0<x_j<\tfrac12\) and minus for \(\tfrac12<x_j<1\). To check it in the actual marked strip, write \(s=y-j/2\). Its deck map is \((x,s)\mapsto(-x,-s)\) modulo one on \(x\); the shear \((x,s)\mapsto(x-(p/n)s,s)\) commutes with it and fixes the two named branch points at \(s=0\). It straightens the real passage to a vertical arc at \(x=x_j\), without changing its oriented return class modulo sliding endpoints and keeping the labelled branches. For \(0<x_j<\tfrac12\), the projected vertical arc can be read in the rectangle \(0<x<\tfrac12\) directed from bottom to top: its left side contains the branch at \(x=0\) and its right side the branch at \(x=\tfrac12\). After adding the true \(E\)-scar on this pant, the arc closes through that scar to one oriented core of its real annulus. For \(\tfrac12<x_j<1\), the deck map moves it into the first rectangle and reverses the directed vertical passage, giving the inverse oriented core. The shear is only used to read the return homotopy: remove the image of small branch disks and use narrow collar isotopies if necessary. Closing through the actual disk scar is independent of which dividing-rim boundary arcs are used for the access, since the whole divider becomes nullhomotopic there.

Use the actual old free splitting \(\pi_1(H)=\langle k\rangle*\langle t\rangle\) from the disk cut, where \(k\) is the solid-torus core and \(t\) goes through the true restored handle. In reading consecutive pieces use base accesses through the old divider and its two actual scars: a passage to the next pant goes across that one real handle, and the passage back uses its inverse. The old annulus on each capped pant maps to \(k^m\) under its own access, after a fixed choice of orientation of each annular generator. The two accesses differ by the \(t\)-traverse, so the actual \(\gamma\)-class up to conjugacy and orientation is the cyclic word
\[
          \prod_{\ell=0}^{n-1}
            k^{m\eta_{2\ell}}\ t\ k^{m\eta_{2\ell+1}}\ t^{-1},
 \qquad
 \eta_j=s_{j\bmod 2}\,\varepsilon_j,\qquad
 \varepsilon_j=
 \begin{cases}
       1,& (u+jp)\bmod 2n\in\{0,\ldots,n-1\},\\
      -1,& (u+jp)\bmod 2n\in\{n,\ldots,2n-1\},
 \end{cases}
 \quad u=\lfloor 2n x_0\rfloor .
\]
Here \(s_0,s_1\in\{1,-1\}\) are the two fixed pant sign choices just described. In fact \(\lfloor 2n x_j\rfloor=u+jp\). The two possible local winding senses are therefore already in the literal syllables; there is no arbitrary choice of a sign for an individual return. All root questions are unaffected by any fixed sign reversal on either parity.

## 2. No proper word period, and the actual distance

This cyclic free-product word is reduced with all \(k\)-syllables nonzero, and the \(t\)-syllables alternate \(t,t^{-1}\). A proper power would give a nontrivial cyclic period of the syllables: by the free-product cyclic conjugacy normal form a nonelliptic root can be chosen cyclically reduced, and conjugacy of its power only rotates the syllables. Any such period must send \(t\) to \(t\) and \(t^{-1}\) to \(t^{-1}\). It therefore shifts the \(2n\) \(k\)-syllables by a nonzero **even** number smaller than \(2n\). For any even shift the fixed signs \(s_0,s_1\) cancel from the periodicity test, which then asks for a period of the displayed \(\varepsilon\) sequence.

If \(p\) is odd, \(\gcd(p,2n)=1\). The sequence visits all residues; a period would translate the consecutive nonempty proper interval \(\{0,\ldots,n-1\}\) into itself in \(\mathbb Z/2n\). Such an interval has a unique oriented initial boundary edge, so its translation stabilizer is trivial. Thus the period is a multiple of \(2n\). If \(p\) is even, \(n\) is odd and \(\gcd(p,2n)=2\); the visited parity coset is a cyclic \(n\)-set. Its positive residues form one cyclic interval, of size \((n+1)/2\) or \((n-1)/2\). For \(n>1\) that is nonempty and proper, so any period is a multiple of \(n\); its first positive even multiple is \(2n\). For \(n=1\) there is simply no positive even shift less than \(2n\). These arguments also handle negative \(p\), and \(p=0\) is possible only for \(n=1\). No proper power survives.

The abelianization of the word has \(t\)-coefficient zero and \(k\)-coefficient \(m\sum_{j=0}^{2n-1}\eta_j\), an even integer. Hence it cannot be a primitive element of the free bank group. If an actual essential disk missed \(\gamma\), its old boundary could not be parallel to \(\gamma\), by the nontrivial word just proved. Cutting that disk in genus two leaves either one actual solid torus or two; the old \(\gamma\) then lies on the capped level of one such torus, and its nontrivial word is a power of that solid torus's core. Cutting and restoring the same disk gives an actual cyclic free factor, in either case. Such a word is either primitive or a proper power, both impossible here. Thus every real disk rim meets \(\gamma\). The actual sequence \(\partial E,r_1,\gamma\) gives distance at most two: \(r_1\) misses the old disk and misses \(\gamma\), and the successive curve classes are different. Together these give distance exactly two.

The divider was already a true meridian at distance zero. The four peripheral classes of \(S\), which belong to the two old annular rims on the full level, were excluded: this conclusion is not about their old \(k^m\)-words. No case for an essential interior curve is omitted.