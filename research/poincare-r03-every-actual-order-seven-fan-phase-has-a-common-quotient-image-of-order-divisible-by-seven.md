# Every actual order-seven fan phase has a common-quotient image of order divisible by seven

Keep the genuine small-trace nonsystolic order-seven opposite in the [actual three-chamber fan residual](poincare-r03-the-actual-nonsystolic-two-translation-order-seven-residual-is-one-three-chamber-fan.md), with its exact trace \(T=\alpha+1\), \(\alpha=2\cos(\pi/7)\), and the actual marked dihedral midpoint. Every true integer phase in that remaining geometry has an exact projective image of the real common two-slope quotient containing an element of order seven. It cannot be a known Poincaré original, or any finite branch already known to have group order dividing 120. The result does not assert that the common quotient itself is infinite, nor does it treat the **systolic** phases \(m=\pm2\).

## 1. Every actual fan phase has a usable residue prime

In the genuine fan marking, take the first chamber's order-two and order-three rotations as the standard generators \(A,B\) of the projected triangle group. The order-two vertex here is the actual \(t\)-centre. These are generators of the **same** projection by the real fan realization, not a new abstract peripheral marking. Choose determinant-one lifts with traces \(0,1,\alpha\) for \(A,B,AB\), respectively. The marks \(t,E,F,L\) remain their actual triangle words. Define
\[
 D=T^2-4=\alpha^2+2\alpha-3,\quad
 K=4\cos^2(3\pi/7)=2-\alpha,\quad S=D+K=\alpha^2+\alpha-1.
\]
With \(\lambda+\lambda^{-1}=T\) and \(\lambda>1\), let \(w_m=\lambda^m+\lambda^{-m}\). The actual D-register midpoint of the fan proof makes the actual projected \(E\) have height \(\lambda^{m+1/2}\) for a true integer \(m\); the next oriented companion is the actual \(F\). Thus the same residue test as in the [actual systolic phase criterion](poincare-r03-the-actual-small-trace-systolic-order-seven-opposite-has-an-exact-marked-residue-screen.md) uses
\[
             P_m=S w_m^2-D,\qquad  w_0=2,\quad w_1=T,\quad
             w_{m+1}=Tw_m-w_{m-1}.
\]
Write \(N_m\) for its cubic norm in the exact ring \(R=\mathbb Z[\alpha]\), \(\alpha^3=\alpha^2+2\alpha-1\). The entire mod-seven norm register is \(0,1,1\) in residues modulo three. In particular it is never \(-1\), and it is \(1\) only if \(3\nmid m\). The entire mod-sixteen register has value \(1\) only at \(m\equiv12,24\bmod36\), which forces \(3\mid m\). To compute those registers, the cubic recurrence states return after 21 steps modulo seven and 72 steps modulo sixteen; the finite replay below checks the state returns and every norm row. Thus \(N_m\) is never \(1\) or \(-1\). It is also never zero, because the real embedding has \(D>0,\ S>D\) and \(w_m^2\ge4\).

Choose any rational prime dividing \(N_m\). The determinant of multiplication by \(P_m\) on the free integral cubic basis is zero over that prime, so it vanishes at a maximal ideal of the finite quotient of \(R\) at that prime. We can always have \(D\ne0\) there. Indeed \(N(D)=29\), verified below. At \(29\), a common root of the cubic and \(D\) must be \(\alpha=-3\): since \(T=\alpha+1=\pm2\) the alternatives are \(-3,1\), and \(1\) is not a cubic root. At \(-3\) we have \(T=-2,\ S=5,\ w_m=2(-1)^m\), so \(P_m=20\ne0\bmod29\), ruling out this sole unusable maximal ideal. No exclusion of the rational primes \(2,3,7\) is necessary, as the next calculation shows.

## 2. The actual quotient test also works in characteristics two, three and seven

