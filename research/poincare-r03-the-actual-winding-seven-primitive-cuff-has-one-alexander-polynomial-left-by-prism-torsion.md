# The actual winding-seven primitive cuff has one Alexander polynomial left by prism torsion

In the supplied genus-two distance-at-least-three simply connected primitive hyperbolic cuff branch, assume the actual winding is \(q=|r|=7\). Then the actual determinant \(p=|s|\) is \(11\), its genuine fibre genus is \(9\), and the normalized symmetric Alexander polynomial is
\[
 1-(t^2+t^{-2})+(t^3+t^{-3})-(t^4+t^{-4})+
 (t^5+t^{-5})-(t^8+t^{-8})+(t^9+t^{-9}).
\]
These are necessary conditions. They do not assert that the surviving branch is realized or that it is excluded.

## 1. Actual order-twenty-eight Casson and coherent rosters

The [actual mixed primitive obstruction](poincare-r03-the-actual-mixed-klein-ribbon-rim-is-primitive-in-the-original-twisted-bank.md) gives \(G\ge9\). The [coherent chain](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md) has increasing \(1\le n_1<\cdots<n_k=G\), its symmetric polynomial has constant \((-1)^k\) and paired coefficients \((-1)^{k-j}\), and it satisfies \(p\le2k+1,\ k^2\le69\). Hence \(k\le8,p\le17\). The [marked linking pairing](poincare-r03-the-actual-primitive-klein-cap-forces-a-square-linking-residue-modulo-four-r.md) makes \(2r+s\) a signed unit square mod \(28\). Those squares are \(1,3,9,19,25,27\); \(2r=14\bmod28\). The only odd \(p\le17\) surviving are \(5,11,13,15,17\).

The [actual Casson formula](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md) has base term \(351/12\) and correction \(\epsilon[p/4-14s(p,7)]\). Directly using \(s(p,7)=\sum_{j=1}^6(2j-7)(2(pj\bmod7)-7)/196\), the correction brackets for these five orders are respectively \(9/4,7/4,33/4,-5/4,21/4\). Taking the unique integral sign gives \(A=\Delta_b''(1)/2=27,31,21,28,24\). By the [paired-square lower bound](poincare-r03-the-actual-primitive-hyperbolic-cuff-excludes-both-adjacent-determinants-and-winding-six.md), \(A\ge2G-1+(k-2)(k-1)/2\) for \(k\ge2\), so the last three fail at their respective minimum \(k=6,7,8\). For the two remaining orders \(A\ge2G-1\) bounds \(G\). Enumerate the increasing lists in this explicit finite range, checking the exact quantities
\[
 A=\sum_{j=1}^k(-1)^{k-j}n_j^2,\qquad
 p=\left|(-1)^k+2\sum_{j=1}^k(-1)^{k-j+n_j}\right|.
\]
The exact roster, with reproducible integer check below, is
\[
\begin{array}{c|l}
5&(1,2,3,4,8,9),\ (1,3,9,10),\ (1,3,4,9,10),\ (2,11,12),\ (13,14)\\
11&(1,6,7,8,9),\ (2,3,4,5,8,9),\ (1,4,5,10,11),\ (1,2,3,12,13).
\end{array}
\]

## 2. Marked torsion of the actual prism filling

