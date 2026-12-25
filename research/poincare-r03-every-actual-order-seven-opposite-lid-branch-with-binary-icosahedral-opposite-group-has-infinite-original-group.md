# Every actual order-seven opposite-lid branch with binary icosahedral opposite group has infinite original group

## 1. The remaining genuine marked pairs

Retain the exact [actual order-seven and eleven trace screen](poincare-r03-the-actual-order-eleven-opposite-lid-branch-with-binary-icosahedral-opposite-group-has-infinite-original-group.md), whose hypotheses give the following true quotient of the original integral homology sphere group:
\[
 Q=(C_p*G)/\langle\!\langle a^q b a^{-1}d\rangle\!\rangle,\qquad
 G=\pi_1(X_H)\cong2I,\qquad \langle b,d\rangle=G .
\]
Here all three elements are the actual marked plate loops, and the assumption on \(G\) is abstract, not a homeomorphism assertion. Take \(p=7\), \(q=-2\) or \((-2)^{-1}\) modulo 7. As in the trace screen, the latter residue is normalized by cyclically shifting the genuine relator, replacing \(a\) by \(a^{-q}\), and exchanging the actual H loops. Thus we can work with \(a^{-2}ba^{-1}d\) exactly. The actual unit-charge linking register excludes all other \(q\) at order seven. The trace screen already gives a projective image with actual \(a\) of order seven except in the four marked rows
\[
 (o(\bar b),o(\bar d),o(\bar b\bar d))\in
 \{(3,5,2),(3,5,3),(5,3,2),(5,3,3)\},
 \qquad \bar G=G/Z(G)=A_5 .
\]

For every actual marked pair even in these four rows, the exact permutations below give a quotient of \(Q\) in which the image of \(a\) has order seven. Consequently **every** supplied actual order-seven comparison with the stated abstract binary icosahedral opposite has infinite original group. Together with the order-eleven trace result this also removes the full negative-two or inverse-negative-two exceptional *unit-charge* branch whenever its opposite group is abstractly \(2I\). It does not assert that the full \(G\) factor injects, that the given cap occurs, or that an arbitrary simply connected original is recognized.

## 2. Actual marked representation by explicit finite permutations

Use any isomorphism \(\bar G\to A_5\) on five letters indexed \(0,\ldots,4\), and compose the actual quotient map \(G\to\bar G\) with that isomorphism. All generating pairs of \(A_5\) in each of the four specified ordered order rows form exactly one simultaneous \(S_5\)-conjugacy orbit. This is independently verified in §3: each row has precisely 120 pairs; the simultaneous \(S_5\)-orbit of the indicated pair consists of 120 distinct pairs all in that row. Thus no presentation choice or independently chosen element classes replace the actual ordered H pair. Conjugation by the particular \(S_5\) element is an automorphism of \(A_5\); precompose the following action by that automorphism so that the real supplied pair has the displayed image.

For product order two, use the permutation action of \(A_5\) on the ten unordered two-element subsets of the five letters, ordered lexicographically. For product order three, use its conjugation action on its six Sylow-five subgroups, together with two fixed points. Concretely a Sylow subgroup is uniquely represented by the lexicographically sorted list of its four nonidentity permutations; order the six subgroups by their first appearance while enumerating the even five-letter permutations lexicographically and taking all powers of each order-five element. This is exactly the ordering in the replay. Both actions are actual homomorphisms of the whole \(A_5\), not just assignments on two unrelated generators.

Use a permutation array for the images of these consecutive zero-based labels. Composition is rightmost first. The following table gives the true image \(A\) of the (normalized) old R generator and the actual \(B,D\) images of the two specified H-pair representatives. All four rows satisfy
\[
               A^7=1,\quad A\ne1,\qquad B A^{-1}D=A^2 .
\]
The last equality is precisely \(A^{-2}B A^{-1}D=1\), so the complete group action of \(G\), and the cyclic action sending its marked other generator to \(A\), descend from the actual free product to \(Q\).

| Actual order row | \(A\) | \(B\) | \(D\) |
|---|---|---|---|
| \(3,5,2\) | \(7,1,5,3,4,8,9,2,6,0\) | \(3,8,9,6,1,2,0,7,4,5\) | \(8,4,1,7,6,3,9,0,5,2\) |
| \(3,5,3\) | \(4,3,7,2,6,5,1,0\) | \(1,5,4,2,3,0,6,7\) | \(1,2,5,0,4,3,6,7\) |
| \(5,3,2\) | \(0,9,3,1,4,7,2,6,8,5\) | \(9,6,3,8,5,2,7,0,4,1\) | \(6,4,5,0,8,9,3,7,1,2\) |
| \(5,3,3\) | \(1,6,2,0,5,7,4,3\) | \(2,5,3,1,4,0,6,7\) | \(4,5,1,0,3,2,6,7\) |

Since 7 is prime, each nonidentity \(A\) has exact order seven. The independent [finite IHS group theorem](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md) says a finite original group is trivial or has order 120. Thus it cannot surject onto a group containing this actual order-seven element. This is a proof of infinitude of the actual original in the named supplied chart, not a finite-group recognition of its opposite manifold.

## 3. Frozen exact orbit and witness verification

The exact replay enumerates all five-letter permutations and filters by inversion parity; it checks each representative is in \(A_5\) and generates this whole group with the other marked loop. It verifies all pairs in each marked order row by exhaustive group-element enumeration, not by a guessed order-only conjugacy classification. Then it constructs the specified two true permutation actions of \(A_5\), checks their actual marked images letter for letter, and checks the displayed seven-cycle relation by multiplication. The four orbit sizes are 120 each, hence the four excluded binary-pair row sizes are 480 each (two lifts for each of two projective generators; all those actually generating binary lifts in the earlier exact register). This accounts for the exact 1920 unexcluded pairs of the earlier trace screen. In particular a rank-three or rank-two projective representation assumption is unnecessary.

