// R145 noncollapsed B-signed fourth-page seed: exact A,B,P wires, P cosine.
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
 ca=([x,d])=>[cosh(x),mul(sinh(x),d)], sha=([x,d])=>[sinh(x),mul(cosh(x),d)],
 aca=([x,d])=>[acosh(x),div(d,sqrt(sub(sq(x),one)))];
const Vadd=(a,b)=>a.map((t,i)=>aa(t,b[i])), Vsub=(a,b)=>a.map((t,i)=>sa(t,b[i])),
 Vmul=(a,b)=>a.map(t=>ma(t,b)), sum=a=>a.reduce(aa,K(0)), dot=(a,b)=>sum(a.map((t,i)=>ma(t,b[i]))),
 ln=(a,b)=>sa(dot(a,b),ma(K(2),ma(a[0],b[0]))), norm=a=>sr(sum(a.map(sqD)));
const L=K(2),R=K('1.5'),CH=ca(L),SH=sha(L);
const P=[ca(R),ma(sha(R),K('.6')),ma(sha(R),K('.8'))];
function data(U,sign){
 const r=aca(U[0]),q=aca(sa(ma(CH,U[0]),ma(SH,U[1]))),s=sha(r),h=ca(r), cT=da(U[1],s),sT=da(U[2],s);
 const cA=da(sa(aa(sqD(L),sqD(r)),sqD(q)),ma(K(2),ma(L,r))),sA=sr(sa(K(1),sqD(cA)));
 const sq0=sha(q),qr=da(sa(ma(CH,s),ma(SH,ma(h,cT))),sq0),qt=da(ma(SH,ma(s,sT)),sq0);
 const ar=da(sa(ma(K(2),ma(r,ma(q,qr))),sa(aa(sqD(r),sqD(q)),sqD(L))),ma(K(2),ma(L,ma(sqD(r),sA))));
 const at=da(ma(q,qt),ma(L,ma(r,sA)));
 const k=da(sa(da(ma(K(sign),s),r),at),ar),vel=sr(aa(sqD(k),sqD(s)));
 const vx=da(sa(ma(k,cA),ma(K(sign),ma(s,sA))),vel),vy=da(aa(ma(k,sA),ma(K(sign),ma(s,cA))),vel);
 const e0=[s,ma(h,cT),ma(h,sT)],e1=[K(0),na(sT),cT];
 const v=Vmul(Vadd(Vmul(e0,k),Vmul(e1,s)),da(K(1),vel));
 return {v,w:[vx,vy],p:[ma(r,cA),ma(r,sA)],ar};
}
const dP=data(P,1),vP=Vmul(dP.v,K(-1)),wP=Vmul(dP.w,K(-1));
function calc(l){
 const Q=Vadd(Vmul(P,ca(l)),Vmul(vP,sha(l))),dQ=data(Q,-1),Pmu=dP.p,Qmu=dQ.p,
 Qstar=Vadd(Pmu,Vmul(wP,l)),Nraw=Vsub(Qstar,Qmu),len=norm(Nraw),N=Vmul(Nraw,da(K(1),len)),
 h=ma(K('.5'),dot(N,Vadd(Qstar,Qmu))),gates=[na(h),sa(ma(L,N[0]),h),sa(h,dot(N,Pmu)),sa(h,dot(N,Qmu))],
 wP_toQ=Vmul(wP,K(-1)), reflected=Vsub(dQ.w,Vmul(N,ma(K(2),dot(N,dQ.w)))),
 vP_toQ=Vmul(Vsub(P,Vmul(Q,ca(l))),da(K(1),sha(l))),
 e=dot(wP_toQ,reflected),H=ln(vP_toQ,dQ.v);
 return {gates,f:sa(e,H),e,H,ar:[dP.ar,dQ.ar],len,Q,N,h,dQ};
}
const x='1.39915659611470',y='1.39915659611490',p=calc(K(x)),qr0=calc(K(y)),R0=calc([[I(x)[0],I(y)[1]],one]);
pos(p.f[0],'incoming left');pos(neg(qr0.f[0]),'incoming right');
pos(sub(R0.f[1],I('-.063835')),'strict derivative lower');
pos(sub(I('-.063833'),R0.f[1]),'strict derivative upper');
for(const g of R0.gates)pos(sub(g[0],I('.138')),'strict common spine gates');
for(const a of R0.ar)pos(a[0],'comparison angle ar');
pos(sub(R0.len[0],I('.42')),'spine normal segment exists');
pos(sub(R0.H[0],I('.78')),'hyperbolic incoming below tangent lower');
pos(sub(I('.79'),R0.H[0]),'hyperbolic incoming below tangent upper');
console.log(JSON.stringify({bracket:[x,y],left:out(p.f[0]),right:out(qr0.f[0]),dIncoming:out(R0.f[1]),spine:R0.gates.map(x=>out(x[0])),incoming:out(R0.H[0])}));

