# Actual strong genus-two homology-sphere diagrams have at least twelve contacts, with sharp Poincaré equality

Every actual strongly irreducible genus-two Heegaard splitting of an integral homology sphere has at least twelve physical intersections between any two actual complete disk systems. The lower bound is attained by a genuine marked genus-two splitting of the known Poincaré sphere, with distance two. In fact every actual strong diagram attaining twelve has that same known original, up to orientation. The finite replay below tests only the genuinely low-contact regime, and gives no upper contact reduction in an arbitrary strong splitting.

## 1. Exhaust the actual low-contact rotations, not just abstract relators

Use [the real monochromatic disk cuts and mod-two bound](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md). Each named opposite disk pair has at least two actual intersections, and each named rim at least five. The mod-two contact matrix must be invertible. Thus a genus-two diagram with at most twelve has total \(N=10,11,12\). Scan every \(2\times2\) nonnegative contact matrix with entries at least two and odd determinant, up to relabelling either bank and interchanging the two banks. These operations may reverse the common level-orientation convention, but all crossing signs are subsequently scanned. The resulting matrices are
\[
 N=10:\ (2,3;3,2),\quad
 N=11:\ (2,3;3,3),\quad
 N=12:\ (2,3;3,4),\ (2,3;5,2).
\]
For any hypothetical diagram of total below twelve, minimize the total by genuine one-slot replacements on both banks whenever they decrease it; each decreases an integer and preserves the same strong splitting. At a possible equality of twelve the same replacements would, if they reduced the total, yield a diagram already excluded below. Therefore in all cases to be tested one may use actual one-slot minima on **both** banks, including the actual supplied twelve-contact diagram after the lower bound is established.

Fix each actual row \(A_i\) with one orientation. Its circular list of opposite names has the two prescribed multiplicities. Rotate this binary cycle to a lexicographically first necklace; do not discard reverse necklaces. Number its actual contacts in order, independently for each row. The possible actual \(B_j\) cycles are then all oriented cyclic orders on its named contacts, indexed starting at the smallest given label. This enumerates any physical attachment: the \(A_i\) lists distinguish the physical contacts, the \(B_j\) cycles give their actual order along each other rim, and each crossing has one of two actual orientation signs. No hidden match of the repeated symbols is suppressed: after the \(A\)-contacts have been numbered, permutations of all numbered contacts on \(B_j\) really are included.

