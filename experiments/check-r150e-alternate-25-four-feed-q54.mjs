// R150: alternate 25 of 28 wires, closing D, both P labels, and Q-minus.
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
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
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
const K=x=>[I(x),z], VV=(x,d)=>[x,d], aa=([x,dx],[y,dy])=>[add(x,y),add(dx,dy)],
 sa=([x,dx],[y,dy])=>[sub(x,y),sub(dx,dy)], na=([a,da])=>[neg(a),neg(da)],
 ma=([x,dx],[y,dy])=>[mul(x,y),add(mul(x,dy),mul(dx,y))],
 da=([x,dx],[y,dy])=>{if(y[1]<0n)return da([neg(x),neg(dx)],[neg(y),neg(dy)]);
   return [div(x,y),div(sub(mul(dx,y),mul(x,dy)),sq(y))]},
 sqD=a=>[sq(a[0]),mul(two,mul(a[0],a[1]))],
 sr=([x,d])=>{const a=sqrt(x);return[a,div(d,mul(two,a))]},
 ca=([x,d])=>x[1]<0n?[cosh(neg(x)),neg(mul(sinh(neg(x)),d))]:[cosh(x),mul(sinh(x),d)], sha=([x,d])=>x[1]<0n?[neg(sinh(neg(x))),mul(cosh(neg(x)),d)]:[sinh(x),mul(cosh(x),d)],
 aca=([x,d])=>[acosh(x),div(d,sqrt(sub(sq(x),one)))];
const Vadd=(a,b)=>a.map((t,i)=>aa(t,b[i])), Vsub=(a,b)=>a.map((t,i)=>sa(t,b[i])),
 Vmul=(a,b)=>a.map(t=>ma(t,b)), sum=a=>a.reduce(aa,K(0)), dot=(a,b)=>sum(a.map((t,i)=>ma(t,b[i]))),
 ln=(a,b)=>sa(dot(a,b),ma(K(2),ma(a[0],b[0]))), norm=a=>sr(sum(a.map(sqD)));


