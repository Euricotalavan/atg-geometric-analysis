# The actual flat order-five parent has an explicit marked ten-strand Artin monodromy

Use the genuine disk-with-ten-punctures fibration of the [actual flat two-cusp parent \(V\)](poincare-r03-the-actual-flat-order-five-two-cusp-parent-fibers-with-a-ten-punctured-disk.md), with its outer slope \(m=5\mu+7\sigma\), ten inner rims of slope \(\eta\), and actual oriented section \(\alpha_0=2\mu+3\sigma\). Use the Artin generator \(H_i:q_i\mapsto q_i q_{i+1}q_i^{-1},\ q_{i+1}\mapsto q_i\), fixing the other letters, and use \(\alpha q\alpha^{-1}\) as the stable action in the mapping-torus presentation. There is an actual punctured-disk marking in which the monodromy is the following signed Artin word, with concatenation meaning composition of automorphisms:
\[
\begin{split}
W={}&(1,2,3,4,5,6,7,8,9,\ 1,2,3,4,5,6,7,8,\ 
1,2,3,4,5,6,7,9,8,\\
&\hspace{13mm}1,2,3,4,5,6,7,9,8,\ 7,4,5,-4,9,-3).
\end{split}
\]
The actual section \(\alpha_k=\alpha_0+k m\) gives \(W\Delta^{2k}\) in the same stable-action convention, where \(\Delta^2\) acts by conjugation by the ordered outer boundary word. If one uses the inverse return-action convention, invert these displayed automorphisms. The distinction is a mapping-torus convention, not an undetermined old slope. The genuine \(K_k\) are the sphere-core knots from filling these sections and the common actual meridian \(\eta\).

## 1. Mark the actual punctures and both directions on the outer torus

Use \(\tau=y^{-1}\), \(X_i=\tau^i(x\tau^{-5})\tau^{-i}\) and \(T_i=\tau^i(t\tau^{-1})\tau^{-i}\) from the exact disk-bundle kernel calculation. Start with its basis \(X_0,\ldots,X_4,T_1,\ldots,T_5\). Put \(p_i=T_i\) for \(1\le i\le5\), and \(p_i=X_{i-4}T_iX_{i-4}^{-1}=X_{i-6}^{-1}T_{i-5}\) for \(6\le i\le10\). These ten \(p_i\) freely generate, by the displayed inverse \(X_j=p_{j+1}p_{j+6}^{-1}\) for \(0\le j\le4\). The exact [two-cusp paths](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md) give the inner oriented \(\eta\) conjugate in the kernel to \(T_4^{-1}\). The other nine cusp rims are its consecutive deck translates, and thus the ten inner puncture classes are precisely the unoriented locations with **oriented meridians** conjugate to \(p_i^{-1}\), each once (one full cycle of ten). In particular these are not arbitrarily selected conjugacy classes of the free kernel.