The [real alternate fibration and star marking](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md), §1, gives the actual \(+28\) surgery up to orientation as the three solid tori on a pants product with common fibre \(h=x^2\) and boundary sections \(a=x,\ a'=x^{-1}v^{-1},\ c=v\). Work in the unshifted section marking, so the three meridians are the relations \(a^2=h,(a')^2=h^{-1},c^p h^7=1\). Choosing the mirror changes no absolute torsion. In the actual cap's abelianization, the Klein relation gives \(2[v]=0\); since \(p\) is odd the last relation gives \(v=x^{14}\) in multiplicative notation, and \(x\) is a generator of the cyclic homology of order \(28\). The first two actual core generators can be taken to be \(a,a'\) since these have determinant of absolute value one with their meridians in the \((a,h),(a',h)\) port coordinates. Thus their exponents in \(x\) are \(1,13\). A third genuine core is \(c^\alpha h^\beta\) where \(p\beta-7\alpha=1\). We may take \((\alpha,\beta)=(2,3)\) for \(p=5\) and \((3,2)\) for \(p=11\); its actual exponent in \(x\) is therefore \(g_p=6\) or \(18\bmod28\), respectively. The fibre exponent is \(2\).

For \(d=7,14,28\), take \(\zeta=\exp(2\pi i/d)\) and the character taking the actual old knot meridian to \(\zeta\). For some unit \(i\bmod28\), the same character takes the genuine cap generator \(x\) to \(\zeta^i\). Its reduced exponent is a unit modulo \(d\). The common fibre and all three cores have nontrivial character, since none of \(2,1,13,g_p\) vanish mod \(d\). Their solid tori and the three boundary tori are acyclic over the character field. The pants product is acyclic too: use a graph spine with one vertex and two edges for the pants, and filter the product cellular chains by the graph degree. Each graph cell gives a copy of the twisted two-term fibre complex with nonzero differential \(\zeta^{2i}-1\), shifted by its graph degree. Its absolute torsion is therefore \(|\zeta^{2i}-1|\) (the vertex contributes the inverse factor, each edge the factor). By the same product calculation each boundary torus has absolute torsion \(1\). With torsion excision and the torsion of a circle applied to the genuine three cores, the absolute cap torsion is
\[
  \frac{|\zeta^{2i}-1|}{|\zeta^i-1|\ |\zeta^{13i}-1|\ |\zeta^{g_pi}-1|}.
\]
The excision, circle and actual integral-surgery formulas are [Kadokami, Theorems 2.1 and 2.3 and intervening example, printed p. 827, physical p. 6](https://ir.library.osaka-u.ac.jp/repo/ouka/all/11351/1794ojm.pdf#page=6). In particular the latter formula applies to the supplied knot in an arbitrary integral homology sphere with the actual meridian as generator, giving absolute torsion \(|\Delta_b(\zeta)|/|\zeta-1|^2\). No homeomorphism of the original homology sphere is used.

For an integer \(j\) put \(D_j(t)=2-t^j-t^{-j}\). The polynomials are symmetric, so their values at unit roots are real, and squared comparison gives the exact necessary identity, evaluated at \(t=\zeta\),
\[
    \Delta_b(t)^2 D_i(t)D_{13i}(t)D_{g_pi}(t)
       =D_1(t)^2 D_{2i}(t).
\]
The following table lists the positive-exponent lists surviving separately for each divisor and the allowed reduced exponents. Testing all units of each divisor is safe: it imposes less than requiring one common unit of the order-\(28\) group, and the only surviving exponent list already passes all three.
\[
\begin{array}{c|c|l}
p&d&(\text{list};\,i\bmod d)\\ \hline
5&7&(2,11,12;\ 3,4)\\
5&14&(1,2,3,4,8,9;\ 5,9),\ (1,3,9,10;\ 1,13)\\
5&28&(1,2,3,4,8,9;\ 5,9,19,23)\\
11&7&(1,6,7,8,9;\ 2,5),\ (2,3,4,5,8,9;\ 2,5)\\
11&14&(2,3,4,5,8,9;\ 5,9),\ (1,2,3,12,13;\ 1,13)\\
11&28&(2,3,4,5,8,9;\ 5,9,19,23)
\end{array}
\]
Thus no list for \(p=5\) survives at both \(d=7,14\), and only \((2,3,4,5,8,9)\) survives for \(p=11\). The check below uses integer arithmetic throughout: first reduce exponents mod \(d\) using \(t^d=1\), then test the difference by monic division by \(\Phi_7(t)=\sum_{j=0}^6t^j,\ \Phi_{14}(t)=\sum_{j=0}^6(-t)^j,\ \Phi_{28}(t)=\Phi_{14}(t^2)\). These are the minimal polynomials of the respective primitive roots.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const expected=[
  [5,[[1,2,3,4,8,9],[1,3,9,10],[1,3,4,9,10],[2,11,12],[13,14]],
   [[[3,4],[2,11,12]],[[5,9],[1,2,3,4,8,9]],[[5,9,19,23],[1,2,3,4,8,9]]]],
  [11,[[1,6,7,8,9],[2,3,4,5,8,9],[1,4,5,10,11],[1,2,3,12,13]],
   [[[2,5],[2,3,4,5,8,9]],[[5,9],[2,3,4,5,8,9]],[[5,9,19,23],[2,3,4,5,8,9]]]]
];
const result=[];
for(const [p,expectedLists] of expected){
  const A=p===5?27:31;
  const lists=[];
  for(let G=9;2*G-1<=A;G++) for(let k=Math.max(2,(p-1)/2);k<=Math.min(8,G);k++){
    function visit(e){
      if(e.length===k-1){
        const u=[...e,G]; let a=0,d=(-1)**k;
        for(let j=0;j<k;j++){const s=(-1)**(k-1-j);a+=s*u[j]**2;d+=2*s*(-1)**u[j];}
        if(a===A&&Math.abs(d)===p)lists.push(u);
        return;
      }
      for(let n=(e.at(-1)??0)+1;n<G;n++)visit([...e,n]);
    }
    visit([]);
  }
  if(JSON.stringify(lists)!==JSON.stringify(expectedLists))throw Error("exponent roster");
  const reports=[];
  for(const d of [7,14,28]){
    const step=d===28?2:1, M=6*step;
    const res=k=>(k%d+d)%d;
    const f=(k,c)=>{let v=Array(d).fill(0);v[res(k)]=c;return v;};
    const add=(a,b)=>a.map((x,i)=>x+b[i]);
    const mul=(a,b)=>{
      const c=Array(d).fill(0);
      for(let i=0;i<d;i++)for(let j=0;j<d;j++)c[(i+j)%d]+=a[i]*b[j];
      return c;
    };
    const equal=(a,b)=>{
      const c=a.map((x,i)=>x-b[i]);
      for(let k=d-1;k>=M;k--){
        const z=c[k];
        for(let j=0;j<=6;j++) c[k-M+step*j]-=z*(d===7?1:(-1)**j);
      }
      return c.every(x=>x===0);
    };
    const D=j=>add(add(f(0,2),f(j,-1)),f(-j,-1));
    const survivor=[];
    for(const e of lists){
      let y=f(0,(-1)**e.length);
      for(let j=0;j<e.length;j++){
        const s=(-1)**(e.length-1-j); y=add(add(y,f(e[j],s)),f(-e[j],s));
      }
      const valid=[];
      for(let i=1;i<d;i++)if(gcd(i,d)===1){
        const left=mul(mul(y,y),mul(mul(D(i),D(13*i)),D((p===5?6:18)*i)));
        const right=mul(mul(D(1),D(1)),D(2*i));
        if(equal(left,right))valid.push(i);
      }
      if(valid.length)survivor.push([e,valid]);
    }
    reports.push([d,survivor]);
  }
  result.push([p,reports]);
}
const expectedReports=[
 [5,[[7,[[[2,11,12],[3,4]]]],[14,[[[1,2,3,4,8,9],[5,9]],[[1,3,9,10],[1,13]]]],[28,[[[1,2,3,4,8,9],[5,9,19,23]]]]]],
 [11,[[7,[[[1,6,7,8,9],[2,5]],[[2,3,4,5,8,9],[2,5]]]],[14,[[[2,3,4,5,8,9],[5,9]],[[1,2,3,12,13],[1,13]]]],[28,[[[2,3,4,5,8,9],[5,9,19,23]]]]]]
];
if(JSON.stringify(result)!==JSON.stringify(expectedReports))throw Error("torsion roster");
return result;
```
