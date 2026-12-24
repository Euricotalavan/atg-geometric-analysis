# The actual flat order-five parent has an exact five-row \(A_5\) screen and no finite hyperbolic-inner daughter

Use the [exact marked two-peripheral presentation](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md) of the actual flat-reference \(V\), in its signed coordinates \(\alpha=u\mu+v\sigma\), \(\lambda=a\ell+b\eta\). For every integral homology-sphere double filling, the existence and exact count of epimorphisms onto \(A_5\) are determined by the five simultaneous congruence rows below. In particular, the actual hyperbolic inner branch has no finite original group: three of its four formerly remaining nontrivial-finite candidates have no \(A_5\) quotient, and the fourth has an explicit projective image containing order seven. The algebraic screen itself does not infer simple connectivity from absence of such a quotient.

## 1. Exhaust the two actual peripheral kernels in \(A_5\)

In the literal presentation write
\[
 w=yt,\quad \bar w=y^{-2}t\mu xy,\quad
 E=wxw^{-1},\quad L=Ey^{-1}xy,\quad N=Ex^{-1}w^{-1}.
\]
The actual outer and inner slopes give \(\mu^u x^v\) and \(L^aN^b\). For each \(x,y,t\) in the group of even permutations of five letters, first retain exactly those satisfying \(txt^{-1}=yxy^3xy\). The first actual co-core eliminates \(\mu\) exactly as \((wy^{-2}t)^{-1}y^{-1}x^{-1}\). Check \([x,\mu]=1\), calculate the generated subgroup, and retain the \(2,640\) epimorphisms onto \(A_5\). In this enumeration the two peripheral images are both cyclic for every epimorphism. For a cyclic image choose any generator; changing it multiplies the pair of exponent coefficients by a common unit modulo its order. The table encodes its kernel by the lexicographically smallest such coefficient pair. An outer row \((m;r,s)\) imposes \(ru+sv\equiv0\bmod m\); an inner row \((j;z,w)\) imposes \(za+wb\equiv0\bmod j\). The exact count of epimorphisms with each simultaneous pair is:
\[
\begin{array}{c|c|r|c}
(m;r,s)&(j;z,w)&\#&\text{modular obstruction to IHS, if any}\\\hline
(5;1,0)&(5;0,1)&360&5\\
(5;1,0)&(3;0,1)&240&5\\
(3;1,0)&(3;0,1)&240&3\\
(2;1,0)&(5;0,1)&120&5\\
(2;1,0)&(2;0,1)&120&2\\
(3;1,0)&(2;0,1)&120&2\\
(3;1,2)&(3;0,1)&120&\\
(3;1,2)&(5;0,1)&240&5\\
(2;1,1)&(5;0,1)&120&2,5\\
(5;1,4)&(2;0,1)&120&2\\
(5;1,4)&(5;0,1)&240&5\\
(5;1,4)&(3;0,1)&240&\\
(5;1,1)&(3;1,1)&120&\\
(5;0,1)&(3;1,1)&120&\\
(5;1,4)&(5;1,4)&120&
\end{array}
\]
In the last column, the indicated prime divides \(5bv-7bu-20au\) identically for that pair of kernel congruences. For example modulo five the determinant is \(-2bu\), modulo two it is \(b(u+v)\), and in the third table row \(3\mid u,b\). This proves the promised *five-row* screen on IHS slopes; the sum of the counts of the satisfied rows is the exact epimorphism count. The calculation uses determinant one up to sign only to discard rows, not to declare arbitrary residue classes physically fillable.

Here is a direct replay with no external permutation library. Its subgroup order census is \(1:1,\ 2:45,\ 3:80,\ 4:30,\ 5:144,\ 6:180,\ 10:240,\ 12:120,\ 60:2640\); the cyclic peripheral rows are the table above.

