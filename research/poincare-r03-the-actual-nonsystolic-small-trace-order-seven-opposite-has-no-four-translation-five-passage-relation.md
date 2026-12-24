# The actual nonsystolic small-trace order-seven opposite has no four-translation five-passage relation

Keep the genuine exceptional \(P(3,2)\) unit-charge common orbifold presentation with actual opposite \(T(3,7)\) up to mirror, with the original marked \(t,E,F,L\), with \(|\operatorname{tr}(tL)|/2=\cos(3\pi/7)\), and with projected \(L\) **nonsystolic**. There is no actual length-five relation with four translation entries and one reflection entry in the marked dihedral normal form. This does not remove the two-nonadjacent-translation pattern and does not assert an infinite original in this scope.

## 1. A true generating pair would leave exactly two trace magnitudes to test

Such a relation would make the genuine \(t,L\) generate the whole opposite group by the [actual five-passage narrowing](poincare-r03-actual-five-passage-torus-relations-have-only-two-marked-residual-patterns.md), and their projections would generate the actual Fuchsian \(\Delta(2,3,7)\). As in the [actual systolic phase analysis](poincare-r03-the-actual-small-trace-systolic-order-seven-opposite-has-an-exact-marked-residue-screen.md), write \(c\) for the primitive rotation of angle \(2\pi/7\) up to sign with \(tL=c^3\) projectively. In particular the **same** two projected elements \(t,c\) generate the whole triangle group in the putative relation.

Reflection in the line joining their centres inverts both these particular rotations, so normalizes their whole group. The full plane-isometry normalizer is the genuine \((2,3,7)\) reflection group: an orientation-preserving normalizer projects to a holomorphic automorphism of the quotient Riemann sphere, fixing its three cone points of distinct orders, hence is the identity there and belongs to \(\Delta\). The quotient complex structure is the ordinary sphere one, since the cyclic uniformizing charts at the cone points extend the holomorphic maps in their quotient coordinates. One of the standard triangle reflections is in the normalizer, which then gives exactly the orientation-reversing coset. Hence the joining line really is a mirror of this actual triangulation. So are the two further mirrors obtained by composing its reflection with \(t\) and \(c\): the first is perpendicular at the order-two centre, and the second makes angle \(\pi/7\) at the order-seven centre.

The two further mirrors must meet. Otherwise the open half-plane past the perpendicular mirror, on the side away from the \(c\)-centre, lies entirely inside the genuine sector at the \(c\)-centre of angle \(2\pi/7\) centred on the ray toward \(t\). Indeed each side of that sector is disjoint from, or asymptotic to, the perpendicular mirror and meets the \(c\)-centre side. The complement of the closed sector and that open half-plane are disjoint ping-pong domains: the half-turn sends the former inside the latter, and every nonidentity power of \(c\) sends the latter outside the closed sector. The normal form theorem for ping-pong would give \(C_2*C_7\), not the actual triangle group (their abelianizations already differ). It follows that the three true mirrors bound a genuine triangle with angles \(\pi/2,\pi/7,\beta\). The angle at the order-seven centre is \(\pi/7\), not its obtuse complement, by the angle sum with \(\pi/2\).

A reflection mirror cannot pass through a chamber interior, since a small symmetric neighbourhood there would force the reflection to stabilize a fundamental chamber. Thus the resulting triangle is a union of the actual chambers. Its area is at least that of one chamber, giving \(\beta\le\pi/3\). If the inequality is strict the crossing is a true order-seven vertex and \(\beta=\pi/7\) or \(2\pi/7\): a vertex of order two or three has no positive mirror angle less than \(\pi/3\). By the trace of the two-reflection product at that crossing, \(|\operatorname{tr}(t c)|/2=\cos\beta\). The rotation-centre formula from the actual systolic phase proof gives \(|\operatorname{tr}(t c^j)|/2=\cosh(d)|\sin(j\pi/7)|\), where \(d\) is the actual centre distance. Therefore the positive lift-trace of \(L\) is exactly
\[
      T=2\cos\beta\,\frac{\sin(3\pi/7)}{\sin(\pi/7)} .
\]
At \(\beta=\pi/3\) this is the genuine systolic trace, excluded here. With \(\alpha=2\cos(\pi/7)\) and \(T_1=\alpha^2-1\), the two remaining possibilities are \(T=(\alpha^2-2)T_1\) and \(T=\alpha T_1\). This uses only a necessary consequence of the very marked generating pair, not a claim that either is realized by an actual cap.

