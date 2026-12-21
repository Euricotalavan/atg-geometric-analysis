// R147: exact Q54 fixed-host CAT(0) terminal hinge check, retaining the R146 rescaling tests.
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

const wc=t=>{const [c,s]=coshsinh(t);return div(one,add(c,s));};
const ta=div(shA,chA),tb=div(shB,chB), ia2=div(one,sq(chA)),ib2=div(one,sq(chB));
function logc(x){
 // 2/(2+x) * (atanh(v)/v), v=x/(2+x).
 if(x[0]<0n||x[1]>S)throw Error('logc range '+x.map(fmt));
 const d=add(two,x),v=div(x,d),q=sq(v);let p=one,y=one;
 for(let i=1;i<=45;i++){p=mul(p,q);y=add(y,div(p,I(2*i+1)));}
 const tail=div(mul(p,q),I(93));y=[y[0],y[1]+2n*tail[1]];
 return mul(div(two,d),y);
}


const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const J=([x,y])=>[neg(y),x];
function atS(hh){ const as=I(hh),rad=Array.from({length:5},(_,i)=>mul(I(i),as)),coshF=rad.map(ch),cc=coshF.map(Log), k=coshF.map((C,i)=>div(sh(rad[i]),C));
const f=cc.map(C=>[neg(C),z]);
const r0=div(sub(sq(as),sq(cc[1])),mul(two,as)), q1=[z,r0], m=div(cc[1],as), x1=pos(sub(one,div(r0,k[1])),'anchor xvelocity'),
 gam1=div(sub(div(one,k[1]),div(one,as)),add(one,sq(m)));
const seen=[null,{p:q1,slope:neg(m),xp:x1,gam:gam1}];
for(let j=2;j<=4;j++){
 let q=q1,e=unit(minus(f[1],q)),qx=sub(one,div(r0,k[j])),qv=[qx,neg(mul(m,qx))];
 let om=sub(mul(two,mul(gam1,div(qx,x1))),div(one,k[j])),base=r0;
 for(let i=2;i<j;i++){
  const Q=seen[i], rr=pos(norm(minus(Q.p,q)),'positive old middle arm');
  const inc=sub(mul(Q.slope,e[0]),e[1]);
  if((i%2===0&&inc[0]<=0n)||(i%2===1&&inc[1]>=0n))throw Error('orientation '+i+' '+inc.map(fmt));
  qx=pos(dv(add(dot(qv,J(e)),mul(rr,om)),inc),'outward first-entry graph parameter');qv=[qx,mul(Q.slope,qx)];
  om=sub(mul(two,mul(Q.gam,div(qx,Q.xp))),om);
  q=Q.p;e=unit(minus(f[i],q));
  base=add(base,rr);
 }
 const D=pos(sub(rad[j],base),'positive new budget'),df=minus(q,f[j]),L=pos(add(D,dot(df,e)),'positive new denom');
 const rho=div(pos(sub(sq(D),dot(df,df)),'positive ellipse numerator'),mul(two,L)),p=plus(q,sc(e,rho)),N=plus(df,sc(e,D)),M=dot(qv,J(e)),
  R=add(M,mul(rho,om)),C=add(M,mul(D,om)),xp=dv(neg(mul(N[1],R)),L),gam=div(mul(L,C),dot(N,N)),slope=neg(dv(N[0],N[1]));
 pos(sub(D,rho),'positive final ellipse branch');
 pos(xp,'axial p graph x velocity');
 pos(sub(rho,norm(minus(f[j-1],q))),'new hit beyond old focus');
 seen[j]={p,slope,xp,gam};

}

function affineFresh(h){
 let q=q1,e=unit(minus(f[1],q)),qx=sub(one,mul(r0,h)),qv=[qx,neg(mul(m,qx))];
 let om=sub(mul(two,mul(gam1,div(qx,x1))),h);
 const xx=[qx];
 for(let i=2;i<=3;i++){
  const H=seen[i],ell=norm(minus(H.p,q)),inc=sub(mul(H.slope,e[0]),e[1]);
  qx=dv(add(dot(qv,J(e)),mul(ell,om)),inc);xx.push(qx);
  qv=[qx,mul(H.slope,qx)];
  om=sub(mul(two,mul(H.gam,div(qx,H.xp))),om);
  q=H.p;e=unit(minus(f[i],q));
 }
 return {M:dot(qv,J(e)),om,xx};
}
const h3=div(one,k[3]),A0=affineFresh(h3),A1=affineFresh(sub(h3,one)),Ainf=affineFresh(one);
const m_a=sub(A1.M,A0.M),A_a=sub(A1.om,A0.om),D3=norm(minus(f[3],seen[3].p)),B_a=add(m_a,mul(D3,A_a));
const e3=unit(minus(f[3],seen[3].p)), v3=[seen[3].xp,mul(seen[3].slope,seen[3].xp)];
const omegaGeom=neg(div(dot(v3,J(e3)),D3));
const inter=sub(omegaGeom,A0.om);
if(inter[0]>0n||inter[1]<0n)throw Error('actual terminal angular direct vs recurrence disagree');
if(hh===1){
  pos(add(omegaGeom,I('.026781')),'terminal angular direct > -.026781');
  pos(sub(I('-.026779'),omegaGeom),'terminal angular direct < -.026779');
  pos(sub(I('.002152'),mul(three,sq(omegaGeom))),'3 terminal omega^2 < .002152');
  pos(sub(sub(h3,one),I('.004969')),'coth3 -1 > .004969');
  const gap=sub(sub(h3,one),mul(three,sq(omegaGeom)));
  pos(sub(gap,I('.002817')),'strict hinge coefficient gap');
  console.log(JSON.stringify({baseScale:hh, omegaGeom:omegaGeom.map(fmt),coefficientGap:gap.map(fmt)}));
}
const csch3sq=div(one,sq(sh(rad[3])));
const small=add(A0.om,mul(B_a,csch3sq)),big=Ainf.om;
for(const v of [...A0.xx,...Ainf.xx])pos(v,'physical first-hit velocity at both extremes');
pos(m_a,'positive M coefficient');pos(A_a,'positive omega coefficient');pos(B_a,'positive combined coefficient');
pos(A0.M,'positive M at third source');
const bounds=hh===1?['.34530','.20542']:['.01175','.00197'];
pos(sub(small,I(bounds[0])),'strict small-gap endpoint limit');pos(sub(big,I(bounds[1])),'strict far-gap endpoint limit');
console.log(JSON.stringify({baseScale:hh, m:m_a.map(fmt),A:A_a.map(fmt),B:B_a.map(fmt),M3:A0.M.map(fmt),om3:A0.om.map(fmt),Csmall:small.map(fmt),Cinf:big.map(fmt),xx3:A0.xx.map(x=>x.map(fmt)),xxinf:Ainf.xx.map(x=>x.map(fmt)),gamma4:seen[4].gam.map(fmt)}));
}
atS(1);
atS(2);
