// R131 finite outward checks of actual Y-terminal geodesics in R129.
const S=10n**54n;
function q(s){s=String(s);if(s[0]==='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=([a,b])=>a<0n&&b>0n?[0n,ce(a*a>b*b?a*a:b*b,S)]:X([a,b],[a,b]),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=32;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(65*66))[1]]}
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

const negv=V=>V.map(neg), oldF=foci.concat([[z,z]]), oldQ=info.map(a=>a.p).concat([apex]), oldL=distances.concat([cap]), oldR=[o,o,old.r[0][0],old.r[0][0],old.r[1][0],old.r[1][0],z],oldT=[M(o,old.t[0]),M(o,old.t[0]),old.p[0].tail[0],old.p[0].tail[0],old.p[1].tail[0],old.p[1].tail[0],z],
 oldCx=[o,neg(o),old.c[0][0],neg(old.c[0][0]),old.c[1][0],neg(old.c[1][0]),o], oldCxY=[z,z,old.sv[0][0],neg(old.sv[0][0]),old.sv[1][0],neg(old.sv[1][0]),z];
const norm=a=>R(norm2(a)), sh=x=>R(M(Q(ch(x)),o)), oldYtail=M(o,cap);
const oldCy=oldR.map((a,i)=>M(X(ch(o),ch(a)),X(X(sh(o),sh(a)),oldCxY[i])));
const angleGap=(i,j)=>P(X(oldCx[i],oldCx[j]),X(oldCxY[i],oldCxY[j]));
const oldC=(i,j)=>M(X(ch(oldR[i]),ch(oldR[j])),X(X(sh(oldR[i]),sh(oldR[j])),angleGap(i,j)));
const me0=me(z), normAD=v=>SR(DSQ(v)), hypCos=(s,L,cs)=>ADD(MM(cs[0],SH(SUB(L,s))),MM(cs[1],SH(s)));
const msign=([a,b])=>a>0n?a:b<0n?-b:0n;
function calcPair(i){
  const L=AC(me(oldCy[i]))[0], shL=sh(L), oldleg=norm(vecM(oldQ[i],oldF[i])),copyleg=norm(vecM(Z,oldQ[i])), mI=P(oldT[i],oldleg), 
   PL=vecM(oldQ[i],oldF[i]), extend=vecX(PL,D(copyleg,oldleg)), PM=vecM(Z,oldQ[i]), hinges=oldQ.map(p=>{const x=vecM(p,Z),y=negv(PM);return D(dot0(x,y),X(copyleg,norm(x)));});
  const cache=oldF.map((B,j)=>{
    if(i===j)return null;
    const D0=norm(vecM(oldQ[i],B)),Wj=oldL[j],ti=oldT[j], c00=oldC(i,j),c10=oldCy[j];
    return {D0,Wj,ti,side:norm(vecM(oldQ[j],oldF[j])),cc:[D(c00,shL),D(c10,shL)]};
  });
  const num=([l,h])=>(Number(l)+Number(h))/2e54;
  function prioritize(u,reg) {
    let a=Number(u)/1e54, s=(reg?num(mI):num(oldT[i]))+a*(reg?num(copyleg):num(oldleg));
    let XY=(reg?oldQ[i]:oldF[i]).map((p,k)=>num(p)+a*num((reg?extend:PL)[k]));
    let rows=[];
    for(let j=0;j<cache.length;j++){
      if(i===j)continue;
      const {D0,Wj,ti,cc,side}=cache[j], h=Math.acosh(num(cc[0])*Math.sinh(num(L)-s)+num(cc[1])*Math.sinh(s))-num(ti),
        hP=Math.hypot(...oldF[j].map((p,k)=>num(p)-XY[k])),w=(1-a)*num(copyleg), aW=Math.sqrt(num(Wj)**2+w*w-2*num(Wj)*w*num(hinges[j])),
        cn=Math.sqrt((1-a)*num(D0)**2+a*num(Wj)**2-a*(1-a)*num(copyleg)**2), qr=oldQ[j].map((p,k)=>num(p)-num(Z[k])-(1-a)*num(neg(PM[k]))), route=num(side)+Math.hypot(...qr);
      if(!reg)rows.push([Math.abs(hP-h),j,0]);else rows.push([hP-h,j,1],[aW-h,j,2],[h-cn,j,3],[h-route,j,4]);
    }
    return rows.sort((a,b)=>b[0]-a[0]);
  }
  function exactOne(Ia,reg,j,type){
    const Am=(Ia[0]+Ia[1])/2n,Wd=Ia[1]-Am>Am-Ia[0]?Ia[1]-Am:Am-Ia[0]; CENT=[[Am,Am],z,z]; W=[Wd,0n,0n];
    const root=aw(Ia,0), S=ADD(me(reg?mI:oldT[i]),MM(root,me(reg?copyleg:oldleg))), T=me(L), cc=cache[j].cc;
    const known=hypCos(S,T,cc.map(c=>me(c))), tail=me(cache[j].ti);
    let D0;
    if(type<=1){
      const phys=CAN((reg?oldQ[i]:oldF[i]).map(x=>me(x)),MUL((reg?extend:PL).map(x=>me(x)),root));
      D0=normAD(CSU(phys,oldF[j].map(x=>me(x))));
    }else if(type===2){
      const b=MM(SUB(one,root),me(copyleg)),d=me(cache[j].Wj);
      D0=SR(SUB(ADD(SQ(b),SQ(d)),MM(TWO,MM(MM(b,d),me(hinges[j])))));
    }else if(type===3){
      const am=SUB(one,root),ccp=me(copyleg);
      D0=SR(SUB(ADD(MM(am,me(Q(cache[j].D0))),MM(root,me(Q(cache[j].Wj)))),MM(MM(root,am),SQ(ccp))));
    }else{
      const QM=CAN(oldQ[i].map(x=>me(x)),MUL(PM.map(x=>me(x)),root));
      D0=ADD(me(cache[j].side),normAD(CSU(QM,oldQ[j].map(x=>me(x)))));
    }
    const e=SUB(CS(ADD(tail,D0)),known)[0];
    return type===0?msign(e):type>=3?-e[1]:e[0];
  }
  function cover(reg){
    const stack=[[0n,S]], used={}, blocked=new Set();let n=0,lc=S,vis=0, misses=0;
    while(stack.length){
      const A=stack.pop(), c=(A[0]+A[1])/2n, rank=prioritize(c,reg);let ok=false;
      if(++vis>100000)throw Error('cell budget '+i+'/'+reg);
      for(const [,j,k] of rank.slice(0,3)){
       let val;
       try{val=exactOne(A,reg,j,k);}catch(e){continue;}
       if(val<=0n)continue;
       if(val<lc)lc=val; const key=j+'/'+k;used[key]=(used[key]||0)+1;n++;ok=true;break;
      }
      if(ok)continue;
      if(A[1]-A[0]<10n**43n)throw Error('unresolved cell '+i+'/'+reg+' '+vw(A));
      stack.push([A[0],c],[c,A[1]]);
    }
    return {nodes:vis,leaves:n,margin:Number(lc)/1e54,used};
  }
  return {i,planar:cover(0),copy:cover(1)};
}
const allPass=[];
for(let j=0;j<6;j++){allPass.push(calcPair(j));console.log(JSON.stringify(allPass[allPass.length-1],null,2));}
