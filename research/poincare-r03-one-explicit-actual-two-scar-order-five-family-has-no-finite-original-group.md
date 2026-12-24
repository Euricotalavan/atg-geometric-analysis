# One explicit actual two-scar order-five family has no finite original group

Fix the true order-five parent \(P_5=R\cup W\), its prescribed four-holed interface \(S\), actual odd involution \(r=T_Ej\), and two real plate rims \(e_0,e_1\). A single explicit choice of connected two-scar co-core, followed by the ordinary paired strip twists and lower solid-torus caps, realizes **every** allowed invariant meridian lattice with both \(S\)-maps injective, cyclic opposite auxiliary, and **infinite** original group. In this one family the actual finite-charge gate leaves one slope. We compute both meridian words of this actual slope and show that they kill all nontrivial \(A_5\) images of the parent. This is not a claim about arbitrary cyclic caps with the same lattices.

## 1. Draw the actual connected co-core and read its first meridian word

Take the [flat elliptic product model](poincare-r03-the-fixed-actual-order-five-parent-has-infinite-dihedral-oriented-mapping-class-group.md#1-recover-the-rim-pair-intrinsically-and-realize-the-two-actual-moves). Use plane coordinates \((U,V)\) modulo \(\mathbb Z^2\), delete small disks about the lattice points, and put \(z=(1/2,1/2)\) on the two actual foot lines \(a=(1,0)\), \(b=(2,5)\) on their separate lids. The real \(W\) coordinates are \((s,X,Y)\); its \(X=-1,+1\) faces attach to the lower and upper lids. Use transverse vectors \((0,1)\) and \((1,3)\), respectively. Both attaching maps have positive core \(s\) and positive transverse coordinate: with \(R\) oriented by \(dU\wedge dV\wedge dh\) and \(W\) by \(ds\wedge dX\wedge dY\), its two attaching-face orientations are opposite to those on the corresponding lids. The old \(e_0\) is the positive \(s\)-circle in \(Y=-1\); \(e_1\) is the one in \(Y=+1\). The real annulus twist about \(X=0\) is supported away from the two feet and has the sign \(r_z(t)=t x\), where \(t\) is the based \(z\)-crossing through \(W\) upper to lower and by the vertical \(z\)-track in \(R\). The horizontal and vertical positive based generators of \(\pi_1(F,z)\) are \(x,y\); \(r_z(x)=x^{-1}, r_z(y)=y^{-1}\). Products are paths read from left to right.

The straight lift of the upper signed core starts at \(z\) and ends at \(z+(2,5)\). Cut along the elementary puncture-to-puncture unit grid segments, which gives the standard \(x,y\) cutting square. It crosses the horizontal grid lines at times \(1/10,3/10,5/10,7/10,9/10\) and the vertical ones at \(1/4,3/4\), always positively. Thus its actual based word is \(yxy^3xy\), not merely a word having the correct abelianization. The exact based parent presentation is
\[
                \pi_1(P_5)=\langle x,y,t\mid txt^{-1}=yxy^3xy\rangle .
\]

Here is a physical first loop \(w\) on the old level, based at the lower fixed point \(d=(1/2,0)\), which is outside the feet. Let \(\theta=\arg(1+3i)\) and use the \(\theta\)-point on the circle about the deleted origin. On the lower lid reach this point from \(d\) along \(V=0\) and then by the short positive angular arc from angle \(0\) to \(\theta\) on the small circle; push the angular boundary segment into the lower page except for its terminal point. Cross the old central circle \(C\) on the vertical product boundary at this radial point. On the upper lid follow the straight radial path along \((1,3)\) toward the copy \(z'=(1/2,3/2)\) of \(z\), stopping at the negative face of the \(b\)-collar. Indeed \(2V-5U\) increases from near zero to \(1/2\) on this radial segment, and the line \(2V-5U=1/2\) is the first upper foot line met. Its actual point of arrival has \(s=0\) in the specified upper foot coordinates. Traverse \(Y=-1\) from upper to lower transversely, crossing \(e_0\), and return to \(d\) down \(U=1/2\) on the lower lid. This route lies on the old level, not inside the product. The \(r\)-image uses the other annular strip. On the upper lid the two radial halves lie on the opposite open halves of the same primitive straight \((1,3)\)-circle through the deleted disk; they are disjoint before meeting their distinct foot boundaries. On the lower lid the two outgoing segments head away from \(d\) along opposite halves of \(V=0\); the two return segments approach it along opposite halves of \(U=1/2\). The small opposite angular detours are disjoint. Thus \(w,r(w)\) meet only at \(d\), with the outgoing segment of each adjacent to the incoming segment of the other. The two adjacent connections in the actual small \(r\)-invariant disk at \(d\) smooth \(w r(w)\) to a single invariant circle \(\delta_0\), avoiding the fixed point. Downstairs this is the real connected-lift detour of a spanning arc crossing \(C/r\) once. It has the alternating actual crossings \(C,e_0,C,e_1\); all remain under the real paired twists about \(e_0,e_1\).

For group calculations change the base from \(d\) to \(z\) along the path \(h:z\to d\) down \(U=1/2\). The \(R\)-part of the based \(w\)-loop is homotopic to the positive vertical segment \(z\to z'\): its planar triangle of comparison has sides \(U=1/2\), \(V=0\), \(V=3U\), and contains no lattice puncture, with the origin removed by the actual short right angular detour. The actual \(W\)-crossing pushes to the central crossing by its genuine rectangular strip, using the fixed \(s=0\) endpoints, so \(w=yt\). Also \(r(h)h^{-1}=y\). Consequently \(r\) based at \(d\), transported by \(h\), acts on the \(z\)-based group as \(g\mapsto y^{-1}r_z(g)y\). The genuine first meridian is therefore
\[
                     \delta_0=w\bar w,\qquad
             w=yt,\qquad \bar w=y^{-2}txy .
\]

## 2. Read the second meridian from genuine scar chords

Compress the actual genus-two level on \(\delta_0\). Denote its two genuine scar disks by \(+\) and \(-\). The old \(e_0,e_1\) give spans from one scar to the other, with opposite directions in their positive \(s\) orientations. Orient \(C\) counterclockwise in the puncture plane. Its two actual segments \(C_1,C_2\) are both directed oppositely to \(e_0\) as scar spans: the oriented vertical boundary form is \(-d\theta\wedge dh\), while the \(Y=-1\) face form is \(-ds\wedge dX\) and \(w\) crosses with decreasing \(X\). Let \(C_1\) run counterclockwise from the \(w\) crossing at \(\theta\) to the \(\bar w\) crossing at \(\theta+\pi\); \(C_2\) is the other half. Join endpoints by actual scar chords. Write \(\ell\) for the closed span \(e_0+e_1\), \(\eta\) for \(e_0+C_1\), and \(\eta_2\) for \(e_0+C_2\).

The four labels around each oriented scar are cyclically \(e_0,C_1,e_1,C_2\) in the same one simultaneous choice of orientation (interchanging scars or reversing both orders changes no homology relation). Indeed the old crossing orders reverse on the two disks and the \(C\)-ends swap between the two old crossings. The two true quadrilateral faces of this embedded four-span graph are disks: the rotation system has two face cycles and yields an embedded genus-one regular neighborhood with two boundary circles in the actual torus. Reading a face gives \(e_0+C_1-e_1+C_2=0\) in homology, hence \(\eta+\eta_2=\ell\). The actual \(C\)-difference slope is \(\Theta=\eta-\eta_2=2\eta-\ell\). The actual alternating scar chords of \(\ell,\Theta\) cross on both disks with equal signs, so \(|\ell\cdot\Theta|=2\), as in the [two-scar gate](poincare-r03-the-actual-two-scar-odd-cyclic-chart-excludes-all-finite-charges-except-three.md#1-choose-and-track-the-four-true-spanning-arcs-on-the-actual-compressed-torus). Thus \((\ell,\eta)\) is a genuine integral basis. Collapsing connecting paths in the actual scar disks is allowed in \(\pi_1(P_5[\delta_0])\), not in the unfilled boundary.

For the based words, transporting the positive \(e_0\) via the prefix of \(w\) gives \(E_0=wxw^{-1}\), since the suffix from that crossing enters the lower \(a\)-foot at \(s=0\). Transport the positive \(e_1\) via the corresponding prefix of \(r(w)\) to get the inverse of \(r_d(E_0)\). Its access in the full \(\delta_0\) word has the initial \(w\) as well. Since \(w\bar w=1\) after the first meridian, this contribution is \(w r_d(E_0)^{-1}w^{-1}=r_d(x)^{-1}=y^{-1}xy\). Therefore \(\ell\) has based word \(L=E_0y^{-1}xy\).

The \(C_1\)-path compared using the two *short* lower accesses (not the full initial \(w\) on the second access) has word \(x^{-1}\): in the planar puncture model the short angular sections and the counterclockwise half concatenate to the upper semicircle from the right to the left radial point, followed by the inverse lower access, all homotopic to the negative horizontal \(z\)-track. The true \(\delta_0\)-access to the second scar goes first around \(w\), then by that second short access. Its inverse contributes \(w^{-1}\) on the right. It follows that the genuine \(\eta\)-word is \(J_0=E_0x^{-1}w^{-1}\). These formulae use the same original base and the physical order of both scars.

At charge \(n=3\), orient a possible lower meridian to have \(\eta\)-coordinate \(+3\). The necessary \(|\lambda\cdot\Theta|=1\) now forces \(\lambda=a\ell+3\eta\) with \(a=-1\) or \(-2\). To test the actual integral-homology-sphere requirement, abelianize the parent: \(x=-5u,\ y=u\), with \(u,t\) a free basis. The first meridian is \(2t-5u\); in its abelianized quotient \(u=2z_1,\ t=5z_1\), so \(L=-20z_1,\ J_0=-7z_1\). Only \(a=-1\) gives a generator, since \(-20a-21\) is \(-1\) or \(19\). Thus \(\delta_0\) itself, with the real lower meridian \(-\ell+3\eta\), gives an actual odd integral homology sphere, with primitive lower slope of the required charge and true opposite cyclic cap. The [invariant compression and primitive-cap construction](poincare-r03-every-actual-order-five-odd-invariant-lattice-also-has-a-cyclic-both-injected-cap.md#2-give-the-actual-meridian-disk-and-prove-that-both-old-injections-survive) applies, preserves both \(S\) injections, and uses the genuinely invariant meridian slope on the compressed torus. In the normalized full lattice family with this \(\delta_0\), the two-scar gate proves this is the only possible finite candidate: only \(n=3\) is allowed, and there is at most one parameter with this winding. There is only one signed \(p\) at \(n=3\) satisfying the invariant lattice equation for the fixed choice of marks, as its two signs are incongruent modulo five.

## 3. Certify that the remaining marked cap has no nontrivial \(A_5\) image

The exact final quotient has the parent relation and the two actual words \(w\bar w\), \(L^{-1}J_0^3\). The first two relations have exactly \(180\) assignments \((x,y,t)\in A_5^3\) and the following exact order census:
\[
\begin{array}{c|r}
(\operatorname{ord}x,\operatorname{ord}y,\operatorname{ord}t,\operatorname{ord}L,\operatorname{ord}J_0)&\#\\\hline
(1,1,1,1,1)&1\\
(1,1,2,1,2)&15\\
(1,5,1,1,5)&24\\
(3,3,3,3,3)&20\\
(5,5,5,3,3)&120
\end{array}
\]
Only the first row satisfies \(L^{-1}J_0^3=1\). For completeness this elementary finite audit is reproducible by listing just even permutations of five letters, multiplying by composition, and evaluating the displayed words:

```js
function evenPermutations(xs) {
  const rec=s=>s.length ? s.flatMap((x,i)=>rec(s.filter((_,j)=>j!==i)).map(p=>[x,...p])) : [[]];
  return rec(xs).filter(p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>x>y).length,0)%2===0);
}
const G=evenPermutations([0,1,2,3,4]);
const I=new Map(G.map((p,i)=>[p.join(""),i]));
const m=G.map(a=>G.map(b=>I.get(b.map(i=>a[i]).join(""))));
const inv=m.map(a=>a.indexOf(0));
const M=(...ps)=>ps.reduce((a,b)=>m[a][b],0);
const p=(a,n)=>n<0?p(inv[a],-n):M(...Array(n).fill(a));
const o=a=>{let i=1;while(p(a,i)!==0)i++;return i;};
let rows={}, n=0, comm=0, f1=0, f2=0, trivial=0;
for(let x=0;x<60;x++)for(let y=0;y<60;y++){
  const B=M(y,x,p(y,3),x,y);
  for(let t=0;t<60;t++){
    if(M(t,x,inv[t])!==B)continue;
    const w=M(y,t), rw=M(p(y,-2),t,x,y);
    if(M(w,rw))continue;
    n++;
    const E=M(w,x,inv[w]);
    const L=M(E,inv[y],x,y);
    const eta=M(E,inv[x],inv[w]);
    comm+=M(L,eta)===M(eta,L);
    const a=M(inv[L],p(eta,3))===0, b=M(p(L,-2),p(eta,3))===0;
    f1+=a; f2+=b; trivial+=a&&x===0&&y===0&&t===0;
    const key=[o(x),o(y),o(t),o(L),o(eta)].join();
    rows[key]=(rows[key]||0)+1;
  }
}
text({n,comm,f1,f2,trivial,rows});
```

A finite nontrivial original odd group in this actual chart would be binary icosahedral, by the [actual finite odd branch theorem](poincare-r03-the-actual-finite-odd-order-five-branch-knot-is-the-three-five-torus-knot.md), so it would have an \(A_5\) quotient. The audited true meridian words exclude it. The [actual odd geometric \(SU(2)\) veto](poincare-r03-the-actual-odd-order-five-elliptic-cap-test-forces-a-noncyclic-su2-image.md) excludes trivial original group, including in this last row of the charge/parameter test. The original group is consequently infinite for every member of this fixed all-lattice cyclic family. The conclusion does not extend from this one chosen physical spanning-arc family to other cyclic caps merely because they have the same lattice or charge.
