# Six-double genus-two filling traces force an explicit ratio strictly above three

Let \(c\) be an actual oriented closed geodesic in a smooth strictly negatively curved metric on the closed genus-two surface. Suppose its original integral homology class vanishes, its actual trace fills, and it has precisely six transverse ordinary double points, with no further multiple points or shared intervals. Let \(L\) be its length and \(\sigma\) the ordinary systole. Then
\[
                 L/\sigma\ \ge\ 3+\frac{6(2-\sqrt3)}{2+27(2-\sqrt3)}
                    \ >\ 3.174 .
\]
In particular the same lower bound rules out a ratio below it in the actual original strongly irreducible integral-homology-sphere genus-two distance-three chart whenever a smooth shortest \(K\)-loop has no multiple projected points beyond double points. The argument uses the actual marked cellular trace and actual essential comparison paths. It does not force either a six-crossing case or original recognition.

## 1. Exact oriented trace roster and the two genuine cap triangles

The actual four-valent trace has Euler characteristic \(-6\); its filling in genus two therefore gives four true disk faces. In the universal cover each lifted complementary face is a compact convex geodesic polygon with embedded boundary. This is the [actual whole disk and convex halfplane argument](poincare-r03-comparison-triangles-give-a-bounded-cone-competitor-with-the-same-marked-kernel-systole.md), §1. In particular there are no monogon or digon disk faces: one or two genuine minimizing sides cannot bound an embedded disk in that universal plane. The actual oriented trace is nullhomologous, so its two banks on every oriented edge differ by one in an integral assignment of face heights, by the [true integral ribbon height theorem](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md).

Use edge \(e_i\) from visit \(i\) to \(i+1\), indices modulo 12. Dart \(2i\) leaves the visit in the forward direction, and \(2i+1\) leaves it backwards. The first appearance of a label gets the next numeral. Up to cyclic change of temporal start and reversal, retain only the lexicographically least normalized visit word. At the two visits \(p,q\) to each crossing, the actual transverse germs force rotation either \([2p,2q,2p+1,2q+1]\) or \([2p,2q+1,2p+1,2q]\). A set bit selects the second. Enumerate both; the mirror complements all six bits. Edge reversal followed by the true rotation gives face circuits. The exact scan retains only:
\[
\begin{array}{c|r|r|l|l}
\text{visit word}&\text{mask}&\text{mirror}&\text{two triangle edges}&\text{two remaining face edge circuits}\\ \hline
012032435415&20&43&(11,7,3),(1,5,9)&(0,9,6,4,1,10,8,5,2), (0,3,6,8,11,2,4,7,10)\\
012034135245&18&45&(11,7,3),(1,5,9)&(0,6,4,10,8,2), (1,8,11,2,9,4,7,10,5,0,3,6)\\
012340521435&25&38&(0,4,8),(2,10,6)&(0,7,1,8,3,9,4,11,5), (1,6,11,5,10,3,9,2,7)
\end{array}
\]
The table displays the faces in the first orientation; mirror reversal does not change the actual undirected face edges or subsequent inequalities. Here is exact finite replay of the accepted invariants and the face cycles. The final array on each output row is the height on its faces, up to translation.

~~~js
const n=6, N=2*n, D=2*N;
const flip=d=>(d+(d%2?D-3:3))%D;
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const norm=w=>{
  let m=new Map(), next=0;
  return w.map(x=>{if(!m.has(x))m.set(x,next++);return m.get(x)}).join("");
};
const canonical=w=>{
  const original=w.join("");
  for(const z of [w,w.slice().reverse()])
    for(let i=0;i<N;i++)
      if(norm(z.slice(i).concat(z.slice(0,i)))<original)return false;
  return true;
};
const w=[], used=Array(n).fill(0), survivors=[];
function scan(maxLabel){
  if(w.length<N){
    for(let j=0;j<=Math.min(maxLabel+1,n-1);j++)if(used[j]<2){
      used[j]++;w.push(j);scan(Math.max(maxLabel,j));w.pop();used[j]--;
    }
    return;
  }
  if(!canonical(w))return;
  const ends=used.map((_,j)=>[w.indexOf(j),w.lastIndexOf(j)]);
  for(let mask=0;mask<(1<<n);mask++){
    const rotate=Array(D);
    for(let j=0;j<n;j++){
      const [p,q]=ends[j], row=(mask>>j&1)
        ?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
      row.forEach((d,k)=>rotate[d]=row[(k+1)%4]);
    }
    const face=Array(D).fill(-1), f=[];
    for(let d=0;d<D;d++)if(face[d]<0){
      let z=d, row=[];
      do {face[z]=f.length;row.push(z);z=rotate[flip(z)];}while(z!==d);
      f.push(row);
    }
    if(f.length!==4||f.some(row=>row.length<3))continue;
    const h=[0,null,null,null];let bad=false;
    for(let k=0;k<5;k++)for(let d=0;d<D;d+=2){
      const a=face[d], b=face[flip(d)];
      if(h[a]!==null&&h[b]!==null){if(h[a]-h[b]!==1)bad=true;}
      else if(h[a]!==null)h[b]=h[a]-1;
      else if(h[b]!==null)h[a]=h[b]+1;
    }
    if(!bad&&!h.includes(null))survivors.push([w.join(""),mask,f.map(x=>x.map(edge)),h]);
  }
}
scan(-1);
survivors.sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1]);
console.log(JSON.stringify(survivors));
~~~

