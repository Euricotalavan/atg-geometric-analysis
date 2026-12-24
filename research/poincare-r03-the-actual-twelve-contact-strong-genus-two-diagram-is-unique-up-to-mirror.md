# The actual twelve-contact strong genus-two diagram is unique up to mirror

The [sharp twelve-contact theorem](poincare-r03-actual-strong-genus-two-homology-sphere-diagrams-have-at-least-twelve-contacts-with-sharp-poincare-equality.md) identifies all extremal originals with the known Poincaré sphere. Its sixteen rotations in fact form one genuine **diagram** class, up to relabelling, the irrelevant directions of the four rims, bank interchange in the initial matrix normalization, and a possible mirror. In particular equality does not merely determine the group or the unordered collection of relator conjugacy classes. The scope is the supplied physical diagrams attaining the sharp twelve-contact threshold.

## 1. Transport the actual orders and signs

Use the actual normalization \(A\)-necklaces \(01011,0000101\), the physical cyclic \(A\)-orders \(0,\ldots,4\) and \(5,\ldots,11\), and the representative \(B\)-orders and negative signs \(1,10\) from the sharp theorem. Its replay shows that all sixteen surviving records have precisely these \(A\)-necklaces; the varying \(B\)-orders and signs are the rows of the short code below.

Changing the direction of a real \(A_i\)-rim reverses its physical circular order. Rotate the reversed or unreversed actual list back to its fixed ordinary necklace and relabel the crossings in reading order on that very rim. This is well-defined in these data because the two \(A\)-cycle lengths \(5,7\) are prime and each necklace is nonconstant, so neither has a nontrivial cyclic period. Changing the direction of a real \(B_j\)-rim reverses that literal circular order; afterward start the list at its least renamed crossing, just as in the original roster. At each crossing the recorded sign changes once for each of its two selected direction reversals and once for an overall reversal of the oriented level. All these operations leave the same underlying actual unoriented pair of systems, allowing a mirror for the last operation.

Over the four direction choices and the global level-direction choice (five binary flags), the resulting set of indexed records is exactly the sixteen surviving rows, as in §2. Conversely equality of the recorded rows gives a homeomorphism of the actual crossing graph preserving the full cyclic orders and the rim curves by matching its flags, edges and local crosses. The complement consists of disks, so the homeomorphism of its true ribbon neighborhood extends across those actual disks. It sends the complete meridian systems to the corresponding ones, hence extends to the two real handlebodies by cutting them into their spotted balls and extending the matching disks and spots. This is genuine equivalence of the Heegaard diagrams and their split pairs, up to the stated mirror and label conventions.

## 2. Exact comparison with the full surviving register

The integer in each row is the crossing-sign bitmask in the actual normalization: bit \(i\) is one if crossing \(i\) is negative. The previous full replay is the exhaustion; this independently short replay compares its surviving rows with the real direction/mirror orbit of the displayed diagram.

```js
const expected = [[[0,5,6,7,8,2,10],[1,9,3,4,11],1026],[[0,5,6,7,8,2,10],[1,9,3,4,11],3069],[[0,5,6,7,8,2,10],[1,11,4,3,9],487],[[0,5,6,7,8,2,10],[1,11,4,3,9],3608],[[0,8,7,6,5,2,10],[1,9,4,3,11],504],[[0,8,7,6,5,2,10],[1,9,4,3,11],3591],[[0,8,7,6,5,2,10],[1,11,3,4,9],1053],[[0,8,7,6,5,2,10],[1,11,3,4,9],3042],[[0,10,2,5,6,7,8],[1,9,4,3,11],1053],[[0,10,2,5,6,7,8],[1,9,4,3,11],3042],[[0,10,2,5,6,7,8],[1,11,3,4,9],504],[[0,10,2,5,6,7,8],[1,11,3,4,9],3591],[[0,10,2,8,7,6,5],[1,9,3,4,11],487],[[0,10,2,8,7,6,5],[1,9,3,4,11],3608],[[0,10,2,8,7,6,5],[1,11,4,3,9],1026],[[0,10,2,8,7,6,5],[1,11,4,3,9],3069]];
const source=expected[0];
const words=["01011","0000101"];
const arc=[[0,1,2,3,4],[5,6,7,8,9,10,11]];
const key=x=>JSON.stringify(x);
const rotate=(a,k)=>a.slice(k).concat(a.slice(0,k));
const smallest=a=>rotate(a,a.indexOf(Math.min(...a)));
const got=new Set();
for(let mask=0;mask<32;mask++){
  const f=[];
  for(let j=0;j<2;j++){
    const old=(mask>>j&1)?[...arc[j]].reverse():arc[j];
    const shifts=old.map((_,s)=>s).filter(s=>rotate(old,s).map(i=>words[j][i-arc[j][0]]).join("")===words[j]);
    if(shifts.length!==1)throw Error("name cycle");
    const a=rotate(old,shifts[0]);a.forEach((v,i)=>f[v]=arc[j][i]);
  }
  const b=source.slice(0,2).map((p,j)=>smallest(((mask>>(2+j)&1)?[...p].reverse():p).map(x=>f[x])));
  let s=0;
  for(let i=0;i<12;i++){
    const a=Number(i>=5), b=Number(words[a][i-arc[a][0]]);
    const bit=(source[2]>>i&1)^(mask>>a&1)^(mask>>(2+b)&1)^(mask>>4&1);
    s|=bit<<f[i];
  }
  got.add(key([...b,s]));
}
if(got.size!==16||expected.length!==16||expected.some(x=>!got.has(key(x))))throw Error("orbit");
console.log("exact physically equivalent extremal rotations:",got.size);
```