```js
function evenPermutations(xs) {
  const rec=s=>s.length ? s.flatMap((x,i)=>rec(s.filter((_,j)=>j!==i)).map(p=>[x,...p])) : [[]];
  return rec(xs).filter(p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>x>y).length,0)%2===0);
}
const G=evenPermutations([0,1,2,3,4]);
const I=new Map(G.map((p,i)=>[p.join(""),i]));
const m=G.map(a=>G.map(b=>I.get(b.map(i=>a[i]).join(""))));
const inv=m.map(a=>a.indexOf(0));
const M=(...ps)=>ps.reduce((a,b)=>m[a][b],0);
const p=(a,n)=>n<0?p(inv[a],-n):M(...Array(n).fill(a));
const o=a=>{let i=1;while(p(a,i)!==0)i++;return i;};

function subgroup(gens) {
 const S=new Set([0]), queue=[0]; 
 for(let i=0;i<queue.length;i++)for(const g of gens){let w=M(queue[i],g);if(!S.has(w)){S.add(w);queue.push(w);}}
 return queue.sort((a,b)=>a-b);
}
function cyc(a,b) {
 const K=subgroup([a,b]), n=K.length, g=K.find(z=>o(z)===n);
 if(g===undefined)return [n,-1,-1];
 let aa=-1,bb=-1;for(let i=0;i<n;i++){if(p(g,i)===a)aa=i;if(p(g,i)===b)bb=i;}
 let ans=[aa,bb];for(let j=0;j<n;j++)if(o(p(g,j))===n){let u=aa*j%n,v=bb*j%n;if(u<ans[0]||(u===ans[0]&&v<ans[1]))ans=[u,v];}
 return [n,...ans];
}
let cnt={},rows={};
for(let x=0;x<60;x++)for(let y=0;y<60;y++){
 const B=M(y,x,p(y,3),x,y);
 for(let t=0;t<60;t++){
  if(M(t,x,inv[t])!==B)continue;
  const w=M(y,t), mu=M(inv[M(w,p(y,-2),t)],inv[y],inv[x]);
  if(M(mu,x)!==M(x,mu))continue;
  const E=M(w,x,inv[w]),L=M(E,inv[y],x,y),N=M(E,inv[x],inv[w]);
  if(M(L,N)!==M(N,L))throw "inner not commute!";
  const K=subgroup([x,y,t,mu]).length; cnt[K]=(cnt[K]||0)+1;
  if(K===60){
   const key=cyc(mu,x).join()+"|"+cyc(L,N).join();
   rows[key]=(rows[key]||0)+1;
  }
 }
}
console.log({cnt,rows});

```

By [Kervaire 1969, Theorem 2, printed pp. 67–68, physical PDF pp. 2–3](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kervsmoo.pdf#page=2), a nontrivial finite fundamental group of an integral homology 3-sphere is the binary icosahedral group \(2I\), of order \(120\). This is the pre-geometrization homotopy-sphere action classification via Milnor's and Suzuki's group lists. It does not assert that an unknown simply connected output is standard or require recognition of an unknown branch knot. Such a group has exactly \(120\) epimorphisms onto \(A_5\): the central order-two kernel is forced, and \(\operatorname{Aut}(A_5)=S_5\) (conjugations by \(S_5\) realize all automorphisms, as any automorphism acts faithfully on the five Klein-four Sylow subgroups). Thus an epimorphism count other than \(120\) excludes \(2I\). This stronger numeric guard also excludes, for example, the entire fourth-from-last row of the complete table, of frequency \(240\), whenever it is satisfied.

## 2. The real residual projective witness has order seven

The [actual hyperbolic-inner finite roster](poincare-r03-the-actual-flat-order-five-hyperbolic-inner-branch-has-at-most-four-finite-filling-pairs.md) leaves the four possible pairs
\[
                  (u,v)=(2,8a+3),\qquad (a,b)=(a,1),\qquad
                       a\in\{-2,-1,1,2\}.
\]
We use its fixed outer sign \(\kappa=+1\) as in the marked presentation. Here the first two retained rows are impossible since \(b=1\); the third would require \(a\equiv0\bmod5\), and the fifth would require both \(a\equiv3\bmod5\) and \(a\equiv1\bmod5\). The fourth retained row picks \(a=-1\) (its two conditions are \(a\equiv-1\bmod5\) and \(a\equiv-1\bmod3\)). Thus the only one of these pairs admitting the necessary \(A_5\) image is \((u,v,a,b)=(2,-5,-1,1)\).

For this precise actual filling use the following determinant-one matrices in \(\mathrm{SL}_2(\mathbb F_{13})\), read by rows and passed to \(\mathrm{PSL}_2\):
\[
 x=(0,1;12,3),\qquad y=(0,5;5,4),\qquad
 t=(9,10;10,4),\qquad \mu=(10,1;12,0).
\]
In these exact matrices \(txt^{-1}=yxy^3xy=(12,9;11,4)\), and
\[
 \begin{gathered}
 w=(11,7;7,1),\qquad \bar w=(1,6;6,11),\qquad w\bar w=I,\\
 [x,\mu]=I,\qquad E=(3,11;7,0),\qquad L=N=(2,9;5,10).
 \end{gathered}
\]
Furthermore \(\mu=x^6\), \(x^7=-I\), so \(\mu^2x^{-5}=-I\). Thus both true filling relations hold projectively, while \(x\) has projective order seven (it is not a scalar, and \(7\) is prime). The resulting image cannot be a quotient of \(2I\), whose order is \(120\), nor of the trivial group. This excludes the last genuine pair, without guessing any sphere recognition or the homeomorphism type of its output.

The associated simply connected statement over hyperbolic inner parents was already proved by the [actual SC confinement theorem](poincare-r03-simply-connected-fillings-of-the-actual-order-five-two-cusp-parent-must-use-an-exceptional-inner-slope.md). Together, all finite original groups are now excluded over the hyperbolic inner parents of this fixed outright chart. The exceptional inner parents are not classified by this argument, and none of these results asserts an analogous confinement for a different \(V\) or an arbitrary original splitting.
