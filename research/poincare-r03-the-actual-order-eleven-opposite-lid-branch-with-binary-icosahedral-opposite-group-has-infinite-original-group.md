# The actual order-eleven opposite-lid branch with binary icosahedral opposite group has infinite original group

## 1. A marked finite-character theorem, not a manifold recognition

Keep the actual opposite-lid chart and genuine group comparison of [the marked double-slope quotient](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md). In particular its actual R generator and its actual H pair give
\[
 \Omega_\rho=(C_p*G)/\langle\!\langle a^q b a^{-1}d\rangle\!\rangle ,
 \qquad G=\pi_1(X_H),\qquad \langle b,d\rangle=G.
\]
Assume the **abstract** opposite group is \(G=2I=\mathrm{SL}_2(\mathbb F_5)\), not that its opposite manifold has been recognized. The actual opposite charge is therefore one. Assume \(p=7\) or \(11\) and \(q=-2\) or \((-2)^{-1}\) modulo \(p\). These are exactly the possible orders for the negative-two or inverse-negative-two exceptional unit-charge residues of the actual [signed linking congruence](poincare-r03-the-actual-general-opposite-lid-charge-has-a-signed-quadratic-linking-register.md): substituting \(q=-2\) into \((q-1)^2\equiv\pm q\pmod p\) gives \(p\mid 7\) or \(11\). Conversely at either of these two prime orders the unit linking congruence allows only these two foot residues: reducing its two quadratics modulo 7 or 11 gives the roots −2 and (−2)⁻¹ for one sign, and no roots for the other sign. The following result also follows directly under the stated numerical hypotheses without this charge calculation.

