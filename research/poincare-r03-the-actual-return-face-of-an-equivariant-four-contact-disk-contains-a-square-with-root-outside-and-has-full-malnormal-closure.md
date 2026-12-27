# The actual return face of an equivariant four-contact disk contains a square with root outside and has full malnormal closure

**R615 — exact marked word obstruction from the two genuine return-disk scar charts.** Supply the genuine return-type four-contact chart of [the actual return-disk index theorem](poincare-r03-every-actual-return-type-equivariant-four-contact-disk-has-a-one-handle-and-solid-torus-model-with-face-index-twice-a-winding.md), with its actual normal genus-two handlebody \(N\), actual solid-torus cut bank \(C\), genuine ball \(B_1\) attached along its two real disk scars \(D_+,D_-\), original return face \(R\) (one actual once-punctured torus), and the other genuine face \(S\). In \(C\) the actual \(R\)-portion \(K\) is a disk meeting each true scar in two distinct boundary arcs; its reconstructed two actual outside pieces run between the two scars. The other actual face has an annular core in \(C\) of winding \(q>0\), and the genuine original face-homology index is \(d=2q\). Assume the stated original actual face injections as there.

Then the actual injected \(R\)-face subgroup is nonmalnormal in \(\pi_1(N)\). More precisely, there are a true based solid-torus core generator \(z\) and a genuine \(R\)-face generator \(w_1\) forming a basis of the actual \(\pi_1(N)\), and a second genuine \(R\)-face generator \(w_2\), with the exact same marked access convention, such that
\[
             w_2=z^{\varepsilon q}w_1z^{\varepsilon q},
             \qquad \varepsilon\in\{+1,-1\}.
\]
The actual \(R\)-face subgroup contains \(w_1w_2=(w_1z^{\varepsilon q})^2\) but not the nonidentity root \(w_1z^{\varepsilon q}\). Moreover **any malnormal subgroup of the actual \(\pi_1(N)\) that contains this \(R\)-face subgroup is the whole actual \(\pi_1(N)\)**. This is a marked group obstruction to the reflected or exchanged genuine return-disk chart; it does not assert a source-retaining replacement along the root or disk.

## Proof

Use one actual basepoint \(o\in\operatorname{int}K\). For \(i=1,2\), let \(x_i^+,x_i^-\) be interior points of the two true attachment arcs of the \(i\)th outside disk piece or band of the original \(R\)-face on the actual scars \(D_+\), \(D_-\), respectively. The existence and pairings of these actual pieces and arcs in both charts were established by the actual return-index theorem; no re-pairing of the four endpoint arcs has been made here. Let \(\alpha_i\) be a genuine path within that actual outside piece directed from \(x_i^+\) to \(x_i^-\). Choose actual paths \(\ell_i^\pm\) in the true \(K\) from \(o\) to \(x_i^\pm\). The genuine based original \(R\)-loops
\[
                         w_i=\ell_i^+\alpha_i(\ell_i^-)^{-1}
\]
are its usual two free generators: in the exchanged reconstruction the three actual disk pieces are glued by the indicated two pairs of arcs (one independent graph cycle for each small disk), and in the reflected reconstruction the actual \(K\)-disk has two genuine bands reattached. Van Kampen on these actual disk/arc gluings gives this basis; changing the paths inside the single disk \(K\) does not change the based homotopy classes. Both are oriented to traverse the actual ball \(B_1\) in the same graph-cycle direction, from the \(D_+\) scar to the \(D_-\) scar.

Take a true path \(\delta_+\subset D_+\) from \(x_1^+\) to \(x_2^+\), and \(\delta_-\subset D_-\) from \(x_1^-\) to \(x_2^-\). Since the entire actual \(B_1\) is a ball and both \(\alpha_i\) run within it with their endpoints in precisely these two scars, \(\alpha_2\) is homotopic relative to its actual endpoints within the genuine \(B_1\) to \(\delta_+^{-1}\alpha_1\delta_-\). Consequently the **actual** based word equation in \(F=\pi_1(N)\) is
\[
 w_2
 =\bigl(\ell_2^+\delta_+^{-1}(\ell_1^+)^{-1}\bigr)
        w_1
   \bigl(\ell_1^-\delta_-(\ell_2^-)^{-1}\bigr).
\]
The two parenthesized words lie in the actual \(C\)-group, based at \(o\); all their paths are visibly in the indicated original \(K\) and the actual single scar \(D_+\) or \(D_-\). Since \(C\) is a solid torus, choose its genuine oriented core \(z\) with any access from \(o\) in \(C\). These words equal \(z^a,z^b\) there for integers \(a,b\). In particular the actual \(w_2=z^a w_1z^b\) equation holds before any abelianization. The graph gluing of \(C\) and the true ball along two disks gives \(F=\langle z,t\rangle\) free on the genuine \(C\)-core and one loop crossing the ball between its two scars. The actual \(w_1\) constructed above makes exactly such a traversal once with its access paths entirely in \(C\); one can choose those precise paths for the stable loop of the disk-edge graph. Thus \((z,w_1)\) is an actual basis of \(F\), and in particular their classes are an integral basis of its abelianization.