const cross2=(v,w)=>sa(ma(v[0],w[1]),ma(v[1],w[0]));
const J=v=>[na(v[1]),v[0]];
function trigHalf(t,invert=false){
 const t2=sqD(t),d=aa(K(1),t2),c=da(sa(K(1),t2),d),s=da(ma(K(2),t),d);
 return [invert?na(c):c,s];
}
const rot=(v,j,t)=>{const [c,s]=trigHalf(t);return Vadd(Vmul(v,c),Vmul(j,s));};
const exph=(p,v,t)=>Vadd(Vmul(p,ca(t)),Vmul(v,sha(t)));
const sqnorm=a=>sum(a.map(sqD));
const ccH=(p,q)=>na(ln(p,q));
const ddH=(p,q)=>aca(ccH(p,q));
function anchorMap(L,BB,P){
 const a2=sqD(aca(P[0])),b2=sqD(ddH(BB,P)),x=da(aa(sa(a2,b2),sqD(L)),ma(K(2),L));
 return [x,sr(sa(a2,sqD(x)))];
}
function basis(P){
 const s=sr(sa(sqD(P[0]),K(1))),ct=da(P[1],s),st=da(P[2],s);
 return [[s,ma(P[0],ct),ma(P[0],st)],[K(0),na(st),ct]];
}
function model(P,k=-1,all=false){
 const X=P.map((a,i)=>[a,i===k?one:z]);
 const [L,r,lH,lE,tau,rho,sE,sH,eps,tP,tQ]=X;
 const C=X[11]??K('.9'),Htar=X[12]??K('.044'),eq=aa(eps,X[13]??K(0)),Sn=sr(sa(K(1),sqD(C))),BB=[ca(L),sha(L),K(0)],BE=[L,K(0)];
 const PH=[ca(r),ma(sha(r),C),ma(sha(r),Sn)],Pr=[sha(r),ma(ca(r),C),ma(ca(r),Sn)],Pt=[K(0),na(Sn),C];
 const [pc,ps]=trigHalf(tP), vP=Vmul(Vadd(Vmul(Pr,pc),Vmul(Pt,ps)),K(-1)), jP=Vsub(Vmul(Pr,ps),Vmul(Pt,pc));
 const pH=[exph(PH,vP,na(eps)),exph(PH,vP,eps)], pE=pH.map(p=>anchorMap(L,BB,p));
 const difP=Vsub(pE[1],pE[0]), w=Vmul(difP,da(K(1),norm(difP))),mw=Vmul(Vadd(...pE),K('.5'));
 const QH=exph(PH,rot(vP,jP,sH),lH),[Qr,Qt]=basis(QH),[qc,qs]=trigHalf(tQ,true),vQ=Vadd(Vmul(Qr,qc),Vmul(Qt,qs));
 const qH=[exph(QH,vQ,na(eq)),exph(QH,vQ,eq)],qE=qH.map(q=>anchorMap(L,BB,q)),mq=Vmul(Vadd(...qE),K('.5'));
 const Qstar=Vadd(mw,Vmul(rot(w,J(w),sE),lE)),Nraw=Vsub(Qstar,mq),NL=norm(Nraw),N=Vmul(Nraw,da(K(1),NL));
 const h=ma(K('.5'),dot(N,Vadd(Qstar,mq)));
 function refl(x){return Vadd(x,Vmul(N,ma(K(2),sa(h,dot(N,x)))));}
 const e=rot(N,J(N),tau),eh=Vsub(Vmul(vP,dot(e,w)),Vmul(jP,dot(e,J(w))));
 const DH=exph(PH,eh,rho), [dm,dp]=pH.map(g=>ddH(g,DH));
 const xx=da(sa(sqD(dm),sqD(dp)),ma(K(4),eps)),
  yy2=sa(sa(ma(K('.5'),aa(sqD(dm),sqD(dp))),sqD(eps)),sqD(xx)),
  yy=sr(yy2),Dstar=Vadd(mw,Vadd(Vmul(w,xx),Vmul(J(w),yy))),D= refl(Dstar);
 const F=[sa(da(sqnorm(difP),ma(K(4),sqD(eps))),K(1)),sa(da(sqnorm(Vsub(qE[1],qE[0])),ma(K(4),sqD(eq))),K(1))];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)
   F.push(sa(ca(norm(Vsub(pE[i],refl(qE[j])))),ccH(pH[i],qH[j])));
 F.push(sa(ca(norm(D)),DH[0]),sa(ca(norm(Vsub(D,BE))),ccH(BB,DH)),
        sa(sa(dot(N,Dstar),h),Htar),
        ...qE.map((x,i)=>sa(ca(norm(Vsub(Dstar,x))),ccH(qH[i],DH))));
 if(!all)return F;
 const physical=[na(h),sa(ma(L,N[0]),h),...pE.concat(qE,[D]).map(a=>sa(h,dot(N,a)))];
 const marksH=[[K(1),K(0),K(0)],BB,...pH,...qH,DH];
 return {F,physical,marksH,pE,qE,D,Dstar,N,NL,h,yy2,L,eps};
}
const I0=['1.2709414366095102','4.2583537013412744','3.585302497904616','3.598647734201171',
 '0.5572502436235994','2.9636332191324923','0.004451917169422592','-0.02574131562690497',
 '0.23163825495536','0.07458580994192737','0.0016726046978578271'];
let C=I0.map(I);
const Rs=n=>[n,n],ctr=([a,b])=>Rs((a+b)/2n),absN=a=>a<0n?-a:a;
const maxAbs=([a,b])=>absN(a)>absN(b)?absN(a):absN(b),
  sumN=a=>a.reduce(add,z),normM=A=>A.reduce((v,r)=>{const x=r.reduce((a,b)=>a+maxAbs(b),0n);return x>v?x:v},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sumN(r.map((a,i)=>mul(a,B[i][j])))));
