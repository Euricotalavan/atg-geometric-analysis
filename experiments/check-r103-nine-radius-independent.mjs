// Independent Q54 R102 nine-radius box. X radii near 1..5 and Y radii near 1..4, each within 10^-30.
// Reselected four-level witness, added exact tangent portals, then one X cap. See the proof note for relative pricing and cloning.
// Use new short probes of length 1e-8, below each entering and exiting arm by the certified signed heights.
// Retuned K1/K2, with extra reflected contacts on the P1/P2 tangents.
// Choose .0001 short probes; the signed-height gates ensure each reflected arm is longer.
const S=10n**54n, del=10n**24n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>81n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=S,r=9n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}
const Pi=[q('3.141592653589793238462643383279502884197169399375'),q('3.141592653589793238462643383279502884197169399377')];
// Verify the declared pi bracket by Machin's identity with directed alternating sums.
{
 const W=10n**65n;
 const atan=(n)=>{let lo=0n,hi=0n;
 for(let k=0n;k<50n;k++){
  const d=(2n*k+1n)*n**(2n*k+1n),a=fl(W,d),b=ce(W,d);
  if(k%2n===0n){lo+=a;hi+=b;}else{lo-=b;hi-=a;}
 }
 return [lo,hi+ce(W,101n*n**101n)];
 };
 const a=atan(5n),b=atan(239n),p0=16n*a[0]-4n*b[1],p1=16n*a[1]-4n*b[0];
 if(!(Pi[0]*(W/S)<p0&&p1<Pi[1]*(W/S)))throw Error('pi bracket');
}
function tr(d){if(d===270)return[z,neg(o)];const x=D(X(I(d),Pi),I(180)),xx=Q(x);let c=o,s=x,p=o,qx=x;for(let j=1;j<=45;j++){p=D(X(p,xx),I(2*j*(2*j-1)));qx=D(X(qx,xx),I(2*j*(2*j+1)));c=j%2?M(c,p):P(c,p);s=j%2?M(s,qx):P(s,qx)}const ec=2n*D(X(p,xx),I(91*92))[1],es=2n*D(X(qx,xx),I(92*93))[1];return [[c[0]-ec,c[1]+ec],[s[0]-es,s[1]+es]]}
const add=(a,b)=>a.map((x,j)=>P(x,b[j])),sub=(a,b)=>a.map((x,j)=>M(x,b[j])),sc=(a,r)=>a.map(x=>X(x,r)),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),norm=a=>R(dot(a,a)),perp=a=>[neg(a[1]),a[0]],unit=a=>sc(a,D(o,norm(a)));
const wrap=n=>[BigInt(n)*S-del,BigInt(n)*S+del];
const Xr=[1,2,3,4,5].map(wrap),Yr=[1,2,3,4].map(wrap);
for (const r of [Xr,Yr]) if(r[0][0]<=0n||r.slice(1).some((v,j)=>v[0]<=r[j][1]))throw Error('strict radius order');
const [aX,bX,cX,dX,eX]=Xr,[aY,bY,cY,dY]=Yr,stepX=M(cX,bX),stepY=M(cY,bY);
const L=hi(aX,aY),J=hi(aX,bY),Jr=hi(bX,aY),H=hi(bX,bY),J13=hi(cX,aY),J13r=hi(aX,cY),J23=hi(cX,bY),J23r=hi(bX,cY);
const U=I('.16064385722042063'),V=I('.9775828890241682'),tx=I('1.84798574575044'),ty=I('1.25051811225192'),u=R(M(o,Q(U))),v=R(M(o,Q(V))),k=D(M(P(X(U,aX),X(V,aY)),R(M(Q(L),Q(P(X(u,aX),X(v,aY)))))),two);
const xx=r=>[X(u,r),M(k,X(U,r))],yy=r=>[neg(X(v,r)),M(X(V,r),k)];
const a=xx(tx),b=yy(ty),en=unit(sub(b,a)),w=norm(sub(b,a)),place=(p,x,e,sg)=>[dot(sub(p,x),e),X(I(sg),dot(sub(p,x),perp(e)))];
const x1=place(xx(aX),a,en,1),y1=place(yy(aY),a,en,1),g=D(M(M(Q(J23),Q(H)),Q(stepX)),X(X(two,H),stepX)),y2p=[neg(X(g,H)),X(R(M(o,Q(g))),H)],Dx=M(bX,tx),Dy=M(bY,ty),an=[neg(Dx),z],dd=sub(y2p,an),r=norm(dd),dr=unit(dd),rho=D(M(P(Q(w),dot(dd,dd)),Q(Dy)),X(two,r)),disc=M(Q(w),Q(rho)),bn=add(an,add(sc(dr,rho),sc(perp(dr),R(disc)))),ec=unit(sub(bn,an));
const x2=place([z,z],an,ec,-1),x3=place([stepX,z],an,ec,-1),y2=place(y2p,an,ec,-1),Ac=[z,z],Bc=[w,z];
function ell(p,j,d,t){const dif=sub(j,p),e=unit(dif),n=perp(e),a=D(d,two),b=D(R(M(Q(d),dot(dif,dif))),two),[c,s]=tr(t);return [add(sc(add(p,j),D(o,two)),add(sc(e,X(a,c)),sc(n,X(b,s)))),add(sc(e,D(c,a)),sc(n,D(s,b))),b]}
const el=[ell(x1,y2,J,'257.00279505655'),ell(y1,x2,Jr,'72.17358437601'),ell(y1,x3,J13,'124.68910512712')],ks=[Ac,Bc,...el.map(x=>x[0])],ga=add(sc(sub(Ac,x1),D(o,M(tx,aX))),sc(sub(Ac,x2),D(o,Dx))),gb=add(sc(sub(Bc,y1),D(o,M(ty,aY))),sc(sub(Bc,y2),D(o,Dy))),gs=[ga,gb,...el.map(x=>x[1])];
const mins=gs.map((n,i)=>ks.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,ks[i]))[0]).reduce((a,b)=>a<b?a:b));
if(!(k[0]>0n&&k[1]<X(U,aX)[0]&&k[1]<X(V,aY)[0]&&M(tx,aX)[0]>q('.02')&&M(ty,aY)[0]>q('.02')&&Dx[0]>q('.02')&&Dy[0]>q('.02')&&M(o,P(Q(U),Q(V)))[0]>0n&&disc[0]>0n&&mins.every(x=>x>0n)))throw Error('R88 failure');
const H33=hi(cX,cY);
const axis=sc(sub(y2,Bc),D(o,Dy));
const C=y2, W=add(C,sc(tr('348.69921496962'),stepY)),dir=tr('174.76667097859');
const E1=el[0][0],E3=el[2][0],edge=unit(sub(E3,E1)),n=perp(edge);
const sd=p=>dot(sub(p,E1),n),sx=sd(x1);
const Qref=sub(x1,sc(n,X(two,sx))),dW=sub(W,Qref);
const rho1=D(M(Q(J13r),dot(dW,dW)),X(two,P(J13r,dot(dW,dir))));
const P1=add(W,sc(dir,rho1));
const tLine=D(sd(Qref),M(sd(Qref),sd(P1)));
const Z=add(Qref,sc(sub(P1,Qref),tLine));
const tSeg=D(dot(sub(Z,E1),edge),norm(sub(E3,E1)));
if(!(sx[1]<-q('.19')&&sd(P1)[1]<-q('.12')&&[Ac,Bc,el[1][0]].every(p=>sd(p)[0]>q('.01'))&&rho1[0]>0n&&rho1[1]<J13r[0]&&tLine[0]>0n&&tLine[1]<S&&tSeg[0]>0n&&tSeg[1]<S))throw Error('reflective edge');
const Ell2=ell(x2,W,J23r,'104.40653612871'),Ell3=ell(x3,W,H33,'96.25334859176');
const newK=[C,P1,Ell2[0],Ell3[0]];
const newG=[add(axis,unit(sub(C,W))),add(unit(sub(P1,Qref)),unit(sub(P1,W))),Ell2[1],Ell3[1]];
const newMins=newG.map((n,i)=>newK.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,newK[i]))[0]).reduce((a,b)=>a<b?a:b));
if(newMins.some(a=>a<=0n)||norm(sub(P1,Z))[0]<=0n||Dy[0]<q('.74')||k[0]<q('.1')||M(X(U,V),X(u,v))[1]>=-q('.05'))throw Error('stage two support or probes');