## 2. Exact finite algebra excludes both candidate shapes

Keep the genuine matrix conventions of the [large-order angle proof](poincare-r03-every-actual-torus-opposite-of-order-at-least-thirteen-has-an-infinite-common-quotient.md): \(C(u)=T_0 D(u),\ G(u)=T_0D(u)T_0\) with \(T_0\) the half-turn matrix, \(D(u)=\operatorname{diag}(u,u^{-1})\), and \(P(w)\) strictly positive. Here \(\lambda+\lambda^{-1}=T,\ X=\lambda^2,\ a^2=(2-\alpha)/(T^2-4),\ s^2=1+a^2,\ \tau=a/s\). A four-translation five-passage word would give
\[
 G(\lambda^i)D(\lambda^j)G(\lambda^k)D(\lambda^\ell)=\pm P(w)^{-1}
 \qquad(ijk\ell\ne0).
\]
If \(M=G(\lambda^i)D(\lambda^j)G(\lambda^k)\), this in particular requires \(M_{12}M_{21}=a^2\), independently of the last diagonal factor and of the real reflection phase \(w\).

For positive \(i\), the scaled coefficients \(A(i),D_i\) of the previous proof are \(\tau-1/(as(X^i-1)),\ \tau^{-1}+1/(as(X^i-1))\); for negative \(i\) they swap. In both trace cases, \(|A(1)|>2/25,\ A(2)>2/25,\ D_1<9,\ K=2-\alpha>19/100,\ a^2<3/50\), checked by exact rational intervals in the replay. By monotonicity of these coefficients thereafter, every magnitude \(|A(i)|,|D_i|\) for \(i\ne0\) is between \(2/25\) and \(9\). Put \(v=\lambda^j\). For \(v\ge25\) or \(v^{-1}\ge25\), the magnitude of each of the two scaled off-diagonal entries \(-A(i)v+D_k/v,\ A(k)v-D_i/v\) is at least \(2-9/25=41/25\). The omitted scaling factors have magnitude \(as|\lambda^i-\lambda^{-i}|\ge s\sqrt K\) for each \(i\ne0\). It follows that the unscaled off-diagonal product in absolute value is at least \((41/25)^2K^2>3/50>a^2\). Thus \(1/25<v<25\). The same argument for the genuine cyclic inverse bounds \(|k|\) as well. The real interval checks give \(|j|,|k|\le3\) in the first trace case and \(|j|,|k|\le2\) in the second.

For each of those finitely many signed pairs, put \(z=\lambda^k,\ u=\lambda^i\) and
\[
\begin{aligned}
 p&=-a^2v(z-z^{-1})+(s^2z-a^2/z)/v,&
 q&=s^2v(z-z^{-1})-(s^2z-a^2/z)/v,\\
 t'&=v(a^2z-s^2/z)-s^2(z-z^{-1})/v,&
 b'&=-v(a^2z-s^2/z)+a^2(z-z^{-1})/v .
\end{aligned}
\]
Direct multiplication gives \(M_{12}/(as)=p u+q/u,\ M_{21}/(as)=t' u+b'/u\). Writing \(U=u^2=X^i\), the necessary product equation is the quadratic
\[
          A U^2+B U+C=0,\quad
          A=pt',\quad B=pb'+qt'-1/s^2,\quad C=qb'.
\]
The following standalone rational interval check proves \(A,C\ne0\) in each case; it gives \(|B/A|,|C/A|,|B/C|,|A/C|<199\). Hence the Cauchy root bound in both directions gives \(1/200<U<200\). Exact interval checks of \(X^4>200\) and \(X^2>200\) for the first and second traces, respectively, leave \(|i|\le3\) or \(|i|\le1\). The replay then evaluates all corresponding nonzero \(i,j,k\) and proves each quadratic value strictly nonzero. No logarithm, floating-point root check, last exponent bound, or assumption about an unmarked centre register is used.

