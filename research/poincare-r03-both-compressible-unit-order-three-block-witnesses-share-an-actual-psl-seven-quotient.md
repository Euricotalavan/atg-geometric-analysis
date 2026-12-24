# Both compressible unit order-three block witnesses share an actual PSL(2,7) quotient

For the two explicit **compressible-interface** unit-charge native \(P(3,2)\) caps in the [four-block realization](poincare-r03-each-surviving-native-order-three-binary-block-has-a-real-unit-charge-cap-witness.md), one single marked parent homomorphism to \(\operatorname{PSL}_2(\mathbb F_7)\) factors across **both** sets of real cap meridians. Its image has order 168, so both actual closed groups are infinite. This gives a direct certificate independent of the known finite Poincaré two-unit rim classification.

## 1. The same image on two different actual caps

Use the same actual parent generators \(x,y,s_0\), native action \(r\) and full actual wreath-product boundary register as in the [two injected PSL(2,11) witnesses, §1](poincare-r03-both-injected-unit-order-three-block-witnesses-have-an-actual-psl-eleven-quotient.md#1-use-both-true-cap-meridians-without-requiring-equivariance-of-the-new-image). In particular, for a parent map \(g\), the pair \((g,g\circ r)\) with odd branch generator swapping the factors evaluates **both actual cap disk relations** by one true even \(f(l)\)-word. We use the same determinant-one matrices over \(\mathbb F_7\) for both literal cap words \(\mathtt{2772233663322772}\) and \(\mathtt{76722323}\):
\[
        X=\begin{pmatrix}0&1\\6&3\end{pmatrix},\qquad
        Y=\begin{pmatrix}1&0\\3&1\end{pmatrix},\qquad
        S_0=\begin{pmatrix}1&5\\1&6\end{pmatrix}.
\]
The projective matrices satisfy the actual stable relation \(s_0xs_0^{-1}=yxyxy\). For both words the two literal \(f(l)\) component matrices are \(+I\), with even parity. Thus the same marked epimorphism on the true parent factors through each actual original; exhaustive right multiplication gives the entire 168-element \(\operatorname{PSL}_2(\mathbb F_7)\).

## 2. Scope of the independent witnesses

The actual daughters are integral homology spheres by the true integral cap lattice. Their original groups cannot be finite by the [finite IHS group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md), since a finite original there has order at most 120. Together with the separate PSL(2,11) witnesses this ensures **all four specific marked caps** in the four-block realization have infinite original group, including both interface-injected examples. It makes no claim on the finiteness of arbitrary actual caps with a surviving boundary restriction block.

Below is the standalone finite replay for the two true cap words.

~~~js
const p=7, md=x=>(x%p+p)%p;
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
 ["2772233663322772",[0,1,6,3],[1,0,3,1],[1,5,1,6]],
 ["76722323",[0,1,6,3],[1,0,3,1],[1,5,1,6]]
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
 check(q.length===168);
 console.log({path,lifts:[x0,x1],parity:h,image:q.length});
}
~~~
