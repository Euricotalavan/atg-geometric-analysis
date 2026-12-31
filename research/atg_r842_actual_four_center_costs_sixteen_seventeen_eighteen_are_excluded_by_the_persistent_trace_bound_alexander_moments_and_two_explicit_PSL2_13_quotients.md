# R842 — Actual four-center conditional lower clash floor NINETEEN, cycle rank ≥28 at G=3

Use the exact genuine original four-vertex active central block hypotheses of Persistent PR11's 16-clasp theorem. The [current PR11 trace](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f989ab404c786712b459147fe5bb13eb91f52e1c/research/a-trace-bound-for-ordinary-four-holed-books.md), [cost-15 exclusion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f989ab404c786712b459147fe5bb13eb91f52e1c/research/sixteen-clasps-at-a-four-vertex-center.md) and [distance-one one-cusp H₁=Z proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f989ab404c786712b459147fe5bb13eb91f52e1c/research/distance-one-instanton-ranks-on-a-homology-solid-torus.md) have been independently reviewed. Here extend the actual necessary tests through cost18 and add actual finite quotient witnesses. This does NOT need the separate odd-torsion extension.

**Theorem, under the same actual supplied original four-vertex active center hypotheses as PR11:** central physical clasp count ≥19. Its actual fully page-capped ordinary chart has G=3 by PR9, and the four real site banks each have cycle rank≥G by PR8, so β(full actual clasp graph)≥4G+(19−4+1)=28. No arbitrary four-center existence, upper bound, or further source recognition asserted.

## 1. Necessary actual inputs and complete enumeration

Use the exact PR8 four prior signed surgery tests ([fifteen-clasps proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md)), actual PR9 full four-site restoration ([four-site restoration proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md)), and exact PR11 instanton trace and Alexander moment proof including its updated distance-one H₁=Z note. In the genuine four-center setup all six edges have physical clasps. For each of six linking entries its *lower cost* is |z| for nonzero z, 2 for zero z. Every actual physical count≤18 has lower cost≤18. Signed row enumeration covers these lower costs (it need not list extra cancelling clasps), and previous PR11 excludes through cost15. Compute genuine page matrix M with symmetric offdiagonal −z, diagonal c_i, unit cofactor τ=±1. Compute all four actual pants n_yi by the original inverse-minor formula, apply original four prior surgery gates, then take representatives under label permutation and overall sign (orientation reversal does not affect impossibility). For each orbit compute actual trace upper bound from every allowed singleton or pair odd character of PR11. In pair case try original IHS changes d=±1−c_x and shorter d=±1 under current distance-one extension ONLY if gcd(c_x+d,z)=1 (H₁(W)=Z), not the new proposed torsion generalization. Three cost17 ties arise in unrestricted minimum: rows 4,7,16 use alternative legal coprime choices respectively (x1,y0,d−1, old34/new51, bound686), (x1,y0,d−1, old54/new75, bound1038), (x3,y2,d−1, old66/new43, bound878). All other selected choices satisfy the original H₁ guard already. All cost16 and18 minima are SINGLETON odd characters. Thus the exact table does not depend on the uncertain new extension.

Enumerate all cyclically reduced mixed words of U=σ1 and V=σ2^−1 in C₃*C₂ using positive run pairs starting at a longest U-run; recursion stops when minimal next trace is too large. Every F triple offdiagonal has distinct values, so pure single-type powers and identity impossible. Restore ALL actual possible marked inner permutations, signs and unique full twist translations, including cases of equal F gaps (different from prior 15-clasp unique-mark shortcut). Test original exact vertex0 h² logarithmic moment via integer derivative arrays orders0…4; when precisely one outer linking is zero, use the original two independent meridian variables to differentiate the vanished core factor (PR11 rows8/10). If the zero linking is not at position3 then permute inner labels to put it there, preserving actual outer vertex and recomputing F. This happens only at cost18 orbit22, changing (-7,0,3,3,1,-2) to (-7,3,0,1,3,-2). Every used zero row has z31≠0 and two nonzero other outer links, each tested outer pants has all |n_i|≥2 and nonzero order. Both orientation signs in the original Casson normalization tested.

## 2. Executed independent numerical result (exact)

