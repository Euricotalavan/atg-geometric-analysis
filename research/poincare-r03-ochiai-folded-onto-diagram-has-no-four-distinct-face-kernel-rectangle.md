# The actual Ochiai diagram has full product image but no four-distinct-face kernel rectangle

On the actual genus-three diagram in [Mitsuyuki Ochiai, *A Heegaard-diagram of the 3-sphere*, Figure 1, printed p. 872](https://ir.library.osaka-u.ac.jp/repo/ouka/all/10460/ojm22_04_19.pdf#page=3), every intrinsic common-kernel geodesic with exactly four cubical faults repeats its physical corner faces. More precisely, in one of the two fixed diagram colours its two opposite rectangle sides trace the very same physical path in reverse directions. Four-fault classes do exist, with shortest four-fault length 34 in the unit squares. This is a negative control for the inference from folding and full product image to a four-distinct-face rectangle, not an example of a strongly irreducible or least-genus splitting and not a claim about the minimum geodesic fault count of a simple class.

## 1. Actual marking, faces, and product surjectivity

Use the six spots $A,\ldots,F$ exactly as in the figure. Glue by equal indices on the three pairs $(A,B),(C,D),(E,F)$. The circular index orders of $A,D,E$ run clockwise in the displayed spotted sphere, the other three counterclockwise. The program below records the 38 actual strands of the figure by pairs of endpoints. For a directed strand with starting port $p$, the next directed strand along that face starts at $\rho\tau(p)$, where $\tau$ swaps the strand endpoints and $\rho$ takes the next port clockwise on the same spot. Consequently the program recovers the genuine disk faces by their cyclic port circuits. The original planar drawing is connected, and its ribbon cell count is $6-38+34=2$. The conjugate meridian crossings are kept at their actual equal-index gluing, not paired freely after the diagram is cut.

Tracing the other meridian system alternates a strand with the physical equal-index spot identification. Its three ordered spot tapes are `AECCCFBDFDFDFDF`, `AECCFBDFDFDF`, and `AEAEDFBBBEC`. Sending $A,C,E$ to $X,Y,Z$ and the matched spots to their inverses recovers Ochiai's displayed presentation $H'$ up to cyclic initial positions and permutation of the three relations. To see its triviality directly, put $U=XZ$ and $V=ZY$. The first and third relations in Ochiai's order give $UY^2U^{-1}=V^3$ and $UY^3U^{-1}=V^4$, so $UYU^{-1}=V$, $V^2=V^3$, and hence $V=Y=Z=1$. The second then kills $X$. Van Kampen therefore gives original simple connectivity and the whole product map is onto by the [actual two-kernel argument](poincare-r03-global-folded-square-carrier-common-kernel-geodesics-have-four-defects.md), §3. No use of general closed recognition is needed. Ochiai explicitly notes that this diagram has no waves; the reconstructed face links directly verify all the signed no-fold and at-least-four-side conditions used here.

## 2. Exact finite marked rectangle test

The first three positive labels in the program cross the paired spot seams, and labels $4,5,6$ cross the other three true meridians. The link table records each real corner, not just adjacent labels elsewhere in the graph. A pure-colour pair of paths with equal reduced word is tracked by the ordered pair of physical faces and the last signed label. Its first label is separately fixed in the search. Hence breadth-first search stores exactly the possible initial and terminal signed labels at the two endpoints, using the shortest word for each such state. There are no untested length assumptions.

Write the four physical corner positions as $(p_0,p_1,p_2,p_3)$ cyclically, with the first colour joining $p_0$ to $p_1$ and $p_3$ to $p_2$ under a common word, and the second joining $p_0$ to $p_3$ and $p_1$ to $p_2$. Compare each of the four first/last germ pairs with its **own** true link. The [four-fault criterion](poincare-r03-global-folded-square-carrier-common-kernel-geodesics-have-four-defects.md), §§1–2, makes this necessary. It is also sufficient here: inside a pure-colour side its two consecutive distinct signed edge directions have actual link distance at least $\pi$; at a missing mixed corner the actual link distance is at least $3\pi/2$ but the product distance is $\pi/2$. Thus the accepted closed paths are genuine nonconstant intrinsic local geodesics with exactly four faults and with product image the lifted rectangle. They are nontrivial in the surface because its square cone metric is locally CAT(0). This part of the four-fault proof does not use strong irreducibility.

The pattern string records the indices of the first occurrences of the four physical faces. The counts are counts of **terminal endpoint-and-signed-germ signatures**, not of cyclically inequivalent geodesics. The entire output is 38 crossings, 34 faces, 4118 first-colour and 5860 second-colour ordered endpoint-pair keys; the admissible signatures are `0000:60` and `0022:4`, and the shortest length is 34. In either pattern $p_0=p_1$ and $p_2=p_3$. The two second-colour sides traced in the same direction start at the same actual face and have the same recorded word; because the signed edge map is deterministic, their entire physical paths coincide. This is the asserted failure of four-distinct-face forcing.

```javascript
const size={A:9,B:9,C:14,D:14,E:15,F:15};
const clockwise=new Set(["A","D","E"]);
const L=["A","C","E"], R=["B","D","F"];
const edges=[], put=(p,q)=>edges.push([p,q]);
for(let i=1;i<=7;i++) put("A"+i,"F"+((i+12)%15+1));
put("A8","B7"); put("A9","B8");
put("C1","D13"); put("C2","D14"); put("C3","D1"); put("C4","B3");
for(let i=5;i<=9;i++) put("C"+i,"F"+(15-i));
put("C10","B6"); put("C11","B5");
for(let i=12;i<=14;i++) put("C"+i,"E"+(i-10));
for(let i=2;i<=12;i++) put("D"+i,"E"+(17-i));
put("E1","B4"); put("F11","B2"); put("F12","B1"); put("F13","B9");

const tau={}, sw={A:"B",B:"A",C:"D",D:"C",E:"F",F:"E"};
for(const [p,q] of edges) {
  if(tau[p] || tau[q]) throw new Error("duplicate port");
  tau[p]=q; tau[q]=p;
}
const step=(p,i)=>p[0]+((+p.slice(1)-1+i+size[p[0]])%size[p[0]]+1);
const rho=p=>step(p,clockwise.has(p[0])?1:-1);
const seam=p=>sw[p[0]]+p.slice(1);
const face={}, faces=[], cw={}, cycles=[];
for(const p of Object.keys(tau)) if(face[p]===undefined) {
  let q=p, ring=[];
  do {face[q]=faces.length; ring.push(q); q=rho(tau[q]);} while(q!==p);
  faces.push(ring);
}
for(const p of Object.keys(tau)) if(!cw[p]) {
  let q=p, ring=[];
  do {
    cw[q]=cycles.length+4; cw[tau[q]]=-(cycles.length+4);
    ring.push(q); q=seam(tau[q]);
  } while(q!==p);
  cycles.push(ring);
}
const n=faces.length, adj=faces.map(()=>({})), link=faces.map(()=>new Set());
function add(v,w,l) {
  if(adj[v][l]!==undefined || adj[w][-l]!==undefined) throw new Error("fold");
  adj[v][l]=w; adj[w][-l]=v;
}
const intervalFace=p=>face[tau[clockwise.has(p[0])?p:step(p,1)]];
for(let j=0;j<3;j++) for(let i=1;i<=size[L[j]];i++)
  add(intervalFace(L[j]+i),intervalFace(R[j]+i),j+1);
for(const [p,q] of edges) add(face[p],face[q],cw[p]);
for(const p of Object.keys(tau)) {
  const a=L.includes(p[0])?L.indexOf(p[0])+1:-(R.indexOf(p[0])+1);
  link[face[p]].add(a+","+cw[p]); link[face[tau[p]]].add(a+","+-cw[p]);
}
for(let v=0;v<n;v++) {
  if(faces[v].length<2 || Object.keys(adj[v]).length!==2*faces[v].length ||
     link[v].size!==2*faces[v].length) throw new Error("link");
}

function pairPaths(labels) {
  const out={};
  for(let p=0;p<n;p++) for(let q=0;q<n;q++) for(const first of labels) {
    const a=adj[p][first], b=adj[q][first];
    if(a===undefined || b===undefined) continue;
    const queue=[[a,b,first,1]], seen=new Set([a+","+b+","+first]);
    for(let i=0;i<queue.length;i++) {
      const [u,v,last,len]=queue[i], key=((p*n+q)*n+u)*n+v;
      (out[key]??=[]).push([first,last,len]);
      for(const l of labels) if(l!==-last) {
        const x=adj[u][l], y=adj[v][l], key=x+","+y+","+l;
        if(x!==undefined && y!==undefined && !seen.has(key)) {
          seen.add(key); queue.push([x,y,l,len+1]);
        }
      }
    }
  }
  return out;
}
const AA=pairPaths([1,-1,2,-2,3,-3]), BB=pairPaths([4,-4,5,-5,6,-6]);
const counts={}, words=cycles.map(w=>w.map(p=>p[0]).join(""));
let shortest=Infinity;
for(const [key,hs] of Object.entries(AA)) {
  const p0=Math.floor(key/n**3), p3=Math.floor(key/n**2)%n;
  const p1=Math.floor(key/n)%n, p2=key%n, P=[p0,p1,p2,p3];
  for(const [a,z,m] of hs) for(const [b,w,l] of BB[((p0*n+p1)*n+p3)*n+p2]??[]) {
    if(link[p0].has(a+","+b)||link[p1].has(-z+","+b)||
       link[p2].has(-z+","+-w)||link[p3].has(a+","+-w)) continue;
    const pat=P.map(v=>P.indexOf(v)).join("");
    counts[pat]=(counts[pat]??0)+1; shortest=Math.min(shortest,2*(m+l));
  }
}
console.log({crossings:edges.length, faces:n, words,
  A:Object.keys(AA).length, B:Object.keys(BB).length, counts, shortest});
```