const jac=X=>{
 const d=X.map((_,i)=>model(X,i).map(a=>a[1]));
 return d[0].map((_,i)=>d.map(col=>col[i]));
};
function toInverse(A){
 const D=A.map((r,i)=>[...r.map(x=>out(x).reduce((a,b)=>a+b,0)/2),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<D.length;j++){
   let k=j;for(let i=j+1;i<D.length;i++)if(Math.abs(D[i][j])>Math.abs(D[k][j]))k=i;
   [D[j],D[k]]=[D[k],D[j]];
   const v=D[j][j];if(Math.abs(v)<1e-12)throw Error('preconditioner numeric pivot');
   D[j]=D[j].map(x=>x/v);
   for(let i=0;i<D.length;i++)if(i!==j){const v=D[i][j];D[i]=D[i].map((x,k)=>x-v*D[j][k]);}
 }
 return D.map(r=>r.slice(D.length).map(x=>I(x.toFixed(15))));
}
const M=toInverse(jac(C));
for(let k=0;k<5;k++){
 const F=model(C).map(r=>[r[0]]),V=mm(M,F);
 C=C.map((a,i)=>ctr(sub(a,V[i][0])));
}
const rad=q('.000000000000000000000000001'),B=C.map(([a,b])=>[a-rad,b+rad]),
 S0=model(C).map(r=>[r[0]]),R0=normM(mm(M,S0)), JX=jac(B), E=normM(mm(M,JX).map((r,i)=>r.map((v,j)=>sub(I(i===j?1:0),v))));
if(E>=S/4n||R0>=rad/4n)throw Error('root contraction check '+[out(Rs(R0)),out(Rs(E))]);
const G=model(B,-1,true);
const trans=G.physical.map((p,i)=>pos(sub(p[0],I(i===6?'.04399':'.244')),'strict physical page depth '+i));
pos(sub(G.yy2[0],I('.0658')),'D positive circle branch square');
pos(sub(G.eps[0],I('.23163')),'finite width lower');
pos(sub(I('.23165'),G.eps[0]),'finite width upper');
const determinant=(a,b,c)=>aa(sa(ma(a[0],sa(ma(b[1],c[2]),ma(b[2],c[1]))),ma(a[1],sa(ma(b[0],c[2]),ma(b[2],c[0])))),ma(a[2],sa(ma(b[0],c[1]),ma(b[1],c[0]))))[0];
let minDet=5n*S;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 const x=determinant(G.marksH[i],G.marksH[j],G.marksH[k]);
 const min=x[0]>0n?x[0]:x[1]<0n?-x[1]:0n;
 if(min<minDet)minDet=min;
}
pos(sub(Rs(minDet),I('.0001')),'no three hyperbolic labels collinear');
function decimal(v){
 const sig=v<0n?'-':'',x=(v<0n?-v:v).toString().padStart(55,'0');
 return sig+x.slice(0,-54)+'.'+x.slice(-54);
}
console.log(JSON.stringify({order:['L','r','lH','lE','tau','rho','halfYawE','halfYawH','eps','halfAngleP','quarterCotQ'],center:C.map(v=>decimal(v[0])),
 boxRadius:decimal(rad),PrimalDepths:G.physical.map(v=>out(v[0])),
 contraction:out(Rs(E)),centerShift:out(Rs(R0)),noTripleMinDet:out(Rs(minDet)),
 heightD:out(G.physical[6][0]),Dytwo:out(G.yy2[0]),normalLength:out(G.NL[0])}));



const A_E=[K(0),K(0)], B_E=[G.L,K(0)], D_E=G.D;
const refl=x=>Vadd(x,Vmul(G.N,ma(K(2),sa(G.h,dot(G.N,x))))),
  P_E=G.pE.map(refl), Q_E=G.qE.map(refl);
