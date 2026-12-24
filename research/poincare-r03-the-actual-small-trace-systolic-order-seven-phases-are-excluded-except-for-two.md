# The actual small-trace systolic order-seven phases are excluded except for two

In the [actual marked small-trace systolic order-seven chart](poincare-r03-the-actual-small-trace-systolic-order-seven-opposite-has-an-exact-marked-residue-screen.md), every true phase \(m\in\mathbb Z\setminus\{-2,2\}\) has a usable prime for the residue test already from \(P_m\) alone. Thus none is a known Poincaré original, or an original whose finite group is known to have order dividing 120. The result leaves both \(m=\pm2\) and the nonsystolic branch open. It does not classify the common quotient as infinite: the witness is an image containing an order-seven element.

## 1. Rational integer congruences and the exact 2-adic lift

Use the very same \(R=\mathbb Z[\alpha]\), \(\alpha^3=\alpha^2+2\alpha-1\), \(T=\alpha^2-1\), \(D=\alpha^2+\alpha-4\), and \(S=\alpha^2-2\). Put \(w_j=\lambda^j+\lambda^{-j}\) and \(P_j=S w_j^2-D\) with \(w_0=2,w_1=T\). Write \(N_j\) for the determinant of multiplication by \(P_j\) on the marked basis \(1,\alpha,\alpha^2\); it is the ordinary cubic field norm and \(N_{-j}=N_j\). The following complete small replays follow from the actual recurrence \(w_{j+1}=T w_j-w_{j-1}\); code is below. The indicated state period is a return of the full two-term cubic state, not just a repeated norm value.
\[
\begin{array}{c|r|r|l|l|l}
 \text{modulus}&\text{state return}&\text{norm period}& N_j=1&N_j=-1&N_j=0\\ \hline
 2&9&1&0&0&\varnothing\\
 3&13&13&0,2,4,6,7,9,11&1,3,5,8,10,12&\varnothing\\
 7&56&4&2&0,1,3&\varnothing\\
 16&72&36&2,12,24,34&14,22&\varnothing
\end{array}
\]
Consequently \(N_j=-1\) is impossible: the modulus-sixteen row would force \(j\equiv2\bmod4\), whereas the modulus-seven row would then give \(N_j=1\bmod7\). If \(N_j=1\), the two rows together force \(j\equiv 2\) or \(-2\bmod36\). By inversion \(N_{-j}=N_j\), take \(j=2+9d\) with \(d\in\mathbb Z\).

Work in the genuine free quadratic ring \(R[\lambda]=R[u]/(u^2-Tu+1)\); this notation also permits use of the free basis \(1,u\) without needing any completion. Its element \(u\) is invertible. Modulo two one checks \(u^9=1\) by iterating \((c,e)\mapsto(-e,c+Te)\) on the coefficients of \(c+e u\), starting at \((1,0)\). Thus \(\theta=u^{18}=1+4V\) in the integral ring for some \(V\). For \(d\ne0\), put \(a=v_2(d)\). Iterated squaring on \(1+4V\), then raising to the remaining odd power, gives
\[
               \theta^{\pm d}\equiv 1\pm 4d V\pmod {2^{a+3}}.
\]
This includes negative powers since the inverse of \(1+b\) is \(1-b\) modulo \(2^{a+3}\) when \(2^{a+2}\mid b\). Now \(w_j^2=u^{2j}+u^{-2j}+2\), so
\[
 P_{2+9d}-P_2\equiv 4d\,S V(u^4-u^{-4})\pmod {2^{a+3}} .
\]
Apply at \(d=1\) and then multiply that congruence by \(d\). It follows that \(H=P_{11}-P_2\) belongs to \(4R\), and \(P_{2+9d}\equiv P_2+dH \pmod {2^{a+3}R}\). These congruences descend to \(R\) because it is the direct scalar summand of the free quadratic ring.

Expand the determinant of multiplication by \(P_2+dH\). The terms of degree at least two in the multiplication matrix of \(H\) are divisible by sixteen. Their differences from \(d\) times the corresponding terms with \(d=1\) are divisible by \(2^{a+4}\), since \(d^k-d\) is divisible by \(d\) for every integer \(d\) and \(k\ge2\). Thus
\[
              N_{2+9d}\equiv N_2+d(N_{11}-N_2)\pmod {2^{a+3}}.
\]
The exact multiplication determinants give \(N_2=1,\ N_{11}=-839147\). Their difference has valuation exactly two. Hence this norm is not \(1\) for any nonzero \(d\). This proves \(N_j=\pm1\) exactly at \(j=\pm2\), with value \(+1\) at both.