The \(q=(-2)^{-1}\) case becomes \(q=-2\) by cyclically rotating the marked relator to \(a^{-1} d a^q b\), replacing its cyclic-factor generator by \(a'=a^{-q}\), and swapping the actual ordered pair. Henceforth the displayed actual relation is \(a^{-2}ba^{-1}d=1\). No arbitrary pair is substituted for the actual pair: the computation below covers **every ordered generating pair of the same abstract \(G\)** and can therefore be applied to whichever pair the real H plate loops supply.

For \(p=11\), **all** such pairs have a finite-field projective representation of this actual quotient in which the image of the actual cyclic generator has order \(11\). For \(p=7\), the same conclusion holds for every such pair except possibly those whose projective orders in \(G/Z(G)=A_5\) are
\[
  \bigl(o(\bar b),o(\bar d),o(\bar b\bar d)\bigr)
  \in\{(3,5,2),(3,5,3),(5,3,2),(5,3,3)\}.
\]
There are exactly 9120 ordered generating pairs in the fixed 120-element model; the explicit witnesses cover 9120 for \(p=11\), and 7200 for \(p=7\), leaving 1920 unexcluded in the four indicated marked order rows. These counts refer to ordered group-element pairs, not inequivalent actual manifolds or geometric realizations. They are invariant under the indicated cyclic-word change of generator.

By the [group-only finite integral homology sphere result](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md), any **finite original** group is abstractly trivial or \(2I\), and neither such group nor its quotients has an element of odd order 7 or 11. The actual original group surjects onto \(\Omega_\rho\). The constructed images thus exclude every finite original in these covered marked branches. No converse, exclusion of the four remaining rows at seven, or other original recognition is claimed.

## 2. Exact trace criteria in every characteristic used below

Use \(\varphi^2=\varphi+1\). The 120 unit quaternions in the replay are enumerated as numerator quadruples divided by two: the eight signed coordinate axes with entry 2, the sixteen independent sign choices on \((1,1,1,1)\), and the 96 even coordinate permutations of \((0,\pm1,\pm\varphi,\pm(\varphi-1))\). The replay checks all distinct elements, unit norms, closure, inverses, and centre. It also checks their reductions in the four-coordinate quaternion basis at \(\varphi=3\bmod5\) are all distinct. Since the quaternion algebra over \(\mathbb F_5\) is the matrix algebra by \(i=\operatorname{diag}(2,-2)\), \(j=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\), \(k=ij\), with the four matrices linearly independent, reduction gives a group embedded into \(\mathrm{SL}_2(\mathbb F_5)\). Both groups have order 120. This identifies the actual abstract \(2I\) with this exact model without a polytope classification or any manifold recognition.

For every algebraically closed odd-characteristic field, the same matrix construction with a square root of \(-1\) in place of 2 gives a group homomorphism to \(\mathrm{SL}_2\), for every root of \(\varphi^2-\varphi-1\). Its projectivization has kernel exactly the centre: it factors through the simple \(A_5\), and the image of \(i\) is nonscalar. This includes characteristic 3 or 5, although the witnesses below use neither. In characteristic two use the faithful projective model \(A_5=\mathrm{SL}_2(\mathbb F_4)\). Indeed the latter acts faithfully on the five points of its projective line, has order 60, and is thus the index-two subgroup \(A_5\) of the five-letter permutation group. Under an isomorphism with the marked quotient of the enumerated binary group, the trace in this model is 0 on involutions, 1 on order-three elements and one of the two roots of \(\varphi^2-\varphi-1\) on order-five elements. The two order-five classes are exchanged by squaring (as is directly seen from five-cycles); the two roots are exchanged by field squaring. The quaternion traces up to sign on the two order-five classes are \(\varphi,\varphi-1\), exchanged by the square-trace formula \(x\mapsto x^2-2\) up to sign as well. Thus we can align the two classes by composing the isomorphism with field squaring if necessary. Signs disappear in characteristic two. **All three** traces of the supplied marked pair \(b,d,bd\) in this genuine projective model are therefore the reductions of their quaternion traces, for either chosen root of \(\varphi^2-\varphi-1\).

Write signed traces \(X=\mathrm{tr}(B)\), \(Y=\mathrm{tr}(D)\), \(Z=\mathrm{tr}(BD)\) of the actual marked matrices in one of these models. In odd characteristic test both \((X,Y,Z)\) and \((X,-Y,-Z)\): replacing the lift of \(D\) by its negative changes no projective group action, but permits either central sign in the marked equation. The pair \(B,D\) is irreducible, since its projective images generate the nonsolvable \(A_5\), not a subgroup preserving a common line. A synthetic pair having the same three traces is simultaneously conjugate to it over the algebraic closure, in **all** characteristics. For clarity, if \(B\) has distinct eigenvalues, diagonalize it: the two traces of \(D,BD\) determine both diagonal entries of \(D\), and its determinant determines the product of its off-diagonal entries. This product is nonzero by irreducibility, and diagonal conjugation matches the two entries individually. If \(B\) has a repeated eigenvalue \(\epsilon\), it is not scalar by irreducibility, so put it into a Jordan form \(\epsilon I+\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)\). Then \(D_{21}=Z-\epsilon Y\ne0\) by irreducibility. The synthetic \(B\) cannot be scalar with these same traces. Put it into the same Jordan form and conjugate by an upper triangular unipotent matrix centralizing \(B\) to match \(D_{11}\). Trace and determinant then match \(D_{22},D_{12}\). These arguments are reversible and prove the exact conjugacy statement, with no generic irreducibility assumption on a second pair needed.

First let the characteristic be different from \(p\), and put \(A=\operatorname{diag}(\xi,\xi^{-1})\) with \(\xi\) of exact order \(p\). Set \(T=\xi+\xi^{-1}\), \(L_3=T^3-3T\). The desired equality in the chosen lifts is
\[
 D'=A(B')^{-1}A^2,\qquad B'=\begin{pmatrix}u&r\\s&v\end{pmatrix},\quad uv-rs=1.
