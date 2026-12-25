# The marked Alexander register removes both order-thirty-five one-arm Poincaré rows

Keep the genuine ordered opposite-lid parent \(P(p,q)\), with \(0<q<p\) and \(\gcd(p,q)=\gcd(p,q-1)=1\). Suppose the supplied actual cap gives the **already identified Poincaré sphere**, and a supplied compression of its actual old four-holed \(S\) has exactly one nonunit arm, of magnitude \(h>1\). In the [signed sixteen-row theorem](poincare-r03-an-actual-general-one-arm-poincare-cap-has-sixteen-signed-necessary-foot-rows.md), discard both \(p=35\) rows. Each of the remaining fourteen ordered rows has exactly one possible simple rim in its fixed old \(S\): the boundary of a narrow neighborhood of the two genuine paired cuffs \(a,b_*\) joined by their genuine common square-triod approach. This rim does have the required **cut-companion Alexander polynomial** for each remaining row. These are necessary marked cap conditions. Polynomial equality alone does not identify the cut companion or prove the occurrence of a cap on any of these remaining rows.

## 1. Use the actual cut companion and the actual upper edge heights

Retain the ordered old square triod and the genuine product access of the [general exact Fox roster](poincare-r03-the-alexander-polynomial-of-a-general-actual-opposite-lid-cut-companion-gives-an-exact-roster-of-at-most-p-marked-simple-rims.md). Its literal \(R\)-words are \(a=x,\ a'=y^{-1}x^{-1}y,\ b_*=B^{-1}\), with \(B\) read from \(v=(1-\delta_0,\epsilon)\) on the genuine positive upper foot of slope \((q,p)\) and \(0<\eta=\delta_0+q\epsilon/p<1/p\). The formal sign \(\delta_0>0\) here is a square displacement, not the signed lens form in the sixteen-row theorem. Put \(t=T^p\). Just before the \(j\)-th positive \(y\)-edge of \(B\), the number of crossed positive \(x\)-edges is \(X_j=\lceil qj/p\rceil\), including \(X_p=q\), from the actual \(x\)-height \(1+qj/p-\eta\). The Fox derivative \(U=\partial_y(b_*)\) in the marked old meridional character consequently has the \(p\) exact terms
\[
             -T^{\,p(X_j-1)+(j-1)(1-q)},\qquad 1\le j\le p.
\]
There is exactly one monomial in each residue modulo \(p\); write it \(U_r=-t^{u_r}\) after removing \(T^r\). The other nonzero column is \(L=-T^{q-1}(1-t^{-1})\), supported only at \(r_0=q-1\). No independently rebased longitude or permuted foot is used in this test.

For a fibre row with complementary cone orders \(a_0,b_0\), the true cut companion \(X=R[c]\), not the outside restoring cable exterior, has
\[
 \Delta_X(T)\doteq \Delta_{a_0,b_0}(T)
       =\frac{(1-T^{a_0b_0})(1-T)}
              {(1-T^{a_0})(1-T^{b_0})}.
\]
This is the actual disk-two-cone exterior calculation: the annular presentation with both cone generator powers equal to the regular fibre is obtained by coprimeness and Bézout as in [the actual Seifert cut theorem, §1](poincare-r03-an-actual-exceptional-cut-companion-is-seifert-exactly-for-a-true-two-hit-rim.md#1-the-genuine-paired-companion-has-a-lens-slope-even-without-a-finite-original). Its meridional Fox column gives the displayed formula. In the cable row the actual inner exterior is the order-three fibre exterior, with orders \(2,5\); the cut companion is the actual \((2,7)\) cable of that fibre. Here the true restriction to the inner meridional variable is \(T^2\). One can verify the needed product directly by [the physical scalar torsion rules](poincare-r03-the-actual-compressible-opposite-lid-restoring-knot-has-an-exact-two-arm-alexander-product.md#2-scalar-torsion-on-the-physical-pieces): split off the genuine cone solid torus in the annulus-one-cone cable block. The complement is a true pants product over the circle of degree \(14\); the cone core degree is \(7\). The pants product has torsion \(T^{14}-1\), since the circle torsion \((T^{14}-1)^{-1}\) enters with the ordinary pair-of-pants Euler characteristic \(-1\), as one can also see from its one 0-cell and two 1-cells after collapsing the pants to a rose. The filled cone torus contributes \((T^7-1)^{-1}\); both real torus seams contribute one. Combine with \(\Delta_{2,5}(T^2)/(T^2-1)\) from the inner exterior, then multiply by \(T-1\). This gives exactly
\[
                 \Delta_X(T)\doteq \Delta_{2,7}(T)\Delta_{2,5}(T^2).
\]
Only the actual preferred meridional variable up to inversion is involved; these polynomials are reciprocal up to a Laurent unit.

## 2. Recover the actual paired rim in each signed row

Take the constant-one ordinary representatives in §1. For each \(0\le m<p\), test
\[
 F_m=T^m(1+T+\cdots+T^{p-1})\Delta_X.
\]
By the genuine Fox chain rule all admissible phases must have the form \(F_m=L E+U D\) with \(D(1)=\pm1,\ E(1)=0\), where \(D,E\) are the true upper \(b_*\) and lower \(a'\) columns in \(\mathbb Z[t^{\pm1}]\). Common Laurent units in \(t\) and signs leave these tests invariant. Read \(D\) from residue zero, check all residues other than \(r_0\), and in \(r_0\) divide the difference by \(-1+t^{-1}\). The exact three-coordinate cycle at \(t=-1\) is \((-D(-1)-E(-1),E(-1),D(-1))\). Divisibility and this cycle rule are the same full signed capped-pillowcase operations as in the genuine Fox roster, not an Alexander-determinant comparison alone. The [sharper general marked uniqueness proof](poincare-r03-a-general-actual-opposite-lid-cut-companions-alexander-polynomial-determines-its-unique-marked-simple-rim.md) independently shows why one cannot replace a real phase by another nonzero residue shift.

The sixteen inputs have the following surviving phases. Write \(+\) for the lifted cycle \((1,0,-1)\) and \(-\) for its negative.
\[
\begin{array}{c|r|r|l}
p & h & q & (m,\text{lift sign})\\\hline
 5&4&4 &(0,+)\\
 7&6&3 &(5,-)\\
 7&6&5 &(0,+)\\
11&9&3 &(7,-)\\
11&9&4 &(8,-)\\
35&29&19&\text{none}\\
35&29&24&\text{none}\\
 7&2&6 &(0,+)\\
13&4&3 &(7,-)\\
13&4&9 &(0,+)\\
17&5&3 &(9,-)\\
17&5&6 &(12,-)\\
23&3&4 &(11,-)\\
23&3&6 &(13,-)\\
27&2&5 &(11,-)\\
27&2&11&(17,-)
\end{array}
\]
The actual simple paired rim constructed from the two cuff spokes is the product \(a b_*\) up to conjugacy and inversion: take the third boundary of the actual regular neighborhood of the two collars and their joining triod strip. Its precise column at \(-1\) is \((1,0,-1)\), since \(D_a=1,\ E=0,\ D=t\). In the genuine branched pillowcase the primitive vector up to sign determines the unoriented marked simple curve, so this identifies every surviving rim in the fixed old \(S\). As a separate check of equality, its direct real \(R\)-column is \(tU\); the replay verifies that every surviving \(F_m\) agrees with \(tU\) up to a common unit \(\pm t^k\). No formal nongeometric phase is counted as a physical rim.

## 3. Reproduce the exact integer calculation

Each polynomial \(\Delta_{a_0,b_0}\) is computed by the ordinary semigroup coefficient difference below. For coprime \(a_0,b_0\), the semigroup generating series is \((1-T^{a_0b_0})/((1-T^{a_0})(1-T^{b_0}))\), by writing each distinct represented exponent with the coefficient of \(b_0\) in \(0,\ldots,a_0-1\). The conductor is \((a_0-1)(b_0-1)\): the least represented integer in a residue modulo \(a_0\) is its unique \(b_0\)-multiple from that range, so the largest missed integer is \((a_0-1)b_0-a_0\). Thus computing the coefficient difference only through the displayed conductor is exact. The finite test uses ordinary integer arithmetic and compares the full polynomials, never an approximate root or a selected scalar value.

~~~js
const cases=[
 [5,4,4,-1,2,3,false,0,1],[7,6,3,1,2,3,false,5,-1],
 [7,6,5,1,2,3,false,0,1],[11,9,3,1,2,3,false,7,-1],
 [11,9,4,1,2,3,false,8,-1],[35,29,19,-1,2,3,false,null,null],
 [35,29,24,-1,2,3,false,null,null],[7,2,6,-1,2,5,false,0,1],
 [13,4,3,1,2,5,false,7,-1],[13,4,9,1,2,5,false,0,1],
 [17,5,3,1,2,5,false,9,-1],[17,5,6,1,2,5,false,12,-1],
 [23,3,4,1,3,5,false,11,-1],[23,3,6,1,3,5,false,13,-1],
 [27,2,5,1,2,5,true,11,-1],[27,2,11,1,2,5,true,17,-1]
];
const add=(f,n,a)=>{const b=(f.get(n)||0)+a;if(b)f.set(n,b);else f.delete(n);};
const mod=(n,p)=>((n%p)+p)%p;
const shift=(f,n,a=1)=>new Map([...f].map(([j,b])=>[j+n,a*b]));
const minus=(f,g)=>{const h=new Map(f);for(const [j,b] of g)add(h,j,-b);return h;};
const times=(f,g)=>{const h=new Map;for(const [i,a] of f)for(const [j,b] of g)add(h,i+j,a*b);return h;};
const sum=(f,s)=>[...f].reduce((x,[j,a])=>x+a*(s===1||j%2===0?1:-1),0);
const twoCone=(a,b)=>{
 const conductor=(a-1)*(b-1), reached=new Set();
 for(let i=0;i*a<=conductor;i++) for(let j=0;i*a+j*b<=conductor;j++)reached.add(i*a+j*b);
 const f=new Map;for(let j=0;j<=conductor;j++)
   add(f,j,Number(reached.has(j))-Number(reached.has(j-1)));
 if(sum(f,1)!==1||f.get(0)!==1||f.get(conductor)!==1)throw Error("normalization");
 return f;
};
const prop=(f,g,p)=>{
 if(!f.size||f.size!==g.size)return false;
 const i=Math.min(...f.keys()),j=Math.min(...g.keys()),s=f.get(i)*g.get(j);
 if(Math.abs(s)!==1||(i-j)%p!==0)return false;
 return !minus(f,shift(g,i-j,s)).size;
};
const rows=[];
for(const [p,h,q,d,a,b,cable,want,sign] of cases){
 let P=twoCone(a,b);
 if(cable)P=times(twoCone(2,7),new Map([...P].map(([j,k])=>[2*j,k])));
 const A=new Map(Array.from({length:p},(_,j)=>[j,1]));
 const base=times(A,P);
 const r0=q-1, up=new Array(p);
 const full=new Map();
 for(let j=1;j<=p;j++){
   const X=Math.floor((q*j+p-1)/p);
   const e=p*(X-1)+(j-1)*(1-q),r=mod(e,p);
   if(up[r]!==undefined)throw Error("duplicate residue");
   up[r]=(e-r)/p;add(full,e,-1);
 }
 const passes=[];
 for(let m=0;m<p;m++){
   const F=shift(base,m), parts=Array.from({length:p},()=>new Map);
   for(const [e,k] of F){const r=mod(e,p);add(parts[r],(e-r)/p,k);}
   const D=shift(parts[0],-up[0],-1); // r0 = q−1 > 0
   if(Math.abs(sum(D,1))!==1)continue;
   if(up.some((e,r)=>r!==r0&&minus(parts[r],shift(D,e,-1)).size))continue;
   const B=minus(parts[r0],shift(D,up[r0],-1));
   if(sum(B,1)!==0)continue;
   const E=new Map;
   if(B.size){
      const mB=Math.min(...B.keys()),MB=Math.max(...B.keys());
      let coeff=0;
      for(let j=MB;j>=mB;j--){coeff-=B.get(j)||0;add(E,j,coeff);}
      if(minus(B,times(E,new Map([[0,-1],[-1,1]]))).size)throw Error("Laurent division");
   }
   if(sum(E,1)!==0)continue;
   const x=sum(D,-1),y=sum(E,-1);
   passes.push([m,-x-y,y,x]);
   if(!prop(F,shift(full,p),p))throw Error("actual rim re-evaluation");
 }
 const expected=want===null?[]:[[want,sign,0,-sign]];
 if(JSON.stringify(passes)!==JSON.stringify(expected))throw Error("phase or cycle");
 rows.push([p,h,q,d,passes]);
}
return rows;
~~~