Exact replay output:

[
  {
    "type": [
      3,
      5,
      2
    ],
    "projectivePairs": 120,
    "binaryPairs": 480,
    "degree": 10,
    "A": [
      7,
      1,
      5,
      3,
      4,
      8,
      9,
      2,
      6,
      0
    ]
  },
  {
    "type": [
      3,
      5,
      3
    ],
    "projectivePairs": 120,
    "binaryPairs": 480,
    "degree": 8,
    "A": [
      4,
      3,
      7,
      2,
      6,
      5,
      1,
      0
    ]
  },
  {
    "type": [
      5,
      3,
      2
    ],
    "projectivePairs": 120,
    "binaryPairs": 480,
    "degree": 10,
    "A": [
      0,
      9,
      3,
      1,
      4,
      7,
      2,
      6,
      8,
      5
    ]
  },
  {
    "type": [
      5,
      3,
      3
    ],
    "projectivePairs": 120,
    "binaryPairs": 480,
    "degree": 8,
    "A": [
      1,
      6,
      2,
      0,
      5,
      7,
      4,
      3
    ]
  }
]

Untouched V8 standalone:

```javascript

const ck=(b,m)=>{if(!b)throw Error(m)};
const id=n=>Array.from({length:n},(_,i)=>i),eq=(a,b)=>a.every((x,i)=>x===b[i]),key=a=>a.join(",");
const comp=(a,b)=>b.map(i=>a[i]),inv=a=>{const b=[];a.forEach((x,i)=>b[x]=i);return b;};
const perm=x=>x.length===0?[[]]:x.flatMap((v,i)=>perm(x.filter((_,j)=>j!==i)).map(w=>[v,...w]));
const S5=perm(id(5)),A5=S5.filter(x=>{let c=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)c+=x[i]>x[j];return c%2===0});
function ord(x){let y=id(x.length),n=0;do{y=comp(y,x);n++;}while(!eq(y,id(x.length)));return n;}
function generated(b,d){const Q=[id(b.length)],s=new Set(Q.map(key));for(let i=0;i<Q.length;i++)for(const g of [b,d]){const h=comp(Q[i],g),k=key(h);if(!s.has(k)){s.add(k);Q.push(h);}}return Q.length;}
const reps=[
 {type:[3,5,2],b:[4,0,2,3,1],d:[2,4,1,0,3],n:10,A:[7,1,5,3,4,8,9,2,6,0],Bs:[3,8,9,6,1,2,0,7,4,5],Ds:[8,4,1,7,6,3,9,0,5,2]},
 {type:[3,5,3],b:[4,0,2,3,1],d:[1,4,0,2,3],n:8,A:[4,3,7,2,6,5,1,0],Bs:[1,5,4,2,3,0,6,7],Ds:[1,2,5,0,4,3,6,7]},
 {type:[5,3,2],b:[4,3,1,0,2],d:[1,4,2,3,0],n:10,A:[0,9,3,1,4,7,2,6,8,5],Bs:[9,6,3,8,5,2,7,0,4,1],Ds:[6,4,5,0,8,9,3,7,1,2]},
 {type:[5,3,3],b:[4,3,1,0,2],d:[3,1,2,4,0],n:8,A:[1,6,2,0,5,7,4,3],Bs:[2,5,3,1,4,0,6,7],Ds:[4,5,1,0,3,2,6,7]}
];
ck(S5.length===120&&A5.length===60,"actual permutation groups");
const twos=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)twos.push([i,j]);
const Sylows=[];for(const a of A5.filter(x=>ord(x)===5)){let v=a,t=[];for(let j=0;j<4;j++){t.push(key(v));v=comp(v,a)}const k=t.sort().join("|");if(!Sylows.includes(k))Sylows.push(k);}
ck(Sylows.length===6&&twos.length===10,"two marked genuine A5 actions");
function onPairs(g){return twos.map(x=>twos.findIndex(y=>key(y)===key(x.map(i=>g[i]).sort((u,v)=>u-v))));}
function onSylows(g){return Sylows.map(x=>Sylows.indexOf(x.split("|").map(t=>key(comp(comp(g,t.split(",").map(Number)),inv(g)))).sort().join("|"))).concat([6,7]);}
const out=[];
for(const {type,b,d,n,A,Bs,Ds} of reps){
 ck(A5.some(x=>eq(x,b))&&A5.some(x=>eq(x,d))&&generated(b,d)===60,"actual representative generates A5");
 const orbit=new Set(S5.map(g=>key(comp(comp(g,b),inv(g)))+";"+key(comp(comp(g,d),inv(g)))));
 const actual=[];
 for(const u of A5)for(const v of A5)if(eq([ord(u),ord(v),ord(comp(u,v))],type)&&generated(u,v)===60)actual.push(key(u)+";"+key(v));
 ck(actual.length===120&&orbit.size===120&&actual.every(x=>orbit.has(x)),"complete marked pair orbit");
 const B=n===10?onPairs(b):onSylows(b),D=n===10?onPairs(d):onSylows(d);
 ck(eq(B,Bs)&&eq(D,Ds)&&ord(A)===7&&eq(comp(comp(B,inv(A)),D),comp(A,A)),"exact actual relator");
 out.push({type,projectivePairs:actual.length,binaryPairs:4*actual.length,degree:n,A});
}
return out;
```
