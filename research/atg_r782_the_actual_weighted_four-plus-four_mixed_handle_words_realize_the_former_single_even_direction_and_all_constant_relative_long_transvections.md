# The actual weighted four-plus-four mixed-handle words realize the former single even direction and all constant relative long transvections

This solves the exact residual direction left in
research/atg_r781_all_weighted_constant_direction_relative_long_transvections_reduce_to_one_explicit_even_direction.md @13:13:01.850884Z6728B.
The actual weighted four-plus-four primitive anti-dihedral interface has A=Z[x], D=x+2, anti-invariant basis (e,f,g,h)=(u,w,ηv,ηz), and Ω=J⊕D J, oriented so Ω(e,f)=1, Ω(g,h)=D. Write P=diag(1,1,1,D), so Ω=Pᵗ J₄ P. The preceding exact theorem reduced all conjugated standard relative long transvections P⁻¹τ_v^{J₄}(D t)P (constant integral direction v, arbitrary t∈A) to the single residual v_*=(0,0,1,2). Its action on this actual weighted basis is identity on e,f and is the genuine Cohn-type B block
                        g ↦ (1+2Dt)g+4t h,
                        h ↦ −D²t g+(1−2Dt)h.
Call this T(t). We now give a literal finite product of previously proved actual lower elementary mixed and diagonal words equaling T(t) for EVERY t∈A, without division by 2 or a nonunit polynomial. Thus ALL constant-direction standard relative long transvections are genuinely geometrically realized on this weighted interface. The standard unweighted rank-two group theorem is NOT yet a weighted relative group generation theorem: short-root conjugates and whole orbit factorization remain separate. No source marking or seam descent is inferred solely from this new result.

## 1. All permitted factors are actual lower words

For r∈A use the following notation for exact induced maps on the actual four-dimensional anti-invariant module (all maps act on column vectors, composition rightmost first).

* E(r)=τ_e^Ω(r), F(r)=τ_f^Ω(r). Thus E(r) sends f→f−r e; F(r) sends e→e+r f.
* B(r)=τ_h^Ω(r/D), which is integral because the B pair is weighted by D: B(r) sends g→g+r h.
* For orthogonal a∈{e,f}, b∈{g,h}, let M(a,b;r) be y↦y+r[Ω(y,a)b+Ω(y,b)a]. In particular X(r)=M(e,h;r) sends f→f−r h and g→g+Dr e; Y(r)=M(f,g;r) sends e→e+r g and h→h−Dr f; Z(r)=M(e,g;r) sends f→f−r g and h→h−Dr e. All unlisted basis vectors are fixed.

These are actual exact maps, supplied by the physical same-color reciprocal shears and mixed Laurent shear realization
research/atg_r780_actual_three-tip_boundary_words_on_a_four-plus-four_sphere_realize_every_same-color_reciprocal_laurent_shear.md @12:30:57.946936Z10195B
and
research/atg_r780_actual_psi_preserving_four-plus-four_boundary_twists_realize_all_reciprocal_mixed_handle_shears_on_the_lifted_surface.md @12:27:34.879915Z13453B,
using their actual handle-basis swaps by genuine one-color twists. The normalization M(a,b;r) has the paired Λ coefficients ηr and barηr in the actual Laurent coordinates, so on H⁻ it has precisely the D multiplier on the B-to-A side as displayed here. It is essential not to drop that D. All these words preserve the real based Ψ and both actual color sets. Their composition has exactly the indicated Laurent extension, since their actual j-commuting reduced Laurent maps are determined by their anti-invariant restriction (the four anti-invariant generators span over the fraction field).

## 2. An explicit full matrix factorization

Define genuine product words
                   G=E(Dt) X(−2t) B(2t) F(−2),
                   H=B(−2t) Y(1) F(−2),
                   C=Y(1) X(2t),
                   R=E(−Dt(1+2Dt)) Z(Dt).
Then the exact identity is
                         T(t) = H⁻¹ G C R.                         (★)
Every coefficient on the right is an ordinary integral polynomial in D,t, and all factors are actual lower words by §1. This is genuine mixed stabilization of the exact B-only Cohn-type residual, not an E₂(R) factorization asserted within the B block.

Here is a direct hand verification, including the complement columns and exact remaining shear. Let L be the standard Lagrangian span(e,g). The two columns of G|L are
              C₁=(1+2Dt)e−2f−4t h,
              C₂=−2Dt e+g+2t h.
The corresponding columns of H T(t)|L are
              D₁=e−2f+g−2t h,
              D₂=−4Dt f+(1+2Dt)g+(2t−4Dt²)h.
These satisfy D₁=C₁+C₂ and D₂=2Dt C₁+(1+2Dt)C₂ exactly. Thus S=G⁻¹ H T(t) stabilizes L and has its restriction matrix
                    [1       2Dt
                     1       1+2Dt]
in the actual ordered L basis. This equals the L restriction of C=Y(1) X(2t), namely the product of the two actual integral mixed L-preserving shears (lower coefficient1, upper coefficient2Dt). In particular no abstract arbitrary Lagrangian stabilizer is substituted for known lower words.

To check the other two columns, first compute
   G⁻¹ H T(t)(f)=Dt e+(1+2Dt)f−2t h,
   G⁻¹ H T(t)(h)=−D²t e−D f−D²t g+h.
