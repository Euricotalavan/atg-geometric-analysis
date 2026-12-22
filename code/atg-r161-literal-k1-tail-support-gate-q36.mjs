// R161: directed first-bank signed tail support gate, not a complete-tail witness.
const S=10n**36n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(36,'0'))}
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
const fmt=a=>Number(a)/1e36;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=28;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(57*58))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(58*59))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=35;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(73));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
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

const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const J=([x,y])=>[neg(y),x];


const a0=I('.2');
function ff(x){return add(sub(I('.04'),mul(I('.18'),x)),sub(div(mul(I('.123888'),sq(x)),two),div(mul(I('.11'),mul(sq(x),x)),I(6))));}
function ss(x){return sub(add(I('-.18'),mul(I('.123888'),x)),div(mul(I('.11'),sq(x)),two));}
function tnh(x){return div(sh(x),ch(x));}
const ka=div(tnh(I(4)),sh(a0)),A=[q('.19868266909946'),q('.19868266909948')],cx=A,cy=ff(A),cs=ss(A);
const fr=x=>sub(ff(x),mul(ka,sub(a0,x)));
pos(neg(fr([A[0],A[0]])),'old center inward left endpoint');pos(fr([A[1],A[1]]),'old center inward right endpoint');
pos(add(cs,ka),'old center exact first-root transversality');
const r=I('.5'),c=Log(ch(r)),k=tnh(r);
function profile(s){
 const w=div(one,add(ch(s),sh(s))),u=sq(w),dx=add(s,c);
 const d=sub(one,u),S0=sqrt(add(sq(d),mul(I(4),mul(u,sq(k))))),
       Esp=div(mul(two,sq(k)),add(d,S0)),B=div(Log(add(one,mul(u,Esp))),u),D=add(dx,mul(u,B));
 const h=mul(ch(r),ch(s)),H=sqrt(sub(sq(h),one)),ey=div(sh(r),H),ee=neg(sqrt(sub(one,sq(ey)))),
 Eplus=div(sq(div(ey,w)),sub(one,ee)),LL=pos(add(B,mul(dx,Eplus)),'positive deflated terminal denominator'),
 R=pos(div(mul(B,add(D,dx)),mul(two,LL)),'positive auxiliary arm'),rem=pos(sub(D,R),'positive auxiliary remainder');
 const nx=pos(mul(u,sub(mul(D,Eplus),B)),'proper rightward auxiliary normal'),ny=pos(mul(D,ey),'proper up auxiliary normal'),
 om=div(mul(h,sh(r)),sq(H)),W=add(neg(ey),mul(R,om)),C=add(neg(ey),mul(D,om)),
 xp=pos(div(neg(mul(ny,W)),mul(u,LL)),'advancing local true auxiliary graph');
 pos(C,'locally convex actual auxiliary graph');
 return {x:add(s,mul(R,ee)),y:mul(R,ey),s:neg(div(nx,ny)),xp};
}
const results=[];
for(const [t0,l0,h0,dir,floor] of [['5.75','5.99203070435','5.99203070437',-1,'.000180811'],['5.8','6.04222208788','6.04222208790',1,'.0000932395']]){
 const t=I(t0),k0=div(tnh(I(1)),sh(t)),ol=I(l0),or=I(h0),S1=[ol[0],or[1]];
 const G=v=>sub(v.y,mul(k0,sub(t,v.x)));
 pos(neg(G(profile(ol))),'actual tail incident ray first weak parameter side');
 pos(G(profile(or)),'actual tail incident ray higher parameter side');
 const p=profile(S1),inc=pos(add(p.s,k0),'true F1 first incidence'),lag=pos(sub(t,p.x),'true first forward horizontal lag');
 const g=sub(p.x,cx),A0=sub(sub(p.y,cy),mul(cs,g)),B0=add(sub(cy,p.y),mul(p.s,g));
 pos(g,'separated old center and actual tail point');pos(A0,'old center tangent supports actual tail point');
 const b=dir===1?B0:neg(B0);pos(sub(b,I(floor)),'tail tangent old center orientation margin');
 results.push({t:t0,s:[l0,h0],inc:inc.map(fmt),A:A0.map(fmt),B:B0.map(fmt),x:p.x.map(fmt)});
}
console.log(JSON.stringify({literalK1SupportGate:results}));
