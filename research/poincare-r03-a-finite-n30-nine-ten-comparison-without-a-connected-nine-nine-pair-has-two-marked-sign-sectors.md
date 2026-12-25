# A finite N30 nine/ten comparison without a connected nine/nine pair has two marked sign sectors

Supply an actual finite-original integral homology sphere with a genuine strongly irreducible genus-three complete diagram of \(30\) physical contacts and no two-contact entry. Suppose it has a genuine connected mixed \(9/10\) pair, but no connected mixed \(9/9\) pair. In the chosen \(9/10\) comparison its true \(9/9\) retained name is either coherent, or the \(9/9\) pair is genuinely disconnected and forces the four adjacent \(9/10\) and \(9/11\) entries to be mixed. After the actual signed normalization below these give respectively \(166\) and \(68\) necessary full ordered signed arrays. The conclusion only narrows the true marked local and exterior phase input. No phase, diagram, or finite original is inferred to be realized.

## 1. Two actual sectors for the same width-nine name

Use the [actual unsigned \(L\) shape](poincare-r03-an-actual-strong-genus-three-thirty-contact-diagram-without-a-two-contact-entry-has-a-single-unsigned-shape.md), with actual row and column widths \(11,10,9\), and write the signed entries in alphabetical row order:
\[
 L=\begin{pmatrix}4&4&3\\4&3&3\\3&3&3\end{pmatrix},
 \qquad
 M=\begin{pmatrix}a&b&c\\d&e&f\\g&h&k\end{pmatrix}.
\]
By exchanging the two genuine banks if needed take the supplied connected \(9/10\) position to be \(f=(10,9)\); its signed magnitude is one. This is a change of description of the same chosen pair, not an imposed symmetry. Its actual \(9/9\) position is \(k\).

If \(k\) is coherent, its signed magnitude is three. In the chosen \(f\) comparison the old bank **measured at the width-nine end** reads columns of contacts along the actual width-nine rim. Its two retained name counts are \(c,k\), of size three each. Thus its true retained width-nine name \(k\) is coherent. There is no inference that the other retained name is coherent or mixed.

If \(k\) is mixed, it has disconnected complement by the assumed absence of a connected mixed \(9/9\). The [actual short singleton-octagon veto](poincare-r03-a-finite-thirty-contact-diagram-cannot-have-a-disconnected-short-mixed-pair-with-singleton-octagon.md) gives a genuine separating singleton bigon. On each of its two real width-nine rims, the [actual separating-track argument](poincare-r03-a-finite-no-two-contact-thirty-diagram-without-a-short-connected-pair-forces-both-nine-eleven-corners.md#1-the-actual-singleton-bigons-force-all-six-triples-mixed) then puts exactly two opposite-signed contacts of each retained name in the actual four-contact separating interval. Both of those retained triples are mixed. On the row this means \(g,h\); on the column it means \(c,f\). Hence all four \(c,f,g,h\) have signed magnitude one. In the same chosen connected \(f\) comparison, the width-nine bank now has both retained names \(c,k\) mixed, while both true size-three entries \(g,h\) of the actual outside width-nine row are mixed as well. In either sector the genuine outside geometric block at the chosen \(f\) position is \(\left(\begin{smallmatrix}4&4\\3&3\end{smallmatrix}\right)\), with its fixed original row/column roles and \(14\) contacts. These sign facts use the real interval on the same \(k\) if it is mixed; they do not assume anything about the complement of \(e\) or the other \(9/10\) position.

## 2. Exact normalized signed input

The five actual entries \(c,f,k,g,h\) form a spanning tree on the six rim names, so their five signs can be made positive by true rim orientations. All other sign freedoms preserving that normalization act trivially. In these fixed width roles,
\[
 M=\begin{pmatrix}a&b&c\\d&e&1\\g&h&k\end{pmatrix},
 \qquad a,b,d\in\{-4,-2,0,2,4\},\quad e\in\{-3,-1,1,3\}.
\]
In the coherent sector \(k=3\) and \(c,g,h\in\{1,3\}\); in the mixed disconnected sector \(k=c=g=h=1\). The genuine signed determinant is \(\pm1\), and its literal form is
\[
                  a(ke-h)-b(kd-g)+c(dh-eg).
\]
The short exhaustive count is
\[
\begin{array}{c|rrrr|r}
 & e=-3&e=-1&e=1&e=3&\text{total}\\\hline
 k=3&26&45&60&35&166\\
 k=1&12&18&20&18&68 .
\end{array}
\]
For reproducibility the exact unsigned-free arithmetic is:
~~~javascript
const ev=[-4,-2,0,2,4], es=[-3,-1,1,3];
for(const k of [3,1]){
 const P=k===3?[1,3]:[1], bins=[0,0,0,0];
 for(const c of P)for(const g of P)for(const h of P)
 for(const [i,e] of es.entries())for(const a of ev)for(const b of ev)for(const d of ev)
   if(Math.abs(a*(k*e-h)-b*(k*d-g)+c*(d*h-e*g))===1) bins[i]++;
 const want=k===3?[26,45,60,35]:[12,18,20,18];
 if(bins.some((v,i)=>v!==want[i]))throw Error("exact marked signed row count");
}
~~~
This keeps all formal solutions of these necessary physical sign conditions, with the genuine widths already distinguishing the row and column names. It imposes no numerical symmetry of the supplied manifold and no condition on unproved actual phases. In particular, a future phase check can use the sign-sector filters only under the same condition that the actual \(9/9\) position does not supply a connected mixed comparison.