Apply C⁻¹=X(−2t)Y(−1). The first becomes
                       f+Dt(1+2Dt)e−Dt g,
and the second becomes
                       h−D²t e.
Together with the fixed e,g this is exactly R=E(−Dt(1+2Dt)) Z(Dt). Hence C⁻¹G⁻¹HT=R on all four actual basis vectors, proving (★) as a full matrix identity (not only L orbit equality). The pointwise L stabilizer here indeed has the expected weighted symmetric shear with off pair coefficients Dt and D²t; their relative D is checked explicitly.

Thus T(t) is realized by a finite actual lower word for any t. Its transported full reduced Λ action is the required B residual. This resolves the previous pure B E₂ obstruction by using the true auxiliary A handle, even though no full unweighted handle exchange that ignores the weights is available.

## 3. Fresh exact bivariate symbolic replay

Here is a dependency-free JavaScript replay over Z[D,t], with BigInt coefficients and finitely many exact monomial dictionary terms. It tests the COMPLETE four-by-four word, treating D,t as independent formal variables, so every polynomial specialization follows. It was freshly executed in the analysis; exact=true and the four output rows are I₂ together with the asserted B block.

```js
const P={z:new Map(),one:new Map([["0,0",1n]]),
         D:new Map([["1,0",1n]]),t:new Map([["0,1",1n]])};
const C=x=>x===0?P.z:new Map([["0,0",BigInt(x)]]);
function sum(a,b){let c=new Map(a);for(let [k,v] of b){
 let n=(c.get(k)||0n)+v;if(n)c.set(k,n);else c.delete(k)}
 return c}
function neg(a){return new Map([...a].map(([k,v])=>[k,-v]))}
function mul(a,b){let c=new Map();for(let [k,u] of a)
 for(let[l,v]of b){let [i,j]=k.split(",").map(Number),
 [m,n]=l.split(",").map(Number),kk=[i+m,j+n].join(",");
 let q=(c.get(kk)||0n)+u*v;if(q)c.set(kk,q);else c.delete(kk)}
 return c}
const I=()=>Array.from({length:4},(_,i)=>
 Array.from({length:4},(_,j)=>i===j?P.one:P.z));
const mm=(a,b)=>Array.from({length:4},(_,i)=>
 Array.from({length:4},(_,j)=>
 a[i].reduce((s,v,k)=>sum(s,mul(v,b[k][j])),P.z)));
const prod=(...a)=>a.reduce(mm,I());
const tau=(i,r)=>{let a=I();let j=i^1;
 let s=i%2===0?-1:1;a[i][j]=mul(C(s),r);return a};
const Mix=(i,j,r)=>{let a=I();let ip=i^1,jp=j^1;
 let si=i%2===0?-1:1,sj=j%2===0?-1:1;
 a[j][ip]=mul(C(si),r);
 a[i][jp]=mul(C(sj),mul(P.D,r));return a};
const dt=mul(P.D,P.t),twot=mul(C(2),P.t),
 twodt=mul(C(2),dt),rcoef=neg(mul(dt,sum(P.one,twodt)));
const G=prod(tau(0,dt),Mix(0,3,neg(twot)),
 tau(3,twot),tau(1,C(-2)));
const Hinv=prod(tau(1,C(2)),Mix(1,2,C(-1)),tau(3,twot));
const CM=prod(Mix(1,2,P.one),Mix(0,3,twot));
const R=prod(tau(0,rcoef),Mix(0,2,dt));
const T=I();T[2][2]=sum(P.one,twodt);
T[2][3]=neg(mul(P.D,dt));T[3][2]=mul(C(4),P.t);
T[3][3]=sum(P.one,neg(twodt));
const out=prod(Hinv,G,CM,R);
const str=p=>[...p].sort().map(([k,v])=>v+":"+k).join(";");
const exact=out.every((r,i)=>r.every((x,j)=>str(x)===str(T[i][j])));
if(!exact)throw Error("matrix mismatch");
console.log({exact,matrix:out.map(r=>r.map(str))});
```

Combining (★) with the exact integer induction @13:13:01 now proves actual realization of all constant integral v and polynomial coefficients t in P⁻¹τ_v^{J₄}(D t)P. The earlier independent even-coefficient CRT polarization remains an optional corroborating partial proof; it is not needed to claim the full long family now.

## 4. Exact limitation and next algebraic target

This does NOT in itself prove generation of the whole actual weighted Ω-isometry group. In standard P-coordinates its integral subgroup has a parabolic reduction modulo D, and a weighted B upper word may introduce an allowed fractional standard entry. Ordinary unweighted Sp₄(Z[D]) elementary generation cannot simply be called an actual weighted generator theorem. To derive a whole relative orbit one must still establish the corresponding actual relative SHORT root conjugates or an exact factorization into the now-realized long family and known genuine mixed words, plus a legitimate constant/parabolic normalization. These are genuinely separate checks. Even an actual full Λ orbit would need the previously stipulated source-compatible finite marked HB correction; norm descent requires the actual old seam disk system, not just a lattice equality.

Independent hostile WHOLE requested, especially the weighted D factors in X,Y,Z, full (not restricted) matrix factorization and exact polynomial replay. No claim of arbitrary source recognition, or general cap/norm forcing.