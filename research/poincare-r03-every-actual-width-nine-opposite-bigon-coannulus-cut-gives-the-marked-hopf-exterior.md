# Every actual width-nine opposite-bigon coannulus cut gives the marked Hopf exterior

Keep a supplied width-nine old side in the mixed connected light three-contact theta chart of the strong no-two-contact \(29\)-contact branch. Suppose its two actual bigons are primitive-conjugate and coherently opposite, the \(01-\) row of the [width-nine signed Product](poincare-r03-an-actual-width-nine-coannulus-has-a-fixed-cuff-orientation-and-a-sharp-integral-two-bank-restriction.md). Use the real \(\mathcal C\)-cut and actual meridional markings \(h_\pm\) of the [marked two-component link](poincare-r03-an-actual-opposite-bigon-coannulus-cut-gives-a-marked-two-unknot-link-exterior-in-the-known-sphere.md). In every such actual local row \(U[e]\) is the **marked Hopf exterior**: it is a genuine \(T^2\times I\) whose two labelled meridians \(h_\pm\) have distance one after transportation through the product. This is a recognition of the supplied old cut and its known comparison sphere, not a statement about the other bank, entire \(Z\), or the original closed group.

## 1. Recover the actual cut conjugacy, without guessing the coannulus access

The true cut supplies the genus-two \(U\) on \(h_+,h_-\) and the real one-edge HNN in \(A'\). Choose directions so \(h_-=s h_+s^{-1}\) by its actual stable route. Eliminating \(h_-\) identifies the true old basis \((h_+,s)\), with the embedded cut subgroup precisely \(\langle h_+,s h_+s^{-1}\rangle\). We may compute it in a different old ambient basis \((c,t)\) as follows. First conjugate the actual \(h_+\) simultaneously with the actual entire cut picture so that this element is a cyclically reduced representative \(c\) of the primitive bigon class, choosing its direction if needed. The other genuine generator after this conjugation is some free complement of \(c\). The normal form of a second generator fixing the first is exactly \(c^i t^{\epsilon}c^j\), \(i,j\in\mathbb Z,\epsilon=\pm1\), by [Ramírez-Losada–Valdez-Sánchez Lemma 2.4.2(b), physical p. 6](https://arxiv.org/pdf/0812.3086#page=6). For \(\epsilon=1\) this merely conjugates the second cut generator by a power of the first, leaving the subgroup fixed. For \(\epsilon=-1\) the subgroup with generator \(t^{-1}ct\) is the \(t^{-1}\)-conjugate of the subgroup with \(tct^{-1}\), and the two cyclic edge marks are exchanged after this common conjugation, up to conjugating one by the other. Thus the intrinsic test of being conjugate to the commutator of a basis is unaffected. Reversing the direction of one generator or both is likewise only a basis change for that test. We have not substituted an arbitrary complement for a based word whose topology would change.

The old \(e\) is nontrivial and has zero abelianization on this bank. Any two representatives of its ambient conjugacy class in the actual cut subgroup are already conjugate there. Indeed, in the true HNN tree such an element fixes the standard cut vertex. A conjugacy by an element taking that vertex to a different vertex would make it fix the segment between them, hence an old coannulus edge. But a nontrivial element of an edge stabilizer is conjugate to a nonzero power of the primitive old bigon, and has nonzero homology in the old bank. This contradicts the real \(e\)-class and excludes an accidental ambient conjugacy. The same reasoning applies after the common conjugation just described.

Normalize \(c,t\) explicitly from the short cyclically reduced bigon \(c\) of the old local reader. If \(c\) is one signed old letter, use the other old generator as \(t\). If it is two signed letters of different names, use the second signed letter as \(t\); the first becomes \(ct^{-1}\). These are reversible signed basis changes. In the new old alphabet the cut graph has two vertices with one \(c\)-loop at each, joined by the single directed \(t\)-tree edge away from its base. Its non-tree loop generators are exactly \(c,tct^{-1}\). A cyclically reduced old \(e\)-word admits a circular path in this folded core, because its actual class is in the cut up to common conjugacy. It uses a \(t\)-edge since it is nontrivial with zero homology. Consequently at most one of the two starting vertices permits the given directed word: the initial \(c\)-letters cannot change the vertex, and the first \(t\)-letter prescribes it. Ignoring the two directed tree-edge letters and reading each \(c\)-letter in the corresponding vertex loop gives the real cut conjugacy in this basis, by the preceding HNN check.

## 2. Exact finite check and the genuine marked product

The genuine width-nine local atlas gives 48 physical \(01-\) rows in each of the two actual traversals \(012,021\). Read the full three directed words from the same actual corner reader before its cyclic quotient. In both traversals the replay below finds the following complete distribution of \((\text{length of primitive }c,\text{normalized old }e\text{ length},\text{cut }e\text{ length})\):
\[
                         (1,8,4):32,\qquad (2,8,4):16.
\]
In every one of these rows the signed canonical cut word, up to cyclic rotation and inverse, is \((-1,-2,1,2)\), with root degree one. This is a commutator of the two cut generators, not of two arbitrary words in the uncut group.

The actual \(U[e]\) is the real 2-handle addition of this simple \(e\)-circle to the genuine genus-two cut handlebody. [Ramírez-Losada–Valdez-Sánchez Lemma 2.4.5, physical p. 8](https://arxiv.org/pdf/0812.3086#page=8), applied to that true attachment and basis commutator, gives a genuine \(T^2\times I\). Its two boundary tori carry precisely \(h_\pm\) as in the actual meridional comparison. Their two classes are a basis of \(H_1(U[e])\): they were a basis in \(U\), and capping the separating \(e\) kills its zero homology class. Since both inclusions into the product induce integral isomorphisms, these meridians meet once in the product transport. Identify them there with the two standard complementary slopes. Capping the two ends gives the known standard genus-one sphere with the true two cap cores the Hopf pair. This is the actual marked Hopf link also realized by the [true two-bridge construction](poincare-r03-the-actual-meridional-link-from-an-opposite-bigon-coannulus-cut-is-a-two-component-two-bridge-link.md). No equality between the two transported meridians, or longitudinal ambiguity in these slope images, is imposed.

## 3. Exact replay of the old width-nine product, with the cut reader only

Use the complete [width-nine Product body](poincare-r03-an-actual-width-nine-old-theta-bank-has-a-complete-marked-double-coset-intersection-register.md) after all its predecessor replacements, including its count assertions. Make these five unique replacements without modifying the underlying physical census.

1. Keep the line `const doubles={};` and insert immediately after it:

~~~js
const cutWords={}; const cutHist={}; const cutControls={};
function cutTest(B, ww, pair){
  if(pair!=="01")return;
  const [d,h]=maximalRoot(ww[0]), [d1,h1]=maximalRoot(ww[1]);
  assert(d===1&&d1===1&&(h.length===1||
      (h.length===2&&Math.abs(h[0])!==Math.abs(h[1]))),"true short J01 primitive");
  const int=w=>[1,2].map(i=>w.reduce((s,x)=>s+(x===i?1:x===-i?-1:0),0));
  const p=int(ww[0]),q=int(ww[1]),r=int(ww[2]);
  assert(p.some(Boolean)&&q.every((x,i)=>x===-p[i])&&r.every(x=>x===0),"actual opposite oriented primitive");
  const subst={};
  function set(a,w){subst[a]=w;subst[-a]=flip(w);}
  if(h.length===1){set(h[0],[1]);set(3-Math.abs(h[0]),[2]);}
  else {set(h[0],[1,-2]);set(h[1],[2]);}
  function short(w){const s=[];for(const a of w){if(s.at(-1)===-a)s.pop();else s.push(a);}return s;}
  function cyc(w){let s=short(w);while(s.length>1&&s[0]===-s.at(-1))s=s.slice(1,-1);return s;}
  assert(short(h.flatMap(a=>subst[a])).join()==="1","exact normalized c");
  const old=cyc(ww[2].flatMap(a=>subst[a]));
  assert(old.length&&old.some(x=>Math.abs(x)===2)&&int(old).every(x=>x===0),"nonperipheral old e class");
  function cutRead(b){
    let v=b,W=[];
    for(const a of old){
      if(Math.abs(a)===1)W.push(Math.sign(a)*(v+1));
      else if((v===0&&a===2)||(v===1&&a===-2))v=1-v;
      else return null;
    }
    return v===b?cyc(W):null;
  }
  const L=[cutRead(0),cutRead(1)].filter(Boolean);
  assert(L.length===1&&L[0].length&&int(L[0]).every(x=>x===0),"genuine cut e, in its actual rank-two pair");
  const c=L[0],k=cyclicKey(c),hKey=cyclicKey([1,2,-1,-2]);
  const isH=k.key===hKey.key&&k.d===hKey.d;
  const dKey=B.join(""),sKey=[h.length,old.length,c.length,isH?"H":"-"].join(":");
  const hist=cutHist[dKey]??={};
  hist[sKey]=(hist[sKey]??0)+1;
  const W=cutWords[dKey]??={};
  const wk=k.key+"/"+k.d;
  W[wk]=(W[wk]??0)+1;
  (cutControls[dKey]??={})[wk]??={h,old,c};
}
~~~

2. Replace `const ans=Array(3),pair=[],wordKey=[];let A0=null,B0=null;` by:

~~~js
const ans=Array(3),pair=[],wordKey=[],cutActual=[];let A0=null,B0=null;
~~~

3. Replace `pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);A0=PP;B0=SS;` by:

~~~js
pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);cutActual[where]=word;A0=PP;B0=SS;
~~~

4. Immediately before the unique ` let lens=0;` insert:

~~~js
 cutTest(B,cutActual,conj);
~~~

5. Replace the final `return doubles;` by:

~~~js
for(const k of ["012","021"]){
  assert(JSON.stringify(cutHist[k])===JSON.stringify({"1:8:4:H":32,"2:8:4:H":16}),
         "complete genuine width-nine normalized old and cut word lengths");
  assert(JSON.stringify(cutWords[k])===JSON.stringify({"-1,-2,1,2/1":48}),
         "all literal cut e words are the same actual basis commutator");
}
return {cutHist,cutWords,cutControls};
~~~

The resulting full raw output includes a physical example of the normalized old word and its actual cut projection in each traversal. No width-ten row is used.