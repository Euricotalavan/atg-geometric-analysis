# The actual old bigon coannulus reduces the remaining one-clean theta phases to 112 marked orbits

Work only in the [actual light width-nine/ten branch with opposite narrow bigons and a clean wide bank](poincare-r03-the-actual-light-nine-ten-theta-branch-with-opposite-narrow-bigons-and-clean-wide-bank-has-a-finite-relative-phase-register.md), with the same actual \(e,c,d\) markings and the same chosen relative references. The narrow \(J01-\) old pair has a genuine twist symmetry of the *supplied closed splitting family*: \((n_e,n_c,n_d)\mapsto(n_e,n_c+k,n_d-k)\). The 152 not-yet-witnessed short phases per ordered traversal pair of the exact one-clean register need at most 112 checks under this proved space-level symmetry. This is not a new weak exclusion, a claim of strong realization, nor a statement that different resulting orbit labels represent inequivalent closed splittings.

## 1. The physical annulus twist extends over the actual old bank

Use the true narrow old cut bank \(A'\), which is the handlebody cut on the selected nonseparating \(a\)-disk, up to shaving its actual boundary collar. As in the [marked triangle construction, §§1–2](poincare-r03-a-connected-actual-three-contact-interface-gives-an-injected-marked-triangle-drill.md), its two true pants \(P_a,S\) have the actual labelled three annular sectors between them. The named \(c,d\) are the two physical bigon rim circles; in this row their old simple representatives are primitive-conjugate with opposite coherent pants directions. The [actual coannulus theorem, §1](poincare-r03-actual-primitive-conjugate-theta-cuffs-cut-off-a-marked-pants-product-and-an-essential-torus.md) gives a genuine proper annulus with those actual boundaries in their two sectors, applying Ramírez-Losada–Valdez-Sánchez to the two simple curves rather than arbitrary ambient free conjugates. Only the existence of this annulus in the old vertex is needed. The subsequent injection claim for the whole three-cusp drill is not used here.

Its two boundary circles may be moved across their own annular sectors to parallel circles just inside \(S\), as the actual cuff moves in triangle construction §1. The two collars are disjoint and do not meet the two actual \(a\)-scar disks or the third cuff sector. More explicitly, the sector gives an annular parallelism from its interior core to its boundary on the \(S\)-side, then a slight push across that \(S\)-boundary into its real boundary collar. The isotopy of these two disjoint boundary circles extends across the old boundary collar of \(A'\), relative to the actual scars. Choose the new boundary annulus neighborhoods wholly in those two \(S\)-collars. Restoring the original \(a\)-handle on the same scar disks therefore leaves the actual annulus-neighborhood homeomorphism supported off the selected \(N\) on the level. Nothing is changed on the opposite bank or its relative marked reference.

In a genuine two-sided annulus neighborhood with coordinates \((\theta,s,u)\in S^1\times[0,1]\times[-1,1]\), use an annular twist
\[
(\theta,s,u)\longmapsto (\theta+2\pi k f(u),s,u)
\]
where \(f\) is constant 0 near \(-1\) and 1 near \(1\). The map is identity near the normal sides and extends by identity as a homeomorphism of the actual \(A\) bank. The two actual boundary collars \(s=0,1\) have opposite induced \((\theta,u)\)-orientations. Thus their collar maps in the **same** level orientation are opposite Dehn twists, independently of how one points the oriented \(c,d\) curves: after choosing the sign of \(k\) the level map is \(T_c^kT_d^{-k}\). Its support is in \(S\), preserves the original \(N\) and all true cuff identities, and is identity near each literal gluing boundary. This is a marked homeomorphism of the actual bank, not a basis change inferred from a pair of words.

For the family of real gluings defined by the actual phase map with three commuting true cuff twists, postcompose the boundary gluing with this extending homeomorphism. On the closed manifold the map is the genuine bank homeomorphism on \(A\) and identity on \(B\). It carries the splitting to the splitting at \((n_e,n_c+k,n_d-k)\). Weak reducibility and the underlying closed group are unchanged. It need not preserve the individual \(A\) retained disks or the contact count in their supplied bases. In particular, existence of the extending map does **not** assert that the transformed placement stays on the original contact budget.

## 2. Exact restricted orbit register and replay

Hold fixed the two normalized physical atlas indices and the actual ribbon map. Under this one warranted action the invariant key is exactly \((n_e,n_c+n_d)\); two settings for this fixed chart share the key if and only if they differ by an integer \(k\) in the displayed direction. The invariant signed determinant check is \(\delta_c=\delta_d\). In any actual row \(i\) with \(u_c[i]\ne0\) select an entry \(j\) with \((v_c+v_d)[j]\ne0\); such a \(j\) exists since \(v_c+v_d=-v_e\) and the true wide \(e\) is primitive. On this signed entry the shift is exactly \(k u_c[i](v_c+v_d)[j]\). A short partner must keep its absolute signed value at most 13, so a finite exact interval of integer \(k\) suffices to test **every** potentially short partner in the orbit. On each such shift run the same previous actual one-polygon minimizer and the actual chronological B proper-factor test. A new positive partner would propagate an actual weak pair by §1, but no such new partner occurs in this replay.

For each of the four ordered traversals, the 152 old unwitnessed settings have 112 keys: \(76\) keys with one such setting, \(32\) with two, and \(4\) with three. Testing the exact signed-entry ranges of one representative per key takes 2632 shifts, including the 112 zero shifts. Of these, precisely the same 152 settings satisfy the full relative contact budget; none has a positive retained-B witness under this test. If one looks only at the 88 prior unwitnessed settings of **relative** contact exactly 13, they have 84 keys; this is a histogram, not a new assertion that the original must attain that relative contact. This reduces the number of marked phase representatives to investigate for splitting invariants, but no further phases are declared weak, strong or finite. In particular other possible bank-homeomorphism identifications are neither assumed nor ruled out.

To replay, take the two exact frozen parts of the previous one-clean register, concatenate with no insertion, and uniquely replace the terminal line `return {out5,allfails};` by the following complete V8 body suffix. Every other line of its known full replay stays unchanged.

~~~js

function coannularPropagation(N,W,source){
 const rr={},out={};const bump=(h,k,n=1)=>h[k]=(h[k]??0)+n;
 for(const [tag,rec] of Object.entries(source)){
   const [m,n]=tag.split(":"),A=N[m].p,B=W[n].p,
   z={settings:0,orbits:0,orbitHist:{},zero:0,nonzero:0,short:0,tested:0,positive:0,remain:0,lens:{},byContact:{},ex:null,coeff:{},partnerShift:{},shortB:0};
   const D=new Map, result=[];
   for(const [ai,bi,pi,nn,sig] of rec.failSettings){
     const a=A[ai].rec,b=B[bi].rec,p=isos(a,b)[pi],q=control(a,b,p),t=polygon(a,q),id=[ai,bi,pi,nn[0],nn[1]+nn[2]].join();
     ck(q.delta[1]===q.delta[2]&&q.cc[0][0].every(x=>x===0),"actual coannular twist preserves closed determinant");
     const u=q.cc[1][0],v=q.cc[1][1].map((e,j)=>e+q.cc[2][1][j]),i=u.findIndex(Boolean),j=v.findIndex(Boolean);
     ck(i>0&&j>0&&u.every((x,i)=>x+q.cc[2][0][i]===0)&&v.every((x,i)=>x+q.cc[0][1][i]===0),"exact coannular shear directions via signed physical cuff vectors");
     const Q=turnUpdate(q,nn,i,j),d=u[i]*v[j],LL=Math.ceil(Math.min((-13-Q)/d,(13-Q)/d)),HH=Math.floor(Math.max((-13-Q)/d,(13-Q)/d));
     ck(Number.isSafeInteger(LL)&&Number.isSafeInteger(HH)&&LL<=0&&HH>=0&&HH-LL<=26,"all true possible short annular phase settings");
     z.settings++;bump(z.coeff,Math.abs(d));bump(z.lens,HH-LL+1);
     if(!D.has(id))D.set(id,{copies:0,short:0,weak:[],data:[ai,bi,pi,nn,sig]});
     const R=D.get(id); R.copies++;
     if(R.copies===1){
       ck(t.evaluate(nn).contacts===sig&&realBwords(t,nn,q,b,p).every(x=>!witness(x)),"same exact old unresolved setting at zero annulus shift");
       for(let k=LL;k<=HH;k++){
         z.tested++; if(k===0)z.zero++;else z.nonzero++;
         const h=[nn[0],nn[1]+k,nn[2]-k],P=t.evaluate(h);if(P.contacts>13)continue;
         z.short++;R.short++;
         for(const r of [1,2])for(const c of [1,2])ck(P.M[r][c]===turnUpdate(q,h,r,c),"same genuine closed annular phase sign");
         const words=realBwords(t,h,q,b,p),w=words.map(witness);
         if(w.some(Boolean)){R.weak.push({k,h,P,words,w});z.shortB++;bump(z.partnerShift,k);}
       }
     }
   }
   z.orbits=D.size;
   for(const [id,t] of D){
     bump(z.orbitHist,t.copies);if(t.weak.length){z.positive+=t.copies;z.ex??=t;}else z.remain+=t.copies;
     result.push([id,t]);
   }
   ck(z.settings===152&&z.positive+z.remain===z.settings,"complete same marked annular orbit partition of previous 152");
   rr[tag]=z;out[tag]=result;
 }
 return {rr,out};
}

const res=coannularPropagation(N,W,out5);
for(const [tag,z] of Object.entries(res.rr)){
 ck(z.settings===152&&z.orbits===112&&z.orbitHist[1]===76&&z.orbitHist[2]===32&&z.orbitHist[3]===4,"exact coannular phase orbit census");
 ck(z.short===152&&z.tested===2632&&z.shortB===0&&z.positive===0&&z.remain===152,"unchanged short positive witness status");
 const phases=out5[tag].failSettings.filter(t=>t[4]===13);
 ck(phases.length===88&&new Set(phases.map(([a,b,p,t])=>[a,b,p,t[0],t[1]+t[2]].join())).size===84,"conditional exact contact-thirteen orbit count");
}
return res;
~~~