const foci=[A_E,B_E,...P_E,...Q_E,D_E];
const row=(a,i,b)=>a.map((v,j)=>j===i?b:v);
const det=(a,b,c)=>aa(sa(ma(a[0],sa(ma(b[1],c[2]),ma(b[2],c[1]))),ma(a[1],sa(ma(b[0],c[2]),ma(b[2],c[0])))),ma(a[2],sa(ma(b[0],c[1]),ma(b[1],c[0]))));
const Hs=[6,2,3].map(i=>G.marksH[i]),mt=Hs.map(u=>[u[0],na(u[1]),na(u[2])]);
const delta=det(...mt);
pos(sub(Rs(delta[0][0]>0n?delta[0][0]:-delta[0][1]),I('.001')),'three-anchor Lorentz matrix nondegenerate');
function eighth(R,k=-1){
 const e=R.map((t,i)=>[t,k===i?one:z]), d=foci.map(f=>ca(norm(Vsub(e,f)))),
  rhs=[6,2,3].map(i=>d[i]),U=[0,1,2].map(j=>da(det(...mt.map((r,i)=>row(r,j,rhs[i]))),delta));
 const errors=G.marksH.map((h,i)=>aa(d[i],ln(h,U)));
 return {e,U,errors,Nrm:sa(na(ln(U,U)),K(1))};
}
const ff=(R,k=-1)=>{const s=eighth(R,k);return [s.Nrm,s.errors[4]];};
const dff=R=>{const j=R.map((_,i)=>ff(R,i).map(x=>x[1]));return [[j[0][0],j[1][0]],[j[0][1],j[1][1]]];};
let C1=['2.1756089095721927','.8842596738314928'].map(I), M1=toInverse(dff(C1));
for(let k=0;k<5;k++){
 const mv=mm(M1,ff(C1).map(r=>[r[0]]));C1=C1.map((a,i)=>ctr(sub(a,mv[i][0])));
}
const bd=q('.00000000001'),Cbox=C1.map(([a])=>[a-bd,a+bd]),
  sh1=normM(mm(M1,ff(C1).map(y=>[y[0]]))),
  jac1=normM(mm(M1,dff(Cbox)).map((r,i)=>r.map((v,j)=>sub(I(i===j?1:0),v))));
if(sh1>=q('.000000000000375')||jac1>=q('.000005646')||sh1>=bd/4n||jac1>=S/4n)throw Error('second contraction failed '+[out(Rs(sh1)),out(Rs(jac1))]);
const W=eighth(Cbox),depth=sa(G.h,dot(G.N,W.e)),arm=norm(Vsub(W.e,D_E));
pos(sub(W.U[0][0],I('1.9')),'future hyperboloid sheet');
pos(sub(depth[0],I('.64')),'fourth page positive');
pos(sub(arm[0],I('.75')),'nonlocally distinct same-page arm');
let tr=S;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
 const d=det(G.marksH[i],G.marksH[j],W.U)[0];
 const m=d[0]>0n?d[0]:d[1]<0n?-d[1]:0n;if(m<tr)tr=m;
}
pos(sub(Rs(tr),I('.257')),'new mark induces no collinear triples');
for(const [i,l] of [[0,'3.3087'],[1,'.51331'],[5,'.08686']])pos(sub(W.errors[i][0],I(l)),'three remaining residues strictly too long');
const orient=(a,b,c)=>cross2(Vsub(b,a),Vsub(c,a)),inc=[];
for(const [a,b] of [[A_E,B_E],P_E,Q_E]){
 const d0=orient(a,b,D_E),e0=orient(a,b,W.e),a0=orient(D_E,W.e,a),b0=orient(D_E,W.e,b);
 const lr=ma(d0,e0)[0],rl=ma(a0,b0)[0];
 if((lr[1]<0n)===(rl[1]<0n)||lr[0]<=0n&&lr[1]>=0n||rl[0]<=0n&&rl[1]>=0n)throw Error('not strict concave');
 inc.push([d0,e0,a0,b0].map(s=>out(s[0])));
}
console.log(JSON.stringify({alternateCenter:C1.map(x=>decimal(x[0])),radius:decimal(bd),determinant:out(delta[0]),
 shift:out(Rs(sh1)),contraction:out(Rs(jac1)),eighthDepth:out(depth[0]),eighthArm:out(arm[0]),
 novelDefects:[0,1,5].map(i=>out(W.errors[i][0])),newTripleLower:out(Rs(tr)),inc}));
