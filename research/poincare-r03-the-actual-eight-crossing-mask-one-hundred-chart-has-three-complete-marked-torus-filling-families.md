# The actual eight-crossing mask-100 chart has three complete marked torus-filling families

Suppose the actual original genus-two surface has the filling common-null trace \(\mathsf{0120345265137647}\), mask \(100\), with the exact rotation and temporal marks of the [eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md), §§1–2. The actual whole marked handlebodies that kill this trace are the union of three explicitly marked infinite primitive torus-filling families. A strongly irreducible pair must lie in the crossed second and third families. For such a pair an integral homology sphere has the explicit determinant in §3, and original simple connectivity forces a unit on at least one of the two indicated coefficients. No arbitrary genus-two chart or existence of this chart is asserted.

## 1. Three genuine compression rims and their intersections

Use the old rooted tree \(T=\{0,1,3,4,5,7,11\}\), the old dual tree \(S=\{2,9,10,14,15\}\), and the literal survivors \(a,b,c,d\) at old temporal edges \(6,8,12,13\). The surface relator is \(\mathsf{daDbcABC}\) and the actual trace is \(\mathsf{ABCabDcd}\), where capitals are inverses. Three embedded circles in the actual old graph, rounded at their distinct vertices, use these edge sets:
\[
\begin{array}{c|c|c|c}
 &\text{old temporal edges}&\text{old vertices in cyclic order}&\text{actual rooted spelling}\\\hline
 \delta_1&0,1,3,4,7,13&0,1,2,6,4,3&d\\
 \delta_2&0,2,7,8,9&0,1,5,6,2&\mathsf{dBABC}\\
 \delta_3&5,6,7,12,14&4,5,2,6,7&\mathsf{aC}
\end{array}
\]
The second and third spellings are inverses of \(d^{-1}cbab\) and \(ca^{-1}\), respectively. They are nonseparating: these latter words and \(d\) have nonzero vectors in the true integral \(a,b,c,d\) basis (the surface relator is balanced). Vertex distinctness and actual adjacency in the table give embeddedness, not merely primitivity of a formal word.

In the edge-strip regular neighborhood of the original trace, give the two circuits independent parallel lanes on any shared strip; the lane order reverses as seen from its opposite ends. In each old vertex disk join the two actual ends of each circuit by a simple chord. For \((\delta_1,\delta_2)\), the shared strips are \(0,7\); choose second-before-first at the forward end of \(0\), first-before-second at the forward end of \(7\). For \((\delta_1,\delta_3)\) and \((\delta_2,\delta_3)\), the shared strip is \(7\); choose first-before-second at its forward end. The actual cyclic orders then give intersections as follows:
\[
 i(\delta_1,\delta_2)=i(\delta_1,\delta_3)=0,\qquad
 i(\delta_2,\delta_3)=2 .
\]
In the last pair the only alternating chords are at actual vertices \(2,5\), with the same oriented crossing sign, so the two crossings are minimal by algebraic intersection. The strip computation below uses the same true dart order as the compiler. It facilitates an independent check of the actual circle identities.

## 2. All actual whole marked handlebodies for this trace

Cap the real \(\delta_i\) by one compressing disk on the positive boundary of the compressionbody \(C_i\). Equivalently start at the old surface, attach this true two-handle, and take the product side of the resulting single capped torus \(T_i\). Each \(C_i\) has one torus negative boundary. Killing the corresponding word in the **surface** relation gives the actual group with one free factor and one torus factor:
\[
\begin{array}{c|c|c}
 & \pi_1(C_i)&\text{chosen torus generators}\\\hline
1& \langle a,U,V\mid[U,V]\rangle & U=ab,\ V=ca^{-1}\\
2& \langle a,b,d\mid[b,d]\rangle & b,d\\
3& \langle b,a,d\mid[a,d]\rangle & a,d .
\end{array}
\]
The first is the [actual first torus branch](poincare-r03-one-actual-eight-crossing-chart-has-an-exact-infinite-torus-filling-branch.md), §2. For the second substitute \(c=d b^{-1}a^{-1}b^{-1}\) in \(dad^{-1}bc=cba\) and multiply on the right by \(b\). The exact resulting equality is
\[
 d a d^{-1} b d b^{-1}a^{-1}=d ,
\]
which is equivalent to \([b,d]=1\). For the third set \(c=a\); the surface equality reduces to \(dad^{-1}=a\). In all three cases the trace word then dies by the [converse actual word computation](poincare-r03-the-eight-crossing-mask-one-hundred-relators-force-one-of-three-exact-compression-words.md), §§1–2.

The listed torus generators give the **whole** genuine \(\pi_1(T_i)\) up to a common stem conjugacy. Indeed their rank-two abelian subgroup in the displayed free product must be conjugate into the genuine torus factor of \(C_i=(T_i\times I)\cup\text{one 1-handle}\). One can see this using its tree with trivial edge groups: an axis centralizer is cyclic, whereas a nontrivial elliptic element fixes exactly one vertex and a noncyclic commuting subgroup fixes that vertex. The actual torus embeds as a primitive direct summand on homology. The two displayed generators also span a primitive rank-two summand on homology by the displayed presentation. Thus their inclusion in the conjugate actual torus group has index one. For a primitive pair of integers up to simultaneous negation, the corresponding slope is therefore exactly \(U^rV^s\), \(b^r d^s\), or \(a^r d^s\), respectively. Fill \(T_i\) along any such genuine slope to obtain an actual whole genus-two handlebody, since one attaches the old 1-handle to the resulting solid torus. Distinct primitive slope lines in each family have distinct marked handlebody kernels, already visible on the true lower torus.

