# Both injected unit order-three block witnesses have an actual PSL(2,11) quotient

For the two explicit **interface-injected** unit-charge native \(P(3,2)\) caps in the [four-block realization](poincare-r03-each-surviving-native-order-three-binary-block-has-a-real-unit-charge-cap-witness.md), the actual originals each surject onto \(\operatorname{PSL}_2(\mathbb F_{11})\) of order 660. These are the order-six and order-ten binary examples labelled by the words \(\mathtt{277223364533227710}\) and \(\mathtt{0177223354}\), respectively, with injected interface in both banks. Thus **both these particular original groups are infinite**. Along with the two infinite compressible examples in that realization, all four surviving restriction blocks are realized by infinite originals. This does not rule out other finite caps in those same blocks.

## 1. Use both true cap meridians, without requiring equivariance of the new image

Keep the actual genuine parent coordinates \(x,y,s_0\) and native action \(r\) from [the marked odd parent](poincare-r03-the-actual-native-order-three-parent-has-an-exact-odd-binary-epimorphism-roster.md#1-the-actual-palindrome-and-the-actual-odd-crossing). In particular \(s_0xs_0^{-1}=yxyxy\), and \(r\) sends \(x,y,s_0\) to \(x^{-1},y^{-1},s_0x\). Let \(L=\operatorname{PSL}_2(\mathbb F_{11})\), and let \(g:\pi_1(P)\to L\) be a checked homomorphism on that true presentation. No actual symmetry of its single image triple is assumed. Instead use the homomorphism \(P\to L\times L\) with components \(g,g\circ r\). Extend it over the genuine odd-orbifold generator \(J\) by putting \(J=(1,1;1)\) in \((L\times L)\rtimes C_2\) with swap action. The split extension on the actual \(P\) follows from the genuine branch meridian of square one, whose action on the actual even group is the displayed \(r\). The even generators are
\[
       x=(X,X^{-1};0),\quad y=(Y,Y^{-1};0),\quad
       s_0=(S_0,S_0X;0).
\]
The literal marked quotient boundary tuple from the original construction is \(a=x,\ l=s_0^{-1}(xy)^{-1},\ c=yJ,\ d=c^{-1}a^{-1}l^{-1}al\). Evaluate each real \(f(l)\) using exactly the eight actual moves of the above cap construction. Vanishing in the wreath-product target here means both even components are the identity. Those are the images of the two genuine lifted meridians: the second lift is the \(J\)-conjugate of the first, and thus corresponds to the other component. Both are killed under \(g\) in this situation, so \(g\) factors across the real two cap handles and the last ball to the genuine original. Checking just one component would not suffice.

## 2. Explicit finite images

Use the following literal determinant-one matrices modulo 11, written row-major:
\[
\begin{array}{c|ccc}
 f & X & Y & S_0\\\hline
 \mathtt{277223364533227710} &(0,1,10,1)&(1,1,2,3)&(2,6,2,1)\\
 \mathtt{0177223354} &(0,1,10,1)&(1,2,3,7)&(3,1,5,2)
\end{array}
\]
Modulo simultaneous signs for each projective matrix, the actual two \(f(l)\) images are the identity pairs: the literal lifted matrix outputs are \((-I,I)\) and \((I,-I)\), respectively. The standalone replay checks the exact genuine parent relation, the two marked orbifold involutions and the two real meridian kills, then in each case exhausts a projective image of 660 by right multiplication with the three actual generators. This is the whole \(L\), whose order is \(11(11^2-1)/2=660\). A genuine integral homology sphere with finite fundamental group would have group order at most 120 by the [finite IHS group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md), not by any assumption of standard sphere recognition. Hence these two marked original groups are infinite.

~~~js
const p=11, md=x=>(x%p+p)%p;
const mult=([a,b,c,d],[e,f,g,h])=>[md(a*e+b*g),md(a*f+b*h),md(c*e+d*g),md(c*f+d*h)];
const iv=([a,b,c,d])=>[d,md(-b),md(-c),a], I=[1,0,0,1];
const str=g=>g.join(","), key=g=>[str(g),str(g.map(x=>md(-x)))].sort()[0];
const eq=(g,h)=>key(g)===key(h), check=x=>{if(!x)throw Error("replay");};
const wmul=([x,y,a],[u,v,b])=>[mult(x,a?v:u),mult(y,a?u:v),a^b];
const winv=([x,y,a])=>[iv(a?y:x),iv(a?x:y),a];
const one=[I,I,0], J=[I,I,1], pr=(...q)=>q.reduce(wmul,one);
function moves([a,l,c,d]){
 const f=wmul(a,c),g=winv(f);
 return [[a,wmul(a,l),c,d],[wmul(l,a),l,c,d],[a,l,pr(c,d,winv(c)),c],
 [a,wmul(l,g),c,pr(f,d,g)],[a,wmul(winv(a),l),c,d],[wmul(winv(l),a),l,c,d],
 [a,l,d,pr(winv(d),c,d)],[a,wmul(l,f),c,pr(g,d,f)]];
}
const rows=[
 ["277223364533227710",[0,1,10,1],[1,1,2,3],[2,6,2,1]],
 ["0177223354",[0,1,10,1],[1,2,3,7],[3,1,5,2]]
];
for(const [path,x,y,s] of rows){
 check([x,y,s].every(([a,b,c,d])=>md(a*d-b*c)===1));
 const muls=(...q)=>q.reduce(mult,I);
 check(eq(muls(s,x,iv(s)),muls(y,x,y,x,y)));
 const a=[x,iv(x),0],Y=[y,iv(y),0],S=[s,mult(s,x),0];
 const l=pr(winv(S),winv(wmul(a,Y))),c=wmul(Y,J),d=pr(winv(c),winv(a),winv(l),a,l);
 for(const q of [c,d]){
  const [u,v,h]=wmul(q,q);check(h===0&&eq(u,I)&&eq(v,I));
 }
 const [x0,x1,h]=[...path].reduce((a0,j)=>moves(a0)[+j],[a,l,c,d])[1];
 check(h===0&&eq(x0,I)&&eq(x1,I));
 const q=[I],seen=new Set([key(I)]);
 for(let j=0;j<q.length;j++)for(const a of [x,y,s]){
   const b=mult(q[j],a),k=key(b);if(!seen.has(k)){seen.add(k);q.push(b);}
 }
 check(q.length===660);
 console.log({path,lifts:[x0,x1],parity:h,image:q.length});
}
~~~
