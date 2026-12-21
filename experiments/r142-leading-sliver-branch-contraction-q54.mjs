// R142: directed Q54 contraction and omitted-row exclusion for one measured forward thin-sliver branch.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];


const Q=q,neg=([a,b])=>[-b,-a],abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,(-a>b?-a:b)];
const sm=ar=>ar.reduce(add,z);
const N=4, iz=Array(N).fill(z),cn=a=>[I(a),iz], varx=(x,i)=>[x,iz.map((_,j)=>i===j?one:z)];
const A=(u,v)=>[add(u[0],v[0]),u[1].map((a,i)=>add(a,v[1][i]))],
 M=(u,v)=>[mul(u[0],v[0]),u[1].map((a,i)=>add(mul(a,v[0]),mul(u[0],v[1][i])))],
 negD=(u)=>[neg(u[0]),u[1].map(neg)],
 B=(u,v)=>A(u,negD(v)),
 D=(u,v)=>{if(v[0][1]<0n)return D(negD(u),negD(v));const q=div(u[0],v[0]);return [q,u[1].map((a,i)=>div(sub(a,mul(q,v[1][i])),v[0]))]},
 T=(u,v)=>M(cn(u),v),
 SQ=(u)=>[sq(u[0]),u[1].map(a=>mul(mul(two,u[0]),a))],
 RT=(u)=>{const d=sqrt(u[0]);if(d[0]<=0n)throw Error('zero sqrt');return [d,u[1].map(a=>div(a,mul(two,d)))]};
const Abs=u=>u[0][0]>=0n?u:u[0][1]<=0n?negD(u):(()=>{throw Error('station collision')})();
function hcBoth(u){
 const x=abs(u[0]);
 if(x[1]>8n*S)throw Error('series range');
 let z2=sq(x),sp=x,cp=one,so=x,co=one;
 for(let k=1;k<=44;k++){
  sp=div(mul(sp,z2),I(2*k*(2*k+1)));cp=div(mul(cp,z2),I((2*k-1)*2*k));
  so=add(so,sp);co=add(co,cp);
 }
 const st=div(mul(sp,z2),I(90*91)),ct=div(mul(cp,z2),I(89*90));
 so=[so[0],so[1]+2n*st[1]];co=[co[0],co[1]+2n*ct[1]];
 if(u[0][1]<0n)so=neg(so);else if(u[0][0]<0n)so=[-so[1],so[1]];
 return [[so,u[1].map(w=>mul(w,co))],[co,u[1].map(w=>mul(w,so))]];
}
const sh=u=>hcBoth(u)[0],ch=u=>hcBoth(u)[1],coth=u=>D(ch(u),sh(u)),snc=u=>D(sh(u),u);
function evalR(box){
 const [X,Y,t,v]=box.map(varx), c=A(X,Y), oneC=cn(1);
 const ra=B(oneC,D(snc(Y),M(snc(X),snc(c)))),rb=B(oneC,D(snc(X),M(snc(Y),snc(c))));
 const w=B(A(coth(X),coth(Y)),A(D(oneC,X),D(oneC,Y)));
 const H=[M(X,RT(D(M(rb,w),ra))),M(Y,RT(D(M(ra,w),rb))),RT(D(M(ra,rb),w))];
 const vv=[cn(0),cn(0),RT(D(cn(4),A(coth(X),coth(Y))))];
 const station=[cn(0),c,X],sh0=[cn(0),cn(0),D(B(coth(Y),coth(X)),A(coth(X),coth(Y)))];
 const chi=[cn(0),negD(D(SQ(A(H[0],H[1])),T(2,c))),B(oneC,D(SQ(A(H[0],H[2])),T(2,X)))];
 const u=station.map(a=>B(t,a));
 const F0=B(B(B(cn(2),D(SQ(A(H[1],H[2])),T(2,Y))),D(SQ(A(H[0],H[2])),T(2,X))),chi[1]);
 function U(d,a,b){let w=Abs(d);return M(w,B(M(A(SQ(a),SQ(b)),coth(w)),D(T(2,M(a,b)),sh(w))));}
 function V(d,a,b){let w=Abs(d);return D(B(b,M(ch(w),a)),sh(w));}
 const J=u.map((d,i)=>U(d,vv[i],v)), f=J.map((_,i)=>{
  const j=(i+1)%3,l=B(station[j],station[i]),r=u[i];
  const w=M(l,r)[0];
  if(w[0]<=0n&&w[1]>=0n)throw Error('outgoing orientation');
  const sign=w[0]>0n?1:-1, b=B(V(l,vv[i],vv[j]),T(sign,V(r,vv[i],v)));
  return D(B(A(A(J[j],M(B(D(l,r),oneC),J[i])),M(B(D(r,l),oneC),U(l,vv[i],vv[j]))),M(M(l,r),SQ(b))),T(4,H[j]));
 });
 const h=f[0];
 const G=J.map((k,i)=>B(A(k,T(2,M(u[i],B(chi[i],sh0[i])))),SQ(A(h,H[i]))));
 const R0=A(G[0],D(M(t,B(G[1],G[0])),c)),R1=B(B(G[2],G[0]),D(M(X,B(G[1],G[0])),c));
 return {f:[F0,B(f[1],h),B(f[2],h),R0], r:R1,h,H};
}
const p=['3.12600383904092','.953680193211694','2.968086879962958','.460927351852046'].map(I);
const rad=Q('.00000005'), box=p.map(([x])=>[x-rad,x+rad]);
const K=[
 ['-2.7577915366','7.4680114345','-12.0442069409','-21.1500196257'],
 ['-4.0779092028','-4.0421529670','6.5190750240','11.4477080454'],
 ['-3.9234335187','4.2561561906','-8.3250052743','-17.2917814016'],
 ['-.7022734434','-1.5640853490','.4925879674','1.8753993615']
].map(r=>r.map(I));
const P=evalR(p),R=evalR(box),J=R.f.map(x=>x[1]);
const res=K.map(a=>abs(sm(a.map((c,i)=>mul(c,P.f[i][0]))))[1]);
const errs=K.map((a,j)=>{const row=J.map((_,i)=>{const kj=sm(a.map((u,k)=>mul(u,J[k][i])));return abs(sub(i===j?one:z,kj));});return sm(row)[1];});
const mx=ar=>ar.reduce((a,b)=>a>b?a:b,0n);
if(mx(errs)>=Q('.01'))throw Error('not a .01 contraction');
if(mx(res)>=mul([rad,rad],I('.99'))[0])throw Error('map not inside');
if(R.r[0][1]>=Q('-.052'))throw Error('omitted row not negative');
if(R.h[0][0]<=Q('.102'))throw Error('no positive h');
const fm=x=>Number(x)/1e54;
console.log(JSON.stringify({radius:fm(rad),maxContraction:fm(mx(errs)),maxPreconditionedCenter:fm(mx(res)),omitted:R.r[0].map(fm),singletonHeight:R.h[0].map(fm),
  centerHeights:R.H.map(x=>x[0].map(fm)),centerResidual:P.f.map(x=>x[0].map(fm))}));