In the finite residue field with \(\bar\alpha\) and \(D\ne0\), extend the field finitely as needed. Use the two matrices
\[
 A_f=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
 B_f=\begin{pmatrix}z&\bar\alpha\\0&1-z\end{pmatrix},
 \quad z(1-z)=1 .
\]
They have determinant one, \(A_f^2=B_f^3=-I\), and \(A_f B_f\) has trace \(\bar\alpha\). If the characteristic is not seven then this last element has exact projective order seven: the cubic identity implies \((A_fB_f)^7=-I\) by the seventh trace polynomial, and its eigenvalues are distinct since the cubic at \(2,-2\) gives \(1,-7\). More explicitly a determinant-one eigenvalue \(q\) has \(q^7+q^{-7}=-2\), hence \(q^7=-1\); distinctness prevents projective identity. This argument includes characteristic two, in which \(1=-1\). In characteristic seven the cubic is \((x+2)^3\), so \(A_f B_f\) has trace \(-2\). It is not scalar since its lower-left entry is \(z\ne0\). Its negation is a nonidentity unipotent \(I+N\) with \(N^2=0\), of exact order seven in projective space. Thus in **every** usable characteristic these actual standard words give a triangle-group representation with an order-seven image.

The incident marks \(t,E,F,L\) in it are the actual words from the fan, and the actual opposite even \(B\) still surjects onto the actual triangle projection (the infinite central fibre has odd parity in the genuine orbifold). In particular its image contains \(A_fB_f\). Use the determinant-one lift of the actual \(L\) with trace \(T\) as in the real computation, and take
\[
                  Z_+=(L^{-1}+I)/\sqrt{T+2},\qquad x=Z_+ b^{-1}.
\]
This denominator is nonzero because \(D=(T-2)(T+2)\ne0\). Even in the exceptional characteristics, Cayley–Hamilton gives \(\det Z_+=1,\ Z_+^2=L^{-1}\) at these lifts. Since \(d^{-1}b=L^{-1}\) projectively on the same true passages, this gives the actual \(x b x=d^{-1}\) relation. The same real midpoint computation and integral trace-polynomial transport as in the systolic criterion give \(\operatorname{tr}(x)^2=(S/D)w_m^2\) after reduction; the identity can be cleared by \(D(T+2)\), so specialization is valid in every stated usable characteristic. Our exact residue \(P_m=0\) therefore gives trace square one. In all characteristics, the determinant-one characteristic polynomial then gives \(x^3=-\operatorname{tr}(x) I\). This suffices for the projective order-three **relation**, with no need to infer its order from a characteristic-zero classification in characteristic three. Thus the actual presentation of \(Q\) maps to this projective group, and its image contains the exact order-seven element from \(B\).

### Standalone norm replay

~~~js
const eq=(v,w)=>v.every((x,i)=>x===w[i]),check=x=>{if(!x)throw Error("norm replay");};
const A=[0n,1n,0n], A2=[0n,0n,1n], T=[1n,1n,0n], S=[-1n,1n,1n], D=[-3n,2n,1n];
function ring(p=0n){
 const md=x=>p?(x%p+p)%p:x;
 const sub=(v,w)=>v.map((x,i)=>md(x-w[i]));
 const mul=(v,w)=>{
  let z=Array(5).fill(0n);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)z[i+j]+=v[i]*w[j];
  for(let i=4;i>=3;i--){z[i-1]+=z[i];z[i-2]+=2n*z[i];z[i-3]-=z[i];}
  return z.slice(0,3).map(md);
 };
 const norm=v=>{const b=mul(v,A),c=mul(v,A2);
  return md(v[0]*(b[1]*c[2]-b[2]*c[1])-v[1]*(b[0]*c[2]-b[2]*c[0])+v[2]*(b[0]*c[1]-b[1]*c[0]));
 };
 return {md,sub,mul,norm};
}
check(ring().norm(D)===29n);
for(const [p,long,short] of [[7n,21,3],[16n,72,36]]){
 const r=ring(p),x0=[2n,0n,0n],y0=T; let x=x0,y=y0,out=[];
 for(let j=0;j<long;j++){
  out.push(r.norm(r.sub(r.mul(S,r.mul(x,x)),D)));
  [x,y]=[y,r.sub(r.mul(T,y),x)];
 }
 check(eq(x,x0)&&eq(y,y0)&&out.every((v,j)=>v===out[j%short]));
 if(p===7n)check(eq(out.slice(0,3),[0n,1n,1n]));
 else check(JSON.stringify(out.slice(0,36).flatMap((v,j)=>v===1n?[j]:[]))==="[12,24]");
}
~~~
