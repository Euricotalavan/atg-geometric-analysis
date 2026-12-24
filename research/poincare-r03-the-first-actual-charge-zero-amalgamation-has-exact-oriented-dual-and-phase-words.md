# The first actual charge-zero amalgamation has exact oriented dual and phase words

Keep exactly the [first actual charge-zero row \((0,0,1,0,+)\) and its real three-meridian amalgamation](poincare-r03-the-first-actual-charge-zero-reference-has-an-explicit-three-meridian-heegaard-amalgamation.md). This note gives the actual based relator words, the two physically evaluated old \(Q\)-dual generators and the exact cut-boundary normal blocks needed for a relative Casson sign determinant at any supplied phase tuple in this row. The phase is in the original binary substitution coordinates \(m,n\) (the coordinates called \(a,b\) in that register, **not** independently chosen surgery signs). We do not evaluate either Casson sign, assert acyclicity, or identify any nontrivial finite phase.

## 1. True oriented crossings and their based words

Use the natural surface basis \(a,b,c,d\) and its ribbon vertex disk from the reconstruction theorem; choose the common surface orientation in which its vertex slots \(a,B,A,b,c,D,C,d\) occur counterclockwise. This is a choice of common level orientation for relative signs. The oriented lower once-holed torus has boundary word \([a,b]\) with this choice, by the fixed actual lower page boundary product; in particular the orientation on its horizontal page is the directed page orientation used in that book. Use a common basepoint in the face incident to the last gap just before slot \(a\), joined to the old graph base by a short path inside the vertex disk. Such a same-disk access neither requires nor introduces a new band letter. Use the ordered disk rims \(p_0,p_1,p_2\): \(p_0\) is the transferred tube co-core, oriented by the lower fourth page rim, and \(p_1,p_2\) are the two directed cycles
\[
              w_1=ABcdAdcAdc,\qquad w_2=Bcdcdc .
\]

Here is a way to follow the true complement of the two ribbon curves. Number the endpoints of the previous strand certificate around the vertex disk as \(0,\dots,31\), and call the gap after endpoint \(i\) by \(i\), modulo 32. A chord with the directed endpoints \(i\to j\) joins regions \(i\sim j-1\) and \(i-1\sim j\), since these are exactly the two sides of that chord. The right side of its direction is the first identified region, and the left is the second, for the chosen disk orientation. At each real band the gap orders are opposite at its two slots, so the corresponding strip pairs the positive-slot gaps with the reversed negative-slot gaps. Crossing a strip from positive to negative reads its true lowercase graph letter. This gives 17 regions and 20 band strips, all in one connected complementary graph. The short exact check below follows only those strips; the ambient surface cap disk adds no band letter and is not needed for these paths.

