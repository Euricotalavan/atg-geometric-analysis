# The actual \(0120324516746357:98\) chart has a marked handlebody outside both displayed torus families

Use the actual genus-two filling null trace with word \(0120324516746357\) and mask \(98\), or its simultaneous mirror. Besides the [two known genuine torus-filling families](poincare-r03-two-actual-compression-rims-in-eight-crossing-mask-ninety-eight-have-one-marked-family-overlap.md), there is an actual boundary-marked handlebody \(H_*\) killing the trace but belonging to neither family. It has an actual meridian meeting each of the two families' defining original rims once, in two separate realizations. Every actual simply connected pair with both handlebodies taken from these two named families and \(H_*\) therefore admits original stabilization. There is no assertion that these are all the handlebodies killing the trace.

## 1. Two actual disjoint meridians and the exceptional marked quotient

Keep the rooted basis and old strip addresses of the two-family calculation. With a bar denoting a reversed physical strip, take
\[
 P=(11,9,10),\qquad R=(\bar7,\bar{13},\bar{12},\bar8).
\]
Each is a closed circuit in the actual ribbon graph with distinct visits to original vertices. In the old marking their actual cyclic words are respectively \(\mathsf{ACBDC}\) and \(\mathsf{ACBA}\). They share no strips and have just one shared crossing vertex, label \(6\). At that disk the cyclic order of the two pairs of endpoints is \(P,P,R,R\). Consequently one obtains embedded disjoint circles by taking the true strip interiors and noncrossing chords in that disk. Their classes \((-1,-1,-2,-1)\) and \((-2,-1,-1,0)\) are independent in the actual integral \(H_1(\Sigma)\). Hence both circles are nonseparating and together give a genuine nonseparating co-system: if their union separated, the oriented boundary of a complementary component would give a nontrivial two-circle homology relation. Compress along both and cap the genuine resulting sphere. The dual of this operation gives the actual genus-two handlebody \(H_*\) with those two original meridian disks.

Writing capitals for inverses, its boundary group quotient by the actual two disks has \(b^{-1}=ca^2\) from \(\mathsf{ACBA}\), and then \(a d^{-1}c^{-1}=1\) from \(\mathsf{ACBDC}\). This eliminates \(b,d\) by \(b=a^{-2}c^{-1},\ d=c^{-1}a\). The actual surface word \(\mathsf{abACBDcd}\) and actual trace word \(\mathsf{cdbACBDcaCACBDabcd}\) freely cancel under this assignment. Thus \((a,c)=(p,q)\) is a genuine free basis and this same marked handlebody kills the original trace. In it the two old defining rims \(\mathsf{Ad}\) and \(\mathsf{ACBD}\) have nontrivial images \(p^{-1}q^{-1}p\) and \(q\), respectively. This proves actual marked nonmembership in both named families without assuming any whole-roster classification.

## 2. Actual original one-hits with both physical torus families

Recall the two genuine old compression strip circuits
\[
  \delta_0=(0,\bar7,\bar6,\bar5,2),\qquad
  \delta_1=(1,5,11,\bar8).
\]
Between \(P\) and \(\delta_0\) there is no shared strip and the unique crossing disk having endpoints for both is number \(4\). Its cyclic list of endpoint types is alternating, so there is exactly one actual transverse intersection there and no others. Between \(P\) and \(\delta_1\) the only shared strip is \(11\). Order the two genuine lanes \((\delta_1,P)\) at its forward end and reverse the order at its reverse end. At disk \(4\) this gives alternating endpoint types, and at the other joint disk \(6\) the type order is \(P,P,\delta_1,\delta_1\). Elsewhere there is no joint disk. This gives exactly one actual intersection for that original opposite-disk pair, again not just an algebraic count. Each named torus family contains its named rim as an actual meridian before its remaining solid-torus filling, so the same construction works for every lower slope in that family.