In the \(p\) basis use signed-index words, so \(-i\) denotes \(p_i^{-1}\). A straightforward coset-prefix rewrite of \(m=\mu^5x^7\) and \(K=\alpha_0\tau^{-1}=\mu^2x^3\tau^{-1}\) gives
\[
\begin{split}
m&=(1,-6,-4,-1,-7,4,-9,-4,-5,-2,-8,5,-10,-5,8,-3,-6,3,-8,-3,6,-1),\\
K&=(1,-6,-4,-1,-7,4,-9,-4,7,-2).
\end{split}
\]
Use four consecutive basis automorphisms: conjugate the indicated indexed letters by the indicated signed letter, holding the others fixed,
\[
(-5;\{10\}),\quad (-8;\{1,2,3,4,5,6,7,9\}),\quad
(-4;\{9\}),\quad (-3;\{8\}).
\]
For their composite \(f\) taken in that order, \(f(m)=cDc^{-1}\), where \(c=(-3,-8,3,1,-6)\) and \(D=(-4,-1,-7,-9,-5,-2,-10,-3,-6,-8)\). Set \(g=\operatorname{Ad}_{c^{-1}}\circ f\) and name the entries of \(D\) in order \(q_1,\ldots,q_{10}\). Thus \(g\) followed by this renaming sends the actual outer rim \(m\) to \(q_1\cdots q_{10}\) exactly and sends the ten actual meridian conjugacy classes to the ten positive basis conjugacy classes. This is a geometric punctured-disk identification: compare it with any actual disk marking with access based at the outer rim. The resulting free-group automorphism preserves the full ordered-product boundary and permutes the positive meridian conjugacy classes, so is itself geometric by [Artin, *Theory of Braids*, Theorems 15–16, physical PDF pp. 14–16](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/artinbraids.pdf#page=14). The inner correction \(c\) above matches the based outer rim, not just its conjugacy class. The actual section is still \(\alpha_0=K\tau\); it is not changed by an unknown multiple of \(m\).

## 2. Exact Artin comparison, with finite replay

The shift by \(\tau\) sends \(p_i\) to \(T_{i+1}\) for \(i\le5\) and to \(X_{i-3}T_{i+1}X_{i-3}^{-1}\) for \(i\ge6\). Conjugation by the genuine \(\alpha_0\) is this shift followed by conjugation by \(K\). Transporting it through the marking just described gives \(q_i\mapsto C_i q_{j_i} C_i^{-1}\). To make the small certificate transparent, set \(A=q_1q_2q_3q_4\); the two rows of data are
\[
\begin{array}{c|rrrrrrrrrr}
i&1&2&3&4&5&6&7&8&9&10\\ \hline
j_i&5&6&10&7&9&8&2&1&3&4\\
C_i&A&A&Aq_8&Aq_8q_{10}^{-1}q_8^{-1}&Aq_8q_{10}^{-1}&A&Aq_1&A&A&q_1q_2q_3.
\end{array}
\]
The same table is obtained from \(W\) by multiplying the stated Artin actions. Here is an independent finite replay of the old-word calculation and the simultaneous comparison with all ten Artin images. The integers \(1,\ldots,10\) used internally are the indicated free-basis letters, not slopes or meridian charges.

~~~js
const inv=w=>[...w].reverse().map(i=>-i);
const cat=(...L)=>{const w=[];for(const l of L)for(const i of l)
  if(w.length&&w.at(-1)===-i)w.pop();else w.push(i);return w};
const sub=(w,f)=>cat(...w.map(x=>x>0?f(x):inv(f(-x))));
const same=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const X=new Map(Array.from({length:5},(_,i)=>[i,[i+1,-(i+6)]]));
const T=new Map(Array.from({length:5},(_,i)=>[i+1,[i+1]]));
const xx=i=>X.get(i),tx=i=>T.get(i);
// Exact forward/backward kernel recurrences from the old relators.
for(let i=0;i<=7;i++){
  T.set(i+6,cat(inv(xx(i+2)),inv(xx(i)),tx(i+1),xx(i+2)));
  X.set(i+5,cat(inv(xx(i+3)),inv(tx(i+1)),xx(i+3),tx(i+6)));
}
for(let i=0;i>=-7;i--){
  T.set(i,cat(xx(i+2),tx(i+5),inv(xx(i+4)),inv(xx(i+2))));
  X.set(i-1,cat(tx(i),xx(i+1),inv(tx(i+5)),inv(xx(i+1))));
}
const M=i=>cat(inv(tx(i-1)),inv(tx(i-4)),inv(xx(i-7)));
const wt={x:5,m:-7};
function read(word){
 let h=0,out=[];
 for(const a of word){
  out=cat(out,a==="x"?xx(h):M(h));h+=wt[a];
 }
 return [out,h];
}
// x and mu commute in the true old torus, so use balanced representatives.
const [m,h0]=read("xmxmxxmxmxxm"),[K,h1]=read("xmxmx");
if(h0!==0||h1!==1)throw Error("cusp");
const twists=[[-5,[10]],[-8,[1,2,3,4,5,6,7,9]],[-4,[9]],[-3,[8]]];
const edit=(w,a,S)=>sub(w,i=>S.includes(i)?[a,i,-a]:[i]);
const f=w=>twists.reduce((v,[a,S])=>edit(v,a,S),w);
const fi=w=>[...twists].reverse().reduce((v,[a,S])=>edit(v,-a,S),w);
const c=[-3,-8,3,1,-6],D=[-4,-1,-7,-9,-5,-2,-10,-3,-6,-8];
if(!same(f(m),cat(c,D,inv(c))))throw Error("old boundary");
const g=w=>cat(inv(c),f(w),c),gi=w=>fi(cat(c,w,inv(c)));
const shift=i=>i<=5?tx(i+1):cat(xx(i-3),tx(i+1),inv(xx(i-3)));
const pos=new Map(D.map((x,i)=>[-x,i+1]));
const asQ=w=>w.map(x=>-Math.sign(x)*pos.get(Math.abs(x)));
const native=D.map(x=>asQ(g(cat(K,sub(gi([x]),shift),inv(K)))));
const word=[1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,9,8,
            1,2,3,4,5,6,7,9,8,7,4,5,-4,9,-3];
const tuple=Array.from({length:10},(_,i)=>[i+1]);
for(const k of word){
 const i=Math.abs(k)-1,a=tuple[i],b=tuple[i+1];
 if(k>0){tuple[i]=cat(a,b,inv(a));tuple[i+1]=a;}
 else{tuple[i]=b;tuple[i+1]=cat(inv(b),a,b);}
}
const q=Array.from({length:10},(_,i)=>i+1);
if(!same(tuple,native)||!same(cat(...native),q))throw Error("Artin match");
console.log(tuple.map(w=>w[(w.length-1)/2])); // [5,6,10,7,9,8,2,1,3,4]
~~~

Artin faithfulness identifies the actual marked braid in this marking, not only the ambient fundamental group. Finally the old physical torus equality \(\alpha_k=\alpha_0m^k\) changes the actual stable action by conjugation by \(D^k\) in the new basis (the two old sections commute with \(m\)). In the stated Artin convention this is the central full twist \(\Delta^{2k}\). The puncture and outer rim registers were retained before computing it, so the twist belongs to the same genuine axis as the [sphere-core construction](poincare-r03-the-actual-sphere-filling-core-knots-form-one-ten-braid-twist-family-and-are-eventually-fibered.md).