const GP=Ell3[1],P3=Ell3[0],P2=Ell2[0],NN=unit(GP),EE=sc(perp(NN),neg(o)),
      Kt=[C,P1,P2,P3,add(P3,sc(EE,I('.02'))),sub(P3,sc(EE,I('.410')))];
const ref=p=>sub(p,sc(NN,X(two,dot(NN,sub(p,P3)))));
const bz=newG.map((g,i)=>Kt.filter((_,j)=>i===3?j<3:j!==i).map(p=>dot(g,sub(p,Kt[i]))));
const lower=xs=>xs.map(x=>x[0]).reduce((a,b)=>a<b?a:b);
if(bz.some(row=>lower(row)<=0n)||
   [x3,W].some(p=>dot(NN,sub(p,P3))[1]>=-q('.04')))throw Error('retuned tangent');
// At the two added tangent vertices, G3.EE=0 exactly.
function trI(a){
 const x=D(X(a,Pi),I(180)), xx=Q(x);
 if(xx[1]>S)throw Error('angle outside range');
 let c=o,s=x,p=o,v=x;
 for(let j=1;j<=20;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=D(X(v,xx),I(2*j*(2*j+1)));c=j%2?M(c,p):P(c,p);s=j%2?M(s,v):P(s,v)}
 return [[c[0]-D(X(p,xx),I(41*42))[1],c[1]],[s[0]-D(X(v,xx),I(42*43))[1],s[1]]];
}
const axX=unit(sub(x3,x2)),axY=unit(sub(W,C));
const frameI=(ax,sg,d)=>{const [cs,sn]=trI(d);return add(sc(ax,cs),sc(perp(ax),sg===1?sn:neg(sn)));};
const origins=[P1,P2],normals=[unit(newG[1]),unit(newG[2])],ef=[Qref,x2];
const ht=(p,j)=>dot(normals[j],sub(p,origins[j]));
const fold=(p,j)=>sub(p,sc(normals[j],X(two,ht(p,j))));
const epsX=M(dX,cX),epsY=M(dY,cY),h4=Yr.slice(0,3).map(i=>hi(dX,i)),h4r=Xr.slice(0,3).map(i=>hi(i,dY)),h44=hi(dX,dY),
      FFx=[E3,y2,ref(W)], FFy=[fold(Qref,0),fold(x2,1),ref(x3)],
      DDx=[M(h4[0],norm(sub(y1,E3))),h4[1],h4[2]],
      DDy=[...h4r];