```
cost   signed rows  unit cofactors  old survivors  orbits×48   max trace   run pair nodes  pure lists  marked moments  raw passes
16     375264       4320            384            8           5838        2468503         413042      922             0
17     532236       7080            1296           27          8942        5473073         914223      6380            2
18     736104       6816            1584           33          9326        5921781         988908      4342            0
```
Cost16 & 18 excluded; cost17 both passes at same orbit and trace46, excluded by actual nontrivial finite quotients below. Reps displayed as M offdiagonal entries, not z. Test register (T bound and marked moment counts):
```
cost 16:
1: (-7,-1,-1,-1,2,-4) T=2894 y=0 old=361 tests=73 passes=0
2: (-6,-3,2,1,1,3) T=446 y=2 old=55 tests=5 passes=0
3: (-5,-4,-1,-1,-3,2) T=5838 y=1 old=729 tests=250 passes=0
4: (-5,-3,4,1,1,2) T=302 y=1 old=37 tests=2 passes=0
5: (-5,-2,-1,0,3,3) T=1838 y=3 old=229 tests=141 passes=0
6: (-5,-2,0,3,-1,3) T=750 y=1 old=93 tests=30 passes=0
7: (-5,-2,0,3,3,-1) T=1918 y=1 old=239 tests=415 passes=0
8: (-5,-1,3,3,0,-2) T=222 y=0 old=27 tests=6 passes=0
cost 17:
1: (-9,-2,0,1,1,2) T=782 y=1 old=97 tests=30 passes=0
2: (-8,-4,-1,2,1,-1) T=238 y=3 old=29 tests=8 passes=0
3: (-8,-3,-2,2,1,-1) T=1102 x,y,d=2,3,-1 old,new=58,79 tests=122 passes=2
4: (-7,-3,2,2,-1,2) T=686 x,y,d=0,1,-1 old,new=52,33 tests=22 passes=0
5: (-7,-2,-1,2,0,-3) T=1838 x,y,d=0,3,1 old,new=74,155 tests=75 passes=0
6: (-7,-2,0,0,1,-3) T=1406 x,y,d=3,1,-1 old,new=26,149 tests=41 passes=0
7: (-7,-2,1,1,0,4) T=1038 x,y,d=0,1,-1 old,new=76,53 tests=18 passes=0
8: (-6,-6,-1,2,-1,1) T=238 y=3 old=29 tests=5 passes=0
9: (-6,-5,1,2,1,2) T=6126 x,y,d=3,0,-1 old,new=464,301 tests=1918 passes=0
10: (-6,-4,-3,1,2,-1) T=2526 x,y,d=2,3,1 old,new=284,31 tests=317 passes=0
11: (-6,-4,1,3,-1,-2) T=382 x,y,d=1,3,1 old,new=16,31 tests=33 passes=0
12: (-6,-3,-2,1,2,3) T=718 y=2 old=89 tests=22 passes=0
13: (-6,-3,2,2,-1,3) T=750 x,y,d=2,3,1 old,new=38,55 tests=14 passes=0
14: (-6,-2,1,1,0,5) T=1070 x,y,d=2,3,1 old,new=56,77 tests=14 passes=0
15: (-6,-1,-1,-1,4,4) T=6222 x,y,d=2,0,1 old,new=86,691 tests=419 passes=0
16: (-6,-1,0,0,1,5) T=878 x,y,d=2,3,-1 old,new=44,65 tests=14 passes=0
17: (-6,-1,3,3,2,-2) T=542 x,y,d=0,2,-1 old,new=56,11 tests=17 passes=0
18: (-5,-4,0,1,2,3) T=366 x,y,d=1,2,-1 old,new=22,23 tests=2 passes=0
19: (-5,-4,2,1,2,3) T=398 x,y,d=1,2,1 old,new=26,23 tests=2 passes=0
20: (-5,-3,4,2,-2,1) T=1230 x,y,d=2,0,-1 old,new=12,141 tests=95 passes=0
21: (-5,-2,-2,0,3,3) T=2382 x,y,d=3,1,-1 old,new=256,41 tests=198 passes=0
22: (-5,-2,-1,2,0,5) T=2126 x,y,d=0,3,1 old,new=68,197 tests=77 passes=0
23: (-4,-4,3,1,1,4) T=3918 x,y,d=1,3,1 old,new=58,431 tests=227 passes=0
24: (-4,-3,-1,0,3,4) T=8942 x,y,d=3,0,-1 old,new=654,463 tests=2517 passes=0
25: (-4,-3,0,3,-1,4) T=1998 x,y,d=1,2,-1 old,new=86,163 tests=96 passes=0
26: (-4,-3,0,3,4,-1) T=238 y=2 old=29 tests=2 passes=0
27: (-4,-3,1,3,-2,-4) T=926 x,y,d=2,0,1 old,new=52,63 tests=75 passes=0
cost 18:
1: (-10,-3,-1,2,1,1) T=190 y=3 old=23 tests=6 passes=0
2: (-10,-1,-1,-1,2,-3) T=862 y=2 old=107 tests=9 passes=0
3: (-9,-4,-1,2,1,-1) T=254 y=3 old=31 tests=8 passes=0
4: (-9,-3,-1,-1,2,-2) T=7790 y=0 old=973 tests=484 passes=0
5: (-9,-3,1,2,0,1) T=814 y=0 old=101 tests=74 passes=0
6: (-9,-1,-1,0,2,3) T=1966 y=0 old=245 tests=54 passes=0
7: (-8,-3,3,2,-1,1) T=462 y=3 old=57 tests=13 passes=0
8: (-7,-6,-1,2,-1,1) T=254 y=3 old=31 tests=2 passes=0
9: (-7,-5,-1,-1,2,-2) T=9326 y=0 old=1165 tests=430 passes=0
10: (-7,-5,0,1,-2,1) T=542 y=2 old=67 tests=5 passes=0
11: (-7,-5,0,1,1,-2) T=1198 y=1 old=149 tests=32 passes=0
12: (-7,-4,0,1,-3,1) T=4110 y=1 old=513 tests=267 passes=0
13: (-7,-4,0,1,1,-3) T=1502 y=1 old=187 tests=26 passes=0
14: (-7,-4,1,3,-1,-2) T=78 y=1 old=9 tests=2 passes=0
15: (-7,-3,-1,3,0,2) T=1438 y=0 old=179 tests=123 passes=0
16: (-7,-3,3,1,2,2) T=5102 y=0 old=637 tests=554 passes=0
17: (-7,-2,0,3,-1,3) T=1198 y=1 old=149 tests=30 passes=0
18: (-7,-2,0,3,3,-1) T=3038 y=1 old=379 tests=572 passes=0
19: (-7,-2,1,0,3,3) T=1534 y=3 old=191 tests=32 passes=0
20: (-7,-1,-1,-1,4,4) T=7358 y=0 old=919 tests=413 passes=0
21: (-7,-1,3,4,-1,-2) T=1502 y=0 old=187 tests=143 passes=0
22: (-7,3,0,1,3,-2) T=2334 y=1 old=291 tests=269 passes=0
23: (-6,-5,-3,1,2,-1) T=3566 y=2 old=445 tests=343 passes=0
24: (-6,-2,-1,3,5,-1) T=350 y=3 old=43 tests=2 passes=0
25: (-6,-1,0,-1,3,5) T=302 y=2 old=37 tests=0 passes=0
26: (-5,-5,1,0,-4,1) T=5534 y=0 old=691 tests=305 passes=0
27: (-5,-5,1,2,-3,0) T=638 y=0 old=79 tests=20 passes=0
28: (-5,-4,0,1,1,-5) T=542 y=1 old=67 tests=5 passes=0
29: (-5,-4,0,3,-1,-3) T=222 y=1 old=27 tests=2 passes=0
30: (-5,-3,3,-2,-2,-3) T=446 y=0 old=55 tests=2 passes=0
31: (-5,-3,3,1,-2,-4) T=846 y=0 old=105 tests=25 passes=0
32: (-5,-3,3,1,0,4) T=2366 y=0 old=295 tests=88 passes=0
33: (-5,-3,4,1,0,3) T=254 y=2 old=31 tests=2 passes=0

```
These are independent exact JS/BigInt computations actually executed; no actual Python/Lean run claimed. The executed first pass kept all odd d options and matched this table; the coprime tie audit verifies the filtered valid PR11 alternatives keep the same bound in every case. The code below explicitly filters by gcd in its final reproduction.

