# An actual order-three rank-one opposite forces trivial common quotient

Keep the actual exceptional \(P(3,2)\) action-free, interface-injected, unit-charge cap with finite original \(Y\) and actual opposite \(X_H\) of rational reduced plus Floer rank one. Then the true common two-slope group \(Q\) is trivial. No torus-opposite hypothesis is used. This concludes nothing about finiteness in the remaining \(Q=1\) branch.

## 1. The same genuine quotients preserve the passages

Use the [actual rank-one register, §1](poincare-r03-an-actual-order-three-rank-one-opposite-has-only-two-cyclotomic-fibre-registers.md#1-the-genuine-cone-and-exceptional-two-line-laurent-transfer) and the [actual four-sector genus bound, §§1–2](poincare-r03-the-actual-four-sector-genus-bound-excludes-the-entire-order-three-torus-opposite-finite-branch.md). They show that the two true opposite passage elements \(b,d\) in \(B=\pi_1(X_H)\) are inverse-conjugate, because the actual restoring genus is three. The stronger later elimination of the rational second polynomial row is not needed here.

Suppose \(Q\ne1\). The actual original is the known Poincaré sphere, and the **same genuine** branch double cover has actual branch \(T(3,5)\) up to mirror in standard \(S^3\), as in the [common orbifold presentation, §2](poincare-r03-the-actual-order-three-common-orbifold-quotient-has-a-marked-meridian-interchange-without-odd-action.md#2-the-actual-semidirect-quotient-and-the-torus-branch-consequence). The odd meridian \(t\) based at the fixed point of the true capped sphere is a genuine branch meridian of that action; its image in the real projective triangle quotient \(A_5\) is a nontrivial involution. This branch quotient map descends to \(\widehat Q\): the extra filling quotient has even kernel, and that kernel on the known binary \(2I\) must be central. Indeed a normal subgroup of \(2I\) projecting onto the simple \(A_5\) has quotient of order at most two, which must be trivial by perfection. The actual projective quotient kills precisely the binary centre on the even \(2I\). Thus we obtain the same actual projective saddle used at the start of the [projective calculation, §1](poincare-r03-the-actual-order-three-projective-saddle-excludes-every-torus-opposite-when-its-common-quotient-is-nontrivial.md#1-the-same-physical-surgery-yields-both-the-projective-saddle-and-the-signed-trace), without its later torus hypothesis.

Use the same letters for the \(A_5\) images of the genuine marks. Since \(B\) is perfect and all proper subgroups of \(A_5\) are solvable, \(B\)'s image is either trivial or all of \(A_5\). The first option would make \(b,d\) trivial, then \(x^2=x^3=1\) in the true four-sector relation \(xbxd=1\), contrary to the even projective epimorphism. Hence \(b,d\) generate \(A_5\). If \(x=1\) that same relation makes them inverses, again impossible, so \(x\) has its actual exact order three. In the common orbifold presentation the true marks obey
\[
 txt=x^{-1},\qquad U=xt,\quad U^2=1,\qquad E=tb,\quad F=td,\qquad F=UEU.
\]
Both \(E,F\) are involutions and cannot project to the identity: if one did, both would, making \(b=d=t\). Thus this is the exact finite register, with no independently selected 5-cycle class. Inverse-conjugacy in \(B\) would imply inverse-conjugacy in this \(A_5\) image.

## 2. Exact finite conjugacy test

Conjugate \(t\) by an even permutation to \((0\,1)(2\,3)\), since all nontrivial \(A_5\) involutions are conjugate. Exhaust the four order-three choices of \(x\) inverted by this \(t\) (equivalently their support consists of the fixed point of \(t\) and either exchanged pair), all fifteen order-two \(E\), and define \(F,b,d\) by the displayed equations. The tiny exact replay below keeps just the forty rows where \(b,d\) generate \(A_5\), and checks actual conjugacy by all sixty even permutations, not merely equality of orders. The five order pairs are \((2,5),(3,5),(5,2),(5,3),(5,5)\), each eight times. In the equal-order pair the two elements are in opposite order-five conjugacy classes after inverting \(d\), so it is essential not to stop at the order test.

~~~js
const I=[0,1,2,3,4], T=[1,0,3,2,4];
const key=p=>p.join(""), mul=(p,q)=>q.map(i=>p[i]), inv=p=>p.map((_,i)=>p.indexOf(i));
function perms(a) {
  return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
}
const G=perms(I).filter(p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2===0);
function ord(p) { let n=1,q=p; while(key(q)!==key(I)){q=mul(q,p);++n;} return n; }
function subgroupSize(p,q) {
  const S=new Map([[key(I),I]]);
  for(const a of S.values()) for(const b of [p,q]) {
    const c=mul(a,b);
    S.set(key(c),c);
  }
  return S.size;
}
let xs=0, rows=0; const orderPairs=new Map();
for(const x of G) {
  if(ord(x)!==3||key(mul(T,mul(x,T)))!==key(inv(x))) continue;
  ++xs;
  const U=mul(x,T);
  if(ord(U)!==2) throw Error("U");
  for(const E of G) {
    if(ord(E)!==2) continue;
    const F=mul(U,mul(E,U)), b=mul(T,E), d=mul(T,F);
    if(subgroupSize(b,d)!==60) continue;
    ++rows;
    if(key(mul(x,mul(b,mul(x,d))))!==key(I)) throw Error("actual word");
    if(G.some(h=>key(mul(h,mul(b,inv(h))))===key(inv(d)))) throw Error("conjugacy");
    const tag=ord(b)+","+ord(d);
    orderPairs.set(tag,(orderPairs.get(tag)??0)+1);
  }
}
if(G.length!==60||G.filter(g=>ord(g)===2).length!==15||xs!==4||rows!==40)
  throw Error("roster");
if(orderPairs.size!==5||["2,5","3,5","5,2","5,3","5,5"].some(k=>orderPairs.get(k)!==8))
  throw Error("ordered classes");
~~~

This contradicts the actual inverse-conjugacy. Thus \(Q=1\) in the stated rank-one finite branch. In particular this proof does not infer that an arbitrary cap with such a trivial common quotient is finite, nor does it constrain opposite groups of higher reduced rank.
