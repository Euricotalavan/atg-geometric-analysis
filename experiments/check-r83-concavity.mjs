// Independent integer interval certificate for R83. Node.js, no dependencies.
const S=10n**27n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(27,'0'));}
const J=s=>[q(s),q(s)],A=([a,b],[c,d])=>[a+c,b+d],B=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d}
function ce(x,d){return -fl(-x,d)}
function M([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)];}
function V([a,b],[c,d]){if(c<=0n)throw Error('denominator');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)];}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n], Q=x=>M(x,x),one=J(1),two=J(2);
function log(x){
  const z=V(B(x,one),A(x,one));
  if(z[0]<0n||z[1]>=q('.7'))throw Error('log series range');
  const z2=Q(z);
  let p=z,v=J(0);
  for(let i=0;i<32;i++){v=A(v,V(p,J(2*i+1)));p=M(p,z2);}
  // Tail bounded by twice the first omitted positive term; ratio < .49.
  return M(two,[v[0],v[1]+2n*V(p,J(65))[1]]);
}
function ch(a){
  const x=Q(a);
  if(x[1]>=2n*S)throw Error('cosh series range');
  let p=one,v=one;
  for(let i=1;i<=16;i++){p=V(M(p,x),J(2*i*(2*i-1)));v=A(v,p);}
  return[v[0],v[1]+2n*V(M(p,x),J(33*34))[1]];
}
const ah=x=>log(A(x,R(B(Q(x),one))));
const step=q('.002'), start=q('.716');
const h0=ch(J('.9'));
if(V(R(B(Q(h0),one)),h0)[0]<start)throw Error('grid starts too high');
let worst=-S,count=0;
for(let i=0n;i<100n;i++){
  const a=[q('.9')+i*step,q('.9')+(i+1n)*step];
  const h=ch(a),s2=B(Q(h),one),klo=V(R(s2),h)[0];
  const ell=V(ah(Q(h)),a),c=B(V(Q(ell),two),one);
  const ac=M(a,c),W=M(Q(a),B(one,Q(c)));
  for(let j=0n;j<142n;j++){
    const kl=start+j*step, k=[kl,kl+step];
    if(k[1]<=klo && j<(klo-start)/step)continue;
    const b=R(B(two,Q(k)));
    const X=V(A(h,R(A(s2,Q(k)))),A(one,k));
    const E=log(X),C=V(A(Q(X),one),B(Q(X),one)),P=B(E,ac);
    const lambda=V(M(two,W),M(P,A(Q(P),W))),d=A(one,M(k,C));
    const u1=V(B(lambda,C),d),u2=V(M(k,B(Q(C),one)),Q(d));
    const u3=V(M(k,A(M(two,b),one)),M(Q(b),A(b,one)));
    const upper=B(B(u1,u2),u3)[1];
    if(upper>worst)worst=upper;
    count++;
  }
}
if(start+142n*step!==S || count!==12102 || worst>=-q('.019'))throw Error('certificate failed');
console.log(count,String(worst));