function capExact(b,ax,F,DL,th,ds){
 const w=frameI(ax,1,I(th)),tip=add(b,sc(w,epsX)),pp=[],dir=[],ll=[],gg=[];
 for(let i=0;i<3;i++){
  const u=frameI(ax,1,Array.isArray(ds[i])?ds[i]:I(ds[i])), e=sub(tip,F[i]), rr=norm(e), g=M(DL[i],rr), a=sc(e,D(o,rr)),dx=sub(a,u);
  const root=D(X(g,P(DL[i],rr)),X(two,P(g,D(X(rr,dot(dx,dx)),two))));
  if(root[0]<=0n||root[1]>=DL[i][0])throw Error('bad radius');
  const p=sub(tip,sc(u,root));
  pp.push(p);dir.push(u);ll.push(root);gg.push(unit(sub(p,F[i])));
 }
 return {b,ax,F,w,tip,pp,dir,ll,gg,scaled:ll.map(x=>D(x,epsX))};
}
function row(c,i,f){
 const g=sub(f,c.dir[i]), nr=D(X(c.scaled[i],dot(g,g)),two);
 return [M(neg(dot(g,c.w)),nr),...c.dir.map((u,j)=>{if(i===j)return null; const q=sub(f,u),p=sub(c.dir[i],u);return M(D(X(c.scaled[j],M(dot(q,q),dot(p,p))),two),nr);}).filter(a=>a!==null)];
}
function minima(c){
 return [ ...c.dir.map((u,i)=>dot(sub(c.ax,c.w),sub(c.w,sc(u,c.scaled[i])))), ...c.gg.flatMap((f,i)=>row(c,i,f)) ];
}
const cx=capExact(x3,axX,FFx,DDx,'12.62863289071',['10.21709624345','9.40433294669','9.60504632441']);
const minLo=A=>A.map(x=>x[0]).reduce((x,y)=>x<y?x:y);
const past=(f,g,p,K)=>minLo(K.filter(a=>a!==g).map(q=>dot(add(unit(sub(g,f)),unit(sub(g,p))),sub(q,g))));
if(minLo(minima(cx))<=q('.0000000957')||past(y1,E3,cx.pp[0],ks)<=q('.00068571'))throw Error('X stage');
const epsGuard=q('.02');
if(minLo([...cx.ll,epsX,norm(sub(x3,x2)),norm(sub(cx.pp[0],E3)),norm(sub(P1,Z)),norm(sub(P1,W)),norm(sub(C,Bc))])<=epsGuard)throw Error('old or X short arms');
function inside(p,v){
 const sp=dot(NN,sub(p,P3)),sv=dot(NN,sub(v,P3));
 if(sp[1]>=-q('.0001')||sv[1]>=-q('.0001'))throw Error('reflection sides '+[sp,sv].flat().map(String));
 const pp=ref(p),tt=D(neg(sp),neg(P(sp,sv))),zz=add(pp,sc(sub(v,pp),tt)),
       x=dot(EE,sub(zz,P3)); 
 if(tt[0]<=0n||tt[1]>=S||x[0]<=-q('.405')||x[1]>=q('.015'))throw Error('reflection interior '+x.map(String));
 return x;
}
function addPortals(y){
 const t=ef.map((f,j)=>{const hh=neg(ht(f,j)),kk=neg(ht(y.pp[j],j));if(minLo([hh,kk])<=q('.02')||ht(W,j)[1]>=-q('.05')) throw Error('old-front sides'); return add(sc(fold(f,j),D(kk,P(hh,kk))),sc(y.pp[j],D(hh,P(hh,kk))));});
 const g=sd(t[0]),z=sd(Qref);
 if(g[1]>=-q('.12')||z[0]<=q('.19'))throw Error('first double-reflection sides');
 const theta=D(z,M(z,g)),znew=add(Qref,sc(sub(t[0],Qref),theta)),tt=D(dot(sub(znew,E1),edge),norm(sub(E3,E1)));
 if(tt[0]<=q('.02')||tt[1]>=q('.30'))throw Error('first double-reflection misses segment');
 const k=[...Kt,...t];
 const lower=newG.map((n,i)=>minLo(k.filter((_,j)=>j!==i&&!(i===3&&(j===4||j===5))&&!(i===1&&j===6)&&!(i===2&&j===7)).map(p=>dot(n,sub(p,Kt[i])))));
 if(lower.some(v=>v<=0n))throw Error('new old support '+lower.toString());
 return lower.reduce((x,y)=>x<y?x:y);
}