In a true one-slot minimum the scar graph of the bank being cut has no same-scar loop, by [the marked wave argument](poincare-r03-every-actual-strong-heegaard-polygon-register-has-an-unavoidable-planar-angle-deficit.md#2-the-missing-4pi-is-geometric-and-native-rectangles-can-proliferate). In the actual signed orders this says that consecutive occurrences of the same opposite name on any rim have the **same** sign: if the signs were opposite the outgoing signed letter would be the inverse of the incoming letter and the actual intervening arc would join a scar to itself. This holds cyclically and on both banks (reversing the intersection convention for the other bank changes both signs). Enforce just these sign equalities first, and then require that the true signed intersection matrix have absolute determinant one.

Number the four outgoing flags at an actual crossing \(a^+,b^+,a^-,b^-\), where \(a,b\) denote the two oriented rims. Their true cyclic order is \(a^+,b^+,a^-,b^-\) at a positive crossing and its reverse at a negative crossing. The actual curve cycles pair an outgoing flag to the incoming flag at the next crossing. The number \(f\) of cycles of the rotation times this edge pairing is the number of boundary components of the true oriented ribbon neighborhood. The actual strongly irreducible picture is cellular: the connected planar \(B\)-cut scar graph has disk faces, and unshrinking the scars gives the corresponding complementary faces of the old two-color curve union. The actual graph has \(N\) vertices and \(2N\) edges, and is connected since all four named pairs meet. Hence a genus-two row needs \(f=N-2\). Conversely the oriented surface obtained by capping the computed ribbon neighborhoods is a genuine genus-two level whenever this equality holds. The two reconstructed color curve systems are genuine complete meridian systems if the signed intersection matrix is unimodular: each family is disjoint within itself and homologically independent, so its actual cut is connected (a disconnected cut produces a nonempty signed boundary relation), and the cut in genus two is a sphere with four holes. Thus this is a check of a literal Heegaard diagram.

The last necessary test uses the four-scar graph of each individual rim, separately in each bank. For two successive crossings with labels/sign indicators \((j,s),(k,t)\), its arc joins the previous opposite scar \((j,1-s)\) to the next scar \((k,t)\). Changing the global sign convention just swaps the two labels in each old pair. Each nontrivial cut of this monochromatic graph must have at least two actual arcs by the old colored test. In the replay, form its four-vertex array and directly count every nontrivial subset cut. These local tests are not assumed sufficient to recognize strong irreducibility of an arbitrary input.

## 2. The exact table and the actual extremal original

The columns count sign-compatible rotations, then unimodular rotations, then those with genus two, then those also passing all four individual cut tests. Counts are of the displayed indexed data, not homeomorphism classes.
 
| \(N\) | Contact matrix | Sign compatible | Unimodular | Genus two | Four cut tests |
|---:|---|---:|---:|---:|---:|
| 10 | \((2,3;3,2)\) | 72,448 | 3,840 | 0 | 0 |
| 11 | \((2,3;3,3)\) | 1,016,576 | 77,184 | 0 | 0 |
| 12 | \((2,3;3,4)\) | 6,794,240 | 1,722,368 | 80 | 0 |
| 12 | \((2,3;5,2)\) | 3,475,968 | 84,480 | 16 | 16 |

All sixteen last indexed rotations give the same actual group presentation up to inverting/swapping the two free generators and rotating/inverting/permuting the individual actual relator words. The replay verifies this signed word register. Here is one representative actual diagram: the two \(A\)-orders are \(0,1,2,3,4\) and \(5,6,7,8,9,10,11\) with opposite names \(01011\) and \(0000101\); the \(B\)-orders are
\[
        (0,5,6,7,8,2,10),\qquad (1,9,3,4,11).
\]
Only \(1,10\) have negative crossing sign. Its signed rows are \((2,1),(3,2)\), and the oriented ribbon count gives \(f=10\). Thus this is a genuine integral homology-sphere Heegaard diagram by §1, constructed from the numbered ribbons and capping disks. Its real relators in the old cut-ball generators \(x,y\) are
\[
                   xy^{-1}xy^2,\qquad x^4 y x^{-1}y .
\]
The first relation gives \(yx^{-1}=xy^2\), so the second is equivalent to \(x^5y^3=1\). Setting \(h=x^5=y^{-3}\), the first relation becomes \((xy^{-1})^2=h\). The genuine original group thus has central cyclic \(\langle h\rangle\) with quotient the spherical triangle group of orders \(5,3,2\), namely \(A_5\). It is perfect since the actual determinant is one. It is finite: if the central cyclic subgroup were infinite, transfer to that finite-index central subgroup would send \(h\) to the nonzero \(h^{60}\) in an abelian group, contradicting perfectness. In particular the group is nontrivial. Before invoking spherical recognition, the actual original is irreducible: an essential sphere is separating by \(H_2(M)=0\), and [Strong Haken, Theorem 1.2, physical PDF p. 2](https://web.math.ucsb.edu/~mgscharl/papers/StrongHaken.pdf#page=2) aligns it with the very genus-two splitting. Its two true capped summands then have genus one each (their separating level circle is essential). Both have zero first homology by the actual connected-sum Mayer–Vietoris and so both are standard spheres by genus-one gluing, a contradiction. The [actual finite genus-two spherical recognition](poincare-r03-an-actual-common-involution-disk-test-gives-spherical-recognition-for-finite-group-splittings.md) uses the genus-two double-cover action over a known sphere and applies to these **actual** genus-two diagrams. Its finite perfect case is the known Poincaré sphere, not the standard sphere, up to orientation. This identifies the entire equality case without asserting general simply connected recognition.

For the exhibited actual diagram that Poincaré sphere is irreducible and noncyclic, so its genus-two splitting is minimal (genus zero and one have cyclic group) and unstabilized. A weak reduction would give a closed essential positive-genus surface by [Casson–Gordon, Theorem 3.1](https://doi.org/10.1016/0166-8641(87)90092-7), impossible in this known spherical manifold with finite group. Thus the exhibited split really is strong, not merely a diagram passing necessary cuts. One known opposite pair has exactly two true contacts and hence cannot fill the genus-two level: two essential curves filling in minimal position would need more than two vertices in their union by Euler characteristic. This gives a common disjoint essential curve and distance at most two, so the actual distance is exactly two.

## 3. Exact replay

Upper-case letters in the final register denote inverse generators. Unioning equal-sign crossing positions merely avoids re-enumerating prohibited signs: choosing one sign per equality component gives precisely all sign assignments satisfying both actual no-loop tests.

```js
function enumN(N) {
 const perm=(a)=>a.length<=1?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(q=>[x,...q]));
 const pc=new Map; const canonperm=(a)=>{const n=a.length; if(!pc.has(n))pc.set(n,perm(Array.from({length:n-1},(_,i)=>i+1)).map(q=>[0,...q]));return pc.get(n).map(q=>q.map(i=>a[i]));};
 const nckCache=new Map;
 function neck(c0,c1) {
   const key=c0+":"+c1; if(nckCache.has(key))return nckCache.get(key);
   const all=[];function go(a,b,s){if(!a&&!b){for(let i=1;i<s.length;i++)if(s.slice(i)+s.slice(0,i)<s)return;all.push(s);return;}if(a)go(a-1,b,s+"0");if(b)go(a,b-1,s+"1");}go(c0,c1,"");nckCache.set(key,all);return all;
 }
 function matkey(a,b,c,d){
   const arr=[[a,b,c,d],[b,a,d,c],[c,d,a,b],[d,c,b,a],[a,c,b,d],[c,a,d,b],[b,d,a,c],[d,b,c,a]];
   return arr.map(v=>v.join(",")).sort()[0];
 }
 const represent=new Map;
 for(let a=2;a<=N-6;a++)for(let b=2;b<=N-a-4;b++)for(let c=2;c<=N-a-b-2;c++){
   const d=N-a-b-c; if((a*d-b*c)%2===0)continue;
   const key=matkey(a,b,c,d); if(!represent.has(key))represent.set(key,key.split(",").map(Number));
 }
 const report=[];
 for(const [a,b,c,d] of represent.values()){
   const count={diagrams:0,signCompatible:0,ihs:0,genus:0,color:0}, hist={}, examples=[];
   const compsA=[Array.from({length:a+b},(_,i)=>i),Array.from({length:c+d},(_,i)=>a+b+i)];
   const aid=new Uint8Array(N);for(let i=a+b;i<N;i++)aid[i]=1;
   for(const x0 of neck(a,b))for(const x1 of neck(c,d)){
     const bid=Uint8Array.from(x0+x1);
     const bl=[[],[]];for(let i=0;i<N;i++)bl[bid[i]].push(i);
     const B0=canonperm(bl[0]), B1=canonperm(bl[1]);
     const aNext=new Uint8Array(N);for(const cyc of compsA)for(let i=0;i<cyc.length;i++)aNext[cyc[i]]=cyc[(i+1)%cyc.length];
     for(const b0 of B0)for(const b1 of B1){
       count.diagrams++;
       const B=[b0,b1], next=[aNext,new Uint8Array(N)], inv=new Uint16Array(4*N), root=Array.from({length:N},(_,i)=>i);
       function find(a){while(root[a]!==a){root[a]=root[root[a]];a=root[a];}return a;}
       for(const cyc of B)for(let i=0;i<cyc.length;i++)next[1][cyc[i]]=cyc[(i+1)%cyc.length];
       for(let t=0;t<2;t++)for(let i=0;i<N;i++){
         const j=next[t][i]; inv[4*i+t]=4*j+t+2; inv[4*j+t+2]=4*i+t;
         const lab=t?aid:bid;if(lab[i]===lab[j])root[find(i)]=find(j);
       }
       const orbits=[...new Set(root.map((_,i)=>find(i)))], mask=Array(orbits.length).fill(0);
       for(let i=0;i<N;i++)mask[orbits.indexOf(find(i))]|=1<<i;
       const seen=new Uint8Array(4*N);
       for(let j=0;j<1<<mask.length;j++){
         let sg=0;for(let k=0;k<mask.length;k++)if(j>>k&1)sg|=mask[k]; count.signCompatible++;
         const U=[0,0,0,0];for(let i=0;i<N;i++)U[2*aid[i]+bid[i]]+=(sg>>i&1)?-1:1;
         const det=U[0]*U[3]-U[1]*U[2];if(Math.abs(det)!==1)continue;count.ihs++;
         let f=0;seen.fill(0);for(let p=0;p<4*N;p++)if(!seen[p]){
           f++;let y=p;while(!seen[y]){seen[y]=1;const u=inv[y],v=u>>2;y=4*v+((u%4+((sg>>v&1)?3:1))%4);}
         }
         hist[f]=(hist[f]??0)+1;
         if(f!==N-2)continue; count.genus++;
         let ok=true;
         for(let t=0;t<2;t++)for(const cyc of (t?B:compsA)){
           const opp=t?aid:bid, M=new Uint8Array(16);
           for(const i of cyc){const j=next[t][i],u=2*opp[i]+1-(sg>>i&1),v=2*opp[j]+(sg>>j&1);
             for(let S=1;S<15;S++)M[S]+=(S>>u&1)!==(S>>v&1);
           }if(M.slice(1,15).includes(0)||M.slice(1,15).includes(1))ok=false;
         }
         if(!ok)continue;count.color++;
         if(examples.length<32)examples.push({x0,x1,B,sg,det,U});
       }
     }
   }
   report.push({matrix:[a,b,c,d],count,hist,examples});
 }
 return report;
}
const inv = s => s.toUpperCase()===s ? s.toLowerCase() : s.toUpperCase();
function cyc(w) {
  const rev=[...w].reverse().map(inv).join("");
  return [w,rev].flatMap(v=>[...v].map((_,i)=>v.slice(i)+v.slice(0,i))).sort()[0];
}
function normalized(words) {
  return Array.from({length:8},(_,k)=>words.map(w=>cyc([...w].map(ch=>{
    const j=Number("yY".includes(ch))^(k>>2), symbol=j?"y":"x";
    return Number(ch.toUpperCase()===ch)^((k>>j)&1) ? symbol.toUpperCase():symbol;
  }).join(""))).sort().join(";")).sort()[0];
}
function words(diagram) {
  let index=0;
  return [diagram.x0,diagram.x1].map(row=>[...row].map(label=>{
    const x=label==="0"?"x":"y", sign=diagram.sg>>(index++)&1;
    return sign?x.toUpperCase():x;
  }).join(""));
}
const all=[10,11,12].map(enumN);
const expect=[[0],[0],[80,16]], expectCuts=[[0],[0],[0,16]];
for(let i=0;i<all.length;i++) {
  if(JSON.stringify(all[i].map(z=>z.count.genus))!==JSON.stringify(expect[i])) throw Error("genus");
  if(JSON.stringify(all[i].map(z=>z.count.color))!==JSON.stringify(expectCuts[i])) throw Error("color");
}
const survivor=all[2][1];
const expected=normalized(["xYxyy","xxxxyXy"]);
if(survivor.examples.length!==16||survivor.examples.some(z=>normalized(words(z))!==expected))
  throw Error("actual relator register");
for(let n=10;n<=12;n++)for(const z of all[n-10]) console.log(n,z.matrix,z.count,z.hist);
console.log("Canonical extremal words:",expected);
```
