// R122 independent larger joint box: exact Q54 and centered interval automatic differentiation.
// Each primal interval is intersected with its multivariate mean-value enclosure; derivative intervals remain outward.
// Old root is an IVT at each parameter separately. No claim of the same spectral character across the box.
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
const base=['.8174253467088397','.2011985989490961',0].map(I),wd=q('.000000001'), raw=base.map(([a])=>[a-wd,a+wd]);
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


// R129 moderate joint controller; all inequalities below hold on the complete seed root box.
// Work in frame (x,-y_global) for the positive-Y fold. Central inversion later
// transports this exact convex controller to the negative-Y fold.
const cap=I('.9999'), depth=I('.2313'), apex=[z,neg(depth)];
// Actual +Y e = (-g,1)/sqrt(1+g²) in the original pure P coordinates.
// The local "down" coordinate frame is (x-g*y, g*x+y)/sqrt(1+g²)
// when input y is already minus the original P second coordinate.
const gY=I('.00733'), unitY=D(o,R(P(o,Q(gY))));
const axisSlope=I('-.00199'), unitN=D(o,R(P(o,Q(axisSlope))));
const axialN=[X(axisSlope,unitN),unitN];
const Z=[X(X(two,M(cap,depth)),X(axialN[0],axialN[1])),P(neg(cap),X(X(two,M(cap,depth)),Q(axialN[1])))];

const k=M(two,h(1,1)), XC=M(P(cap,old.t[0]),k);
const signs=[1,-1], foci=[[old.t[0],z],[neg(old.t[0]),z]], distances=[XC,XC];
for(let i=0;i<2;i++)for(const sig of signs){
 const {v,tail}=old.p[i],c=old.sv[i],negIf=a=>sig===1?a:neg(a);
 foci.push([negIf(v[0][0]),negIf(neg(v[1][0]))]);
 const full=hcos(one,old.r[i],sig===1?c:NG(c))[0];
 distances.push(M(M(full,M(o,cap)),tail[0]));
}
const vecP=(u,v)=>u.map((x,i)=>P(x,v[i])),vecM=(u,v)=>u.map((x,i)=>M(x,v[i])),vecX=(u,a)=>u.map(x=>X(x,a)),norm2=u=>sm(u.map(Q));
function ok(i,l,desc){if(i[0]<=q(l))throw Error(desc+' '+vw(i));}
const slope=['.04774','-.06057','-.04047','.01487','-.05481','.02951'].map(I);
const rotateP=([x,y])=>[X(unitY,M(x,X(gY,y))),X(unitY,P(X(gY,x),y))];
for(let i=0;i<foci.length;i++)foci[i]=rotateP(foci[i]);
const info=foci.map((f,i)=>{
 const k=slope[i], normal=vecX([k,o],D(o,R(P(o,Q(k))))), dist=distances[i];
 const u=vecM(f,Z), q4=D(M(Q(dist),norm2(u)),I(4)), a=dot0(normal,u);
 // q4 = (D_i²-|F_i-Z|²)/4; signed distances satisfy zD*fD = q4.
 const zD=D(M(R(P(Q(a),X(I(4),q4))),a),two), fD=P(a,zD);
 ok(dist,'.9','positive target');ok(q4,'.001','direct slack '+i);
 ok(zD,'.7','source exterior '+i);ok(fD,'.01','focus exterior '+i);
 const v=vecM(Z,vecX(normal,X(two,zD)));
 const w=D(zD,P(zD,fD));
 const p=vecP(v,vecX(vecM(f,v),w));
 return {f,normal,p,zD,fD,q4,w};
});
const pos=[];
for(let i=0;i<info.length;i++){
 const {normal,p}=info[i];
 pos.push(dot0(normal,vecM(p,apex)),dot0(axialN,vecM(apex,p)));
 for(let j=0;j<info.length;j++)if(i!==j)pos.push(dot0(normal,vecM(p,info[j].p)));
}
for(const [i,a] of pos.entries())ok(a,'.00040','plane support '+i);