## 3. Actual group witness excludes both cost17 marked survivors

The sole surviving row M offdiagonals is (-8,-3,-2,2,1,-1), so
    M=[[13,-8,-3,-2],[-8,5,2,1],[-3,2,2,-1],[-2,1,-1,2]],
    F=(Mhat0)^−1=[[3,-5,-4],[-5,9,7],[-4,7,6]].
Both marked braids have trace46 and vertex0 moment10, with precisely:
    A: U²V²², inner permutation (1,2,3), η=−1, full twist +4;
    B: U²²V², inner permutation (3,2,1), η=+1, full twist −4.
They may be equivalent, but we need not assert it because both admit explicit nontrivial finite group images.

The actual pure braid-axis exterior has π₁ generated by disk free generators a,b,c and outer μ0 with relation μ0^−1 x μ0=β(x) for each x (the actual PR11 convention). Its true pure peripheral parallel is μ0 w_i for β(x_i)=w_i x_i w_i^−1, up to powers of x_i. Its true marked time-one meridian μ_i= μ0 w_i x_i^{k_i} is uniquely specified by the actual homology relation μ_i−μ0=Σ_j F_ij s_j, with x_i=η s_perm(i). Thus target exponent matrix T_ij=η F_perm(i),perm(j), so k_i=T_ii−(own exponent of w_i). Offdiagonal entries computed from w_i agree precisely, confirming actual peripheral marks. This is genuine actual van Kampen, not a group guessed from linking. The true full filled group is
    <a,b,c | w_i x_i^{k_i}=1, i=1,2,3>.