In each row the two triangular face boundaries are actual embedded circles and have disjoint sets of three physical vertices. Thus their closed disk faces are disjoint, and the six edge lengths belonging to these triangles are distinguished; call their sum \(s\). Call the six other edges the long edges for bookkeeping, with sum \(S\), whether or not an individual one is longer than a triangle edge. Each of the long edges joins one actual triangle to the other. Topologically collapse each of the two genuine embedded closed triangular disks to a point. This quotient is homeomorphic to the original surface: inside a slightly larger collared disk the collapse is the usual radial disk collapse, and outside the two disjoint larger disks it is unchanged. The resulting graph has two distinct vertices and six embedded edges joining them. Its two genuine complement disk faces are precisely the two other face interiors and each boundary runs along the six long edges once, by the table. Any two distinct long edges therefore form an **essential** simple loop in the quotient. If their circle bounded a disk, the other edges inside it would be disjoint arcs between its same two endpoints, cutting that disk into actual complementary bigons, contrary to the true six-side face roster. Thus upstairs in the original surface a path using any two distinct long edges and connecting their endpoints inside the two actual triangular caps is essential: it descends to the essential quotient loop. In these comparisons one can use triangle boundary paths and the quotient only checks essentialness; it is not a quotient of the metric.

## 2. Genuine short routes and the hexagon turn deficit