\]
It is equivalent on the three traces to
\[
 X=u+v,\quad Y=\xi^{-3}u+\xi^3v,\quad Z=T+uv(L_3-T).
\]
Indeed \(B' A(B')^{-1} A^2\) has trace \(uv L_3-rs T\). The first two equations determine \(u,v\) and give \(uv=(XYL_3-X^2-Y^2)/(L_3^2-4)\). The denominator is nonzero: \(\xi^6\ne1\). Since \(L_3^2-4=(T^2-4)(T^2-1)^2\) and \(L_3-T=T(T^2-4)\), cancellation gives precisely
\[
 F_{X,Y,Z}(T)=(Z-T)(T^2-1)^2-T\{XY(T^3-3T)-X^2-Y^2\}=0 .
\]
Conversely solve the two linear equations and choose \(r=1,\ s=uv-1\). Defining \(D'\) from the equality gives determinant-one matrices and all three correct traces when \(F=0\). The preceding conjugacy proof then transports the matrices, including \(A\), to the actual marked pair. This proves both directions of the trace criterion, not just a necessary resultant test. It remains valid in characteristic two.

For \(p=7,11\) the exact real cyclotomic trace polynomials are
\[
 f_7=T^3+T^2-2T-1,\quad
 f_{11}=T^5+T^4-4T^3-3T^2+3T+1.
\]
This follows by expanding \(1+\sum_{j=1}^{(p-1)/2}(\xi^j+\xi^{-j})\) using the elementary recurrence \(L_{j+1}=T L_j-L_{j-1}\). If \(f_p(T)=0\), any root of \(\xi^2-T\xi+1=0\) satisfies \(\Phi_p(\xi)=\xi^{(p-1)/2}f_p(T)=0\). In characteristic different from \(p\) it has exact order \(p\). Let \(n\) be the integer determinant of multiplication by \(F_{X,Y,Z}\) on the free rank \(p-1\) algebra
\[
 \mathbb Z[\varphi,T]/(\varphi^2-\varphi-1,\ f_p(T)).
\]
In particular for every prime \(\ell\ne p\) dividing \(n\), that multiplication is singular in the finite-dimensional reduction modulo \(\ell\). Thus its element \(F\) is not a unit and lies in a maximal ideal, whose residue field gives a common zero of the three equations in the algebraic closure of \(\mathbb F_\ell\). If \(n=0\), the characteristic-zero analogue holds. All witness \(n\)'s used here in fact yield prime characteristics. The construction above proves that every such witness gives a representation of the actual quotient over a finite extension of its finite field, with \(A\) of projective order \(p\), since \(p\) is odd.

For characteristic \(p\) take instead \(A=I+\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)\), with exact projective order \(p\). Writing \(s=B'_{21}\), direct multiplication gives
\[
 \mathrm{tr}(D')=X-3s,\quad
 \mathrm{tr}(B'D')=2-2s^2,\qquad
 D'=A(B')^{-1}A^2.
\]
Hence the exact criterion is the existence of a root of \(\varphi^2-\varphi-1\) in the algebraic closure for which
\[
 s=(X-Y)/3\ne0,\qquad Z-2+2s^2=0.
\]
Necessity of \(s\ne0\) is irreducibility (otherwise \(B',D'\) are triangular); conversely take \(B'=\left(\begin{smallmatrix}0&-1/s\\s&X\end{smallmatrix}\right)\), define \(D'\) as above, and use the same simultaneous conjugacy. The division by three is valid for \(p=7,11\). If the quadratic in \(\varphi\) has no root in \(\mathbb F_p\), test both coordinates in its irreducible quadratic extension; otherwise test both roots separately. Finally all algebraic closure points in these finite-characteristic constructions lie in finite extensions because only finitely many algebraic coordinates are chosen.

## 3. Frozen exact computation

The standalone replay enumerates every ordered generating pair by multiplication closure from the identity, groups by its exact three traces in \(\mathbb Z[\varphi]\), and processes both lift signs. The 152 trace tuples each occur exactly 60 times. The norm calculation expands \(F\) as coefficients
\[
 (Z,\ X^2+Y^2-1,\ -2Z+3XY,\ 2,\ Z-XY,\ -1)
\]
in increasing \(T\)-degree. The basis of the quotient algebra consists of \(T^i\varphi^j\), \(0\le i<(p-1)/2,\ 0\le j<2\); multiplication columns are reduced by both monic relations. The determinant is a fraction-free integer Bareiss computation with every division tested exact. For assigning a witness, first use an odd prime different from \(p\) (the smallest available across signs), next the direct characteristic-\(p\) unipotent test, then characteristic two if either norm is even. No norm or candidate is rounded or sampled. The following exact output gives the number of marked ordered pairs handled by each step; the last field reports only the four unexcluded rows, and their two signed norms are both \(-1\). This does not assert that no other representation method can resolve them.

{
  "7": {
    "count": {
      "odd": 4320,
      "unipotent": 2400,
      "two": 480,
      "unresolved": 1920
    },
    "primes": {
      "29": 3360,
      "41": 480,
      "181": 480
    },
    "residual": {
      "3,5,2": 480,
      "3,5,3": 480,
      "5,3,2": 480,
      "5,3,3": 480
    },
    "unitNorms": {
      "-1,-1": 1920
    }
  },
  "11": {
    "count": {
      "odd": 8160,
      "unipotent": 960,
      "two": 0,
      "unresolved": 0
    },
    "primes": {
      "43": 960,
      "89": 960,
      "109": 1440,
      "131": 1920,
      "419": 960,
      "439": 480,
      "571": 960,
      "859": 480
    },
    "residual": {},
    "unitNorms": {}
  }
}

Untouched V8 replay (returns precisely the displayed object; no inputs or network required):

```javascript

const check=(x,msg)=>{if(!x)throw Error(msg)};
const a=(x,y)=>[x[0]+y[0],x[1]+y[1]],
      s=(n,x)=>[n*x[0],n*x[1]],
      m=(x,y)=>[x[0]*y[0]+x[1]*y[1],x[0]*y[1]+x[1]*y[0]+x[1]*y[1]];
const z=()=>[0,0], units=[];
const qkey=q=>q.flat().join(",");
for(let i=0;i<4;i++)for(let v of [-2,2]){let q=Array.from({length:4},z);q[i]=[v,0];units.push(q);}
for(let b=0;b<16;b++)units.push(Array.from({length:4},(_,i)=>[b>>i&1?1:-1,0]));
function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]));}
for(const P of perms([0,1,2,3])){let parity=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)parity^=+(P[i]>P[j]);if(parity)continue;
for(let b=0;b<8;b++){const q=[[0,0],[1,0],[0,1],[-1,1]].map((v,i)=>s(i&&!(b>>(i-1)&1)?-1:1,v));units.push(P.map(i=>q[i]));}}
const lookup=new Map(units.map((q,i)=>[qkey(q),i])),id=lookup.get("2,0,0,0,0,0,0,0"),minus=lookup.get("-2,0,0,0,0,0,0,0");
check(units.length===120&&lookup.size===120,"120 units");
check(new Set(units.map(q=>q.map(v=>((v[0]+3*v[1])%5+5)%5).join(","))).size===120,"faithful F5 reduction");
function product(x,y){let q=Array.from({length:4},z);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let sign=1;if(i&&j){if(i===j)sign=-1;else if((i%3)+1!==j)sign=-1;}let k=i^j;q[k]=a(q[k],s(sign,m(x[i],y[j])));}return q.map(v=>{check(v.every(x=>x%2===0),"integer numerator");return v.map(x=>x/2)});}
const tab=units.map(x=>units.map(y=>{const r=lookup.get(qkey(product(x,y)));check(r!==undefined,"closure");return r;}));
function pow(i,n){let j=id;while(n--)j=tab[j][i];return j}
for(let i=0;i<120;i++)check(tab[i].includes(id),"inverse");
check(units.every(q=>{const n=q.map(x=>m(x,x)).reduce(a,[0,0]);return n[0]===4&&n[1]===0;}),"unit norm");
const noncentral=units.map((_,i)=>i).filter(i=>i!==id&&i!==minus);
check(noncentral.every(i=>noncentral.some(j=>tab[i][j]!==tab[j][i])),"centre");
function gen(i,j){const seen=new Set([id]),queue=[id];for(let k=0;k<queue.length;k++)for(let v of [i,j]){const u=tab[queue[k]][v];if(!seen.has(u)){seen.add(u);queue.push(u);}}return seen.size;}
let standard=false,triples=new Map();
for(let i=0;i<120;i++)for(let j=0;j<120;j++)if(gen(i,j)===120){if(pow(i,2)===minus&&pow(j,3)===minus&&pow(tab[i][j],5)===minus)standard=true;
const tr=[units[i][0],units[j][0],units[tab[i][j]][0]],key=qkey(tr);if(!triples.has(key))triples.set(key,{tr,n:0});triples.get(key).n++;}
check(standard,"binary icosahedral presentation");
check(triples.size===152&&[...triples.values()].every(t=>t.n===60),"trace register");
function det(M){M=M.map(x=>x.slice());let d=1n,sign=1n;for(let i=0;i<M.length-1;i++){
if(M[i][i]===0n){let j=i+1;while(j<M.length&&M[j][i]===0n)j++;if(j===M.length)return 0n;[M[i],M[j]]=[M[j],M[i]];sign=-sign;}
const q=M[i][i];for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++){let n=M[j][k]*q-M[j][i]*M[i][k];check(n%d===0n,"Bareiss exact division");M[j][k]=n/d;}
for(let j=i+1;j<M.length;j++)M[j][i]=0n;d=q;}
return sign*M.at(-1).at(-1);}
function norm(p,tr){let [X,Y,Z]=tr.map(x=>x.map(BigInt)),XY=m(X,Y),f=p===7?[-1n,-2n,1n,1n]:[1n,3n,-3n,-4n,1n,1n],r=f.length-1;
const coeff=[Z,a(a(m(X,X),m(Y,Y)),[-1n,0n]),a(s(-2n,Z),s(3n,XY)),[2n,0n],a(Z,s(-1n,XY)),[-1n,0n]],cols=[];
for(let i=0;i<r;i++)for(let j=0;j<2;j++){let A=Array.from({length:r+6},()=>[0n,0n]);coeff.forEach((c,k)=>A[k+i]=m(c,j===0?[1n,0n]:[0n,1n]));
for(let k=A.length-1;k>=r;k--)for(let l=0;l<r;l++)A[k-r+l]=a(A[k-r+l],s(-f[l],A[k]));cols.push(A.slice(0,r).flat());}
return det(cols);}
function witness(n,p){if(n===0n)return 0;n=n<0n?-n:n;while(n%2n===0n)n/=2n;while(n%BigInt(p)===0n)n/=BigInt(p);if(n===1n)return null;for(let d=3n;d*d<=n;d+=2n)if(n%d===0n)return Number(d);return Number(n);}
function unipotent(p,tr){const mod=n=>((n%p)+p)%p, roots=[];for(let i=0;i<p;i++)if(mod(i*i-i-1)===0)roots.push(i);let inv=1;while(mod(3*inv)!==1)inv++;
const [X,Y,Z]=tr, S=s(inv,a(X,s(-1,Y))),F=a(a(Z,[-2,0]),s(2,m(S,S)));
if(roots.length)return roots.some(phi=>mod(S[0]+S[1]*phi)!==0&&mod(F[0]+F[1]*phi)===0);
return S.some(x=>mod(x)!==0)&&F.every(x=>mod(x)===0);
}
const order=x=>x[0]===0&&x[1]===0?2:x[1]===0&&Math.abs(x[0])===1?3:5;
let totals={};
for(const p of [7,11]){let count={odd:0,unipotent:0,two:0,unresolved:0},primes={},residual={},unitNorms={};
for(const {tr,n} of triples.values()){const tr2=[tr[0],s(-1,tr[1]),s(-1,tr[2])],norms=[norm(p,tr),norm(p,tr2)],w=norms.map(x=>witness(x,p)).filter(x=>x!==null);
if(w.length){count.odd+=n;const k=Math.min(...w);primes[k]=(primes[k]||0)+n;}
else if([tr,tr2].some(t=>unipotent(p,t)))count.unipotent+=n;
else if(norms.some(x=>x%2n===0n))count.two+=n;
else {count.unresolved+=n;const key=tr.map(order).join(",");residual[key]=(residual[key]||0)+n;const k=norms.map(String).join(",");unitNorms[k]=(unitNorms[k]||0)+n;}
}
totals[p]={count,primes,residual,unitNorms};
}
return totals;
```
