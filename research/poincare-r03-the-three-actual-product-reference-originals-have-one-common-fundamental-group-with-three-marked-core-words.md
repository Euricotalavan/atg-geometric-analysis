# The three actual product reference originals have one common fundamental group with three marked core words

The three [actual positive product reference originals](poincare-r03-three-explicit-marked-product-comparisons-have-genuine-positive-integral-homology-sphere-restorations.md) have isomorphic fundamental groups. A common exact presentation, in letters \(a,d\) with \(A=a^{-1},\,D=d^{-1}\), is
\[
        \langle a,d\mid
        \mathtt{AAdaDAdadADad},\
        \mathtt{ADAdaDAddddADad}\rangle .
\]
Under the explicit isomorphisms below the actual oriented restoring-core classes, in order \((3,23),(5,17),(9,11)\), are represented up to based conjugacy by
\[
       \mathtt{aDAddddAdddddd},\qquad
       \mathtt{aDAdddAdddAdddddd},\qquad
       \mathtt{daDDDDDAAAA}.
\]
The result is an exact change of presentations of genuine manifold groups, not an inference from matching characters. It does not assert that the closed manifolds are homeomorphic, that the three marked words are conjugate or nonconjugate, or that any reference has another supplied topology.

## 1. The real based input and exact elementary changes

Use the [proved actual balanced presentation, §§1–2](poincare-r03-the-three-actual-product-reference-originals-have-explicit-balanced-two-generator-presentations.md). In this note its two generators \(A,D\) are initially renamed \(a,d\); upper case here always denotes an inverse. Thus with \(b=Da^{-1}d^R\), \(s=a^2b\), the initial relator words are \(ab^rDs^{-1}d\) and \(asAD(sd^{-R})^{-K}\). The same marked proof gives the actual alternate class \(\sigma=ab^r\) in this group. The true preferred identity \(\sigma=nm\mu+\lambda\) on the actual torus and the genuine \(\mu\)-filling say that its image is that of \(\lambda\), the true core class of the attached solid torus. This uses the actual slope equality and not just its homology in the exterior.

In the table calculation freely and cyclically reduce each relator, take its lexicographically least rotation across it and its inverse, and sort the two resulting words lexicographically. Each of these steps is conjugating, inverting or reordering relators; it leaves their normal closure unchanged and does not change the marking of a separate word. In a move \((j,\epsilon,i,k)\), use zero-based indices: replace relator \(j\) by its rotation through \(i\) letters multiplied by the rotation through \(k\) letters of the other relator to sign \(\epsilon\), leaving the other relator unchanged. The operation preserves the two-generator normal closure: the multiplying word is a conjugate of the other relator or its inverse, and the replaced relator is recoverable from the new one and that multiplying relator. A move \(f\) replaces \(a\) by \(ad\) and fixes \(d\); this is a free basis automorphism. A move \(g\) replaces \(a\) by \(d\) and \(d\) by \(A\), another free basis automorphism. Apply just the free basis changes to the separate actual core word.

A literal list of moves to the same pair is
\[
\begin{array}{c|l}
 (3,23)& (1,+1,0,4),\ f\\
 (5,17)& f,\ (1,-1,0,0),\ (1,-1,0,0),\ f\\
 (9,11)& f,\ f,\ f,\ (0,-1,0,6),\ g .
\end{array}
\]
Normalize the pair after each line entry, so all rotations refer to the currently retained pair. The code below verifies the common final relators and the three same-core images and provides the full intermediate word pairs. All operations are finite free-word manipulations with reversible presentation changes; no search or polynomial relations are used in the proof.

## 2. Standalone exact replay

```javascript
const inv=w=>w.split("").reverse().map(x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase()).join("");
const si=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
function f(w){const a=[];for(const x of w)if(a.at(-1)===si(x))a.pop();else a.push(x);return a.join("");}
function cf(w){let a=f(w),i=0,j=a.length-1;while(i<j&&a[i]===si(a[j])){i++;j--;}return a.substring(i,j+1);}
function rot(w,i){return w.substring(i)+w.substring(0,i);}
function odd(w){w=cf(w);const v=inv(w);let best=w;for(let j=0;j<w.length;j++){const a=rot(w,j),b=rot(v,j);if(a<best)best=a;if(b<best)best=b;}return best;}
function pair(a,b){a=odd(a);b=odd(b);return a<b?[a,b]:[b,a];}
function sub(w,x,y){const X=si(x),z=inv(y);return f(w.split("").map(v=>v===x?y:v===X?z:v).join(""));}
const rows=[[3,2,4,6],[5,3,3,6],[9,5,3,4]];
function starting([n,r,K,R]){const b="DA"+"d".repeat(R),s=f("aa"+b);const R1=f("a"+b.repeat(r)+"D"+inv(s)+"d"), R2=f("a"+s+"AD"+inv(f(s+"D".repeat(R))).repeat(K));return pair(R1,R2);}

const moves=[
 [["rel",1,1,0,4],["gen","a","ad"]],
 [["gen","a","ad"],["rel",1,-1,0,0],["rel",1,-1,0,0],["gen","a","ad"]],
 [["gen","a","ad"],["gen","a","ad"],["gen","a","ad"],["rel",0,-1,0,6],["flip"]]
];
const common=["AAdaDAdadADad","ADAdaDAddddADad"];
function apply(p,M){
 if(M[0]==="gen")return pair(...p.map(w=>sub(w,M[1],M[2])));
 if(M[0]==="flip"){const s={a:"d",A:"D",d:"A",D:"a"};return pair(...p.map(w=>w.split("").map(x=>s[x]).join("")));}
 const [_,j,sg,i,k]=M,r=p[j],s=p[1-j],u=sg===1?s:inv(s);
 return pair(rot(r,i)+rot(u,k),s);
}

const expSigma=["aDAddddAdddddd","aDAdddAdddAdddddd","daDDDDDAAAA"];
return rows.map((v,i)=>{
 let p=starting(v),log=[p];
 const [n,r,K,R]=v;
 let sigma=f("a"+("DA"+"d".repeat(R)).repeat(r));
 for(const M of moves[i]){
  p=apply(p,M);log.push(p);
  if(M[0]==="gen")sigma=sub(sigma,M[1],M[2]);
  if(M[0]==="flip"){const s={a:"d",A:"D",d:"A",D:"a"};sigma=f(sigma.split("").map(x=>s[x]).join(""));}}
 if(p.join()!==common.join()||sigma!==expSigma[i])throw Error("bad common or marked sigma");
 return {n,log,sigma};
});
```
