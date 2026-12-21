// R154f: all-position two-mirror radius-box obstruction.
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

const sinhc=x=>{
 if(x[0]<0n||x[1]>14n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>14n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}


const tiny=q('.000000000001'), Qp=a=>[a,a],
 abs=x=>x<0n?-x:x, Iabs=([a,b])=>abs(a)>abs(b)?abs(a):abs(b),
 negv=a=>sub(z,a), sm=([a,b])=>Qp((a+b)/2n);
function ab(qval){
 const x=q(Math.acosh(Number(qval)/1e54).toFixed(12)),u=10n**42n,lo=Qp(x>3n*u?x-3n*u:0n),hi=Qp(x+3n*u);
 if(!(cosh(lo)[1]<qval&&cosh(hi)[0]>qval))throw Error('acosh fast proposal rejected');
 return [lo[0],hi[0]];
}
function ach([a,b]){return [ab(a)[0],ab(b)[1]]}
function xa(x){
 if(x[0]<0n||x[1]>50n*S)throw Error('exp');
 const h=div(x,I(128));
 let p=one,v=one;
 for(let j=1;j<=19;j++){p=div(mul(p,h),I(j));v=add(v,p);}
 const tail=div(mul(p,h),I(20));v=[v[0],v[1]+2n*tail[1]];
 for(let j=0;j<7;j++)v=sq(v);
 return v;
}
function lg(y){
 const h=q(Math.log(out(y)[0]).toFixed(12)),eps=10n**42n, a=h-3n*eps,b=h+3n*eps;
 if(xa(Qp(a))[1]>=y[0]||xa(Qp(b))[0]<=y[1])throw Error('log proposal rejected');
 return [a,b];
}

function lgPoint(x){
 const h=q(Math.log(Number(x)/1e54).toFixed(12)),e=10n**42n;
 if(!(xa(Qp(h-3n*e))[1]<x&&xa(Qp(h+3n*e))[0]>x))throw Error('ln proposal');
 return [h-3n*e,h+3n*e];
}
function lnI([a,b]){return [lgPoint(a)[0],lgPoint(b)[1]];}
const w=q('.00001'), R=[[S-w,S+w],[2n*S-w,2n*S+w]],gap=sub(R[1],R[0]),
 lR=R.map(r=>lnI(cosh(r))),Dmax=I('3'),limKV=div(mul(two,sub(lR[1],lR[0])),gap),
 limV=div(mul(two,sub(mul(R[1],lR[0]),mul(R[0],lR[1]))),gap),
 Cinf=div(sub(sub(sq(lR[1]),sq(R[1])),sub(sq(lR[0]),sq(R[0]))),gap);
const mix=(I0,I1)=>[div(sub(I1,I0),gap),div(sub(mul(R[1],I0),mul(R[0],I1)),gap)];
function KV(s,der){
 const sh=sinh(s), ch=cosh(s), th=div(sh,ch), s2=sq(s);
 const a=R.map(r=>{
  const d=ach(mul(cosh(r),ch)),sd=sinh(d),cd=cosh(d);
  if(der===0)return sub(sub(sq(d),sq(r)),s2);
  if(der===1)return mul(two,sub(mul(mul(d,th),div(cd,sd)),s));
  const J=div(sub(mul(d,cd),sd),mul(sq(sd),sd));
  return mul(two,mul(sq(sinh(r)),J));
 });
 return mix(...a);
}
const V64=KV(I('.64'),0)[1], K64=KV(I('.64'),0)[0];
pos(add(add(K64,mul(limKV,I('.64'))),Cinf),'all positive shared s0<.64 by K asymptote');
const V2p=KV(I(2),1)[1];
pos(sub(V2p,I('-.894')),'V prime 2 above -.894');
pos(sub(I('-.888'),V2p),'V prime 2 below -.888');
const beyond5=add(limV,div(mul(div(R[0],gap),mul(I(12),add(I(6),R[1]))),xa(I(10))));
pos(sub(I('-.91'),beyond5),'all s>=5 derivative upper below -.91');
function cVPrime(t){ const m=sm(t);return add(KV(m,1)[1],mul(KV(t,2)[1],sub(t,m))); }
function sec(t) {
 const lo=KV(Qp(t[1]),0)[1][0],hi=KV(Qp(t[0]),0)[1][1];
 return div(sub([lo,hi],V64),sub(t,I('.64')));
}
function visit(label,lo,hi,fn){
 const Q=[[q(lo),q(hi)]];let n=0,low=S;
 while(Q.length){
  const a=Q.pop(),v=fn(a);n++;
  if(v[0]>0n){if(v[0]<low)low=v[0];continue;}
  if(n>10000||a[1]-a[0]<q('.0000001'))throw Error(label+' '+[out(a),out(v)]);
  const m=(a[0]+a[1])/2n;Q.push([a[0],m],[m,a[1]]);
 }
 console.log(JSON.stringify({label,n,margin:out(Qp(low))}));
}
visit("strict concavity",0,'2.25',s=>negv(KV(s,2)[1]));
visit("Vprime tail .895",'2.25',3,s=>sub(I('-.895'),cVPrime(s)));
visit("Vprime tail .91",3,5,s=>sub(I('-.91'),cVPrime(s)));
visit("V64 secant 2/3",2,3,s=>sub(sec(s),I('-.85')));
visit("V64 secant 3/10",3,10,s=>sub(sec(s),I('-.90')));
console.log(JSON.stringify({radii:R.map(out), V2p:out(V2p), beyond5:out(beyond5), Kcap:out(add(add(K64,mul(limKV,I('.64'))),Cinf))}));
