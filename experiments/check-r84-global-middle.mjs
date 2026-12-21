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
function logSeries(x){
  const z=V(B(x,one),A(x,one));
  if(z[0]<0n||z[1]>=q('.7'))throw Error('log series range');
  const z2=Q(z);
  let p=z,v=J(0);
  for(let i=0;i<32;i++){v=A(v,V(p,J(2*i+1)));p=M(p,z2);}
  // Tail bounded by twice the first omitted positive term; ratio < .49.
  return M(two,[v[0],v[1]+2n*V(p,J(65))[1]]);
}
function logPt(p){
 let n=0,den=1n;while(p>=2n*den*S){n++;den*=2n;}
 const l=logSeries([fl(p,den),ce(p,den)]);
 return A(l,M(J(n),LN2));
}
const LN2=logSeries(two);
function log(x){return [logPt(x[0])[0],logPt(x[1])[1]];}
function ch(a){
  const x=Q(a);
  if(x[1]>9n*S)throw Error('cosh series range');
  let p=one,v=one;
  for(let i=1;i<=23;i++){p=V(M(p,x),J(2*i*(2*i-1)));v=A(v,p);}
  return[v[0],v[1]+2n*V(M(p,x),J(47*48))[1]];
}
const ah=x=>log(A(x,R(B(Q(x),one))));

function evaluate(a,k,hlo,hhi,slo,shi,cLo,cHi){
 const c=[cLo[0],cHi[1]],ac=M(a,c),W=M(Q(a),B(one,Q(c)));
 const b=R(B(two,Q(k))),kl=[k[0],k[0]],ku=[k[1],k[1]];
 const Xlo=V(A(hlo,R(A(slo,Q(ku)))),A(one,ku))[0];
 const Xhi=V(A(hhi,R(A(shi,Q(kl)))),A(one,kl))[1];
 const xl=[Xlo,Xlo],xh=[Xhi,Xhi], E=log([Xlo,Xhi]);
 const coth=x=>V(A(Q(x),one),B(Q(x),one));
 const C=[coth(xh)[0],coth(xl)[1]],P=B(E,ac);
 if(P[0]<=0n)return S;
 const lambda=V(M(two,W),M(P,A(Q(P),W))),d=A(one,M(k,C));
 const u1=V(B(lambda,C),d),u2=V(M(k,B(Q(C),one)),Q(d));
 const u3=V(M(k,A(M(two,b),one)),M(Q(b),A(b,one)));
 return B(B(u1,u2),u3)[1];
}
const cache=new Map;
function pre(u){
 if(cache.has(u))return cache.get(u);
 const a=[u,u],h=ch(a),s2=B(Q(h),one);
 const t=V(R(s2),h)[0], c=B(V(Q(V(ah(Q(h)),a)),two),one);
 const v={h,s2,t,c};cache.set(u,v);return v;
}
let count=0,worst=-S,split=0;
function box(a,k,depth){
 const lo=pre(a[0]),hi=pre(a[1]);
 if(k[1]<lo.t)return;
 const m=evaluate(a,k,lo.h,hi.h,lo.s2,hi.s2,lo.c,hi.c);
 if(m<0n){count++;if(worst<m)worst=m;return;}
 if(depth>=16)throw Error('could not certify '+a+' '+k);
 split++;
 if((a[1]-a[0])*2n>=k[1]-k[0]){
  const mid=(a[0]+a[1])/2n;
  box([a[0],mid],k,depth+1);box([mid,a[1]],k,depth+1);
 }else{
  const mid=(k[0]+k[1])/2n;
  box(a,[k[0],mid],depth+1);box(a,[mid,k[1]],depth+1);
 }
}
const from=q('.2'), end=q('3'), kFrom=q('.19'), step=q('.02');
if(pre(from).t<kFrom)throw Error('k domain incomplete');
for(let a=from;a<end;a+=step)for(let k=kFrom;k<S;k+=step)box([a,a+step],[k,k+step<S?k+step:S],0);
if(worst>=0n)throw Error('failed');
console.log(count,split,String(worst));