const AH=ref(x3),BH=ref(cx.pp[2]),vecH=unit(sub(BH,AH)),midH=sc(add(AH,BH),D(o,two)),
      cH=M(M(h44,h4r[2]),cx.ll[2]),aH=D(neg(cH),two),
      bbH=M(D(Q(norm(sub(BH,AH))),I(4)),Q(aH)), yH=X(I('0.0008392872815384'),norm(sub(BH,AH)));
if(cH[1]>=0n||bbH[0]<=0n||yH[0]<=0n)throw Error('signed hyperbola branch');
const xH=X(aH,R(P(o,D(Q(yH),bbH)))), pH=add(midH,add(sc(vecH,xH),sc(perp(vecH),yH))),
      ellY=M(h4r[2],norm(sub(pH,AH))), vC=sub(pH,W),rC=norm(vC), uC=unit(vC),
      aC=D(P(Q(epsY),X(M(rC,ellY),P(rC,ellY))),X(two,rC)), bC=R(M(Q(epsY),Q(aC)));
if(ellY[0]<=0n||ellY[1]>=h4r[2][0]||bC[0]<=0n)throw Error('tip circles');
const TY=add(W,sub(sc(uC,aC),sc(perp(uC),bC))),wY=unit(sub(TY,W)), d1=frameI(axY,1,I('11.55088918936')),d2=frameI(axY,1,I('10.08729449138')),d3=unit(sub(TY,pH));
const Ls=[d1,d2].map((u,i)=>{const v=sub(TY,FFy[i]),rr=norm(v),g=M(DDy[i],rr),a=unit(v),d=sub(a,u), L=D(X(g,P(DDy[i],rr)),X(two,P(g,D(X(rr,dot(d,d)),two))));if(g[0]<=0n||L[0]<=0n||L[1]>=DDy[i][0])throw Error('Y ellipse length');return L;});
const newP=[sub(TY,sc(d1,Ls[0])),sub(TY,sc(d2,Ls[1])),pH], yl=[...Ls,ellY],
      y={b:W,ax:axY,F:FFy,w:wY,tip:TY,pp:newP,dir:[d1,d2,d3],ll:yl,gg:FFy.map((f,i)=>unit(sub(newP[i],f))),scaled:yl.map(x=>D(x,epsY))};
const ySupport=minLo(minima(y)),extSupport=minLo([...row(cx,2,unit(sub(cx.pp[2],ref(y.pp[2])))),...row(y,2,unit(sub(y.pp[2],ref(cx.pp[2]))))]),
      upstream=addPortals(y);
