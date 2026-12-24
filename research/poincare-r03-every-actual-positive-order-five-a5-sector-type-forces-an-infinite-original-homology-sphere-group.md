# Seventeen actual order-five A5 sector types force infinite original homology-sphere groups

Keep the actual order-five two-slope quotient and a prescribed epimorphism from the opposite bank \(B\) onto \(A_5\). Assume the original output \(Y\) is an integral homology sphere, not assumed simply connected. Among the [19 exact ordered \(A_5\) pair types](poincare-r03-the-actual-order-five-alternating-quotient-has-an-exact-seventeen-of-nineteen-a5-screen.md), all 17 nontrivial cases force the actual original group \(\pi_1Y\) to be infinite. The two trivial-quotient types still give no conclusion about the original group.

## 1. Faithful old \(A_5\) and a strictly larger finite witness

By the [finite integral-homology-sphere group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md), if \(\pi_1Y\) is finite it is trivial or isomorphic to \(\mathrm{SL}_2(\mathbb F_5)\). Neither group has a quotient containing an \(A_5\) subgroup **properly**. Indeed an order greater than 60 and dividing 120, already divisible by 60, would equal 120. The quotient would then be the whole \(\mathrm{SL}_2(\mathbb F_5)\) itself, which has just one involution (\(-I\), by diagonalizability in odd characteristic and determinant one). It cannot contain \(A_5\), which has more than one involution. This use is only a finite group obstruction on the actual original IHS.

Of the 17 positive types in the exact alternating quotient screen, the supplied matrix or permutation witness preserves an actual faithful copy of the old \(A_5\) and sends \(x\) to order five. If no element \(x\) of order five in the **old** \(A_5\) obeys \(xb_0x^2d_0=1\), then the witness necessarily generates a group properly containing that genuine old factor. Among all 19 prescribed generating pairs, direct enumeration gives an old \(A_5\) element satisfying the word in exactly the following five cases, with the sole such element in each row:
\[
\begin{array}{ccc}
b_0&d_0&x\\
01342&12403&14302\\
01342&23401&42013\\
12340&01423&12403\\
12340&04132&43021\\
12340&20413&14023.
\end{array}
\]
All five are positive, so the other twelve positive types already force an infinite original group.

## 2. Five explicit larger witnesses with the same actual old ordered pairs

Keep the original five-symbol permutation action of the indicated old \(A_5\). In the first two rows below take two disjoint copies of that exact action, on \(0,\ldots,4\) and \(5,\ldots,9\), with the second copy relabeled by adding five. In the last row take the original action on \(0,\ldots,4\) and three additional fixed symbols \(5,6,7\). In the indicated actions assign the following image lists to the cyclic generator:
\[
\begin{array}{ccc}
 b_0&d_0&x\\
01342&23401&4206897513\\
12340&04132&9302648571\\
12340&20413&43205167 .
\end{array}
\]
These are even permutations of order five, and rightmost-first multiplication gives the same directed \(x b_0 x^2 d_0=1\). In each case \(x\) moves a symbol between distinct true old \(A_5\) orbits. Therefore its image is not in the old \(A_5\), and each case gives a strictly larger finite quotient of the original group. This is independent of the fact an **alternative** witness exists inside \(A_5\). For the remaining two rows use instead the actual action of the old \(A_5\) by conjugation on its six Sylow-five subgroups. The six addresses, identified by the least image list of a nonidentity generator of that subgroup, in the order used here, are
\[
                    (12340,14302,13420,14023,12403,13042).
\]
Take two copies of this exact action, adding six on the second copy. For \((01342,12403)\) assign \(x\) the image list \((2,1,5,6,9,4,8,7,11,0,3,10)\). For \((12340,01423)\) use \((3,6,7,5,4,2,9,0,1,11,10,8)\). The six-point action is faithful: its kernel is normal in simple \(A_5\) and the actual conjugation action is nontrivial because there are six nonnormal Sylow subgroups. The two displayed \(x\)'s are of exact order five, satisfy the actual directed word, and move an address from the first old orbit to the second. This completes all five larger witnesses.

Exact enumeration and direct witness replay (using the fixed 19 representatives already certified in the projective screen):

```js
const pairs=[
  ['01342','12034'],['01342','12340'],['01342','12403'],['01342','23014'],
  ['01342','23140'],['01342','23401'],['02143','12340'],['02143','13204'],
  ['02143','13420'],['12340','01342'],['12340','01423'],['12340','02143'],
  ['12340','02431'],['12340','03412'],['12340','04132'],['12340','12403'],
  ['12340','13042'],['12340','14023'],['12340','20413']
];
const key=p=>p.join(''), arr=s=>Array.from(s,Number);
const I=n=>Array.from({length:n},(_,j)=>j), m=(u,v)=>v.map(i=>u[i]);
const pw=(u,n)=>n ? m(u,pw(u,n-1)) : I(u.length);
const even=q=>q.reduce((n,x,i)=>n+q.slice(i+1).filter(y=>y<x).length,0)%2===0;
function perms(p,R){if(!R.length)return [p];return R.flatMap((x,j)=>perms([...p,x],R.filter((_,i)=>i!==j)));}
const C5=perms([],I(5)).filter(x=>even(x)&&key(x)!==key(I(5))&&key(pw(x,5))===key(I(5)));
const eq=(a,b)=>key(a)===key(b);
function rel(x,b,d){return eq(m(m(m(x,b),m(x,x)),d),I(x.length));}
const inside=pairs.flatMap(([b,d])=>C5.filter(x=>rel(x,arr(b),arr(d))).map(x=>[b,d,key(x)].join(':')));
const expect=['01342:12403:14302','01342:23401:42013','12340:01423:12403',
              '12340:04132:43021','12340:20413:14023'];
if(C5.length!==24||String(inside)!==String(expect))throw Error('old A5 roster');
for(const [b,d,s,dup] of [['01342','23401','4206897513',true],['12340','04132','9302648571',true],
                           ['12340','20413','43205167',false]]){
  const lift=u=>dup?[...arr(u),...arr(u).map(i=>i+5)]:[...arr(u),5,6,7],x=arr(s);
  if(new Set(x).size!==x.length || Math.max(...x)!==x.length-1 ||
     !even(x)||eq(x,I(x.length))||!eq(pw(x,5),I(x.length))||
     !rel(x,lift(b),lift(d))||!x.slice(0,5).some(i=>i>=5))throw Error('larger finite witness');
}
const six=['12340','14302','13420','14023','12403','13042'];
const inv=u=>I(u.length).map(i=>u.indexOf(i));
const syl=(u,i)=>[1,2,3,4].map(k=>key(m(m(u,pw(arr(six[i]),k)),inv(u)))).sort()[0];
const sixAct=u=>six.map((_,j)=>six.indexOf(syl(arr(u),j)));
const dbl6=u=>{const w=sixAct(u);return [...w,...w.map(i=>i+6)];};
for(const [b,d,x] of [['01342','12403',[2,1,5,6,9,4,8,7,11,0,3,10]],
                       ['12340','01423',[3,6,7,5,4,2,9,0,1,11,10,8]]]){
  if(new Set(x).size!==12 || Math.max(...x)!==11 ||
     !even(x)||eq(x,I(12))||!eq(pw(x,5),I(12))||
     !rel(x,dbl6(b),dbl6(d))||!x.slice(0,6).some(i=>i>=6))throw Error('Sylow finite witness');
}
```
