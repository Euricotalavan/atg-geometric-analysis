# The actual corrected opposite second cuff is nonperipheral in its first exterior

Use exactly the genuine evaluated standard charge- and phase-zero chart with the two fixed correction powers \(72\). In its genuine first-cuff one-cusp exterior \(E\), the actual second cuff \(c_2\) is nontrivial and is **not** conjugate into the old cusp group. In fact every one of the eight already certified projective \(A_5\) characters sends this actual cuff to a five-cycle, whereas the first character sends the entire actual old peripheral group into a subgroup of order two. The actual two-cuff drill is irreducible and has incompressible torus boundary. Any remaining essential torus in it either lies in a genuine 3-ball after the second cuff is restored, or bounds an actual solid torus in the restored exterior containing the cuff with nonzero winding prime to five. This is **not** atoroidality or hyperbolicity of the drill.

## 1. Evaluate the actual old second cuff, not a replacement word

In [the actual raw chart, §1](poincare-r03-the-actual-raw-standard-opposite-one-cusp-has-five-explicit-relators-and-marked-slope-words.md#1-fix-the-actual-overlap-its-seams-and-the-reference-product), the \(v\)-increasing second rim has the genuine based **far** word \(abAbaBAbAB\) on the old generators \(a,b,s\). The genuine corrections are made in the near marking with the true second collar fixed, and preserve the entire actual opposite-bank reading [as in the verified corrected chart, §2](poincare-r03-the-actual-corrected-standard-opposite-exterior-has-a-compressed-marked-presentation.md#2-compact-output-replay-and-scope). Thus this is still the literal based word on those same actual far generators. It is not computed by abelianizing the five overlap words or identifying a core from its free homotopy alone.

Take the eight verified near/far rows of [the actual exact \(A_5\) register, §1](poincare-r03-the-actual-corrected-zero-charge-exterior-has-an-exact-eight-class-a5-filling-register.md#1-exhaust-the-two-genuine-bank-maps-and-the-marked-pair). In the same lexicographic enumeration of even permutations of \(0,\ldots,4\), with product \(gh(i)=g(h(i))\), this word evaluates in their eight true far triples to
\[
                             16,\ 25,\ 46,\ 44,\ 18,\ 21,\ 58,\ 46,
\]
each of order five. Already the first actual row has both true meridian and longitude equal to the same order-two element \(59\). Its actual full cusp image therefore has order two, while \(c_2\) has order five. This proves nonperipherality, as conjugacy preserves image order; it also proves nontriviality. As a direct geometric consequence, any actual \(c_2\)-bounding disk in the first preferred-zero target, transverse to the genuine inverse first core, must have at least two hits: no hit would give a disk in \(E\), and one hit would give an actual annulus in \(E\) from that cuff to the true inverse-core meridian on the genuine first torus. No claim of an upper bound for the corrected disk is needed in this note.

~~~js
const P=[];
function extend(a=[]){
 if(a.length===5){
  let z=0; for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)z+=a[i]>a[j];
  if(z%2===0)P.push(a); return;
 }
 for(let i=0;i<5;i++)if(!a.includes(i))extend([...a,i]);
}
extend();
const index=new Map(P.map((p,i)=>[p.join(""),i]));
const mul=(x,y)=>index.get(P[y].map(j=>P[x][j]).join(""));
const inv=x=>P.findIndex((_,y)=>mul(x,y)===0);
const order=x=>{let y=x,n=1;while(y){y=mul(y,x);n++;}return n;};
const far=[[5,39,7],[29,6,40],[26,28,23],[21,9,36],
           [1,56,39],[2,44,51],[1,15,34],[2,15,31]];
const values=far.map(row=>[..."abAbaBAbAB"].reduce((g,x)=>{
 const y=row["abs".indexOf(x.toLowerCase())];
 return mul(g,x===x.toLowerCase()?y:inv(y));
},0));
if(values.join(",")!=="16,25,46,44,18,21,58,46" ||
   values.some(x=>order(x)!==5)||order(59)!==2)throw Error("marked cuff comparison");
console.log(values);
~~~

This small computation consumes the exact earlier full exterior rows and their proven peripheral values. It does not replace their six-generator exterior test or claim a new census.

## 2. Retain both possible old compression types

The actual one-cusp \(E\) is the irreducible hyperbolic corrected exterior in the cited \(A_5\) register §2. Let \(E'=E-\operatorname{int}\nu c_2\) be the real simultaneous drill. If a sphere in \(E'\) bounds a ball in \(E\), the ball cannot contain the actual \(c_2\), because the latter has nontrivial \(\pi_1(E)\) class. Thus it bounds its ball in \(E'\) and the drill is irreducible. The old cusp torus remains incompressible since it injects already after restoration. If the new boundary torus compressed in \(E'\), its collar plus a compressing disk would be a punctured solid torus with lower sphere. The sphere bounds a ball on the other side by irreducibility (a ball cannot enclose the actual boundary torus in its interior). These would give a whole solid-torus component with no old cusp, contrary to connectedness and the presence of the old boundary. Thus the new cusp is incompressible as well.

Let \(T\) be a genuine essential embedded torus in \(E'\). If it remains incompressible in \(E\), atoroidality of the old hyperbolic exterior gives a true product to the old boundary. This product must contain the actual \(c_2\), since otherwise \(T\) would already be boundary-parallel in the drill. A loop in that actual product has peripheral conjugacy class, contrary to §1. Thus \(T\) is compressible in \(E\). A collar of \(T\) on a genuine compressing side together with the thickened compressing disk is a punctured solid torus with a compressed sphere. The sphere bounds its actual ball by irreducibility. If this ball is on the side opposite the punctured solid torus, joining them gives a genuine solid torus bounded by \(T\) in \(E\). It contains \(c_2\): otherwise its compression disk would still be a disk in \(E'\). With respect to its actual core the winding \(w\) of \(c_2\) is integral, so \(c_2\) is a signed \(w\)-th power of that core in \(\pi_1(E)\), up to conjugacy. Its order-five image in \(A_5\) forces \(w\ne0\) and \(5\nmid w\), since an exponent divisible by five cannot give an element of order five in \(A_5\). If instead the ball lies on the side containing the punctured solid torus, \(T\) lies in that genuine ball in the restored exterior. We leave this case open: \(c_2\) might pass through that ball and need not lie entirely inside it. Nor is winding one excluded in the solid-torus case.