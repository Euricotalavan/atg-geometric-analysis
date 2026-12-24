# An actual dihedral opposite quotient has an exact order-five alternating screen

Use the [marked order-five four-sector quotient](poincare-r03-a-noncyclic-opposite-cap-leaves-only-the-actual-order-five-primitive-lens-bank.md)
\[
 G_0=(C_5*B)/\langle\!\langle x b x^2d\rangle\!\rangle .
\]
Supply an epimorphism of the **actual** opposite auxiliary group \(B\) onto \(D_{2k}=C_k\rtimes C_2\), of order \(2k\), with genuinely nonabelian \(D_{2k}\). As in the actual four-sector homology hypotheses, \(B_{\mathrm{ab}}\) is cyclic, the ordered sector images generate the supplied quotient, and the image of \(b+d\) generates its abelianization. Then \(k\) is odd. The particular further alternating quotient
\[
       (C_5*D_{2k})/\langle\!\langle x\bar b x^2\bar d\rangle\!\rangle
\]
is \(A_5\) if \(5\mid k\), and is trivial if \(5\nmid k\). The first case excludes original simple connectivity. The second says only that this particular dihedral quotient yields no obstruction; it implies nothing about original simple connectivity.

## 1. Keep the real sector orientations through the presentation

For even \(k\), \(D_{2k,\mathrm{ab}}\cong C_2^2\), not a quotient of the actual cyclic \(B_{\mathrm{ab}}\). For odd \(k\) the abelianization is the reflection parity. Exactly one ordered sector image is a reflection, because their sum maps to its nonzero generator; the other is then a rotation of full order \(k\), because the two sector images generate \(D_{2k}\). If the reflection is first, reverse the entire directed word and start cyclically at its last \(x^{-1}\): the resulting word is \(x^{-1}\bar d^{-1}x^{-2}\bar b^{-1}\). Thus with \(x\) replaced by its inverse if needed, the exact same marked relator has a rotation \(b\) in the first position and a reflection \(d\) in the second. No independent sign change of either sector is used.

Write \(s=x^3\) so \(x=s^2,\ x^2=s^{-1}\), and put \(r=bs\). The directed word is now \(s^2 r s^{-2}d\); eliminating \(d\) makes its relation \(d^2=1\) equivalent to \(r^2=1\), and then \(d=s^2rs^{-2}\). The relation \((bd)^2=1\) becomes \((rsrs^{-2})^2=1\), equivalently \((srs^{-2}r)^2=1\) by cyclic conjugation. Consequently the exact further quotient is
\[
F_0/\langle\!\langle(rs^{-1})^k\rangle\!\rangle,\qquad
F_0=\langle s,r\mid s^5,\ r^2,\ (srs^{-2}r)^2\rangle .
\]

## 2. A split order-120 intermediate group, with a finite upper certificate

On the letters \(0,1,2,3,4\), send \(s\) to \(((01234),0)\), and \(r\) to \(((13)(24),1)\) in \(A_5\times C_2\) (rightmost permutation first; second factor additive). The first coordinate of \(srs^{-2}r\) is \((02)(14)\), and its second is zero, so these images satisfy the three relations. The projective projections generate \(A_5\): their subgroup order is divisible by \(10\); orders \(20,30\) would yield nontrivial degree-three or degree-two actions of the simple group \(A_5\); and order \(10\) would make the unique \(C_5\) Sylow subgroup normal, whereas \((13)(24)\) does not normalize \(\langle(01234)\rangle\). Concretely its conjugate of the generator sends \(0\) to \(3\) and \(1\) to \(2\), not the images under a single power of \((01234)\). The first coordinate of \(rs^{-1}\) is the five-cycle \((02341)\), and its second coordinate is one. Its fifth power therefore also supplies the nonzero central factor. This gives an epimorphism of \(F_0\) onto \(A_5\times C_2\).

For the converse use the following [Todd–Coxeter](https://doi.org/10.1017/S0013091500008221) deduction certificate for the right cosets of \(H=\langle r\rangle\) in the **presented** \(F_0\). A table state represents a true coset, not necessarily distinct from the other states; state zero is \(H\). A definition adds one state representing the actual adjacent coset. Every one-gap relator scan forces its new table transition: the known prefix and the backwards known suffix have to be joined by the missing letter because the full relator is the identity. Reverse transitions are equally valid since the \(r\)-letter is its own inverse. Thus all asserted transitions represent actual right-coset identities, whether or not the true cosets preassigned to states were distinct. No speculative identifications are used. The program closes with sixty states and no conflicts; since the table is then closed under the generators and their inverses, every actual coset is represented by one of them. This proves \([F_0:H]\le60\), not merely the existence of a permutation representation. Together with \(r^2=1\) and the epimorphism it proves \(F_0\cong A_5\times C_2\).

```js
function enumerate() {
const I=[1,0,2], R=[[0,0,0,0,0],[0,2,1,1,2,0,2,1,1,2]];
const T=[[-1,-1,-1]];
const bd=(p,a,q)=>{if(T[p][a]>=0&&T[p][a]!==q || T[q][I[a]]>=0&&T[q][I[a]]!==p) throw Error(`conflict ${[p,a,q]}`); const add=T[p][a]<0; T[p][a]=q;T[q][I[a]]=p; return add;};
bd(0,2,0);
function scan(i,w){
 let u=i,v=i,p=0,q=w.length; 
 while(p<q&&T[u][w[p]]>=0) u=T[u][w[p++]];
 if(p===q){if(u!==v) throw Error('closed relator conflict');return false;}
 while(p<q&&T[v][I[w[q-1]]]>=0) v=T[v][I[w[--q]]];
 if(p===q){if(u!==v) throw Error('relator join conflict');return false;}
 return q===p+1 ? bd(u,w[p],v) : false;
}
while(true){
 let more=true;
 while(more){more=false; for(let v=0;v<T.length;v++)for(const w of R) if(scan(v,w))more=true;}
 let i=T.findIndex(row=>row.includes(-1));
 if(i<0)break;
 let a=T[i].indexOf(-1),j=T.length;
 if(j>=60) throw Error('needs another coset');
 T.push([-1,-1,-1]); bd(i,a,j);
}
if(T.length!==60) throw Error('wrong count');
return T;
}
console.log(enumerate().length); // 60
```

Since \(k\) is odd, if \(5\mid k\) the last relator \(b^k=(rs^{-1})^k\) kills precisely the central \(C_2\). If \(5\nmid k\), its square is a nontrivial element of the simple \(A_5\) factor, normally generating that factor; \(b^k\) itself then kills the remaining central \(C_2\). This proves both asserted rows for the further quotient with the genuine ordered sector word.
