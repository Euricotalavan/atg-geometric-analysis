# Actual four-sector finite-cover parity has an exact three- and five-ratio screen

Take a genuine alternating four-sector exterior \(Z\), its actual slopes \(\mu,\sigma\) at distance one, and original integral homology sphere \(Y=Z(\mu)\). Assume both genuine auxiliary abelianizations in \(Z(\sigma)\) have finite odd order. Let \(Q\) be the true common two-slope quotient, with actual directed sphere-based sectors \(a_1,b_1,a_2,b_2\). Suppose there is an actual marked epimorphism \(Q\to A_5\) sending \(a_1,a_2\) to \(x,x^s\), with \(e=|x|\in\{3,5\}\) and \(1\le s< e\); let \(b,d\) be the images of \(b_1,b_2\). Denote by \((i,j,k)=(|b|,|d|,|xb|)\) the three orders in this same projective image. If this marked data falls in the table, the original group is infinite:
\[
\begin{array}{c|c|l}
 e&s&(i,j,k)\\\hline
 3&1&(5,5,2)\\
 3&2&(2,2,5)\\
 5&1&(3,3,2),(5,5,2)\\
 5&2&(2,5,3),(3,5,5),(5,2,5),(5,3,2)\\
 5&3&(2,5,5),(3,5,2),(5,2,3),(5,3,5)\\
 5&4&(2,2,3),(2,2,5)
\end{array}
\]
This is the complete parity table for the inverse-invariant linking row in each of the two tested finite groups, not a characterization of actual finite originals outside the table. In particular it imposes no conclusion when either projected first-bank mark is trivial or no such marked epimorphism was supplied.

## 1. The actual unequal-sector lift and the genuine odd row

Use the [true four-sector comparison, §1](poincare-r03-the-actual-four-sector-meridian-gives-a-short-one-relator-obstruction-at-the-atoroidal-cap-residue.md#1-the-real-sigma-fill-and-the-four-actual-meridian-sectors). Both first marks generate the actual first factor; both second marks generate the actual second factor. The actual transverse word is \(a_1b_1a_2b_2\) in the actual reducing sum, with the two true slope relations giving the announced \(Q\).

If \(\pi_1(Y)\) were finite, the [algebraic finite homology-sphere group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md) would give \(2I\), and the supplied epimorphism to \(A_5\) makes \(Q\) either \(A_5\) or \(2I\). Let \(G=Q\). In the first case use the projective marks themselves. In the second case the supplied epimorphism is the central quotient up to identification of the target. The actual first factor maps into the preimage \(C_{2e}\) of \(\langle x\rangle\). This is cyclic, since \(e\) is odd, and the map into it factors through an odd abelianization. Hence its image is in the unique odd subgroup \(C_e\), which projects isomorphically: the first two marks are the exact lifts \(X,X^s\), not lifts with independently chosen central signs. Write \(B,D'\) for the two actual opposite images in \(G\) (and write \(X=x,\ B=b,\ D'=d\) if \(G=A_5\)). The genuine relation and generation give
\[
             D'=(XBX^s)^{-1},\qquad \langle X,B\rangle=G.
\]
The order triple downstairs is still \((|b|,|d|,|xb|)\). No assumed presentation for either actual auxiliary group is used to enumerate the following larger set of finite image possibilities.