Indeed μ0=1 and these three actual meridian relations imply β(x_i)=x_i, so the old suspension relations add nothing. The peripheral conjugating words are determined up to trailing powers of the appropriate generator by its free group centralizer; the correction precisely absorbs that ambiguity. This is the same true marking as PR11 §1 and §4.

Artin positive σ_i sends x_i→x_i x_{i+1} x_i^−1, x_{i+1}→x_i. Thus its square conjugates that pair by their product; a positive central full twist conjugates all by T=abc. Put P=ab.

For mark A, applying the exact function composition of U² followed by V²² and full twist+4 gives
    D=P b P^−1 c;
    w_a=T⁴P, w_b=T⁴D^−11P, w_c=T⁴D^−11.
Target diagonal (-3,-9,-6) and these actual exponents give k=(-8,-3,+1). The actual relators are therefore T⁴ P a^−8, T⁴ D^−11 P b^−3, T⁴ D^−11 c.
Assign matrices modulo13:
    a=[[0,1],[12,5]], b=[[0,2],[6,2]], c=[[1,12],[2,12]].
Each determinant1. Their P,T,D compute [[6,2],[4,8]], [[10,5],[7,1]], [[7,0],[7,2]]. Substituting the three compact actual relators yields each −I. Thus these matrices yield a genuine homomorphism of the FULL actual filled group to PSL₂(F13), with a nontrivial image (a is not ±I).

For mark B, exact function composition U²², V², full twist−4 yields
    D=P¹¹ b P^−11 c;
    w_a=T^−4 P¹¹, w_b=T^−4 D^−1 P¹¹, w_c=T^−4 D^−1.
The actual permuted diagonal is (6,9,3), hence k=(-1,+3,+8). The actual relators T^−4 P¹¹ a^−1, T^−4 D^−1 P¹¹ b³, T^−4 D^−1 c⁸ have the exact nontrivial PSL₂(F13) representation
    a=[[0,1],[12,0]], b=[[0,2],[6,2]], c=[[6,7],[9,2]].
Each determinant1; P,T,D compute [[6,2],[0,11]], [[2,7],[8,9]], [[3,0],[12,9]]. Three relator products are −I,−I,+I. This is again genuine nontrivial finite image; the group cannot be trivial. Full iterative Artin word products were independently evaluated and give precisely these same scalar matrices (no identification from determinant/order alone).