We now bound the individual exponents using the literal surface scars, not merely their sum or a choice of independent algebraic conjugators. On the actual torus \(\partial C\), the two embedded sets \(K\cup D_+\), \(K\cup D_-\) are each an actual annulus: each is the union of two disks on the actual oriented boundary torus, meeting precisely along the specified two disjoint genuine boundary arcs. Round their corners within that boundary. The corresponding parenthesized path above passes from one intersection arc to the other within one disk and returns via the other (its \(K\) path is represented by the two actual \(\ell_i^\pm\) paths through the basepoint). It represents the core generator up to sign of that very annulus. Indeed under the ordinary van Kampen of these two contractible pieces joined along two contractible arcs, this loop makes one traversal of the single cycle of the gluing graph. Thus \(a,b\) are exactly the signed core windings of those two actual annuli in \(C\).

Both of these real annuli are disjoint from the actual interior core \(u\) of the opposite \(S\)-annulus in the literal torus boundary: they use only the disk \(K\) in the other original face and one of the existing separator/handle scars, while this \(u\) lies in the interior of the disjoint \(S\) portion. Choose a slight boundary rounding if necessary, away from \(u\), without changing the annular core slope. The true \(u\) has nonzero winding \(q\) in \(C\), hence is essential on that boundary torus. A simple annular core disjoint from it on the torus either is inessential there (and has winding zero in \(C\)), or is essential and parallel up to sign to the actual \(u\)-slope (disjoint essential simple torus curves have the same primitive slope). In the latter case its signed winding in \(C\) is \(+q\) or \(-q\). Consequently
\[
                              a,b\in\{0,q,-q\}.
\]
This conclusion did not follow merely from the two scar words being elements of a cyclic group; it uses their exact actual disk-annulus boundary realizations.

The original true \(R\)-face integral basis consists of the indicated \(w_1,w_2\). In the actual basis \(([z],[w_1])\) of \(H_1(N;\mathbb Z)\), its two image columns are therefore \((0,1)^T,(a+b,1)^T\), by the exact word equation. The absolute determinant is \(|a+b|\), and it equals the true common finite index \(d=2q\) proved in the preceding physical \(S\)-face calculation. Since individually \(a,b\in\{0,q,-q\}\), equality of the absolute sum with \(2q\) forces \(a=b=\varepsilon q\) for one sign \(\varepsilon\). The displayed word equation is thereby proved with the actual original \(R\)-generators.

It follows that the actual \(R\)-subgroup contains
\[
                   w_1w_2=(w_1z^{\varepsilon q})^2 .
\]
Its indicated root \(h=w_1z^{\varepsilon q}\) is nonidentity and not in that subgroup: its abelianization is \((\varepsilon q,1)\) in the real \(([z],[w_1])\) basis, whereas every class of that subgroup is in the span of \((0,1)\) and \((2\varepsilon q,1)\), whose first coordinate is a multiple of \(2q\). This proves the outside-root obstruction before invoking malnormality. Because \(h\) commutes with its square, that square is a nonidentity element in the intersection of the actual \(R\)-subgroup with its conjugate by the outside element \(h\); hence the \(R\)-subgroup is not malnormal.

Finally any malnormal subgroup \(M\le F\) containing it is root-closed: if \(g^n\ne1\) belongs to a malnormal \(M\), then the intersection \(M\cap gMg^{-1}\) contains that nonidentity power, forcing \(g\in M\). Apply this first to the real square above, giving \(h\in M\). Since \(w_1\in M\), now \(z^{\varepsilon q}=w_1^{-1}h\in M\) and is nonidentity, so the same elementary root-closure gives \(z\in M\). But \(z,w_1\) are the actual free basis already constructed. Thus \(M=F\), proving the asserted full malnormal-closure obstruction. No conclusion about a handle cancellation or branch replacement follows from this word equality alone. \(\square\)