## 2. Every other norm yields a genuinely usable prime

The real value of \(P_j\) is positive: \(D>0\) and \(P_j=D[(S/D)w_j^2-1]\), with \(S/D>1\) and \(w_j^2\ge4\). Its norm is therefore nonzero, and outside \(\pm2\) it has a prime divisor. None of \(2,3,7\) divides it by the exact modular table. If \(p\ne13\), then \(D\) is a unit in \(R/pR\), since \(N(D)=13\). If \(p=13\), the only common zero of \(D\) and the defining cubic over \(\overline{\mathbb F}_{13}\) is \(\alpha=5\): \(D\) has two distinct roots \(5,7\) and the latter does not satisfy the cubic. At \(\alpha=5\) one has \(T=-2,\ S=10\), so the true recurrence gives \(w_j=2(-1)^j\) and then \(P_j=1\) modulo thirteen. Therefore **any** maximal ideal at which the tested \(P_j\) vanishes has \(D\ne0\) in its quotient. Such a maximal ideal exists because its multiplication determinant is singular modulo \(p\). This is a good prime in the actual residue theorem, proving the stated marked exclusion for every \(m\ne\pm2\).

### Standalone integer check

The following finite replay verifies all the small arithmetic used in the proof. Negative indices need not be enumerated because the integral recurrence is invertible, the state returns, and the exact norm is even in \(j\).

~~~js
const I=[1n,0n,0n], Z=[0n,0n,0n], a=[0n,1n,0n], a2=[0n,0n,1n];
const T=[-1n,0n,1n], S=[-2n,0n,1n], D=[-4n,1n,1n];
const eq=(v,w)=>v.every((x,i)=>x===w[i]);
const check=(x)=>{if(!x)throw Error("integer replay");};
function ring(p=0n){
 const md=x=>p?(x%p+p)%p:x;
 const add=(v,w)=>v.map((x,i)=>md(x+w[i]));
 const sub=(v,w)=>v.map((x,i)=>md(x-w[i]));
 function mul(v,w){
  const b=Array(5).fill(0n);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)b[i+j]+=v[i]*w[j];
  for(let i=4;i>=3;i--){b[i-1]+=b[i];b[i-2]+=2n*b[i];b[i-3]-=b[i];}
  return b.slice(0,3).map(md);
 }
 function norm(v){
  const [u,b,c]=[v,mul(v,a),mul(v,a2)];
  return md(u[0]*(b[1]*c[2]-b[2]*c[1])-u[1]*(b[0]*c[2]-b[2]*c[0])+u[2]*(b[0]*c[1]-b[1]*c[0]));
 }
 const P=w=>sub(mul(S,mul(w,w)),D);
 return {md,add,sub,mul,norm,P};
}
for(const [p,period,small,plus,minus] of [
 [2n,9,1,[0],[0]],
 [3n,13,13,[0,2,4,6,7,9,11],[1,3,5,8,10,12]],
 [7n,56,4,[2],[0,1,3]],
 [16n,72,36,[2,12,24,34],[14,22]]
]){
 const r=ring(p), x0=[r.md(2n),0n,0n], y0=T.map(r.md);
 let x=x0,y=y0,v=[];
 for(let i=0;i<period;i++){
  v.push(r.norm(r.P(x)));
  [x,y]=[y,r.sub(r.mul(T,y),x)];
 }
 check(eq(x,x0)&&eq(y,y0)&&v.every((z,j)=>z===v[j%small]&&z!==0n));
 const r0=v.slice(0,small);
 check(JSON.stringify(r0.flatMap((x,i)=>x===1n?[i]:[]))===JSON.stringify(plus));
 check(JSON.stringify(r0.flatMap((x,i)=>x===p-1n?[i]:[]))===JSON.stringify(minus));
}
{
 const r=ring(2n);
 let x=I,y=Z;
 for(let j=0;j<9;j++)[x,y]=[r.sub(Z,y),r.add(x,r.mul(T,y))];
 check(eq(x,I)&&eq(y,Z)); // u^9=1 modulo two in the free quadratic ring
}
{
 const r=ring();
 let x=[2n,0n,0n],y=T;
 for(let j=0;j<=11;j++){
  if(j===2)check(r.norm(r.P(x))===1n);
  if(j===11)check(r.norm(r.P(x))===-839147n);
  [x,y]=[y,r.sub(r.mul(T,y),x)];
 }
 check(r.norm(D)===13n);
}
~~~