if(ySupport<=q('.0000001')||extSupport<=q('.00000002')||upstream<=0n)throw Error('Y or relative support');
if(minLo([...y.ll,epsY,norm(sub(W,C))])<=epsGuard)throw Error('Y short arms');
const tSides=[inside(cx.pp[2],W),inside(x3,pH),inside(cx.pp[2],pH)];
const signed=M(norm(sub(pH,BH)),norm(sub(pH,AH))), sErr=M(signed,cH), circ0=M(norm(sub(TY,W)),epsY),circ1=M(norm(sub(TY,pH)),ellY), residual=M(P(P(cx.ll[2],norm(sub(ref(cx.pp[2]),pH))),y.ll[2]),h44);
if(signed[1]>=0n||[sErr,circ0,circ1,residual].some(I=>I[0]>0n||I[1]<0n))throw Error('signed geometry check');
// The signed equality and the two circle equalities are exact by the hyperbola and intersection formulas, not by their enclosures here.

const ds5=Yr.map(i=>hi(eX,i)),eps5=M(eX,dX),delta5=M(ds5[3],ds5[2]),
   negativeGap=M(M(y.ll[2],norm(sub(W,pH))),delta5);
if(negativeGap[1]>=-q('.00001'))throw Error('gap direction '+negativeGap.map(String));
const R3=cx.pp, Fx=[...cx.F,ref(pH)], oldF=[...cx.dir,cx.dir[2]],
     oldg=Fx.map((f,i)=>sub(unit(sub(R3[Math.min(i,2)],f)),oldF[i])),
     N5=oldg.map(unit);
const refl5=(v,j)=>sub(v,sc(N5[j],X(two,dot(N5[j],sub(v,R3[Math.min(j,2)])))));
const Fo=[refl5(Fx[0],0),refl5(Fx[1],1),R3[2],refl5(Fx[3],3)],
      B5=[M(ds5[0],norm(sub(y1,E3))),ds5[1],P(M(ds5[2],h4[2]),cx.ll[2]),M(ds5[3],ellY)],
      W5=frameI(cx.w,-1,I('4.67870707193')), T5=add(cx.tip,sc(W5,eps5)),
      d5=["2.16567528662","3.39313203451","2.84168774202","2.95367225582"].map(v=>frameI(cx.w,-1,I(v)));
const oldArms5=[];
const P5=Fo.map((f,i)=>{const d=d5[i],v=sub(T5,f),H=B5[i],r=norm(v),g=M(H,r),a=unit(v),dif=sub(a,d);
  const l=D(X(g,P(H,r)),X(two,P(g,D(X(r,dot(dif,dif)),two))));
  if(l[0]<=q('.00000001')||M(H,l)[0]<=q('.00000001'))throw Error('X5 ellipse arms');
  oldArms5.push(l);return add(f,sc(d,l));});
const zz=[0,1,3].map(j=>{const R=R3[Math.min(j,2)],p=P5[j],f=Fx[j],n=N5[j],a=neg(dot(n,sub(f,R))),b=neg(dot(n,sub(p,R))); if(a[0]<=q('.0000001')||b[0]<=q('.0000001'))throw Error('new front '+j+':'+[a,b].flat().map(String));
 const den=P(a,b);return add(sc(refl5(f,j),D(b,den)),sc(p,D(a,den)));});
const fullK3=[cx.b,...R3,...zz], g0=sub(cx.ax,cx.w), oldMargins=[g0,...oldg].map((g,i)=>{
 let j=Math.min(i,3),ex=i===1?4:i===2?5:i===4?6:-1;return minLo(fullK3.filter((_,k)=>k!==j&&k!==ex).map(p=>dot(g,sub(p,fullK3[j]))));
});
if(oldMargins.some(x=>x<=0n))throw Error('older K3 rows '+oldMargins.map(String));
const stage1Y1=past(y1,E3,zz[0],ks);
if(stage1Y1<=0n)throw Error('new first seam Y1 guard');
const Y3K3=add(unit(sub(R3[2],Fx[2])),unit(sub(R3[2],P5[2]))),
      mgY3=minLo(fullK3.filter((_,i)=>i!==3).map(p=>dot(Y3K3,sub(p,R3[2]))));
