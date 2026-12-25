# The three actual positive product references have Casson invariant minus two by an independent Fox calculation

For the three [actual constructed positive reference comparisons](poincare-r03-three-explicit-marked-product-comparisons-have-genuine-positive-integral-homology-sphere-restorations.md), compute the restoring Alexander polynomial directly from the [marked product exterior presentations](poincare-r03-the-three-actual-product-reference-originals-have-explicit-balanced-two-generator-presentations.md). For \((n,m)=(3,23),(5,17),(9,11)\), set \(g_0=(nm+1)/2\) and let \(C_0(T)\) be the normalized Alexander polynomial of \(T(3,5),T(2,5),T(2,3)\), respectively. The result on the same actual restoring longitude frame is
\[
             \Delta_\rho(T)=\Delta_{T(n,m)}(T)\,C_0(T^n)
                    +T^{-g_0}(T-1)(T^{nm}-1).
\]
All three actual constructed integral homology spheres consequently have \(\lambda(Y)=-2\). These are calculations on the unconditional explicit references, not deductions from a Floer or actual page-minimality assumption. They agree exactly with the earlier [conditional Floer-side calculation](poincare-r03-every-actual-injected-nonunit-two-l-space-endpoint-has-original-correction-four-and-casson-minus-two.md). There is no assertion here about \(d(Y)\), actual L-space status, or occurrence among the supplied two-L-space comparisons.

## 1. The actual four-relator exterior, with its actual signed variable

