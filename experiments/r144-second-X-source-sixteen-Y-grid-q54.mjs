// R144: two-bank positive-quarter optical certificate for X=(1,2), Y=0,1/2,...,8.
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


const neg=([a,b])=>[-b,-a], abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,-a>b?-a:b];
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const sc=(a,k)=>a.map(v=>mul(v,k)), plus=(a,b)=>a.map((v,i)=>add(v,b[i])),
  minus=(a,b)=>a.map((v,i)=>sub(v,b[i])), dot=(a,b)=>a.map((v,i)=>mul(v,b[i])).reduce(add,z);
const norm=a=>sqrt(a.map(sq).reduce(add,z)), unit=a=>{const r=norm(a);return a.map(v=>div(v,r));};
const fmt=a=>Number(a)/1e54;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=52;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(105*106))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(106*107))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=62;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(127));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
}
const LN2=logNear(two);
function logAt(x){
 if(x<S)throw Error('non-positive log branch');
 let X=[x,x],k=0;
 while(X[1]>2n*S){X=div(X,two);k++;}
 return add(logNear(X),mul(I(k),LN2));
}
const Log=x=>[logAt(x[0])[0],logAt(x[1])[1]];
const acosh=x=>Log(add(x,sqrt(sub(sq(x),one))));
const a=I(1), b=I(2), ca=Log(ch(a)), cb=Log(ch(b)), FA=[neg(ca),z], FB=[neg(cb),z];
const chA=ch(a),shA=sh(a),chB=ch(b),shB=sh(b);
function profile(c,d,t){
 const [ct,st]=coshsinh(t),h=acosh(mul(c,ct)),sH=sh(h);
 return {h,v:div(mul(c,st),sH),w:div(d,sH)};
}
function old(v){
 const {h,v:d,w}=profile(chA,shA,v), l=add(v,ca),err=pos(sub(h,l),'positive old excess');
 const R=div(mul(err,add(mul(two,l),err)),mul(two,add(err,mul(l,sub(one,d)))));
 const m=div(sub(l,mul(h,d)),mul(h,w));
 return {p:[sub(v,mul(R,d)),mul(R,w)],e:unit([one,neg(m)]),R,m};
}
function first(t,V,W){
 if(t[0]===0n&&t[1]===0n)return old(z);
 const test=x=>{const p=old(x).p;return add(mul(p[1],V),mul(sub(p[0],t),W));};
 let l=t[0],u=t[1]+S;
 pos(neg(test([l,l])),'first-root left');pos(test([u,u]),'first-root right');
 for(let i=0;i<108;i++){
  const x=(l+u)/2n,m=test([x,x]);
  if(m[0]>0n)u=x;else if(m[1]<0n)l=x;else throw Error('unresolved binary sign at t='+t.map(fmt));
 }
 return old([l,u]);
}
function row(t){
 const goal=profile(chB,shB,t),{p:Q,e:k}=first(t,goal.v,goal.w),Y=[t,z],I1=minus(Q,Y);
 const incoming=unit(I1),e=minus(sc(k,mul(two,dot(k,incoming))),incoming);
 const l=norm(I1),h=sub(goal.h,l),df=minus(Q,FB);
 const R=div(pos(sub(sq(h),dot(df,df)),'positive ellipse excess'),pos(mul(two,add(h,dot(df,e))),'positive ellipse denominator'));
 const end=pos(sub(h,R),'positive second arm'),p=plus(Q,sc(e,R)),n=plus(e,unit(minus(p,FB)));
 const nOld=[neg(k[1]),k[0]];
 const aOld=neg(dot(nOld,minus(Y,Q))),bOld=neg(dot(nOld,minus(p,Q)));
 pos(aOld,'incoming outside old controller');pos(bOld,'second contact outside old controller');
 pos(neg(n[1]),'inward second support downward');
 return {t,Q,e,l,h,R,end,p,n,aOld,bOld,nOld};
}
const rows=Array.from({length:17},(_,i)=>row(I(i/2)));
let minS=S,minArm=S,minOut=S;
for(let i=0;i<rows.length;i++){
 const Y=rows[i];
 minArm=min(minArm,min(Y.R[0],Y.end[0]));minOut=min(minOut,min(Y.aOld[0],Y.bOld[0]));
 for(let j=0;j<rows.length;j++)if(i!==j){
  const d=pos(dot(Y.n,minus(rows[j].p,Y.p)),'second support '+i+','+j);
  minS=min(minS,d[0]);
 }
}
const oldAx=norm(minus(FA,rows[0].Q));
const newAx=rows[0].R;
pos(sub(newAx,oldAx),'old X source strictly before second contact');
pos(sub(b,add(a,sub(cb,ca))),'old-F direct-fold shortcut gap at t=0');
pos(sub([minArm,minArm],I('.7')),'selected arm bound');
pos(sub([minS,minS],I('.000000003')),'selected 17-point support bound');
console.log(JSON.stringify({selectedY:rows.map(x=>fmt(x.t[0])),minSupport:fmt(minS),minArm:fmt(minArm),minOldExterior:fmt(minOut),
 p0:rows[0].p.map(a=>a.map(fmt)),pmax:rows.at(-1).p.map(a=>a.map(fmt)),oldAxisExtra:sub(newAx,oldAx).map(fmt)}));