if(mgY3<=0n)throw Error('new Y3 K3 support');
const qOuter=zz[2], newK2Cross=inside(qOuter,pH), moreY4=minLo(row(y,2,unit(sub(pH,ref(qOuter)))));
if(moreY4<=0n)throw Error('new K4 guard');
const K5=[cx.tip,...P5],gm=[sub(cx.w,W5),...P5.map((p,i)=>add(d5[i],unit(sub(p,T5))))],
      gapK5=gm.map((g,i)=>minLo(K5.filter((_,j)=>j!==i).map(p=>dot(g,sub(p,K5[i])))));
if(gapK5.some(a=>a<=0n))throw Error('final stage supports '+gapK5.map(String));
console.log(JSON.stringify({priorOld:[ySupport,extSupport,upstream],negativeGap,oldMargins,stage1Y1,mgY3,moreY4,newK2Cross,gapK5},(_,v)=>typeof v==='bigint'?String(v):v));


function crossActual(p,v){
 const hp=dot(NN,sub(p,P3)),hv=dot(NN,sub(v,P3)),pp=ref(p),tt=D(neg(hp),neg(P(hp,hv)));
 return add(pp,sc(sub(v,pp),tt));
}
function format(x){return Number(x)/1e54;}
const k2Y3=crossActual(R3[2],W),k2Y4=crossActual(zz[2],pH);
const ar=[norm(sub(y1,E3)),norm(sub(E3,zz[0])),norm(sub(zz[0],P5[0])),norm(sub(T5,P5[0])),
 norm(sub(y2,zz[1])),norm(sub(zz[1],P5[1])),norm(sub(T5,P5[1])),
 norm(sub(W,k2Y3)),norm(sub(k2Y3,R3[2])),norm(sub(R3[2],P5[2])),norm(sub(T5,P5[2])),
 norm(sub(TY,pH)),norm(sub(pH,k2Y4)),norm(sub(k2Y4,zz[2])),norm(sub(zz[2],P5[3])),norm(sub(T5,P5[3])),
 norm(sub(T5,cx.tip)),norm(sub(cx.tip,x3))];
const rows=[ar.slice(0,4),ar.slice(4,7),ar.slice(7,11),ar.slice(11,16)].map((row,i)=>M(row.reduce(P,z),ds5[i]));
const dists=[M(norm(sub(T5,cx.tip)),eps5),M(norm(sub(cx.tip,x3)),epsX)];
const hiConvs=[sd(Qref),dot(NN,sub(R3[2],P3)),dot(NN,sub(zz[2],P3)),dot(NN,sub(pH,P3)),M(cX,tx)];
console.log({armLower:format(minLo(ar)),arms:ar.map(r=>r.map(format)),rows:rows.map(r=>r.map(format)),dists:dists.map(r=>r.map(format)),hiConvs:hiConvs.map(r=>r.map(format)),tilt:format(dot(cx.w,W5)[0])});


function certify(V, cutoff,label){const v=minLo(V);if(v<=q(cutoff))throw Error(label+' '+v);return format(v);}
const checkArm=certify(ar,'.0008894','all R102 guard-chain arms');
if([...rows,...dists].some(r=>r[0]>0n||r[1]<0n))throw Error('audit target intervals');
const axNew=sub(unit(sub(cx.tip,x3)),unit(sub(T5,cx.tip)));
const axDirect=certify(K5.slice(1).map(p=>dot(axNew,sub(p,cx.tip))),'.0010078','TX signed support');
const exactK5=[0,1,2,3].map(i=>add(unit(sub(P5[i],[zz[0],zz[1],R3[2],zz[2]][i])),unit(sub(P5[i],T5))));
const fin=certify(exactK5.flatMap((g,i)=>K5.filter((_,j)=>j!==i+1).map(p=>dot(g,sub(p,P5[i])))),'.00000078','K5 actual proximate incoming');
const Y4old=add(unit(sub(pH,k2Y4)),unit(sub(pH,TY)));
const D4=certify([W,...y.pp].filter(p=>p!==pH).map(p=>dot(Y4old,sub(p,pH))),'.00001936','K4 real short guard');
const Y3old=add(unit(sub(R3[2],k2Y3)),unit(sub(R3[2],P5[2])));
const D3=certify(fullK3.filter(p=>p!==R3[2]).map(p=>dot(Y3old,sub(p,R3[2]))),'.0000018174','K3 Y3 real short guard');
const zTang=[0,1,3].map((j,i)=>dot(N5[j],sub(zz[i],R3[Math.min(j,2)])));
if(zTang.some(r=>r[0]>0n||r[1]<0n))throw Error('K3 exact tangent residual');
console.log({checkArm,axDirect,fin,D4,D3,zTang:zTang.map(r=>r.map(format))});