const old=calc([[I(x)[0],I(y)[1]],z]), BB=[CH,SH,K(0)], BB2=[L,K(0)];
const Er=[sha(R),ma(ca(R),K('.6')),ma(ca(R),K('.8'))],Et=[K(0),K('-.8'),K('.6')];
const turn=a=>[na(a[1]),a[0]], Jh=Vadd(Vmul(Er,na(ln(vP,Et))),Vmul(Et,ln(vP,Er))), Je=turn(wP);
const BF=Vsub(BB2,dP.p),rB=norm(BF),Bd=Vmul(BF,da(K(1),rB)),
 BH=Vmul(Vsub(BB,Vmul(P,ca(rB))),da(K(1),sha(rB)));
pos(dot(Bd,Je)[0],'B planar transverse positive');pos(na(ln(BH,Jh))[0],'B hyperbolic transverse negative');
function trial(t,r){
 const T=sqD(t),U=aa(K(1),T),
 ncos=da(sa(K(1),T),U),nsin=da(ma(K(2),t),U),
 vE=Vadd(Vmul(old.N,ncos),Vmul(turn(old.N),nsin)),
 cs=dot(vE,Bd),vH=Vsub(Vmul(vP,dot(vE,wP)),Vmul(Jh,dot(vE,Je)));
 const Dstar=Vadd(dP.p,Vmul(vE,r)),ht=sa(dot(old.N,Dstar),old.h),
 D=Vsub(Dstar,Vmul(old.N,ma(K(2),ht))),
 DH=Vadd(Vmul(P,ca(r)),Vmul(vH,sha(r)));
 const bE=norm(Vsub(D,BB2)),
 fB=sa(sa(ma(ca(rB),ca(r)),ma(ma(sha(rB),sha(r)),cs)),ca(bE)),
 fA=sa(ca(norm(D)),DH[0]),dQ=Vsub(Dstar,old.dQ.p),dQE=norm(dQ),fQ=aa(ca(dQE),ln(old.Q,DH)),
 aQ=sa(ma(da(sha(dQE),dQE),dot(old.dQ.w,dQ)),ln(old.dQ.v,DH));
 return {fB,fA,ht,fQ,aQ,dQE,cs};
}
const MM=[[q('.72795'),q('.72807')],z],rr=[[q('1.17370'),q('1.17392')],one];
const A0=trial(MM,K('1.17370')),B0=trial(MM,K('1.17392')),A2=trial(MM,rr);
const tm=K('.72801'),rm=K('1.17381'),dt=sub(MM[0],tm[0]),dr=sub(rr[0],rm[0]);
const narrow=r=>add(trial(tm,K(r)).fB[0],mul(trial([MM[0],one],K(r)).fB[1],dt));
const bL=narrow('1.17370'),bR=narrow('1.17392');
pos(bL,'B-radius lower across angular box');pos(neg(bR),'B-radius upper across angular box');
pos(neg(A2.fB[1]),'radial derivative strict');
const ant=trial(K('.72795'),[[q('1.1737333'),q('1.1737336')],z]),
      post=trial(K('.72807'),[[q('1.1738818'),q('1.1738821')],z]);
for(const [t,r] of [['.72795','1.1737333'],['.72807','1.1738818']])pos(trial(K(t),K(r)).fB[0],'endpoint internal lower');
for(const [t,r] of [['.72795','1.1737336'],['.72807','1.1738821']])pos(neg(trial(K(t),K(r)).fB[0]),'endpoint internal upper');
pos(sub(neg(ant.fA[0]),I('.0001')),'A residual left strict');pos(sub(post.fA[0],I('.00007')),'A residual right strict');
pos(sub(A2.ht[0],I('.04365')),'height lower');pos(sub(I('.04432'),A2.ht[0]),'height upper');
const cent=key=>add(add(trial(tm,rm)[key][0],mul(trial([MM[0],one],[rr[0],z])[key][1],dt)),mul(trial(MM,rr)[key][1],dr));
const cq=cent('fQ'),ca0=cent('aQ');
pos(sub(cq,I('.01561')),'Q distance row nonzero');
pos(sub(ca0,I('.06223')),'Q angle row nonzero');
pos(sub(A2.dQE[0],I('.30')),'book QD above .30');pos(sub(I('.01574'),cq),'Q base defect below .01574');
console.log(JSON.stringify({tau:['.72795','.72807'],rho:['1.17370','1.17392'],Bends:[out(bL),out(bR)],dB:out(A2.fB[1]),Aends:[out(ant.fA[0]),out(post.fA[0])],height:out(A2.ht[0]),Qbase:out(cq),Qangular:out(ca0)}));

const TAD=trial([MM[0],one],[rr[0],z]),rhoTau=div(TAD.fB[1],neg(A2.fB[1])),
   alongA=add(TAD.fA[1],mul(A2.fA[1],rhoTau));
pos(sub(alongA,I('1.718')),'strict A derivative along B branch');
console.log(JSON.stringify({rhoTau:out(rhoTau),AderAlongB:out(alongA)}));