Both actual marked books therefore contradict the supplied actual simply-connected central comparison. This excludes every cost17 row together with the trace/moment proof. Combining costs≤15 prior, costs16/18 zero, and actual group proof at17 gives central≥19, β≥28 for the specified genuine four-vertex center. No arbitrary-source forcing.

## 4. Self-contained exact JS reproduction
Combinatorial search and trace recurrence within exact Number integer range (trace≤9326), formal Taylor coefficients and rational moment tests BigInt. Original actual topology proof inputs supplied by exact PRs, not formalized by this code. Run with ordinary Node JS. Small `console.log` outputs final exact cases and finite matrices.
```js

const verts=[0,1,2,3],edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([i,j]);
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]));}
const p4=perms(verts),p3=perms([1,2,3]);
function* rows(cost,p=[]){let left=6-p.length;if(!left){if(!cost)yield p;return;}for(let n=1;n<=cost-left+1;n++)for(const z of n===2?[-2,0,2]:[-n,n])yield*rows(cost-n,[...p,z])}
function matrix(row){let M=verts.map(()=>[0,0,0,0]);edges.forEach(([i,j],k)=>{let z=row[k];M[i][j]=M[j][i]=-z;M[i][i]+=z;M[j][j]+=z;});return M}
function cof(m){let a=m[1][1],b=m[1][2],c=m[1][3],d=m[2][2],e=m[2][3],f=m[3][3];return a*d*f+2*b*c*e-a*e*e-d*c*c-f*b*b;}
function pants(m){let tau=cof(m);return verts.map(x=>{let a={};for(let i of verts.filter(i=>i!==x)){let [j,k]=verts.filter(j=>j!==x&&j!==i);a[i]=tau*(m[x][j]*m[x][k]-m[x][x]*m[j][k]);}return a})}
function exclude(o,t){if(o<=4&&Math.min(...t.map(Math.abs))<=1)return true;for(let [a,b,c] of perms(t)){if(Math.abs(a)===2&&((2*b===-3*a&&o>=1&&o<=5)||(b===-2*a&&2*c===-5*a&&o===2)||(b===-a&&Math.abs(c)>5&&o===4)))return true;}return false}
function cmp(a,b){for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]-b[i]}return 0}
function rep(m){let min=null;for(const p of p4)for(const s of [-1,1]){let a=edges.map(([i,j])=>s*m[p[i]][p[j]]);if(!min||cmp(a,min)<0)min=a}return min}
function frontier(cost){let r=new Map(),total=0,unit=0,surv=0;for(let z of rows(cost)){total++;let m=matrix(z);if(Math.abs(cof(m))!==1)continue;unit++;let n=pants(m);if(verts.some(x=>exclude(Math.abs(m[x][x]),Object.values(n[x]))))continue;surv++;let a=rep(m),key=a.join(',');r.set(key,(r.get(key)||0)+1);}return {total,unit,surv,rs:[...r].map(([a,c])=>[a.split(',').map(Number),c]).sort((a,b)=>cmp(a[0],b[0]))}}
function lens(p){return Math.abs(p)||2}
function up(slopes){return Math.min(...perms(slopes).filter(([[a,b],[c,d],[e,f]])=>c%2||e%2).map(([[a,b],[c,d],[e,f]])=>Math.abs(a)*lens(c*f+e*d)+Math.abs(b)*lens(c)*lens(e)))}
function choices(m,n){let rs=[];for(let y of verts){if(verts.every(i=>Math.abs(m[i][y])%2===1)){let old=up(Object.values(n[y]).map(a=>[a,1]));rs.push({T:8*(1+old)-2,y,kind:"single",old});}}
for(let x of verts)for(let y of verts.filter(y=>y!==x)){let z=-m[x][y];if(! (z%2)||m[x][x]%2)continue;if(!m.every(r=>Math.abs(r[x]+r[y])%2))continue;let old=up(Object.values(n[x]).map(a=>[a,1]));for(let d of [-1,1,1-m[x][x],-1-m[x][x]]){let u=d*n[y][x]+1,[b,c]=verts.filter(i=>i!==x&&i!==y).map(i=>n[y][i]);let o=Math.abs(u*(b+c)+d*b*c);if(!(o%2))throw Error("o even");let nw=up([[u,d],[b,1],[c,1]]);rs.push({T:8*(old+Math.abs(d)+nw)-2,x,y,d,old,nw,kind:"pair"});}}return rs.sort((a,b)=>a.T-b.T)}
function gap(vals){let [a,b,c]=vals.slice().sort((a,b)=>a-b);return [Math.min(b-a,c-b),Math.max(b-a,c-b)]}
function getM(a){return matrix(a.map(x=>-x))}

function* marks(F,cr){for(let p of p3)for(let s of [-1,1]){let sh=p.map((i,j)=>s*F[i-1]-cr[j]/2);if(sh.every(x=>x===sh[0]))yield [p,s,sh[0]];}}
const C=[[1n],[1n,1n],[1n,2n,1n],[1n,3n,3n,1n],[1n,4n,6n,4n,1n]];
const ex=w=>{w=BigInt(w);return [1n,w,w*w,w*w*w,w*w*w*w]};
const add=(a,b,f=1n)=>a.map((x,i)=>x+f*b[i]);
function shift(a,w){const e=ex(w);return a.map((_,i)=>{let s=0n;for(let j=0;j<=i;j++)s+=C[i][j]*a[j]*e[i-j];return s})}
function deriv(m,runs,mark,v){let [perm,sign,tw]=mark,[p,q,r]=perm.map(i=>sign*(m[i][0]+v*m[i][1])),start=[p,q,r];let time=1+tw*(p+q+r),det=2*time;let a=ex(0),d=ex(0),b=[0n,0n,0n,0n,0n],c=b.slice();for(let i=0;i<runs.length;i++){for(let j=0;j<runs[i];j++){if(i%2===0){[a,c]=[add(b,shift(a,q),-1n),add(d,shift(c,q),-1n)];det+=q;[p,q]=[q,p]}else{[b,d]=[add(a,shift(b,-q),-1n),add(c,shift(d,-q),-1n)];det-=q;[q,r]=[r,q]}}}
if(p!==start[0]||q!==start[1]||r!==start[2])throw Error("nonpure");
return add(add(ex(0),ex(det)),shift(add(a,d),time),-1n)}
function moment(m,runs,mark){let a,mag;if(m[0][3]!==0){a=deriv(m,runs,mark,0);mag=Math.abs(m[0][1]*m[0][2]*m[0][3]);}else{a=[0n,0n,0n,0n,0n];for(let [v,k] of [[-2,1],[-1,-8],[1,8],[2,-1]]) a=add(a,deriv(m,runs,mark,v),BigInt(k));mag=12*Math.abs(m[3][1]*m[0][1]*m[0][2]);}
let [z,o,t,th,f]=a;if(z!==0n||o!==0n||!(t===2n*BigInt(mag)||t===-2n*BigInt(mag))||!mag)throw Error("lead wrong "+JSON.stringify({m,mark,runs,mag,arr:a.map(String)}));
let sq=BigInt(m[0].slice(1).reduce((a,x)=>a+x*x,0));let num=6n*f*t-4n*th*th-3n*(sq-1n)*t*t,den=72n*t*t;
if(num%den)throw Error("not integer "+num+"/"+den);return num/den}
function allowed(m,n){let [a,b,c]=Object.values(n[0]),D=a*b+b*c+c*a,p=Math.abs(D);if(p!==Math.abs(m[0][0])||p<=0||Math.min(...[a,b,c].map(Math.abs))<=1)throw Error("bad moment row");let sig=Math.sign(a)+Math.sign(b)+Math.sign(c)-Math.sign(D*a*b*c);
let ln=BigInt((a+b+c-3*sig)*D+a*b*c+2*(a+b+c)),ld=24n*BigInt(D),num0=BigInt((p-1)*(p-2));
return [-1n,1n].map(s=>[num0*ld+s*24n*BigInt(p)*ln,24n*ld])}
function runTest(vectors){let cases=vectors.map(({r,T,F})=>{let m=getM(r),n=pants(m);return {r,m,n,T,F,allow:allowed(m,n),count:0,matches:[]}});let keyed=new Map();for(let i=0;i<cases.length;i++){let k=gap(cases[i].F).join(",");(keyed.get(k)||keyed.set(k,[]).get(k)).push(i)}
let lim=Math.max(...cases.map(x=>x.T.T));let runs=[],cr=[0,0,0],nodes=0,pure=0;
function rec(a,b,c,d,i,j,k){let max=Math.floor((lim-a-d-b)/(a+c));if(runs.length)max=Math.min(max,runs[0]);for(let u=1;u<=max;u++){let B=b+u*a,D=d+u*c,[x,y]=u%2?[j,i]:[i,j];cr[k]+=u;runs.push(u);
for(let v=1;v<=Math.floor((lim-a-D)/B);v++){nodes++;let A=a+v*B,Cc=c+v*D,[y1,z1]=v%2?[k,y]:[y,k];cr[x]-=v;runs.push(v);
if(x===0&&y1===1&&z1===2){pure++;if(cr.some(k=>k%2))throw Error("cross odd");let key=gap(cr.map(x=>x/2)).join(",");for(let ix of keyed.get(key)||[]){let q=cases[ix];if(A+D>q.T.T)continue;for(let mark of marks(q.F,cr)){let M=moment(q.m,runs,mark);q.count++;if(q.allow.some(([n,d])=>M*d===n)){q.matches.push({trace:A+D,runs:runs.slice(),mark,M:String(M)});}}}}
if(A+D+B+A+Cc<=lim)rec(A,B,Cc,D,x,y1,z1);runs.pop();cr[x]+=v;}
runs.pop();cr[k]-=u;}}
rec(1,0,0,1,0,1,2);return {limit:lim,nodes,pure,cases:cases.map(q=>({r:q.r,T:q.T,count:q.count,allowed:q.allow.map(x=>x.map(String)),matches:q.matches}))}}

function red(w){let s=[];for(let x of w){if(s.length&&s[s.length-1]===-x)s.pop();else s.push(x);}return s}
function inv(w){return [...w].reverse().map(x=>-x)}
function mul(...ws){return red(ws.flat())}
function subst(word,f){return mul(...word.map(x=>x>0?f[x-1]:inv(f[-x-1])))}
function autoWord(runs,tw){let u=[[],[],[]],p=[1,2,3];for(let h=0;h<runs.length;h++)for(let j=0;j<runs[h];j++){let ix=h%2,gen=ix===0?1:-2;let fs=u.map((w,i)=>mul(w,[p[i]],inv(w)));let I=Math.abs(gen)-1,oldU=u.map(x=>x.slice()),oldP=p.slice();if(gen>0){u[I]=mul(fs[I],oldU[I+1]);p[I]=oldP[I+1];u[I+1]=oldU[I];p[I+1]=oldP[I]}else{u[I]=oldU[I+1];p[I]=oldP[I+1];u[I+1]=mul(inv(fs[I+1]),oldU[I]);p[I+1]=oldP[I]}}
if(p.some((x,i)=>x!==i+1))throw Error("nonpure");
let w=tw>=0?Array(tw).fill([1,2,3]).flat():Array(-tw).fill([-3,-2,-1]).flat();return u.map(x=>mul(w,x))}
function inv3(m){let a=m.slice(1).map(r=>r.slice(1));let det=cof(m);return a.map((r,i)=>r.map((x,j)=>{let I=[0,1,2].filter(k=>k!==j),J=[0,1,2].filter(k=>k!==i);return ((i+j)%2?-1:1)*(a[I[0]][J[0]]*a[I[1]][J[1]]-a[I[0]][J[1]]*a[I[1]][J[0]])/det}))}
function exps(w){return [1,2,3].map(i=>w.reduce((a,x)=>a+(x===i?1:x===-i?-1:0),0))}
function cyclic(w){w=red(w);while(w.length>1&&w[0]===-w[w.length-1])w=w.slice(1,-1);return w}
function rels(row,match){let m=getM(row),F=inv3(m),[perm,s,tw]=match.mark,u=autoWord(match.runs,tw);let tar=perm.map(i=>perm.map(j=>s*F[i-1][j-1]));let out=[];for(let i=0;i<3;i++){let e=exps(u[i]);if(tar[i].some((x,j)=>i!==j&&x!==e[j]))throw Error("off diag mismatch "+JSON.stringify({tar,e,u,i}));let k=tar[i][i]-e[i];let rel=cyclic(mul(u[i],Array(Math.abs(k)).fill((i+1)*Math.sign(k))));out.push({u:u[i],e,k,rel});}return {m,F,tar,out}}

function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a;}
function ok(a){if(!a)throw Error("assertion failed")}
for(let cost of [16,17,18]){
 const f=frontier(cost);
 const expected={16:[375264,4320,384,8],17:[532236,7080,1296,27],18:[736104,6816,1584,33]}[cost];
 ok([f.total,f.unit,f.surv,f.rs.length].every((x,i)=>x===expected[i]));
 ok(f.rs.every(([,c])=>c===48));
 const vectors=f.rs.map(([r,c])=>{
    let m=getM(r),n=pants(m);
    // The parent proof does NOT need the newly proposed odd-torsion extension:
    let T=choices(m,n).filter(q=>q.kind==="single"||gcd(m[q.x][q.x]+q.d,m[q.x][q.y])===1)[0];ok(T);
    // As in the original moment test, put the at-most-one zero outer linking at label 3.
    let z0=m[0].slice(1);ok(z0.filter(z=>z===0).length<=1);
    let old_r=r;
    if(z0[2]!==0&&z0.includes(0)){let p=[0,1,2,3],i=z0.indexOf(0)+1;[p[i],p[3]]=[p[3],p[i]];m=p.map(i=>p.map(j=>m[i][j]));n=pants(m);r=edges.map(([i,j])=>m[i][j]);z0=m[0].slice(1)}
    let F=[1,2,3].map(i=>n[i][0]);ok(new Set(F).size===3);
    if(z0[2]===0)ok(m[3][1]!==0&&z0[0]!==0&&z0[1]!==0);
    return {r,old_r,c,T,F};
 });
 let ans=runTest(vectors);
 let expectCounts={16:[73,5,250,2,141,30,415,6],17:[30,8,122,22,75,41,18,5,1918,317,33,22,14,14,419,14,17,2,2,95,198,77,227,2517,96,2,75],18:[6,9,8,484,74,54,13,2,430,5,32,267,26,2,123,554,30,572,32,413,143,269,343,2,0,305,20,5,2,2,25,88,2]}[cost];
 ok(ans.cases.every((c,i)=>c.count===expectCounts[i]));
 let expectedRuns={16:[5838,2468503,413042],17:[8942,5473073,914223],18:[9326,5921781,988908]}[cost];
 ok([ans.limit,ans.nodes,ans.pure].every((n,i)=>n===expectedRuns[i]));
 let M=ans.cases.filter(c=>c.matches.length);
 if(cost!==17)ok(M.length===0);
 else {
  ok(M.length===1&&M[0].r.join(",")==="-8,-3,-2,2,1,-1");
  ok(M[0].matches.length===2);
  const samples=[[[0,1,12,5],[0,2,6,2],[1,12,2,12]],[[0,1,12,0],[0,2,6,2],[6,7,9,2]]];
  const md=x=>(x%13+13)%13, mm=(a,b)=>[md(a[0]*b[0]+a[1]*b[2]),md(a[0]*b[1]+a[1]*b[3]),md(a[2]*b[0]+a[3]*b[2]),md(a[2]*b[1]+a[3]*b[3])], mi=a=>[a[3],md(-a[1]),md(-a[2]),a[0]];
  for(let i=0;i<2;i++){let match=M[0].matches[i],rr=rels(M[0].r,match),S=samples[i];ok(S.every(a=>md(a[0]*a[3]-a[1]*a[2])===1));let Rr=rr.out.map(({rel})=>rel.reduce((a,x)=>mm(a,x>0?S[x-1]:mi(S[-x-1])),[1,0,0,1]));ok(Rr.every(q=>q[1]===0&&q[2]===0&&q[0]===q[3]&&(q[0]===1||q[0]===12)));console.log("PSL2(13)",match,Rr);}
 }
 console.log(cost,JSON.stringify(ans));
}

```
The final coprime-filtered checker was independently rerun twice and all assertions passed; this is finite computer-assisted exclusion under the stated geometric hypotheses, not a formal Lean proof.