On the right side next to the outgoing starting dart of \(w_1\), the actual approach from the chosen basepoint reads \(ab\); for \(w_2\) it reads \(abCD\). Thus choose the genuinely based \(p_1,p_2\) words \(ab\,w_1\,(ab)^{-1}\) and \(abCD\,w_2\,(abCD)^{-1}\). Both approaches are in the cut surface, not arbitrary conjugating words. For a positive crossing of \(p_1\), follow \(dc\) from the basepoint, cross the chord after the third occurrence in \(w_1\) from its right face to its left face, and return by \(A\). This reads \(dcA\). For \(p_2\), follow \(aDC\), cross the first chord of \(w_2\) from its right face to its left face, and return by \(A\). This reads \(aDCA\). Each loop crosses only its own genuine meridian once, positively, and otherwise lies in the cut surface. In the real \(Q\) free basis \(r,s\), the [first-row boundary values](poincare-r03-the-first-actual-charge-zero-reference-has-an-explicit-three-meridian-heegaard-amalgamation.md#2-explicit-meridian-pair-on-the-first-true-q-boundary) therefore give for the two dual values
\[
                   q_1=s^{-1}rs,\qquad q_2=s^{-1}r^2s r^{-3}s.
\]
These are the values of any true positively oriented dual loops with those disk signs and the same basepoint: after cutting the genuine \(Q\)-side on the complete disk system, the resulting ball kills every comparison path closed up inside that cut boundary. Thus no assertion that the above two convenient test paths themselves form an embedded dual polygon is necessary; an embedded adapted polygon is supplied by the actual disk system, with these same based dual values.

The transferred tube co-core \(p_0\) can be based and oriented to have the actual fourth page word
\[
                          p_0=(x\,(yxy^{-1})\,(t x^{-1}t^{-1}))^{-1}
\]
in the free \(P^0\)-bank, as in the reconstruction. Its feet and meridian remain outside the supported phase twists. **We do not assign a based dual word to this third disk.** In particular a bare joining-gap word \(y\) is not to be substituted as its adapted dual in a reduced determinant. The two actual faces of this removed tube have additional book access, determined in the free ribbon boundary below.

The cut-boundary approach also suffices in the determinant if another adapted polygon uses different access paths on the **same right sides** of the oriented rims. Their differences are actual cut-boundary loops, killed in the cut \(Q\)-bank ball and hence sent to \(I\) by the actual matched closed representations on both banks. Conjugating the actual meridian words by such differences has identical first derivative at a matched tuple (differentiate \(h p h^{-1}\) at \(p=I\), where the conjugating value is \(I\)). The two standard relations used in the adapted polygon therefore require no unseen orientation correction between the two representations.

## 2. Genuine phase twists in the punctured surface, not just closed-surface words

In this row the true second-phase cuff is \(L_1=x=a^{-1}\), and the true first-phase singleton cuff is \((L_1L_2)^{-1}=c a\) in the natural surface basis. Write \(C_*=ca\) and \(W_*=ac\). Realize these as disjoint curves **in the natural ribbon** before choosing the tube feet: \(a^{-1}\) is the \(a\)-band parallel, and \(ca\) uses the \(c\)-band and a second \(a\)-band strand, with two vertex chords. Their natural isotopy classes are those of the original actual marked collars because the verified surface words determine the essential simple curve classes. These two nonparallel disjoint classes can be moved to these representatives simultaneously in the old closed marked surface, before the tube is transferred. Shrinking supports in their true annuli and transporting the original reference by this isotopy preserves every specified labelled gluing phase. Thus we can place both actual tube feet in the complementary disk without invoking any old punctured-surface isotopy.

The oriented first cuff has order \(c,a\); its chord from the incoming \(c\)-end into the \(a\)-band reads the based insertion \(W_*=a c\) and the other chord reads \(C_*=c a\). The oriented second cuff reads \(A\). For rigor, the endpoint and straight-chord model at the end of this note yields the following signed list of insertions, split before and after the designated standard generator traverses its single band:
\[
\begin{array}{c|cc}
 \text{generator}&\text{before}&\text{after}\\ \hline
 a&1&C_*^{-m}W_*^m\\
 b&W_*^{-m}C_*^m&a^n W_*^m\\
 c&W_*^{-m}C_*^m&1\\
 d&1&W_*^m
\end{array}
\]
Local intersection sign is the sign of the determinant of the traversing arc and the oriented cuff chord. This choice of exponents is the one that gives the actual binary substitution signs: on \(b\) the first cuff adds \(m[C_*]\), and the second adds \(n[a]\). These are exactly the two homological changes from the true source substitutions \(S_1\mapsto L_1^n S_1 C_*^{-m}\), \(S_2\mapsto S_2 C_*^{-m}\). Each nonzero oriented cuff class therefore calibrates its own genuine twist sign, rather than a guessed sign in the tube.

In particular the actual based automorphism on the punctured ribbon is
\[
        u\longmapsto W_*^{-m}\,\Psi_{m,n}(u)\,W_*^m,
 \qquad
 \Psi_{m,n}:\
  a\mapsto a,\quad b\mapsto C_*^m b a^n,\quad
  c\mapsto c,\quad d\mapsto W_*^m d .
\]
This follows from the table, using \(aC_*^m=W_*^m a\) and \(C_*^m c=cW_*^m\), and holds as a **free word** calculation before either actual foot is capped. There is no missing point-push meridian in this step. The punctured ribbon and its complement with the two feet embed in the actual new Heegaard level; the twist is the identity in the complement. Apply this exact automorphism to the full two based meridian words of §1, followed by the actual substitution \((a,b,c,d)=(x^{-1},t,y^2xy^{-2},yt y^{-2})\) in the free \(P^0\)-bank. Leave \(p_0\) unchanged.

For a supplied exact phase tuple in the prior register, keep the actual \(P\)-tuple \(x,y,t\) in that frame. On the old \(Q\) part of the new bank its common values are the previous \(r,s\) tuple conjugated by \(\rho_P(W_*^{-m})\), since the genuine based ribbon action differs from the source \(\Psi_{m,n}\) by exactly that inner transformation. This gives the two true based \(q_1,q_2\) values in the determinant frame.

## 3. The actual normal derivative without a guessed third dual

Read the outer boundary of the natural ribbon from the base gap just before slot \(a\). In the indicated boundary orientation its band sequence is
\[
                       R=[a,b][c,d].
\]
The true free \(P^0\)-substitution gives, **before** any \(p_0\) relation,
\[
    [a,b]=x^{-1}p_0x\,(yxy^{-1}),\qquad
    [c,d]=yx^{-1}p_0^{-1}y^{-1},\qquad
    R=x^{-1}p_0x\,y p_0^{-1}y^{-1}.
\]
For example the middle identity follows by inserting \(c=y^2xy^{-2}\), \(d=yt y^{-2}\) and then \(p_0^{-1}=xyxy^{-1} t x^{-1}t^{-1}\); it is a free-group identity, not a simplification in the closed manifold. The actual based phase automorphism fixes this \(R\) as a free ribbon word: \(n\) leaves \([a,b]\) unchanged, and the two commutators for \(\Psi_{m,0}\) are \(W_*^m[a,b]C_*^{-m}\) and \(C_*^m[c,d]W_*^{-m}\), cancelled by the outer conjugation. At a matched tuple every true meridian has value \(I\), so the actual right derivative of this ribbon boundary in \(P^0\) is
\[
                    (\operatorname{Ad}_{x^{-1}}-\operatorname{Ad}_y)\,F_0
\]
with \(F_i\) the derivative of the based \(i\)-th meridian in the actual \(P^0\) variables. These accesses are essential; the block is not in general \(I-\operatorname{Ad}_y\).

In the cut ribbon the other four oriented boundary circles are the two sides of the two actual old \(Q\) meridians. With the right-side approach for \(p_i\), \(i=1,2\), the right scar has oriented loop \(p_i^{-1}\). The left scar has oriented loop \(q_i^{-1}p_iq_i\): a positive dual crossing goes from right to left, so the left approach is the right approach with inverse dual comparison. Their derivative contributions sum to \((\operatorname{Ad}_{q_i^{-1}}-I)F_i\). The cut ribbon is a sphere with five genuine circular boundaries. Its actual oriented boundary relation, differentiated at the matched tuple, adds their derivatives to zero; each boundary value is \(I\), including \(R\). The displayed choices of paths need not be a simultaneous cut-sphere boundary tree: changes of paths within that cut sphere give closed cut-boundary loops, which are killed by the represented old \(Q\) group. Thus their evaluated conjugations are \(I\) and do not alter these derivatives.

It follows that the following explicit block row annihilates the actual combined meridian derivative \(F=(F_0,F_1,F_2)^{\mathsf T}\):
\[
 {\cal R}=
 \bigl[\operatorname{Ad}_{x^{-1}}-\operatorname{Ad}_y\ \bigm|\
         \operatorname{Ad}_{q_1^{-1}}-I\ \bigm|\
         \operatorname{Ad}_{q_2^{-1}}-I\bigr].
\]
This alone would not determine the orientation of \({\rm coker}(F)\). To use it for the **genuine** local sign, verify the following two guards at the supplied tuple: \(F\) has rank six, and the images of the two known old \(Q\)-blocks of \({\cal R}\) jointly span the three-dimensional target. The actual cut surface after cutting the full Heegaard level on the three true disks is the sphere with six scars, obtained from this same cut ribbon by replacing its outer boundary with the two tube scar boundaries. Its true oriented relation has the *identical last two blocks in these exact coordinates*, since the four old \(Q\)-scar paths and their two-sided directions are unchanged. Those genuine blocks are fixed without choosing a guessed third dual. The genuine full normal row and \({\cal R}\) then both have rank three, both annihilate the rank-six image of \(F\), and share a surjective set of columns from the two old blocks. Two onto maps out of the same three-dimensional quotient with those identical spanning columns are equal. Hence \({\cal R}\) is the actual oriented normal derivative with those guards, not just an auxiliary annihilator. The use of that same oriented cut relation changes the standard adapted surface-polygon relator by a fixed orientation convention and an adjoint conjugation, each with constant orientation effect between the compared points.

For a sign computation, take a positive quotient complement \(U_A\) to the genuine \(P^0\)-orbit derivatives and any right inverse \(D\) of this verified \({\cal R}\) in the nine meridian coordinates. Then the comparison of two local signs is that of the signs of the two determinants \([F U_A,D]\), up to one common convention factor which cancels in the comparison. Indeed in a genuine adapted surface presentation the omitted dual columns have only the dual-coordinate entries from the old bank quotient and common conjugation; their orientation block is positive with the quotient convention of the [full determinant theorem](poincare-r03-two-acyclic-actual-casson-signs-compare-by-an-exact-marked-relator-determinant.md). Replacing its canonical based meridian coordinates by the specified three genuine oriented access words multiplies each tangent coordinate by an adjoint conjugation and possibly a fixed inversion sign, and likewise for the oriented target relation. These effects are constant between the two tuples. This proves the reduced sign comparison with the stated rank and old-column guards, without assigning a third dual value or inferring it from an unsigned annihilator.

## 4. Short standalone combinatorial replay

The following verifies the named complement paths, right/left crossings and twist lists. The integer points are a convex parabola polygon; its order is the same circular slot order and the chosen interior root is generic. Tests of segment intersections and sorting are exact with integers. In the second table the sign is with the traversing arc first in the determinant. This is a replay of the specified certificates, not a search over phase tuples.

~~~js
const check=(x,m)=>{if(!x)throw Error(m)};
const inv=w=>[...w].reverse().map(x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase()).join("");
const red=w=>[...w].reduce((s,c)=>s.at(-1)===inv(c)?s.slice(0,-1):s+c,"");
const tracks=["ABcdAdcAdc","Bcdcdc"], all=tracks.join("");
const O={a:[4,7,0],b:[10,1],c:[2,11,13,15,9,6],d:[3,12,14,8,5]};
const slots=[..."aBAbcDCd"], endpoints=Array(32), slotAt={};let j=0;
for(const s of slots){
 const z=O[s.toLowerCase()], pos=s===s.toLowerCase(), list=pos?z:[...z].reverse();
 slotAt[s]=[];
 for(const n of list){endpoints[2*n+(pos?0:1)]=j;slotAt[s].push(j++);}
}
const arcs=[];let n=0;
for(const w of tracks){
 for(let i=0;i<w.length;i++){
  const x=n+i,y=n+(i+1)%w.length;
  arcs.push([endpoints[2*x+(all[x]===all[x].toLowerCase()?1:0)],
             endpoints[2*y+(all[y]===all[y].toLowerCase()?0:1)]]);
 }
 n+=w.length;
}
const P=Array.from({length:32},(_,i)=>i), f=i=>{
 if(P[i]!==i)P[i]=f(P[i]);return P[i];
};
const prev=k=>(k+31)%32, un=(i,j)=>P[f(i)]=f(j);
for(const [i,j] of arcs){un(i,prev(j));un(prev(i),j);}
const faces=[...new Set(P.map((_,i)=>f(i)))], edges=[];
for(const s of "abcd"){
 const g=x=>[prev(x[0]),...x], A=g(slotAt[s]),B=g(slotAt[inv(s)]).reverse();
 for(let i=0;i<A.length;i++)edges.push([f(A[i]),f(B[i]),s]);
}
const root=f(31), walk={ [root]:"" }, queue=[root];
for(let i=0;i<queue.length;i++)for(const [a,b,s] of edges){
 const h=queue[i];
 if(a===h&&!(b in walk)){walk[b]=walk[h]+s;queue.push(b);}
 if(b===h&&!(a in walk)){walk[a]=walk[h]+inv(s);queue.push(a);}
}
check(faces.length===17&&edges.length===20&&queue.length===17,"cut graph");
const right=i=>walk[f(arcs[i][0])], left=i=>walk[f(prev(arcs[i][0]))];
check(right(9)==="ab"&&right(15)==="abCD","meridian right approaches");
check(red(right(2)+inv(left(2)))==="dcA"&&red(right(10)+inv(left(10)))==="aDCA","positive dual paths");
const order=["av+","jc1+","jd+","bv-","jd-","jc1-","av-","bv+","cv+","jc0+","dv-","jc0-","cv-","dv+"];
const X=Object.fromEntries(order.map((s,i)=>[s,[100n*BigInt(i),100n*BigInt(i*i)]]));
const o=[650n,8319n], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], det=(a,b)=>a[0]*b[1]-a[1]*b[0];
const cuts=[["jc0-","jc1+","W"],["jc1-","jc0+","C"],["jd+","jd-","A"]];
function cross(p,q){
 const v=sub(q,p), ret=[];
 for(const [i,j,s] of cuts){
  const u=sub(X[j],X[i]), d=det(v,u); if(!d)continue;
  const e=d>0n?1n:-1n, k=e*det(sub(X[i],p),u), l=e*det(sub(X[i],p),v), den=e*d;
  if(k>0n&&k<den&&l>0n&&l<den)ret.push([k,den,e===1n?s:s+"-"]);
 }
 return ret.sort((a,b)=>a[0]*b[1]<b[0]*a[1]?-1:1).map(v=>v[2]).join(" ");
}
const observed=[..."abcd"].map(s=>[cross(o,X[s+"v+"]),cross(X[s+"v-"],o)]);
const expected=[["","C- W"],["W- C","A- W"],["W- C",""],["","W"]];
check(JSON.stringify(observed)===JSON.stringify(expected),"true twist chord list");
return {regions:faces.length,strips:edges.length,dual:["dcA","aDCA"],observed};
~~~

The reconstruction and every check concern only the actual named row. No retained counts of quotient kernels or opposite signs are asserted here.