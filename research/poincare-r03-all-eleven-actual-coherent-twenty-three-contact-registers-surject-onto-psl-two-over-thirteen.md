# All eleven actual coherent twenty-three-contact registers surject onto PSL(2,13)

In the [actual twenty-three-contact genus-three roster](poincare-r03-twenty-three-actual-genus-three-contacts-leave-only-the-coherent-two-trefoil-path.md), consider any of the eleven terminal coherent path configurations of the true complete disk diagram. Its original presentation has an exact epimorphism onto \(\operatorname{PSL}_2(\mathbb F_{13})\). In particular the original group is **infinite** in every one of these eleven cases, not merely non-\(\mathrm{SU}(2)\)-cyclic. This result is scoped to the specified actual coherent residuals. It imposes no finiteness conclusion on the separate disconnected fifty-register branch.

## 1. The true word registers and the field certificates

Cutting the real \(B\)-bank along its complete meridian system gives the actual generators \(x,y,z\). The three original attaching disks in the \(A\)-bank have exactly the real signed words of the audited physical rotation register. Thus they impose the literal three displayed relations, with uppercase letters representing inverses. Changing a cyclic start or direction of a relator only conjugates or inverts it, and the canonical label and orientation normalizations of the earlier theorem are actual changes of the basis markings. There is no quotient of one of the reconstructed cable or trefoil blocks in this computation; these are words of the original filled level itself.

For every named triple the replay gives three explicit determinant-one \(2\times2\) matrices modulo thirteen, in row-major order. Each actual relator evaluates to a scalar matrix \(\pm I\), so these matrices give a well-defined map of the original group to \(\operatorname{PSL}_2(\mathbb F_{13})\). At least one of the three generators has projective order seven. In fact ordinary right multiplication by the three marked images closes on **1092** elements in every row. There are \(13^2-1\) nonzero first columns in a determinant-one matrix and \(13\) permissible second columns for each, and quotienting by the two antipodal signs divides by two. This gives the same \(1092\) as the exact order of the target, proving surjectivity. No decision about absence of representations or a search cutoff is used to reach this positive certificate.

By the [finite group dichotomy for an actual integral homology three-sphere](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md), a finite original group would be trivial or binary icosahedral. Neither has this quotient; already the named element of order seven rules either out. This argument uses the abstract finite group statement, not recognition of an arbitrary homotopy sphere, and makes no claim for other original diagrams of larger total.

## 2. Exact explicit replay

The eleven word triples are exactly the eleven recorded coherent-path outcomes of the cited actual enumeration. The finite calculation here checks all of them, with no omitted target sign choice: a projective key picks the unique antipodal sign whose first nonzero entry lies in \(1,\ldots,6\). Breadth-first right multiplication counts the full generated subgroup because in a finite group the inverse of each generator is a positive power of it.

```js
const records=[[["XyxzYxZY","XZZXyyyz","YxxZYzz"],[[0,1,12,4],[1,6,3,6],[5,2,8,6]]],[["XyxYzxYZ","XZZXyyyz","YxzxZYz"],[[0,1,12,4],[1,6,3,6],[3,12,8,2]]],[["XYZxYzxy","XZZXzyyy","YZxxYzz"],[[0,1,12,4],[1,6,3,6],[3,10,10,12]]],[["XZYxzYxy","XZZXzyyy","YZxzxYz"],[[0,1,12,4],[1,6,3,6],[5,2,6,0]]],[["XyxYZxYz","XyyZZxzy","XyXzzYZ"],[[0,1,12,5],[1,2,1,3],[2,9,1,5]]],[["XyZxYzxY","XyZZxzyy","XyXzzYZ"],[[0,1,12,5],[1,2,1,3],[5,11,5,6]]],[["XYxzYxZy","XZXyzyZy","XyXzzYZ"],[[0,1,12,5],[1,6,4,12],[2,12,4,5]]],[["XyZxYzxY","XZXyZyzy","XZYzzXy"],[[0,1,12,5],[1,6,4,12],[3,1,11,4]]],[["XzYxZYxy","XyzxZZyy","XZYzzXy"],[[0,1,12,5],[1,2,1,3],[3,2,12,4]]],[["XYxzYxZy","XyyzxZZy","XZYzzXy"],[[0,1,12,5],[1,2,1,3],[5,10,1,10]]],[["XYxZyZxY","XyyyXzzz","XyzzyXz"],[[0,1,12,1],[1,5,1,6],[0,2,6,2]]]];

const mod=n=>(n%13+13)%13, I=[1,0,0,1];
const prod=([a,b,c,d],[e,f,g,h])=>[
 mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)];
const inv=([a,b,c,d])=>[d,mod(-b),mod(-c),a];
const det=([a,b,c,d])=>mod(a*d-b*c);
const key=A=>(A.find(x=>x!==0)>6?A.map(x=>mod(-x)):A).join(",");
const unit=key(I);
function ord(A){let P=I;for(let k=1;k<=1092;k++){P=prod(P,A);if(key(P)===unit)return k;}throw Error("order");}
function closure(G){
 const Q=[I],seen=new Set([unit]);
 for(let i=0;i<Q.length;i++)for(const a of G){const q=prod(Q[i],a),k=key(q);if(!seen.has(k)){seen.add(k);Q.push(q);}}
 return seen.size;
}
function ev(w,G){
 const M=[...G,...G.map(inv)];let P=I;
 for(const c of w)P=prod(P,M["xyzXYZ".indexOf(c)]);
 return key(P);
}
let top=0;
for(const [words,G] of records){
 if(G.some(x=>det(x)!==1)||words.some(w=>ev(w,G)!==unit)||
    !G.map(ord).includes(7)||closure(G)!==1092)throw Error(words);
 top++;
}
if(top!==11||new Set(records.map(r=>r[0].join(";"))).size!==11)throw Error("scope");
console.log(records.map(([w,G])=>[w.join(";"),G.map(ord),closure(G)]));

```