If both sides come from the two old families, the physical disjointness in the two-family proof gives genuine weak reduction; if both sides are \(H_*\), use the same known meridian up to a small original parallel push. The [original weak genus-two homology-sphere one-hit theorem](poincare-r03-every-actual-weak-genus-two-integral-homology-sphere-splitting-has-an-original-one-hit.md) applies whenever the actual filled pair is an integral homology sphere, in particular when it is simply connected. If just one side is \(H_*\), it already has the actual opposite one-hit just described. These are original-level stabilizations, not genus conclusions obtained only on an auxiliary surgery.

## 3. Exact local replay

Use the old strip word table from the actual tree eliminations in the two-family proof, §3 (its registered output field is \(\mathsf{old}\)). Code uses the old edge index \(j\) for a forward strip and \(-j-1\) for its reverse. It verifies the actual chord orders, both original algebraic eliminations and the actual trace null relation; the searches that first found the circuits are not required.

~~~js
const W="0120324516746357",m=98;
const old=["","","cd","","bACBD","","","ca","","","C","ACBD","a","b","c","d"];
const words=["abACBDcd","cdbACBDcaCACBDabcd"];
const flip=d=>(d+(d%2?29:3))%32,e=d=>d%2?((d-1)/2+15)%16:d/2;
const ro=Array.from({length:8},(_,i)=>{const a=2*W.indexOf(i),b=2*W.lastIndexOf(i);return m>>i&1?[a,b+1,a+1,b]:[a,b,a+1,b+1];});
const iv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),iw=w=>[...w].reverse().map(iv).join("");
const red=w=>[...w].reduce((a,c)=>a.at(-1)===iv(c)?a.slice(0,-1):a+c,"");
const cyc=w=>{w=red(w);while(w.length>=2&&w[0]===iv(w.at(-1)))w=w.slice(1,-1);return w;};
const put=(w,M)=>red([...w].map(c=>c===c.toLowerCase()?M[c]:iw(M[c.toLowerCase()])).join(""));
function registerCircuit(P){
 const l=P.map(k=>k<0?flip(2*(-k-1)):2*k), seen=new Set;
 for(let i=0;i<l.length;i++){
   const d=l[i],a=ro.findIndex(r=>r.includes(d)),b=ro.findIndex(r=>r.includes(flip(d)));
   const j=ro.findIndex(r=>r.includes(l[(i+1)%l.length]));
   if(seen.has(a)||b!==j)throw Error("actual simple closed crossing list");
   seen.add(a);
 }
 const word=cyc(l.map(d=>d%2?iw(old[e(d)]):old[e(d)]).join(""));
 return {word,darts:l.flatMap(d=>[d,flip(d)])};
}
const [P,R,d0,d1]=[[11,9,10],[-8,-14,-13,-9],[0,-8,-7,-6,2],[1,5,11,-9]].map(registerCircuit);
if([P,R,d0,d1].map(x=>x.word).join("|")!=="ACBDC|ACBA|Ad|ACBD")throw Error("actual strip words");
function orders(A,B){
 const a=new Set(A.darts),b=new Set(B.darts),shared=[...a].filter(d=>!(d%2)&&b.has(d)).map(e);
 const common=ro.map((r,i)=>[i,r.map(d=>a.has(d)?b.has(d)?d%2?"ab":"ba":"a":b.has(d)?"b":"").join("")])
                .filter(([i,w])=>w.includes("a")&&w.includes("b"));
 return [shared,common];
}
if(JSON.stringify(orders(P,R))!==JSON.stringify([[],[[6,"aabb"]]])||
   JSON.stringify(orders(P,d0))!==JSON.stringify([[],[[4,"baba"]]])||
   JSON.stringify(orders(P,d1))!==JSON.stringify([[11],[[4,"baba"],[6,"aabb"]]]))throw Error("actual paired lane orders");
const E={a:"a",b:"AAC",c:"c",d:"d"},M={a:"p",b:"PPQ",c:"q",d:"Qp"};
if(put(R.word,E)!==""||put(P.word,E)!=="aDC"||[...words,P.word,R.word].some(w=>put(w,M)!=="")||
   put(d0.word,M)!=="PQp"||put(d1.word,M)!=="q")throw Error("exact same marked quotient");
console.log("actual exceptional cosystem disjoint; one genuine hit to each torus family; both original rims remain nontrivial in the exceptional marked quotient");
~~~