// R132 explicit book gate and both actual optical spine feeds. No new tip selected.
const rD=I('.32'), hS=I('-.06'), pS=I('-.05888'), sS=I('-.0589');
const U0=k=>D(o,R(P(o,Q(k))));
const Es=U0(sS),Ep=U0(pS), Eh=U0(hS),Sh=X(hS,Eh);
const book=([x,y])=>[X(Es,P(x,X(sS,y))),X(Es,M(y,X(sS,x)))];
const fromOld=([x,y])=>[X(unitY,P(x,X(gY,y))),X(unitY,M(X(gY,x),y))];
const pointV=book([X(rD,Ep),X(rD,X(pS,Ep))]);
ok(pointV[1],'.00000637','strict V book height');
const lift=([x,y])=>{if(y[0]>0n)return[x,neg(y)];if(y[1]<0n)return[x,y];throw Error('side crosses spine');};
const fc=[[old.t[0],z],[neg(old.t[0]),z]];
const tau=[M(o,old.t[0]),M(o,old.t[0])], Hrad=[o,o],cc=[Eh,neg(Eh)];
for(let i=0;i<2;i++){
 const G=old.p[i],p=G.v.map(x=>x[0]),c=P(X(Eh,old.c[i][0]),X(Sh,old.sv[i][0]));
 fc.push(p,vecX(p,neg(o))); tau.push(G.tail[0],G.tail[0]); Hrad.push(old.r[i][0],old.r[i][0]);cc.push(c,neg(c));
}
const Ls=Hrad.map((a,i)=>M(hcos(me(a),me(rD),me(cc[i]))[0],tau[i]));
const newF=fc.map(p=>lift(book(p)));
const lows=Ls.map((a,i)=>M(a,R(norm2(vecM(pointV,newF[i])))));
for(const [i,a] of lows.entries())ok(a,'.00000174','direct lower '+i);
function oldRelay(i,j,sign){
 const A=info[i].p,B=info[j].p,AB=vecM(B,A),n=vecX([neg(AB[1]),AB[0]],D(o,R(norm2(AB))));
 for(const [k,U] of info.map(q=>q.p).concat([apex]).entries())if(k!==i&&k!==j)ok(neg(dot0(vecM(U,A),n)),'.0001','true old edge');
 const a=dot0(vecM(Z,A),n);ok(a,'.6','same exterior old folded tip');
 const VV=vecM(Z,vecX(n,X(two,a)));
 const f=lift(book(vecX(fromOld(VV),I(sign))));
 const target=M(hcos(one,me(rD),me(X(I(sign),Sh)))[0],M(o,cap));
 const margin=M(target,R(norm2(vecM(pointV,f))));
 ok(margin,'.000675','Y lower');
 function at(p){
  const lambda=[p[1][0]<=0n?0n:D(p[1],M(p[1],f[1]))[0],D(p[1],M(p[1],f[1]))[1]];
  const spineX=P(p[0],X(lambda,M(f[0],p[0])));
  const S=rotateP([X(I(sign),X(Es,spineX)),neg(X(I(sign),X(Es,X(sS,spineX))))]);
  const c=dot0(vecM(S,A),n);
  ok(c,'.18','old exterior');
  const hit=vecP(S,vecX(vecM(VV,S),D(c,P(c,a))));
  const w=D(dot0(vecM(hit,A),AB),norm2(AB));
  ok(w,'.05','edge beginning');
  ok(M(o,w),'.05','edge end');
  return w;
 }
 return {f,target,margin,atV:at(pointV),atBox:at([[q('.31'),q('.33')],[0n,q('.002')]])};
}


const ap=newF[0][0], hX=neg(newF[0][1]), Lp=Ls[0], Lm=Ls[1], RR=[rD,z];
const Y0=M(R(M(Q(Lp),Q(M(ap,rD)))),hX);
const Zx0=M(ap,R(M(Q(Lp),Q(hX))));
ok(Y0,'0','positive initial height bound');ok(Zx0,'.3199','positive x coordinate direction');
const Dp=R(P(Q(M(ap,rD)),Q(hX))),Dm=R(P(Q(P(ap,rD)),Q(hX)));
const dplus=M(Lp,Dp),dminus=M(Lm,Dm), gp=D(hX,Dp),gm=D(hX,Dm),
  Ygain=M(hX,D(X(ap,Y0),rD)), Y1=D(M(Q(Lm),Q(Dm)),X(two,Ygain));
ok(Ygain,'.047','monotone X− height');ok(Y1,'0','positive eventual height');
ok(M(I('.000068'),Y1),'0','Y1 bound');
const Y=[0n,Y1[1]], minVX=R(M(Q(rD),Q(Y))), omega=M(rD,minVX);
const TV=D(X(P(hX,Y),Y),minVX);
ok(M(M(ap,rD),TV),'.495','g+ height derivative');
const gyMax=D(P(hX,Y),M(ap,rD)), nrmLimit=R(P(Q(M(ap,minVX)),Q(P(hX,Y)))),
  tauslope=M(P(o,D(X(M(ap,rD),minVX),X(nrmLimit,rD))),D(X(gyMax,Y),rD)), newTau=D(dplus,tauslope);
const A=D(dplus,X(two,gp)), AA=M(A,D(Y,two)), Aminus=D(dminus,X(two,gm)), Wp=P(dplus,X(gyMax,Y)), Wm=P(dminus,X(gyMax,Y));
for(const [i,B] of [Y,Aminus,Wp,Wm].entries())ok(M(AA,B),'0','q radius alternate '+i);
// For the lattice of exact far-side aperture, q_x is in [.31,.33], q_y in [0,.002].
ok(M(M(minVX,A),I('.31')),0,'q min x'); ok(M(I('.33'),P(rD,A)),0,'q max x');ok(M(I('.002'),P(Y,A)),0,'q max y');
const Yopt=oldRelay(5,0,1), YSurplus=M(Yopt.target,R(norm2(vecM(RR,Yopt.f))));
const DZ0=R(P(Q(M(rD,Zx0)),Q(Y0))),
 newCost=P(P(X(two,A),DZ0),P(X(two,newTau),P(Y,X(two,omega)))),
 strict=M(YSurplus,newCost);
ok(strict,'.00003','universal positive short-route contradiction');
const out={XplusInitialHeight:vw(Y0),XminusBearingBound:vw(Y1),xLoss:vw(omega),xMin:vw(minVX),anchorRSurpluses:[vw(dplus),vw(dminus)],germTailUpper:vw(newTau),QbaseBound:vw(A),wrongChoicesMax:[vw(Y),vw(Aminus),vw(Wp),vw(Wm)],YZmaxFromR:vw(DZ0),YsurplusAtR:vw(YSurplus),combinedShortRouteIncrease:vw(newCost),strictComparison:vw(strict)};
console.log(JSON.stringify(out,null,2));
