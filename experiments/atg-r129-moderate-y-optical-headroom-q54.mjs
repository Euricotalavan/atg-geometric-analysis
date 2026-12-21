// R129 outward Q54 arithmetic for the tilted exact nine-terminal geometry.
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
console.log(JSON.stringify(datum,null,2));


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
console.log(JSON.stringify({cap:vw(cap),depth:vw(depth),source:Z.map(vw),foci:foci.map(a=>a.map(vw)),controllers:info.map(({p,w,zD,fD,q4})=>({portal:p.map(vw),w:vw(w),zD:vw(zD),fD:vw(fD),q4:vw(q4)})),strictSignedMargin:Number(pos.reduce((v,a)=>a[0]<v?a[0]:v,S))/1e54},null,2));


// R129 prospective D necessary headroom only, NOT a simultaneous nine-feed/controller witness.
const rr=I('.37'), obs=I('-.06007210'), actual=I('-.05894814');
const hypUnit=a=>D(o,R(P(o,Q(a))));
const cW=hypUnit(obs),sW=X(obs,cW),cAnew=hypUnit(actual),sAnew=X(actual,cAnew);
const virtualD=rotateP([X(rr,cAnew),neg(X(rr,sAnew))]);
const wantedTheta=[cW,neg(cW)];
for(let i=0;i<2;i++){
 const Q=P(X(cW,old.c[i][0]),X(sW,old.sv[i][0]));
 wantedTheta.push(Q,neg(Q));
}
const futureTails=[M(o,old.t[0]),M(o,old.t[0]),old.p[0].tail[0],old.p[0].tail[0],old.p[1].tail[0],old.p[1].tail[0]],
futureR=[o,o,old.r[0][0],old.r[0][0],old.r[1][0],old.r[1][0]];
const predicted=futureR.map((r,i)=>M(hcos(me(rr),me(r),me(wantedTheta[i]))[0],futureTails[i]));
const newOldSlack=predicted.map((L,i)=>M(L,R(norm2(vecM(virtualD,foci[i])))));
for(let i=0;i<6;i++)ok(newOldSlack[i],'.0000064','future direct virtual lower '+i);
function oldYFuture(i,j,sg){
 const p=sg===1?virtualD:vecX(virtualD,neg(o)),A=info[i].p,B=info[j].p,AB=vecM(B,A),J=[neg(AB[1]),AB[0]], ell=R(norm2(AB)),n=vecX(J,D(o,ell));
 for(const [k,U] of info.map(q=>q.p).concat([apex]).entries())if(k!==i&&k!==j)ok(neg(dot0(vecM(U,A),n)),'.0001','old true edge support '+i+' '+j+' '+k);
 const dz=dot0(vecM(Z,A),n), dp=dot0(vecM(p,A),n);
 ok(dz,'.7','old folded source exterior');ok(dp,'.15','prospective virtual point exterior');
 const V=vecM(Z,vecX(n,X(two,dz))), hit=vecP(p,vecX(vecM(V,p),D(dp,P(dp,dz))));
 const zz=D(dot0(vecM(hit,A),AB),norm2(AB));
 ok(zz,'.1','optical intersection inside edge first end');ok(M(o,zz),'.1','optical intersection inside edge second end');
 const target=M(hcos(one,me(rr),me(sg===1?sW:neg(sW)))[0],M(o,cap));
 const slack=M(target,R(norm2(vecM(p,V))));
 ok(slack,'.0022','future Y virtual headroom');
 return {reflectedFocus:V.map(vw),hitFraction:vw(zz),headroom:vw(slack)};
}
console.log(JSON.stringify({prospectiveVirtualPoint:virtualD.map(vw),directSlacks:newOldSlack.map(vw),Yplus:oldYFuture(5,0,1),Yminus:oldYFuture(1,4,-1)},null,2));
