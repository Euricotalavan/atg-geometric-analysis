# The actual winding-nine two-binding row has a primitive order-eight arc orbit

Use the supplied original primitive hyperbolic cuff chart at winding \(q=9\), simple connectivity and original distance at least three. In the [exact prism torsion roster](poincare-r03-the-actual-winding-nine-cuff-has-two-prism-torsion-rows-and-winding-ten-none.md), take the \(p=7,G=13\) row, so its actual two families have sizes \(5,13\). In the genuine two-binding genus-two page of the [balanced marked product theorem](poincare-r03-the-actual-joined-klein-fibre-banks-are-balanced-and-give-a-marked-tunnel-book.md), write \(\Phi\) for the ordinary capped page **homology** return. The capped difference \(\xi\) of the actual page tunnel and its image has four consecutive translates forming an **integral basis**, and \(\Phi^4=-I\). The actual binding linking magnitude is two. These are precise restrictions on the old marked curves and the true homology map, not a claim that the return mapping class has finite order or that this row is excluded.

## 1. The unique pencil and the signed rank-four return

The balance equation and \(G-q=4\) give \(u=v=2\). Compute the actual [integral pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md) on the marked fibres, with \(P\) monic of degree ten and \(H(0)=0,\deg H\le9\), from the coherent list \((2,3,4,5,7,8,12,13)\) of this exact torsion row. Comparing coefficients gives
\[
 \begin{split}
 P(t)&=1+t+t^2-t^3+t^5-t^7+t^8+t^9+t^{10},\\
 H(t)&=-t-t^9 .
 \end{split}
\]
For completeness, the exact replay checks full column rank twenty modulo two (hence independence over \(\mathbb Q\)) and multiplies this proposed ordered pair back over the integers:
~~~javascript
const S=n=>Array.from({length:n},(_,i)=>(-1)**i);
const L=n=>Array.from({length:n-1},(_,i)=>i?(-1)**(i-1):0);
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0));
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const a=mul(S(5),S(13)),b=add(mul(L(5),S(13)),mul(L(13),S(5)));
const t=Array(27).fill(0),E=[2,3,4,5,7,8,12,13];
t[13]=1;E.forEach((v,j)=>t[13-v]=t[13+v]=(-1)**(7-j));
const P=[1,1,1,-1,0,1,0,-1,1,1,1],H=[0,-1,0,0,0,0,0,0,0,-1];
const v=add(mul(P,a),mul(H,b));
if(v.length!==27||!v.every((x,j)=>x===t[j]))throw Error("integer substitution");
let M=t.map((_,i)=>[
 ...Array.from({length:11},(_,j)=>a[i-j]??0),
 ...Array.from({length:9},(_,j)=>b[i-j-1]??0)].map(x=>x&1));
let k=0;
for(let j=0;j<20;j++){let u=M.findIndex((v,i)=>i>=k&&v[j]);
 if(u<0)continue;[M[k],M[u]]=[M[u],M[k]];
 for(let i=0;i<M.length;i++)if(i!==k&&M[i][j])M[i]=M[i].map((x,l)=>x^M[k][l]);
 k++;
}
if(k!==20)throw Error("pencil not unique");
console.log("exact rank 20 and exact winding-nine two-binding pencil");
~~~

The [actual two-binding block identities](poincare-r03-the-actual-two-binding-klein-book-linking-is-its-capped-return-determinant.md), §§1–2, have signed \(H=-e t E_0(t)\) and \(E_0(t)=\det(t^2I-C)\), with \(C=B_0A_0\) the real rank-four capped return block. The unique pencil gives \(e=1,\ E_0=1+t^8\). Thus \(\det(sI-C)=s^4+1\) and \(C^4=-I\). In the same block the coefficient at degree nine in \(P\) is \(-h\), so \(h=-1\). The actual odd correction to \(P=(t^2-ht+1)E_0+ e t\,\omega(C\operatorname{adj}(t^2I-C)w,w)\) is consequently \(-t^3+t^5-t^7\). Since \(\operatorname{adj}(sI-C)=s^3 I+s^2 C+sC^2+C^3\) and \(C^4w=-w\), coefficient comparison gives the signed equalities
\[
          \omega(Cw,w)=-1,\qquad \omega(C^2w,w)=+1,\qquad
          \omega(C^3w,w)=-1.
\]
No independent selection of the vector \(w\) is made.

## 2. The actual tunnel vector is a cyclic integral generator

Keep the two physical arcs in the actual relative product from the balanced-bank theorem. After choosing their common cap endpoints, orient both to meet the actual boundary radical \(R\) with sign plus. Each arc misses its own true mixed-region lid. On capping the two real page rims, the signed comparison of the two genuine inclusions \(A_0x,\ B_0^{-1}x+e\omega(x,w)R\) therefore gives
\[
                   \omega(B_0^{-1}x,\xi)=-e\omega(x,w).
\]
This is the same relative boundary-strip pairing as the [actual first-gap comparison, §3](poincare-r03-the-actual-first-klein-fibre-genus-gap-is-excluded-at-every-winding.md): the arcs are tested with genuine lid classes before capping, which differ by the displayed multiple of the actual boundary line. It does not assume a geometric period for either arc. Since \(B_0\) is symplectic and \(e=1\), one has \(B_0\xi=-w\). Up to reversing the time coordinate, the same \(B_0\) conjugates the actual capped return to \(C\). In the ordered real orbit \(w,Cw,C^2w,C^3w\), symplectic invariance and the three signed moments give upper-skew entries \(1,-1,1,1,-1,1\). Its Pfaffian is \(1\cdot1-(-1)(-1)+1\cdot1=1\), so its index in the actual unimodular rank-four lattice is one. Thus the four indicated *genuine capped tunnel-difference homology classes* are an integral basis; reversing time preserves the assertion and reverses the choice of signs in the offset pairing. The real return has order eight on this lattice and is the companion of \(s^4+1\) in the chosen orbit order. Finally the same actual binding calculation gives \(|\ell|=\det(I-C)=2\). This retains the two actual primitive binding slopes from the book; neither periodic geometry nor a closed-filling classification has been substituted for the explicit remaining marked row.