~~~js
const Q=10n**28n;
const ck=v=>{if(!v)throw Error("interval certificate")};
const fd=(a,b)=>{ck(b>0n);return a>=0n?a/b:-((-a+b-1n)/b)};
const cd=(a,b)=>-fd(-a,b);
const min=v=>v.reduce((x,y)=>x<y?x:y), max=v=>v.reduce((x,y)=>x>y?x:y);
const R=(a,b=1)=>[fd(BigInt(a)*Q,BigInt(b)),cd(BigInt(a)*Q,BigInt(b))];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{const z=x.flatMap(a=>y.map(b=>a*b));return [fd(min(z),Q),cd(max(z),Q)];};
const sign=x=>x[0]>0n?1:x[1]<0n?-1:0;
const abs=x=>sign(x)>0?x:sign(x)<0?neg(x):[0n,max([-x[0],x[1]])];
const div=(x,y)=>{if(sign(y)<0)return div(neg(x),neg(y));ck(sign(y)>0);const a=x.flatMap(v=>y.map(w=>fd(v*Q,w))),b=x.flatMap(v=>y.map(w=>cd(v*Q,w)));return [min(a),max(b)];};
const sq=x=>mul(x,x), one=R(1), zero=R(0);
const sf=x=>{ck(x>=0n);if(x===0n)return 0n;let a=x,b=(a+1n)/2n;while(b<a){a=b;b=(a+x/a)/2n;}return a;};
const rt=x=>[sf(x[0]*Q),sf(x[1]*Q)+1n];
const lt=(x,y)=>x[1]<y[0], gt=(x,y)=>lt(y,x);
const pw=(x,n)=>{if(n<0)return div(one,pw(x,-n));let t=one;while(n-->0)t=mul(t,x);return t;};
const fp=x=>x*x*x-Q*x*x-2n*Q*Q*x+Q*Q*Q;
let lo=R(18,10)[0],hi=R(181,100)[1]; ck(fp(lo)<0n&&fp(hi)>0n);
while(hi-lo>1n){const j=(hi+lo)/2n;if(fp(j)<0n)lo=j;else hi=j;}
const alpha=[lo,hi],K=sub(R(2),alpha),T1=sub(sq(alpha),one);
const ranges=[];
for(const [T,jm,im] of [[mul(sub(sq(alpha),R(2)),T1),3,3],[mul(alpha,T1),2,1]]){
 const L=mul(R(1,2),add(T,rt(sub(sq(T),R(4))))),X=sq(L);
 const aa=div(K,sub(sq(T),R(4))),ss=add(one,aa),tau=rt(div(aa,ss)),ar=rt(mul(aa,ss));
 const A1=sub(tau,div(one,mul(ar,sub(X,one))));
 const A2=sub(tau,div(one,mul(ar,sub(sq(X),one))));
 const D1=add(div(one,tau),div(one,mul(ar,sub(X,one))));
 ck(gt(abs(A1),R(2,25))&&gt(A2,R(2,25))&&lt(D1,R(9)));
 ck(gt(K,R(19,100))&&lt(aa,R(3,50)));
 ck(gt(pw(L,jm+1),R(25))&&gt(pw(X,im+1),R(200)));
 let cases=0,evaluations=0;
 for(let j=-jm;j<=jm;j++)for(let k=-jm;k<=jm;k++){
  if(!j||!k)continue;
  const v=pw(L,j),vi=div(one,v),z=pw(L,k),zi=div(one,z);
  const h=mul(v,sub(z,zi)),g=mul(vi,sub(z,zi));
  const end=mul(vi,sub(mul(ss,z),mul(aa,zi)));
  const start=mul(v,sub(mul(aa,z),mul(ss,zi)));
  const p=sub(end,mul(aa,h)),q=sub(mul(ss,h),end),
        t=sub(start,mul(ss,g)),u=sub(mul(aa,g),start);
  const A=mul(p,t),B=sub(add(mul(p,u),mul(q,t)),div(one,ss)),C=mul(q,u);
  ck(sign(A)&&sign(C));
  for(const [r,s] of [[B,A],[C,A],[B,C],[A,C]])ck(lt(abs(div(r,s)),R(199)));
  for(let i=-im;i<=im;i++){if(!i)continue;const U=pw(X,i);
    ck(sign(add(add(mul(A,sq(U)),mul(B,U)),C)));evaluations++;
  }
  cases++;
 }
 ranges.push([cases,evaluations]);
}
ck(JSON.stringify(ranges)===JSON.stringify([[36,216],[16,32]]));
text(ranges);
~~~

The replay covers 36 middle pairs and 216 product values in the first trace case, and 16 pairs and 32 values in the second. This excludes precisely the four-translation pattern in the asserted nonsystolic scope.