The [paired 60/120-cover argument, §1](poincare-r03-the-actual-order-five-equal-sector-image-has-a-joint-sixty-and-one-hundred-twenty-cover-parity-veto.md#1-two-genuinely-different-covers-give-the-same-odd-row-test) applies with this one change of directed sector. The actual degree-\(|G|\) cover of \(Z\) has peripheral degree one on each cusp since both true basis slopes are killed. Its restoring fill has \(H_1=C_2\) if \(G=A_5\), with every true lifted core nonzero there, and \(H_1=0\) if \(G=2I\). In either case it is a genuine rational homology sphere without an assumed geometric identification. The actual lifted surgery-linking first row in the first case becomes integral on subtracting \(1/2\) uniformly, while in the second it is already integral. By the real linking symmetry and uniform deck action the resulting row \(u\) is invariant under coefficient inversion. Its augmentation is the signed original odd coefficient \(\pm pn\) minus 30 in the first case, and \(\pm pn\) in the second, with \(p,n\) the actual auxiliary orders. This uses the exact chain push-forward intersection formula of that proof.

On the reducing side, the same actual four disk passages on the true meridian give successive sphere edges \(g,gX,gXB,gXBX^s\), as continuation uses right multiplication by the actual sphere-based sectors. The sign pattern alternates, up to one common orientation choice. As before the meridians form the rational linking basis of the actual cover exterior and the \(\sigma\)-curve dies in the reducing fill, so the integral symmetric row annihilates
\[
                      1-X+XB-XBX^s .
\]
Subtracting the uniform half-row in the \(A_5\) case does not alter this equation since the four signed coefficients sum to zero. This proves the identical necessary odd-row condition with the genuine unequal ratio. It does not replace an actual sphere path by unrelated representatives of the generators.

## 2. Both finite covering groups give exactly the displayed parity rows

Use all even permutations for \(A_5\) and the determinant-one matrices over \(\mathbb F_5\) for \(2I\). In the former group an outer permutation conjugation is allowed and every element of order \(e=3,5\) is conjugate by a permutation to the chosen \(X\). For the binary matrices an order-five \(X\) is nontrivial unipotent and a single Jordan form suffices up to \(\operatorname{GL}_2(\mathbb F_5)\)-conjugacy. An order-three \(X\) has minimal polynomial \(T^2+T+1\) (separability in characteristic five, determinant one and not the identity), so one companion form likewise suffices. These simultaneous conjugations are true group automorphisms preserving inversion and every order in the register. In the binary group projective orders are computed by testing powers against the two scalar matrices, not by replacing the actual signs of \(B,D'\).

For each of the six \((e,s)\) rows test every \(B\in G\) with \(\langle X,B\rangle=G\). The resulting \(D'\) is fixed by the real relation above. The replay uses one coefficient per inversion orbit and forms the exact mod-two column of right multiplication by \(1-X+XB-XBX^s\): it adds the four translated indices for each member of the orbit, canceling repeated indices mod two. Augmentation is represented by the vector supported on the singleton orbits. If this vector belongs to the row span, the odd integral row is impossible. In each group every generating assignment with a given projective triple has the same outcome, and the two tests give the same table. The order-60 tests use 36 generating assignments for each order-three ratio and 50 for each order-five ratio; the exact order-120 tests have 72 and 100, respectively. The script checks these totals, checks that no triple has mixed results, and checks the displayed parity table, including both signs of every binary lift that actually satisfies the specified relation.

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

function orderScan({G,I,x,mul,inv,scalar},X,e,s){
 const key=new Map(G.map((g,i)=>[ks(g),i])), at=g=>key.get(ks(g)), ix=at(X);
 const tg=G.map(g=>G.map(h=>at(mul(g,h))));
 const O=G.flatMap((g,i)=>{const j=at(inv(g));return i<j?[[i,j]]:i===j?[[i]]:[]});
 const mask=O.map((_,j)=>1n<<BigInt(j));
 const aug=O.reduce((a,o,j)=>o.length===1?a^mask[j]:a,0n);
 const pow=(g,m)=>{let h=I;for(let i=0;i<m;i++)h=mul(h,g);return h};
 function ord(g,eq){let h=I;for(let i=1;i<=G.length;i++){h=mul(h,g);if(eq(h))return i}throw Error("ord");}
 const generates=(a,b)=>{const q=[at(I)],seen=new Set(q);for(let j=0;j<q.length;j++)
   for(const h of [tg[q[j]][a],tg[q[j]][b]])if(!seen.has(h)){seen.add(h);q.push(h)}return q.length===G.length;};
 const ty=new Map();const Xs=at(pow(X,s));let t=0, w=0;
 for(const b of G){
   const ib=at(b);if(!generates(ix,ib))continue;
   const D=[at(I),ix,tg[ix][ib],tg[tg[ix][ib]][Xs]], rows=G.map(()=>0n);
   O.forEach((o,k)=>{for(const h of o)for(const j of D)rows[tg[h][j]]^=mask[k]});
   const piv=new Map(), ins=v=>{while(v){const k=v&(-v);if(piv.has(k))v^=piv.get(k);else{piv.set(k,v);return 1}}return 0;};
   rows.forEach(ins);const r=piv.size,br=ins(aug),d=inv(G[D[3]]);
   const bo=ord(b,scalar),do_=ord(d,scalar);
   const tag=[bo,do_,ord(mul(X,b),scalar)].join(""); const row=ty.get(tag)||[0,0,[]];row[br]++;if(!row[2].includes(r))row[2].push(r);ty.set(tag,row);
   if(!br) w++; t++;
 }
 return {s,total:t,veto:w,mixed:[...ty].filter(([_,r])=>r[0]&&r[1]),pure:[...ty].filter(([_,r])=>r[0]&&!r[1])};
}
const expected={
 "3/1":["552"], "3/2":["225"],
 "5/1":["332","552"], "5/2":["253","355","525","532"],
 "5/3":["255","352","523","535"], "5/4":["223","225"],
};
for(const [i,G] of [s5,spin].entries())for(const e of [3,5]){
  const x=e===5?G.x:i?[0,4,1,4]:[1,2,0,3,4];
  for(let s=1;s<e;s++){
    const r=orderScan(G,x,e,s), target=expected[e+"/"+s];
    const a=r.pure.map(([k])=>k).sort(), want=target.slice().sort();
    if(r.mixed.length||a.join()!==want.join()||
       r.total!==(i+1)*(e===3?36:50)||
       r.veto!==(i+1)*(e===3?6:target.length*5))
      throw Error("scope "+i+"/"+e+"/"+s+" "+JSON.stringify(r));
    console.log(G.G.length,e,s,r.total,r.veto,a.join(" "));
  }
}

~~~

The original group is therefore infinite in the indicated rows. When \(s=e-1\) the displayed inverse-ratio rows already cannot occur on an odd-abelianization bank, since its projective image would be generated by two involutions, hence a nontrivial dihedral group with even abelianization. They are included to give the exact parity-table scope. One direct application beyond the equal-ratio theorem is that for actual cyclic order-five image and \(s=2\) or \(3\), either of the opposite projective order pairs \((2,5),(5,2)\) suffices: every generating assignment with that ratio and pair lies in the appropriate displayed row. In the [true generic opposite-lid marking, §1](poincare-r03-an-actual-generic-odd-opposite-lid-cap-with-a-noncyclic-prime-quotient-has-infinite-original-group.md#1-keep-the-actual-four-directed-sectors-and-test-the-genuine-quotient), these ratios use the actual signed exponent \(s=-q^{-1}\) read modulo five after projecting the real first lens factor. The theorem neither produces such an image nor classifies fillings for which the parity test does not veto it.