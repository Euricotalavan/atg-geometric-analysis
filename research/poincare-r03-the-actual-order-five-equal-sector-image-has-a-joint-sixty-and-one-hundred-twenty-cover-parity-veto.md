# The actual order-five equal-sector image has a joint sixty- and one-hundred-twenty-cover parity veto

Take a genuine alternating four-sector exterior \(Z\) with actual slopes \(\mu,\sigma\) at distance one and integral homology sphere \(Y=Z(\mu)\). Suppose both actual auxiliary abelianizations in the genuine \(Z(\sigma)\) have finite odd orders \(p,n\). Let \(Q\) be the genuine common two-slope quotient. Suppose \(Q\) admits an epimorphism to \(A_5\) in which the two actual first-bank transverse sector marks have the **same order-five image** \(x\), and the two actual second-bank marks have both order three or both order five. Then the original \(\pi_1(Y)\) is infinite. The two second-bank images need not coincide or lie in the same cyclic subgroup. No extending action, identification of a simply connected manifold, or assertion for all odd-charge cases is used.

## 1. Two genuinely different covers give the same odd row test

The [actual four-sector comparison, §1](poincare-r03-the-actual-four-sector-meridian-gives-a-short-one-relator-obstruction-at-the-atoroidal-cap-residue.md#1-the-real-sigma-fill-and-the-four-actual-meridian-sectors) gives \(Z(\sigma)=X_A\#X_B\) with the true sphere-based word \(a_1b_1a_2b_2\) and the pairs generating their own actual factors. The first homology charge of the actual alternate is \(pn\), so the real \(\sigma\)-coefficient in the original exterior has absolute value \(pn\), which is odd. If the original group is finite, the [algebraic finite group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md) makes it abstractly \(2I\), not a geometrically identified spherical manifold. Because the supplied \(A_5\) image is onto, \(Q\) has order \(60\) or \(120\). In the order-60 case \(Q=A_5\) via the particular epimorphism. In the order-120 case \(Q=2I\) and the chosen map to \(A_5\) has kernel its center. The actual first factor then maps into the preimage \(C_{10}\) of the cyclic projective first-bank image (the two marks generate), and its abelianization has odd order. Thus its image lies in the unique odd-order subgroup \(C_5\subset C_{10}\); its two true marks are the same element of order five even before projection. Write this element as \(x\) in either case. Write \(b,d\) for the two actual second-bank images in \(G=Q\), so \(d=(xbx)^{-1}\), and \(x,b\) generate \(G\). In the binary case the tested orders of \(b,d\) are **projective** orders, not assumptions on their individual orders in \(G\).

Use the actual connected regular \(G\)-cover of \(Z\). Because both slopes lie in the kernel and form an integral basis, each covered cusp maps homeomorphically and both fillings extend over the actual solid tori. The restoring cover \(M\) has \(H_1(M)=C_2\) when \(G=A_5\), with each real lifted restoring core representing the nonzero element: the genuine original core normally generates the kernel of \(\pi_1(Y)\to Q\), hence is the central involution. When \(G=2I\), the cover is instead the genuine simply connected universal cover, so \(H_1(M)=0\) and every actual lifted core is integrally nullhomologous. Neither case requires identifying \(M\) up to homeomorphism. Both are rational homology spheres by orientability and duality.

Apply the [real linking-row and graph transfer, §§1–2](poincare-r03-the-actual-sixty-sheeted-order-three-reducing-cover-excludes-every-charge-five-finite-original.md#1-restore-the-60-genuine-cores-keep-the-exact-rational-linking-row) to this same genuine pair of covers. In detail, the rational surgery matrix pairs each oriented lifted \(\sigma_g\) with each actual lifted core \(K_h\), including the prescribed genuine framing on the diagonal. It is symmetric by ordinary rational linking, and equivariant by the actual deck action, so the first row is fixed by index inversion. Its augmentation is the signed downstairs coefficient \(\pm pn\): pushing down a rational bounding chain of one actual core bounds the original core with degree one, and its intersections count all lifts of that same slope. In the \(A_5\) case the linking form gives the uniform \(1/2\) modulo \(\mathbb Z\), and subtracting the uniform half-row produces an integral row of odd augmentation \(\pm pn-30\). In the \(2I\) case the row is already integral, since the actual cores bound integral chains in \(M\); its augmentation is \(\pm pn\), again odd.

In the reducing cover the actual sphere graph has edges \(g\in G\), with the two vertex types the cosets of the exact images of \(A\) and \(B\). Neither image needs to be proper. The same actual four capping disks and same transverse passages give the consecutive edges \(g,gx,gxb,gxbx=gd^{-1}\), with alternating signs, for the physical meridian \(\mu_g\). It starts at the chosen sphere access before the first \(x\)-sector; the actual based sector paths lift by right continuation, independent of paths within a spherical lift. Thus its graph 1-cycle, up to a simultaneous sign, is \(gD\) for
\[
                            D=1-x+xb-xbx.
\]
In this same reducing filling each actual \(\sigma_g\) dies. Since \(M\) is a rational homology sphere, the actual meridians form the rational linking basis of \(H_1(Z';\mathbb Q)\) by excision of the solid tori. The row of \(\sigma_1\) therefore annihilates \(D\) in \(\mathbb Q[G]\). The uniform row when subtracted also annihilates \(D\), whose augmentation is zero. In either case we obtain an inverse-invariant integral row \(u\) with \(uD=0\) and **odd** augmentation.

## 2. Exact parity matrices exclude every one of the retained marks

For \(A_5\) use all even permutations of five letters. The fixed element \(x=23401\) suffices because any 5-cycle is conjugate to it by a permutation (allowing an odd permutation gives an automorphism of \(A_5\)). For \(2I=\operatorname{SL}_2(\mathbb F_5)\) fix \(x=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\). Any order-five element in characteristic five is nontrivial unipotent and conjugate under \(\operatorname{GL}_2(\mathbb F_5)\) to this matrix; such conjugation is an automorphism of \(\operatorname{SL}_2(\mathbb F_5)\). These simultaneous conjugations preserve inversion, products and augmentation. For each group run over every \(b\), compute \(d=(xbx)^{-1}\), and retain precisely the two asserted projective order pairs with \(\langle x,b\rangle=G\).

For every retained row take one variable per inversion orbit \(O=\{h,h^{-1}\}\). Over \(\mathbb F_2\) the relevant column of right multiplication by \(D\) is the sum of \(h,hx,hxb,hxbx\) over distinct \(h\in O\). The augmentation row is one on singleton orbits and zero on pairs. In the replay below the row-span rank is unchanged by adding augmentation in **every** retained case, so \(uD=0\) forces even augmentation. The 60-element group has 38 orbits; its two retained exact-order pairs \((3,3),(5,5)\) each have five rows of rank \(25\). The 120-element group has 61 orbits; its four retained exact-order pairs \((3,6),(6,3),(5,10),(10,5)\) each have five rows of rank \(47\). In particular the binary case is not a test on one arbitrarily chosen sign of a lift. This is a finite orbit calculation directly on the two exact groups.

~~~js
const ks=a=>a.join("");
const even=a=>a.reduce((n,v,i)=>n+a.slice(i+1).filter(w=>w<v).length,0)%2===0;
const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[v,...b])):[[]];
const s5={
 G:perm([0,1,2,3,4]).filter(even), I:[0,1,2,3,4], x:[2,3,4,0,1],
 mul:(a,b)=>b.map(i=>a[i]), inv:a=>a.map((_,i)=>a.indexOf(i)),
 scalar:g=>ks(g)==="01234",
};
const md=n=>(n%5+5)%5;
const spin={
 G:[], I:[1,0,0,1], x:[1,1,0,1],
 mul:([a,b,c,d],[e,f,g,h])=>[md(a*e+b*g),md(a*f+b*h),md(c*e+d*g),md(c*f+d*h)],
 inv:([a,b,c,d])=>[d,md(-b),md(-c),a],
 scalar:g=>ks(g)==="1001"||ks(g)==="4004",
};
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)
 if(md(a*d-b*c)===1)spin.G.push([a,b,c,d]);
function screen({G,I,x,mul,inv,scalar}){
 const key=new Map(G.map((g,i)=>[ks(g),i])), at=g=>key.get(ks(g)), ix=at(x);
 const tg=G.map(g=>G.map(h=>at(mul(g,h))));
 const O=G.flatMap((g,i)=>{const j=at(inv(g));return i<j?[[i,j]]:i===j?[[i]]:[]});
 const mask=O.map((_,j)=>1n<<BigInt(j));
 const aug=O.reduce((s,o,j)=>o.length===1?s^mask[j]:s,0n);
 function order(g,eq){let h=I;for(let i=1;i<=G.length;i++){h=mul(h,g);if(eq(h))return i}
   throw Error("order");}
 const projective=g=>order(g,scalar), exact=g=>order(g,h=>ks(h)===ks(I));
 const generates=(a,b)=>{
   const q=[at(I)], seen=new Set(q);
   for(let j=0;j<q.length;j++)for(const h of [tg[q[j]][a],tg[q[j]][b]])
     if(!seen.has(h)){seen.add(h);q.push(h);}
   return seen.size===G.length;
 };
 const hist={};
 for(const b of G){
   const ib=at(b), d=inv(mul(mul(x,b),x)), j=projective(b);
   if((j!==3&&j!==5)||projective(d)!==j||!generates(ix,ib))continue;
   const D=[at(I),ix,tg[ix][ib],tg[tg[ix][ib]][ix]], rows=G.map(()=>0n);
   O.forEach((o,k)=>{for(const h of o)for(const s of D)rows[tg[h][s]]^=mask[k]});
   const piv=new Map();
   const insert=v=>{while(v){const t=v&(-v);if(piv.has(t))v^=piv.get(t);
                           else{piv.set(t,v);return true}}return false};
   rows.forEach(insert);
   const rank=piv.size, grows=insert(aug);
   if(grows)throw Error("parity "+ks(b));
   const tag=[j,exact(b),exact(d),rank].join("/");
   hist[tag]=(hist[tag]||0)+1;
 }
 return {order:G.length,singles:O.filter(o=>o.length===1).length,orbits:O.length,hist};
}
const result=[screen(s5),screen(spin)];
console.log(result);
~~~

The odd row from the actual cover contradicts every permitted outcome. The hypothesis only asks for the one stated marked \(A_5\) epimorphism of the true common quotient; no converse based on failure to find that epimorphism is asserted.