# The actual restoring core normally generates the original in two full two-L-space modulus rows

Keep a supplied actual injected nonunit opposite-lid comparison, with actual integral homology sphere \(Y\), both actual sides L-spaces over \(\mathbb F_2\), and the same genuine positive restoration and marks. Let \(\rho\subset Y\) be the actual restoring core, and write \(p,N\) for the foot order and opposite charge. For \(\{p,N\}=\{3,23\}\) or \(\{5,17\}\), the genuine \(\rho\) **normally generates** \(\pi_1(Y)\). This is a statement about the entire abstract common two-slope quotient, not merely a class of its representations. The remaining necessary unordered row \(\{9,11\}\) is not decided by this proof. None of the rows is asserted to occur.

## 1. Actual canonical quotient in all three unordered rows

The [actual directed moduli](poincare-r03-the-two-actual-directed-covers-and-signed-charge-leave-only-three-two-l-space-modulus-pairs.md) give \((x,y,k)=(3,23,4),(5,17,3),(9,11,3)\), where \(x=\min(p,N)\), \(y=\max(p,N)\), the smaller actual pair is equivalent to \((2,-1)\), and the larger to \((k,-1)\). The [actual marked lens theorem](poincare-r03-the-actual-two-l-space-page-destabilizes-the-opposite-cap-to-a-marked-lens-space.md) gives a real lens opposite, so its full group is the cyclic \(C_N\). Start with the genuine [four-plate quotient](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md), not with an independently chosen lens model. Its genuine relator in the actual cyclic factors is
\[
                 A^q B^{1-s} A^{-1} B^s.
\]
Here the \(R\)-entry pair is \((q,-1)\), and the \(H\)-entry pair is \((1-s,s)\), in this cyclic order. These are precisely the pairs to which the actual directed moduli theorem applies. Each common unit multiplier on a pair is a true change of cyclic generator in its own factor; if the theorem interchanges the pair's two types, retain its entries in the induced reversed order instead of moving a syllable on its own.

By exchange of factor names when necessary, and cyclic permutation of the whole relator, arrange that the small cyclic factor occurs first and its displayed first exponent is \(2\). Indeed it has one exponent \(2\) and one exponent \(-1\) in its new generator and the factors alternate. For the large factor the two normalized orders now give the words
\[
            a^2b^ka^{-1}b^{-1},
            \qquad a^2b^{-1}a^{-1}b^k .
\]
They define isomorphic presentations: apply simultaneous generator inversion to the first word, invert the resulting whole relator, then cyclically rotate. Generator inversion preserves both cyclic order relations. Thus, as an abstract group with its two cyclic factor images specified up to the same allowed unit changes, the actual common quotient is
\[
     Q_{x,y,k}=\langle a,b\mid a^{x}=b^{y}=1,\ a^2b^ka^{-1}b^{-1}=1\rangle .
\]
These changes assert no homeomorphism between the actual ordered cap regions.

In the original meridian restoration, the other genuine slope \(\sigma\) meets \(\mu\) once. In that actual attached normal solid torus it is therefore the oriented core \(\rho\) up to reversal; using an exterior basepoint only adds conjugacy. Van Kampen yields the exact identification
\[
                 Q_{x,y,k}\cong
                 \pi_1(Y)/\langle\!\langle[\rho]\rangle\!\rangle .
\]
For \(x=3,y=23,k=4\) there is also a short direct check: the relator gives \(a b a=b^4\) because \(a^2=a^{-1}\), so \((ab)^2=b^5\). The latter power commutes with both \(ab\) and \(b\), and \(b^{23}=1\) implies that \(b\) itself is a power of \(b^5\). Thus \(b\) is central, \(a=b^{-3}\), and \(a^3=b^{23}=1\) force both generators to be trivial.

## 2. A finite exact identity-row certificate for both rows

The standalone integer replay below is an equational certificate. Labels \(0,1,2,3\) encode \(a,a^{-1},b,b^{-1}\), so toggling the low bit reverses a letter. Each row is assigned an element of the *presented group*, starting with row zero assigned \(1\). For each known edge \((u,j,v)\), maintain the identity \(u\cdot j=v\) between these assigned elements. When a fresh row is first linked by a letter, assign it the product of the source element and that letter; the reverse edge follows by cancellation. Coinciding entries with the same source and letter force equal destinations. Merging equal rows can thus require further equalities, all propagated through the queue.

At any row \(v\), a relator is a closed path because its word equals \(1\) in the presented group. Read known edges from each end. If their traversals meet with no gap, the two resulting rows are equal. If one letter remains, their endpoints force that transition. With more than one gap, introduce fresh rows for successive forward products until only the last forced transition remains. The two invariant checks do not require that intermediate distinct row labels represent distinct elements. Every merge is justified in the original group, not merely in a quotient or a candidate permutation action. In particular the final assertion that both generator edges from the identity row return to it is an upper certificate: it proves \(a=b=1\) in the presentation. The caps bound the replay only; they do not supply any termination claim for other presentations. The third row is deliberately not tested here.

```javascript
"use strict";
function check(x,y,k,limit){
 const word=[0,0,...Array(k).fill(2),1,3];
 const rel=[Array(x).fill(0),Array(y).fill(2),word];
 const par=[],table=[],todo=[];
 function make(){const n=par.length;if(n>=limit)throw Error("finite certificate bound exceeded");par.push(n);table.push([-1,-1,-1,-1]);return n}
 function f(a){if(a<0)return a;let r=a;while(par[r]!==r)r=par[r];while(a!==r){let b=par[a];par[a]=r;a=b}return r}
 function link(a,b){todo.push([a,b]);}
 function merge(){while(todo.length){let [a,b]=todo.pop();a=f(a);b=f(b);if(a===b)continue;if(a>b)[a,b]=[b,a];par[b]=a;for(let j=0;j<4;j++){let u=table[a][j],v=table[b][j];if(u<0)table[a][j]=v;else if(v>=0)link(u,v);}}}
 function get(a,j){return f(table[f(a)][j]);}
 function put(a,j,b){a=f(a);b=f(b);let c=get(a,j),d=get(b,j^1);if(c>=0)link(c,b);else table[a][j]=b;if(d>=0)link(d,a);else table[b][j^1]=a;merge();}
 function scan(v,w,defines){
  let a=f(v),b=a,h=0,t=w.length;
  while(h<t){let c=get(a,w[h]);if(c<0)break;a=c;++h}
  while(h<t){let c=get(b,w[t-1]^1);if(c<0)break;b=c;--t}
  if(h===t){link(a,b);merge();return;}
  while(h<t-1){if(!defines)return;let c=make();put(a,w[h],c);a=c;++h}
  put(a,w[h],b);
 }
 make();let head=0;
 for(;head<par.length;head++){
  if(f(head)!==head)continue;
  for(const w of rel)scan(head,w,true);
  for(let j=0;j<4;j++)if(get(head,j)<0)put(head,j,make());
 }
 const live=par.map((v,i)=>v===i?i:-1).filter(a=>a>=0);
 for(const a of live){for(let j=0;j<4;j++)if(get(get(a,j),j^1)!==a)throw Error("involution");for(const r of rel){let b=a;for(const j of r)b=get(b,j);if(a!==b)throw Error("relator");}}
 if(live.length!==1||live[0]!==0||[0,1,2,3].some(j=>get(0,j)!==0))throw Error("identity row not closed");
 return {x,y,k,defined:par.length,index:live.length};
}
const report=[check(3,23,4,300),check(5,17,3,19000)];
if(report[0].defined!==246||report[1].defined!==18740)throw Error("wrong frozen definition count");
return report;
```