For the actual exterior keep the full four-generator presentation with the four \(R_i\) of the [marked computation, §2](poincare-r03-the-three-actual-product-reference-originals-have-explicit-balanced-two-generator-presentations.md#2-the-marked-presentation-and-exact-reduction). Do not kill \(\mu\) in this calculation. Its actual integer heights on \(A,B,C,D\) are
\[
              (m(r-1),m(k-1),n(R-1),n(K-1)),
\]
where the smaller disk pair has \(k=2\) and \((r,K,R)\) is the actual ordered row. They are the genuine positive meridian variable because the exact actual restoring slope has height \(+1\) in that marking. All displayed relators have height zero.

The relator Fox rows over \(\mathbb Q[T^{\pm1}]\) are the cellular second boundary of the infinite cyclic covering of the presentation complex, up to transpose. Its \(H_1\) is the actual Alexander module over \(\mathbb Q\), since the presentation has the actual exterior fundamental group with the stated marked height. No claim is made that the presentation complex itself is a topological copy of the exterior. The first boundary is the row \(T^{h_i}-1\) in the four generators. Its gcd is \(T-1\), since the heights generate \(\mathbb Z\). Over the Laurent PID it can be changed by a unimodular map to \((T-1,0,0,0)\), and the first coordinate of every relator boundary is then zero. Hence the module's order is the gcd of all the \(3\times3\) minors of the displayed original Fox rows (these ideals are unchanged by unimodular changes); this includes all choices of deleted generator and deleted relation. No single potentially zero or extraneous minor is substituted for that gcd. The actual homology-sphere knot normalization is the symmetric Laurent polynomial of value one at \(T=1\); computing the primitive gcd over \(\mathbb Q\) therefore loses no scalar information.

The exact integer calculation in §3 uses the signed edge rule that a positive letter of current height \(d\) contributes \(T^d\) to its column, whereas a negative letter lowers the height first and contributes the negative of the corresponding lower power. It reduces the minors with primitive pseudo-Euclidean remainders; multiplication by a nonzero rational number or power of \(T\) does not affect the Laurent gcd. Centering at halfway across the resulting width and setting value one at \(T=1\) gives exactly the displayed formula coefficient-for-coefficient in each actual row. Here the known torus-knot polynomial is used only as a compact expression to check the computed finite Laurent polynomial; its usual uncentered expression is \((T^{ab}-1)(T-1)/((T^a-1)(T^b-1))\). In particular \(g(\rho)\ge g_0\) from the standard Alexander genus bound; the polynomial computation alone does not establish equality or fibredness.

## 2. Genuine positive Casson surgery

On the actual reference the alternate slope is positive \(nm\) in the true preferred basis and its actual target is the oriented lens sum \(L(n,2)\#L(m,k_0)\), \(k_0=4,3,3\). Apply the [Ni–Wu Casson–Walker surgery formula and lens calculation, Propositions 3.1 and 3.3, physical p. 10](https://arxiv.org/pdf/1009.4720#page=10) in the convention \(\lambda(L(a,b))=-s(b,a)/2\). Integer homology gives ordinary integral Casson on the original. The actual sign and the same knot's normalized polynomial give
\[
 \lambda(Y)=\lambda(L(n,2))+\lambda(L(m,k_0))
            -\lambda(L(nm,1))-\frac{\Delta_\rho''(1)}{2nm}.
\]
The exact second derivatives are \(634,896,1160\). The same integer replay computes the three finite Dedekind sums in each row and verifies the result \(-2\) in each. This proof concerns the bona fide constructed closed orientations, not a hypothetical recognition from homology or an inference from a Heegaard Floer value.

## 3. Standalone exact replay

```javascript
const P=(...a)=>{let p=new Map;for(const [j,x] of a){const y=x+(p.get(j)??0n);if(y)p.set(j,y);else p.delete(j)}return p};
const terms=p=>Array.from(p).sort((a,b)=>a[0]-b[0]),min=p=>terms(p)[0]?.[0],max=p=>terms(p).at(-1)?.[0];
const add=(a,b)=>P(...a,...b), scl=(a,x)=>P(...Array.from(a,([i,y])=>[i,x*y])), neg=a=>scl(a,-1n),sub=(a,b)=>add(a,neg(b));
const shift=(a,d)=>P(...Array.from(a,([i,x])=>[i+d,x])),mul=(a,b)=>P(...Array.from(a).flatMap(([i,x])=>Array.from(b,([j,y])=>[i+j,x*y])));
const dif=k=>P([k,1n],[0,-1n]);const val=(p,k)=>Array.from(p).reduce((s,[i,x])=>s+BigInt(i)**BigInt(k)*x,0n);
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function prim(a){if(!a.size)return a;let g=Array.from(a.values()).reduce(gcd,0n),d=min(a);if(a.get(max(a))<0n)g=-g;return P(...Array.from(a,([j,x])=>[j-d,x/g]));}
function pgcd(a,b){a=prim(a);b=prim(b);while(b.size){while(a.size&&max(a)>=max(b)){let d=max(a)-max(b),c=a.get(max(a)),e=b.get(max(b));a=prim(sub(scl(a,e),scl(shift(b,d),c)));}const t=a;a=b;b=t;}return prim(a);}
function div(a,b){let Q=P;let d=0;Q=P();while(a.size){const i=max(a)-max(b),q=a.get(max(a)),l=b.get(max(b));if(q%l||++d>3000)throw Error("not exact division");Q=add(Q,P([i,q/l]));a=sub(a,scl(shift(b,i),q/l));}return Q;}
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>add(s,scl(mul(x,det(A.slice(1).map(a=>a.filter((_,i)=>i!==j)))),j%2?-1n:1n)),P());}
function fox(w,h){let d=0,V=Array.from({length:h.length},()=>P());for(let t of w){let k=Math.abs(t)-1,si=Math.sign(t);if(si<0)d-=h[k];V[k]=add(V[k],P([d,BigInt(si)]));if(si>0)d+=h[k];}if(d!==0)throw Error("height");return V;}
function calc(G){const A=G.rel.filter(v=>v.length).map(w=>fox(w,G.h));let report=P();for(let i=0;i<4;i++)for(let j=0;j<4;j++){const d=det(A.filter((_,k)=>k!==i).map(a=>a.filter((_,k)=>k!==j)));report=pgcd(report,d);}
if(val(report,0)===-1n)report=neg(report);if(val(report,0)!==1n)throw Error("normalization");
const n=max(report);if(n%2)throw Error("even spread");
return shift(report,-n/2);}
function torus(n,m){const f=div(mul(dif(n*m),dif(1)),mul(dif(n),dif(m)));return shift(f,-((n-1)*(m-1))/2);}
function expected(n,m){const C=n===3?torus(3,5):n===5?torus(2,5):torus(2,3);return add(mul(torus(n,m),P(...Array.from(C,([j,c])=>[j*n,c]))),shift(mul(dif(1),dif(n*m)),-(n*m+1)/2));}
const rep=(a,j)=>Array(j).fill(a), abs=a=>a<0n?-a:a;
const rows=[[3,23,2,2,4,6,634],[5,17,2,3,3,6,896],[9,11,2,5,3,4,1160]];
function red(a,b){const n=gcd(a,b);return [a/n,b/n];}
const plus=([a,b],[c,d])=>red(a*d+b*c,b*d), minus=([a,b],[c,d])=>red(a*d-b*c,b*d);
function lens(a,b){let n=0n;for(let j=1;j<a;j++)n+=BigInt(2*j-a)*BigInt(2*((j*b)%a)-a);return red(-n,8n*BigInt(a)**2n);}
const out=[];
for(const [n,m,k,r,K,R,want] of rows){
 const rel=[
 [1,...rep(2,r),-4,-3,...rep(-4,R-1)],
 [1,...rep(2,r-1),1,2,-1,...rep(4,R-1),...rep(-3,K-1),-4,-3,...rep(-4,R-1)],
 [1,1,1,2,-1,...rep(4,R-1),...rep(-3,K),...rep(-4,R)],
 [1,1,2,-3,...rep(-4,R)]
 ];
 const h=[m*(r-1),m*(k-1),n*(R-1),n*(K-1)];const a=calc({rel,h}),t=expected(n,m);
 if(sub(a,t).size!==0||val(a,1)!==0n||val(a,2)!==BigInt(want))throw Error("wrong actual polynomial");
 const lam=minus(minus(plus(lens(n,2),lens(m,K)),lens(n*m,1)),red(BigInt(want),BigInt(2*n*m)));
 if(lam[0]!==-2n||lam[1]!==1n)throw Error("wrong signed Casson invariant");
 out.push({n,m,centredRange:[min(a),max(a)],nonzero:a.size,derivative:want,casson:String(lam[0])+"/"+String(lam[1])});
}
return out;
```
