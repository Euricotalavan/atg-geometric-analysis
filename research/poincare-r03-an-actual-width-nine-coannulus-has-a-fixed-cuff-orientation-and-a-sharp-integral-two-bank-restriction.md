# An actual width-nine coannulus has a fixed cuff orientation and a sharp integral two-bank restriction

Use one supplied actual connected mixed theta chart from the strong no-two-contact \(29\)-branch and its [complete width-nine old-bank table](poincare-r03-an-actual-width-nine-old-theta-bank-has-a-complete-marked-double-coset-intersection-register.md). Direct \(0,1,e\) coherently as the three actual boundaries of the old \(S=P_{0,3}\) shore; reversing all three directions does not affect the comparison. In **each** marked width-nine traversal the primitive-conjugate rows have these exact directed classes in the actual cut-bank homology:
\[
\begin{array}{c|c|r}
\text{actual pair}&\text{directed classes}&\text{rows}\\\hline
0,1&\text{opposite}&48\\
0,e&\text{equal}&40\\
1,e&\text{equal}&40 .
\end{array}
\]
Consequently if **both** actual sides of a supplied \(9/9\) chart have a primitive-conjugate pair, one side must have the two physical bigons and the other side must have the physical octagon and one of those bigons. Neither two repeats of the same pair nor two different octagon–bigon pairs can occur together. This is a necessary pairing restriction, not a full-chart construction or a restoration statement.

## 1. The real cuff orientation and primitive two-cuff lattice

In the literal nested replay the cycles of \(\mathsf R\mathsf E\) giving the three physical cuff paths are consistently directed as boundary walks of the same oriented ribbon neighborhood \(N=F_{1,3}\), not separately reversed to minimize their based words. Thus their directions are the three coherent boundaries of \(S\), after a single overall reversal if necessary. The actual cuff reader in the [same-cuff proof, §§1 and 3](poincare-r03-the-actual-octagon-is-a-common-exact-same-cuff-intersection-in-every-connected-nine-nine-mixed-theta-chart.md) traces those very walks in the old two-name signed basis, including the actual sign of each \(b\)-interval traversed. Keep that literal word **before** removing directions in the inverse-conjugacy key. Its exponent sums are the two coordinates of the directed physical cuff in the true \(H_1\) of the old cut handlebody. Their sum over all three cuffs is zero; the replay also checks this on every retained local row. The classes of the conjugate pairs are nonzero and primitive, by the actual primitive root proof already in the complete table.

On the genuine original level \(\Sigma\) the same three curves satisfy \(c_0+c_1+c_e=0\) in integral homology. The pair \((c_0,c_1)\) spans a primitive rank-two lattice. For \(i=0,1\) choose a proper simple arc from \(i\) to \(e\) inside \(N\) and one in \(S\), with matching endpoints on the two shared circles. Their union, after transverse corner rounding, crosses \(c_i\) and \(c_e\) once each and misses the other bigon. Orient its \(c_i\) intersection to give dual value \(+1\). These two curves give an integral intersection retraction onto the two cuff coordinates. Thus each two-element cuff sublist spans the same primitive rank-two lattice. The induced map
\[
 H_1(\Sigma;\mathbb Z)\longrightarrow H_1(A;\mathbb Z)\oplus H_1(B;\mathbb Z)
\]
is an isomorphism by the actual integral homology sphere splitting. For each cut old bank its retained \(H_1\) includes as a direct summand of the full old bank by the real restoration of the one cut nonseparating disk. Thus a primitive class in a true cut bank stays primitive in the full bank.

## 2. Actual two-bank arithmetic

Using \(c_0,c_1\) as basis, in a bank with the indicated pair the signed cuff image has these coordinates as multiples of one genuine primitive old class, after orienting that class:
\[
    01:(1,-1),\qquad 0e:(1,-2),\qquad 1e:(-2,1).
\]
This follows from the exact signs and the actual coherent boundary relation. If both banks have such a pair, the images of the two basis vectors lie in the primitive direct summand spanned by the two banks' indicated primitive classes. They must span a saturated rank-two sublattice there since they already span that in the full bank sum. Thus the two coefficient rows must have determinant \(+1\) or \(-1\). Two equal rows give zero, and the two different octagon–bigon rows give absolute determinant three. The two possibilities using \(01\) on one side and an octagon–bigon on the other both have absolute determinant one. This checks the necessary rank filter in the actual cusp labels, not with independent relabellings of the octagon.

Two further restrictions hold even when the other bank is not width nine. A width-nine \(01\) pair sends the true unused \(e\) to zero on its bank. The opposite actual \(e\) therefore cannot have a nontrivial proper root, because the physical original \(c_e\) is primitive in the full bank sum. A width-nine \(0e\) or \(1e\) pair sends the true unused bigon to a twice-primitive class. Its opposite class cannot be an even power in the other old cut bank, since both coordinates would then be divisible by two. Neither statement claims that a proper root on one of the two used cuffs is impossible.

## 3. Exact finite addition to the frozen width-nine Product

Apply the six literal complete-Product edits on the already frozen nested replay. Retain all earlier assertions. Make these five unique replacements for the oriented sign audit only.

1. Replace `const doubles={};` by:

~~~js
const doubles={}, signRows={};
~~~

2. Replace `const ans=Array(3),pair=[],wordKey=[];` by:

~~~js
const ans=Array(3),pair=[],wordKey=[],intHom=[];
~~~

3. Replace `pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);A0=PP;B0=SS;` by:

~~~js
intHom[where]=[1,2].map(k=>word.reduce((z,g)=>z+(g===k?1:g===-k?-1:0),0));
pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);A0=PP;B0=SS;
~~~

4. Replace `let lens=0;` by:

~~~js
assert([0,1].every(k=>intHom.reduce((z,v)=>z+v[k],0)===0),
       "complete coherent physical boundary relation");
let lens=0;
if(de===1&&conj){
 const [i,j]=conj.split("").map(Number),hh=intHom[i],qq=intHom[j];
 const sign=hh.join()===qq.join()?"+":"-";
 assert(hh.some(k=>k!==0)&&(sign==="+"||hh.join()===qq.map(k=>-k).join()),
        "genuine nonzero directed pair");
 const key=[B.join(""),conj,sign].join(":");
 signRows[key]=(signRows[key]??0)+1;
}
~~~

5. Replace `return doubles;` by:

~~~js
const signExpected={"012:01:-":48,"012:02:+":40,"012:12:+":40,
                    "021:01:-":48,"021:02:+":40,"021:12:+":40};
const signedCanonical=x=>JSON.stringify(Object.entries(x).sort());
assert(signedCanonical(signRows)===signedCanonical(signExpected),
       "exact directed old theta coannulus rows");
return {doubles,signRows};
~~~