Conversely the surface group surjects onto the genuine rank-two free group of any whole marked handlebody. The [exact three-word theorem](poincare-r03-the-eight-crossing-mask-one-hundred-relators-force-one-of-three-exact-compression-words.md) forces one actual \(\delta_i\) to die there. The Dehn lemma produces a true disk with precisely that simple rim; cutting the handlebody on this nonseparating disk gives a solid torus and hence the slope in the corresponding family above. This also follows by the usual true disk-cut product model for \(C_i\). Nothing requires the families to be disjoint.

## 3. Actual opposite pairs

If both opposite marked handlebodies can be placed in the same family, the shared genuine meridian gives genuine disjoint opposite disks after a small parallel isotopy of one rim. If at least one belongs to family \(1\), then its true \(\delta_1\) disk pairs disjointly with any other family's true rim disk by §1. Thus the only possible strongly irreducible pair is family \(2\) against family \(3\), up to exchanging the sides.

Let the second slope be \(b^r d^s\) and the third \(a^u d^v\). The actual homology kernels are spanned by the row vectors
\[
 (1,2,1,-1),\ (0,r,0,s),\qquad (-1,0,1,0),\ (u,0,0,v).
\]
This follows directly from the actual closed quotient presentations of §2. Abelianizing the actual union therefore gives an integral homology sphere exactly when
\[
                         |ru+2rv+2su|=1 .
\]
In particular \(r,u\) are both odd. The actual closed group for the pair, using both stated genuine disk caps and both actual slope relations, is
\[
 \left\langle a,b,d \ \middle|\ d=(ab)^2,\ [a,d]=[b,d]=1,\ b^r d^s=1,\ a^u d^v=1\right\rangle .
\]
Its quotient by the central \(d\) is the triangle group of parameters \(2,|r|,|u|\). If both latter quantities exceed one, the triangle group is nontrivial: reflections in the sides of a spherical, Euclidean or hyperbolic triangle with these three angles give the usual orientation-preserving products, one of which has order two. Thus an actual simply connected original strong pair must have \(|r|=1\) or \(|u|=1\). This conclusion is necessary, and does not assume any abstract group marking comes from a disk without the physical argument above.

~~~js
const w=[..."0120345265137647"].map(Number),mask=100,N=w.length;
const old=["","","ABC","","","","a","","b","D","","","c","d","",""];
const S=[[0,1,3,4,7,13],[0,2,7,8,9],[5,6,7,12,14]];
const iv=w=>[...w].reverse().map(x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase()).join("");
const red=w=>{let r=[];for(const x of w)if(r.at(-1)===iv(x))r.pop();else r.push(x);return r.join("");};
const rot=Array.from({length:8},(_,j)=>{let p=2*w.indexOf(j),q=2*w.lastIndexOf(j);return mask>>j&1?[p,q+1,p+1,q]:[p,q,p+1,q+1];});
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
function circuit(E){let p=w[E[0]],q=p,vs=[],ds=[],word="";
  let U=new Set(E);
  do{
    if(vs.includes(q))throw Error("old vertex repeats");
    vs.push(q);let e=q===p?E[0]:[...U].find(i=>w[i]===q||w[(i+1)%N]===q);
    if(e===undefined)throw Error("open old circuit");U.delete(e);
    let f=w[e]===q,i=(e+1)%N;ds.push(f?2*e:2*i+1);
    word+=f?old[e]:iv(old[e]);q=w[f?i:e];
  }while(q!==p);
  if(U.size)throw Error("extra old component");return {vs,ds,word:red(word)};
}
const C=S.map(circuit);
if(JSON.stringify(C.map(o=>o.word))!==JSON.stringify(["d","dBABC","aC"]))throw Error("true old rim words");
function banks(i,j,k){
 const sh=S[i].filter(e=>S[j].includes(e)), seen=[];
 for(let v=0;v<rot.length;v++){
   let arcs=[];for(let d of rot[v]){
    let t=[i,j].flatMap((i,z)=>{let p=C[i].vs.indexOf(v);if(p<0)return [];
      let inD=C[i].ds[(p+C[i].ds.length-1)%C[i].ds.length];
      return C[i].ds[p]===d?[[z,1]]:((inD%2?inD+N*2-3:inD+3)%(N*2)===d?[[z,0]]:[]);
    });
    if(t.length===2&&(Number(d%2)!==Number(k>>sh.indexOf(edge(d))&1)))t.reverse();
    arcs.push(...t);
   }
   let p=arcs.findIndex(([z,s])=>z===0&&s===1);
   if(arcs.length===4&&arcs[p][0]===arcs[(p+2)%4][0])
      seen.push([v,arcs[(p+1)%4][1]?1:-1]);
 }
 return seen;
}
const hits=[banks(0,1,1),banks(0,2,0),banks(1,2,0)];
console.log(C,hits);
if(hits[0].length||hits[1].length||hits[2].length!==2||hits[2][0][1]!==hits[2][1][1])throw Error("true old banks");
~~~
