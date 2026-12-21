// R131 outward Q54 verification for genuine frozen planar-core geodesics.
const S=10n**54n;
function q(s){s=String(s);if(s[0]==='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=3n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}





let W=[0n,0n,0n], CENT=[z,z,z];
const av=([a,b])=>a<0n?b>-a?b:-a:b, risk=(d)=>d.map((v,i)=>ce(av(v)*W[i],S)).reduce((a,b)=>a+b,0n);
const me=(v,d=[z,z,z],cv=v)=>{const pd=risk(d),lo=cv[0]-pd,hi=cv[1]+pd,w=[v[0]>lo?v[0]:lo,v[1]<hi?v[1]:hi];if(w[0]>w[1])throw Error('center enclosure mismatch');return [w,...d,cv];};
const I0=a=>me(I(a)), aw=(ix,i)=>me(ix,[0,1,2].map(k=>k===i?o:z),CENT[i]), g=a=>a.slice(1,4);
const ADD=(a,b)=>me(P(a[0],b[0]),g(a).map((v,i)=>P(v,b[i+1])),P(a[4],b[4])),
SUB=(a,b)=>me(M(a[0],b[0]),g(a).map((v,i)=>M(v,b[i+1])),M(a[4],b[4])), NG=a=>me(neg(a[0]),g(a).map(neg),neg(a[4]));
const MM=(a,b)=>me(X(a[0],b[0]),g(a).map((v,i)=>P(X(v,b[0]),X(a[0],b[i+1]))),X(a[4],b[4]));
const DD=(a,b)=>me(D(a[0],b[0]),g(a).map((v,i)=>D(M(X(v,b[0]),X(a[0],b[i+1])),Q(b[0]))),D(a[4],b[4]));
const SQ=a=>me(Q(a[0]),g(a).map(v=>X(two,X(a[0],v))),Q(a[4]));
const SR=a=>{const y=R(a[0]);return me(y,g(a).map(v=>D(v,X(two,y))),R(a[4]));};
const CS=a=>{const y=ch(a[0]), v=R(M(Q(y),o));return me(y,g(a).map(x=>X(x,v)),ch(a[4]));};
const aI=a=>[ah(a[0])[0],ah(a[1])[1]];
const AC=a=>{const y=aI(a[0]),v=R(M(Q(a[0]),o));return me(y,g(a).map(x=>D(x,v)),aI(a[4]));};
const CAN=(a,b)=>a.map((v,i)=>ADD(v,b[i])),CSU=(a,b)=>a.map((v,i)=>SUB(v,b[i])),MUL=(a,t)=>a.map(v=>MM(v,t)),DSQ=a=>ADD(SQ(a[0]),SQ(a[1])),PER=a=>[NG(a[1]),a[0]];


const one=I0(1),TWO=I0(2),cA=I0('-.7'),cB=I0('-.98'),rA=I0('.15'),SH=r=>SR(SUB(SQ(CS(r)),one));
function hcos(r,s,c){return AC(SUB(MM(CS(r),CS(s)),MM(MM(SH(r),SH(s)),c)));}
function uvert(c){return SR(SUB(one,SQ(c)));}
function all(t,b){
 const rr=[rA,b],cc=[cA,cB],ss=cc.map(uvert);
 function co(r,c){
  const Bp=SUB(ADD(one,r),hcos(r,one,c)), Bm=SUB(ADD(one,r),hcos(r,one,NG(c))),B=ADD(Bp,Bm),
  rho=ADD(DD(B,TWO),DD(MM(Bp,Bm),SUB(MM(TWO,t),B))),
  x=DD(MM(SUB(Bp,Bm),SUB(MM(TWO,ADD(t,rho)),B)),MM(I0(4),t)),
  y=SR(SUB(SQ(rho),SQ(x)));
  return {v:[x,y],rho,tail:SUB(r,rho),arms:[SUB(ADD(t,rho),Bp),SUB(ADD(t,rho),Bm)]};
 }
 const p=rr.map((r,i)=>co(r,cc[i]));
 const C=ADD(MM(cc[0],cc[1]),MM(ss[0],ss[1]));
 const F=[1,-1].map(k=>SUB(ADD(ADD(SR(DSQ(CSU(p[0].v,MUL(p[1].v,I0(k))))),p[0].tail),p[1].tail),hcos(rr[0],rr[1],MM(I0(k),C))));
 return {p,F,r:rr,c:cc,sv:ss,t};
}
const base=['.8174253467088397','.2011985989490961',0].map(I),wd=q('.00000000001'), raw=base.map(([a])=>[a-wd,a+wd]);
const Ci=[["66.16431965","222.65224094"],["88.24525983","-450.82913160"]].map(a=>a.map(I));
const av0=([a,b])=>-a>b?-a:b, sm=x=>x.reduce(P,z),vw=x=>x.map(a=>Number(a)/1e54),dot0=(a,b)=>sm(a.map((v,i)=>X(v,b[i])));
CENT=base;W=[wd,wd,0n];
const old=all(...raw.slice(0,2).map(aw));
const F=old.F;
const displacement=Ci.map(row=>dot0(row,F.map(a=>a[4])));
const G=Ci.map((row,i)=>[0,1].map(j=>M(i===j?o:z,dot0(row,F.map(a=>a[j+1])))));
const norms=G.map(row=>row.reduce((a,v)=>a+av0(v),0n));
if(norms.some(a=>a>=S/1000n))throw Error('bad contraction '+norms.map(a=>Number(a)/1e54));
if(displacement.some((d,i)=>av0(d)+ce(norms[i]*wd,S)>=wd))throw Error('not its own image '+displacement.map(vw));
for(const p of old.p) if(p.tail[0][0]<=0n||p.arms.some(a=>a[0][0]<=0n))throw Error('tail/arm');
const datum={box:raw.slice(0,2).map(vw),residual:F.map(a=>vw(a[4])),CiFcenter:displacement.map(vw),derivativeMaxRowNorm:norms.map(a=>Number(a)/1e54),tail:old.p.map(p=>vw(p.tail[0])),points:old.p.map(p=>p.v.map(v=>vw(v[0]))),angles:old.c.map(c=>vw(c[0])),radii:old.r.map(r=>vw(r[0]))};

const fo=(world,r,c,si,tau)=>({world,r,c,si,tau}), O=fo([z,z],z,o,z,z);
const P1=fo([old.t[0],z],o,o,z,M(o,old.t[0])),P2=fo([neg(old.t[0]),z],o,neg(o),z,M(o,old.t[0]));
const upper=old.p.map((p,i)=>fo(p.v.map(v=>v[0]),old.r[i][0],old.c[i][0],old.sv[i][0],p.tail[0]));
const anti=p=>fo(p.world.map(neg),p.r,neg(p.c),neg(p.si),p.tau);
const index=[O,P1,P2,upper[0],anti(upper[0]),upper[1],anti(upper[1])], mII=(a,b)=>[q(a),q(b)], plus=(a,b)=>a.map((x,i)=>P(x,b[i])),minus=(a,b)=>a.map((x,i)=>M(x,b[i])),mul=(a,s)=>a.map(x=>X(x,s)), norms2=a=>sm(a.map(Q));
const SH2=x=>R(M(Q(ch(x)),o));
const dC=(a,b)=>M(X(ch(a.r),ch(b.r)),X(X(SH2(a.r),SH2(b.r)),P(X(a.c,b.c),X(a.si,b.si))));
function segment(i,j){
 const A=index[i],B=index[j],L=aI(dC(A,B)),sl=SH2(L),low=A.tau,high=M(L,B.tau),U=mul(minus(B.world,A.world),D(o,M(high,low)));
 const pos=x=>plus(A.world,mul(U,M(x,low)));
 const distC=(x,K)=>D(P(X(dC(K,A),SH2(M(L,x))),X(dC(K,B),SH2(x))),sl);
 const df=x=>{
  const a=distC(x,O),b=aI(a),D2=M(norms2(pos(x)),Q(b)),
   adot=D(M(X(dC(O,B),ch(x)),X(dC(O,A),ch(M(L,x)))),sl),
   fp=M(X(two,dot0(pos(x),U)),D(X(two,X(b,adot)),R(M(Q(a),o))));
  return {D2,fp};
 };
 const other=(x,k)=>M(ch(P(index[k].tau,R(norms2(minus(pos(x),index[k].world))))),distC(x,index[k]));
 return {L,low,high,df,other};
}
const right=[[1,3,['.68230','.68232'],['1.07952','1.07954'],4,2],[1,5,['.62288','.62290'],['1.19583','1.19585'],4,2],[3,6,['.03801','.03803'],['.33202','.33204'],2,1]];
const distinct=right.map(([i,j,Y,Z,k,l])=>{
 const c=segment(i,j);if(q(Y[0])<=c.low[1]||q(Z[1])>=c.high[0])throw Error('brackets outside real core');const F=[...Y,...Z].map(x=>c.df(I(x)).D2), S1=c.other(mII(...Y),k),S2=c.other(mII(...Z),l);
 if(!(F[0][1]<0n&&F[1][0]>0n&&F[2][0]>0n&&F[3][1]<0n&&S1[1]<0n&&S2[1]<0n))throw Error('bracket mismatch '+JSON.stringify({i,j,F:F.map(vw),S1:vw(S1),S2:vw(S2)}));
 return {i,j,brackets:[Y,Z],rootSigns:F.map(vw),other:[k,l],otherCoshs:[vw(S1),vw(S2)]};
});
const normal=[[1,4,'.8147724'],[1,6,'.79745806'],[3,5,'.11432']];
const none=normal.map(([i,j,x])=>{
 const c=segment(i,j);if(q(x)<=c.low[1]||q(x)>=c.high[0])throw Error('tangent outside real core');const f=c.df(I(x)),range=M([c.low[0],c.high[1]],I(x)),upper=M(P(f.D2,X(f.fp,range)),z);
 if(upper[1]>=0n)throw Error('strict concavity tangent upper '+JSON.stringify({i,j,upper:vw(upper)}));return {i,j,tangentAt:x,maxUpper:vw(upper),derivative:vw(f.fp)};
});

const ch09=ch(I('.9')), smallU=P(I('.1'),D(R(M(Q(ch09),o)),ch09));
if(smallU[1]>=old.t[0][0])throw Error('small radial curvature sign');
function radial(c,low,high){
 const J=I0(c), stack=[[q(low),q(high)]],proved=[];let n=0;
 while(stack.length){
  const Rg=stack.pop(),m=(Rg[0]+Rg[1])/2n,w=Rg[1]-m>m-Rg[0]?Rg[1]-m:m-Rg[0];
  CENT=[[m,m],z,z];W=[w,0n,0n];const rr=aw(Rg,0),tt=me(old.t[0]),pp=ADD(tt,SUB(hcos(rr,one,J),one)),mm=ADD(tt,SUB(hcos(rr,one,NG(J)),one)),E=SUB(SUB(DD(ADD(SQ(pp),SQ(mm)),TWO),SQ(tt)),SQ(rr))[0];
  if(E[0]>0n){proved.push(E[0]);continue;}
  if(++n>1200||w<10n**45n)throw Error('radial adaptive budget '+[c,...vw(Rg),...vw(E)]);
  stack.push([Rg[0],m],[m,Rg[1]]);
 }
 return {c,rad:[low,high],checked:proved.length,margin:Number(proved.reduce((a,b)=>a<b?a:b))/1e54};
}
const radialControls=[radial('.7','.1','.202'),radial('.98','.1','.202')];

const axisDivision=upper.map((F,j)=>{
 const C=ch(F.r), threshold=M(M(F.r,D(SH2(F.r),C)),F.tau);
 if(threshold[0]<=0n||F.c[1]>=0n)throw Error('X-axis anchor curvature');
 const ax=r=>fo([r,z],r,o,z,z), error=(r)=>M(norms2(minus(ax(r).world,F.world)),Q(M(aI(dC(ax(r),F)),F.tau)));
 const ix=[['.31830','.31833'],['.37709','.37713']][j], ls=error(I(ix[0])),hs=error(I(ix[1]));
 if(ls[0]<=0n||hs[1]>=0n||q(ix[1])>=old.t[0][0])throw Error('X axis root enclosure '+j+' '+[...vw(ls),...vw(hs)]);
 return {i:j===0?3:5,radialCurvature:vw(threshold),onlyNonzeroBracket:ix,axisSigns:[vw(ls),vw(hs)]};
});
console.log(JSON.stringify({distinct,none,axisTThreshold:vw(smallU),radialControls,axisDivision},null,2));