Normalize \(\sigma=1\). In the first two rows the following six actual three-edge routes are closed. Each uses two distinct long edges and the indicated single short triangle edge; hence each is essential by §1. In the third row the following three actual long digons are closed and essential for the same reason.
\[
\begin{array}{c|l}
012032435415&(0,1,2),(0,10,11),(2,3,4),(8,9,10),(4,5,6),(6,7,8)\\
012034135245&(0,1,2),(0,3,6),(2,8,11),(4,5,6),(8,9,10),(4,7,10)\\
012340521435&(5,11),(1,7),(3,9)
\end{array}
\]
These tuples name the edge sets, with their route directions given by the incident vertices of the visit words. Summing their length bounds yields \(2S+s\ge6\) in the first two rows (each long edge twice and each triangle edge once), and \(S\ge3\) in the last row. Write \(L=S+s=3+\epsilon\). Thus \(\epsilon\ge0\) and \(s\le2\epsilon\) in every row. Any two distinct long edges can be closed across the actual two triangles at cost at most \(s\), so their lengths satisfy \(e+e'\ge1-s\). For a fixed long edge \(e\), summing the five inequalities with the other long edges gives \(4e+S\ge5(1-s)\). Every long length is consequently bounded below by
\[
                         m=\tfrac12-\epsilon/4-s .
\]

In each of the two remaining actual face circuits take in turn each pair of consecutive long edges in that boundary order (thus six ordered-neighbor pairs in that face). Keep their intervening short boundary run, if any. To close this path, its two far endpoints are in the same one of the actual two triangles. If they differ, take the unique edge of that triangle between them; if they coincide no closing edge is needed. Each such path is essential by the same two-edge quotient argument. For verification of the short-edge totals, in the following table an entry \(i:j:k:l\) means: first long edge \(i\), second long edge \(j\), intervening short edge \(k\) or none if \(*\), and closing short edge \(l\) or none. The two rows per word are the true two face orders.
\[
\begin{array}{c|l}
012032435415&0:6:9:3,\ 6:4:*:5,\ 4:10:1:7,\ 10:8:*:9,\ 8:2:5:11,\ 2:0:*:1\\
&0:6:3:9,\ 6:8:*:7,\ 8:2:11:5,\ 2:4:*:3,\ 4:10:7:1,\ 10:0:*:11\\
012034135245&0:6:*:3,\ 6:4:*:5,\ 4:10:*:7,\ 10:8:*:9,\ 8:2:*:11,\ 2:0:*:1\\
&8:2:11:*,\ 2:4:9:3,\ 4:10:7:*,\ 10:0:5:11,\ 0:6:3:*,\ 6:8:1:7\\
012340521435&7:1:*:*,\ 1:3:8:2,\ 3:9:*:*,\ 9:11:4:10,\ 11:5:*:*,\ 5:7:0:6\\
&1:11:6:0,\ 11:5:*:*,\ 5:3:10:4,\ 3:9:*:*,\ 9:7:2:8,\ 7:1:*:*
\end{array}
\]
The table is read directly from the dart face circuits: the start of dart \(d\) is the vertex labelled \(w_{\lfloor d/2\rfloor}\), its end is the start of \(\operatorname{flip}(d)\), and the closing edge is the named edge of the corresponding triangle between the two far vertices. Across all twelve loops each long edge appears four times and each short edge at most three times. Thus the sum of the twelve slacks over the essential length bound one is at most \(4S+3s-12=4\epsilon-s\).

Now lift either remaining face to the actual universal surface, and apply [Reshetnyak majorization, as in Lytchak–Wenger, §3.2](https://arxiv.org/pdf/1611.05261#page=8), to its truly embedded lifted boundary. The planar majorizer is nondegenerate (a line-segment boundary would repeat points); its corresponding sides are straight, because the short boundary map sends each full registered side length to exactly that old minimizing side distance. Thus its ordered directed sides form a convex polygon. For its six long sides in order let \(\theta_i\) be the nonnegative turning angle between consecutive long side directions, including all intervening turns at vertices, so \(\sum_i\theta_i=2\pi\). For successive long lengths \(a,b\) and intervening short length \(h\), the comparison chord from the start of the first to the end of the second has length at most
\[
                      h+\sqrt{a^2+b^2+2ab\cos\theta_i}.
\]
Its image has exactly the same endpoints in the actual universal surface, so replacement is homotopic relative to those endpoints; closing by the old true triangular edge if needed gives the same essential path. As the slack of this route above one is counted in the preceding sum, it is at least the shortening
\[
            a+b-\sqrt{a^2+b^2+2ab\cos\theta_i}
                  \ \ge\ 2m\bigl(1-|\cos(\theta_i/2)|\bigr)
\]
when \(m>0\). The last inequality follows by decreasing each of \(a,b\) to \(m\): the norm can decrease by at most the amount subtracted, by the Euclidean triangle inequality.

Put \(C=2-\sqrt3\), and assume \(\epsilon\le1/5\), since the asserted gap is less than \(1/5\). Then \(m>0\), and \(s/S\le 1/7\). In either convex majorizer the six long side vectors sum to a vector of norm at most \(s\), because the other sides have total length at most \(s\). If all \(\theta_i\le\pi\), Jensen's inequality for \(1-\cos(\theta/2)\) on \([0,\pi]\) gives
\[
                    \sum_i \bigl(1-|\cos(\theta_i/2)|\bigr)
                         \ \ge\ 6(1-\sqrt3/2)=3C.
\]
If one \(\theta_i>\pi\), all six long directions lie in its complementary arc of length \(2\pi-\theta_i<\pi\). Their total vector has projection at least \(S|\cos(\theta_i/2)|\) on the midpoint direction of that arc. Thus \(|\cos(\theta_i/2)|\le s/S\le1/7\), and that one term is at least \(6/7>3C\), so the same bound holds. Each of the two real faces therefore contributes total route slack at least \(6mC\). Comparing with the upper bound from the actual twelve routes gives
\[
             4\epsilon-s\ \ge\ 12mC
                        =6C-3C\epsilon-12Cs .
\]
Since \(1-12C<0\) and \(s\le2\epsilon\), this implies \((2+27C)\epsilon\ge6C\), as claimed.

For the asserted original genus-two corollary, use a smooth strictly negative metric and a true shortest \(K\)-loop. If its ratio were below this bound, it would in particular be below \(7/2\). The [strict ordered-square packing bound](poincare-r03-ordered-self-contact-squares-give-a-half-integer-genus-ratio-threshold.md) gives at most six unordered contacts for \(3<r\le7/2\), and excludes \(r\le3\) for the actual filling null-homologous branch. At \(q=5\), the [actual pentagons](poincare-r03-five-crossing-nullhomologous-genus-two-filling-traces-are-two-actual-complementary-pentagons.md) rule out \(L/\sigma\le10/3\). If there are multiple projected points, the argument above requires ordinary double points; the corollary therefore applies **when the actual shortest kernel loop has no multiple projected points**, or when a separately verified transverse finite degeneration argument supplies such a loop in arbitrarily near-optimal smooth metrics. No such nonmultiplicity assumption is needed for the first displayed six-double theorem.