# Every actual phase in the first marked charge-zero row has infinite group

Keep exactly the first actual oriented charge-zero convention row \((0,0,1,0,+)\) with its true binary substitution coordinates \((a,b)\). **Every integer phase in this one physical row has infinite fundamental group.** The [genuine signed five-position screen](poincare-r03-the-first-actual-charge-zero-row-has-at-most-one-finite-phase-among-five-marked-positions.md) left only
\[
                           a=3,\qquad b=-18,-3,12,27,42 .
\]
All five now have explicit maps onto \(\operatorname{PSL}_2(\mathbb F_{17})\), evaluated in the old actual amalgamated Heegaard marking, not in an abstract comparison diagram. No all-row statement, placement of the supplied old contact chart, dense character at every phase, or converse recognition assertion is made.

## 1. Five direct marked finite-target certificates

Use the three genuine based meridians of the [oriented actual first-row amalgamation](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md). The actual \(P^0\) free coordinates are \((x,y,t)\), the first relator is \(\texttt{txTyXYX}\), and the other two are the phase-transformed actual based meridians of the two directed ribbon disks. The code evaluates exactly the full based words under the true ribbon automorphism \(W_*^{-a}\Psi_{a,b}W_*^a\) and then the true \(P^0\)-substitution for the natural surface generators. It uses the actual \(\pi_1\) presentation from that Heegaard amalgamation; no arbitrarily assigned slope word or candidate substitutions between rows are used.

The following matrices are row-major representatives in \(\mathrm{SL}_2(\mathbb F_{17})\), evaluated projectively. In particular identity in a relator means either determinant-one scalar before projecting, and the test does not assume the projective action lifts honestly to the determinant-one group.
\[
\begin{array}{c|ccc|r}
 b&x&y&t&\mathrm{ord}_{\rm proj}(x)\\\hline
 -18&(0,1,16,3)&(2,3,13,3)&(6,0,1,3)&9\\
 -3 &(0,1,16,5)&(0,2,8,15)&(0,8,2,14)&8\\
 12 &(0,1,16,5)&(0,5,10,6)&(3,9,15,0)&8\\
 27 &(0,1,16,3)&(2,3,13,3)&(6,0,1,3)&9\\
 42 &(0,1,16,5)&(0,2,8,16)&(4,8,14,7)&8 .
\end{array}
\]
Each actual relator has projective value \(1\). The exact generated subgroup has \(2448=|\mathrm{PSL}_2(\mathbb F_{17})|\) states in every case. Already the displayed order \(8\) or \(9\) excludes a homomorphism with this image from a finite group of the actual integral homology sphere: by the [group-only classification, independent of sphere recognition](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md), that group would be trivial or binary icosahedral, and neither has an element of order divisible by \(8\) or \(9\). Surjectivity onto \(2448>120\) gives the same contradiction. The five tests therefore remove the entire finite residual of this one actual marked row.

## 2. Standalone direct witness replay

This only evaluates the listed tuples, with no search or external algebra package. The projective canonical representative changes a determinant-one matrix by its unique possible central sign to put the first nonzero residue in \(1,\ldots,8\). Closure by multiplication from the identity verifies the subgroup sizes.

~~~js
const p=17, mod=x=>((x%p)+p)%p;
const need=(ok,label)=>{if(!ok)throw Error(label);};
const canon=L=>{const a=L.find(x=>x!==0);return a>p-a?L.map(x=>mod(-x)):L;};
const rawMul=([a,b,c,d],[e,f,g,h])=>[mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)];
const mul=(u,v)=>canon(rawMul(u,v));
const inv=([a,b,c,d])=>canon([d,mod(-b),mod(-c),a]);
const one=[1,0,0,1], key=a=>a.join(","), identity=a=>key(a)===key(one);
const flip=u=>u===u.toLowerCase()?u.toUpperCase():u.toLowerCase();
const wi=w=>[...w].reverse().map(flip).join("");
const wr=w=>[...w].reduce((s,l)=>s.at(-1)===flip(l)?s.slice(0,-1):s+l,"");
const wp=(w,j)=>j>=0?w.repeat(j):wi(w).repeat(-j);
const sub=(w,A)=>wr([...w].map(u=>u===u.toLowerCase()?A[u]:wi(A[u.toLowerCase()])).join(""));
const ev=(w,F)=>[...w].reduce((M,l)=>mul(M,l===l.toLowerCase()?F[l]:inv(F[l.toLowerCase()])),one);
const basis={a:"X",b:"t",c:"yyxYY",d:"ytYY"};
const rootMeridians=["abABcdAdcAdcBA","abCDBcdcdcdcBA"], W="ac", C="ca";
const a=3;
const evidence=[
 [-18,[[0,1,16,3],[2,3,13,3],[6,0,1,3]],9],
 [ -3,[[0,1,16,5],[0,2,8,15],[0,8,2,14]],8],
 [ 12,[[0,1,16,5],[0,5,10,6],[3,9,15,0]],8],
 [ 27,[[0,1,16,3],[2,3,13,3],[6,0,1,3]],9],
 [ 42,[[0,1,16,5],[0,2,8,16],[4,8,14,7]],8]
];
const table=[];
for(const [b,V,wanted] of evidence){
 need(V.every(([a,b,c,d])=>mod(a*d-b*c)===1),"determinant one");
 const F=Object.fromEntries([..."xyt"].map((x,i)=>[x,canon(V[i])]));
 const psi={a:"a",b:wp(C,a)+"b"+wp("a",b),c:"c",d:wp(W,a)+"d"};
 const T=Object.fromEntries(Object.entries(psi).map(([u,w])=>[u,wr(wp(W,-a)+w+wp(W,a))]));
 const rels=["txTyXYX", ...rootMeridians.map(w=>sub(sub(w,T),basis))];
 need(rels.every(w=>identity(ev(w,F))),"genuine marked meridians in PSL2");
 let z=F.x,order=1;
 while(!identity(z)&&order<2448){z=mul(z,F.x);order++;}
 need(order===wanted&&identity(z),"true projective generator order");
 const nodes=[one],seen=new Set([key(one)]);
 for(let i=0;i<nodes.length;i++)for(const g of Object.values(F)){
     const q=mul(nodes[i],g),k=key(q);if(!seen.has(k)){nodes.push(q);seen.add(k);}
 }
 need(nodes.length===2448,"generated full target");
 table.push([a,b,order,nodes.length]);
}
return table;
~~~
