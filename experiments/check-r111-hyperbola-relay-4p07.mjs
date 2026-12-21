// R109 Q54: X radii 1,2,3,4,5 and Y radii 1,2,3,4,4.03.
// All old paths and new cap paths are checked separately; the final positive point-tail supplies the exact remaining axial and mixed lengths.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=S,r=11n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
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
const L=h(1,1,'1.513374006596503959','1.513374006596503961'),J=h(1,2,'2.444428949861053821','2.444428949861053823'),H=h(2,2,'3.341902448189276434','3.341902448189276437'),J13=h(1,3,'3.435219031747969886','3.435219031747969889'),J23=h(2,3,'4.327304126011704793','4.327304126011704796');
const U=I('.16064385722042063'),V=I('.9775828890241682'),tx=I('1.84798574575044'),ty=I('1.25051811225192'),u=R(M(o,Q(U))),v=R(M(o,Q(V))),k=D(M(P(U,V),R(M(Q(L),Q(P(u,v))))),two);
const xx=r=>[X(u,r),M(k,X(U,r))],yy=r=>[neg(X(v,r)),M(X(V,r),k)];
const a=xx(tx),b=yy(ty),en=unit(sub(b,a)),w=norm(sub(b,a)),place=(p,x,e,sg)=>[dot(sub(p,x),e),X(I(sg),dot(sub(p,x),perp(e)))];
const x1=place(xx(o),a,en,1),y1=place(yy(o),a,en,1),g=D(M(M(Q(J23),Q(H)),o),X(two,H)),y2p=[neg(X(g,H)),X(R(M(o,Q(g))),H)],Dx=M(two,tx),Dy=M(two,ty),an=[neg(Dx),z],dd=sub(y2p,an),r=norm(dd),dr=unit(dd),rho=D(M(P(Q(w),dot(dd,dd)),Q(Dy)),X(two,r)),disc=M(Q(w),Q(rho)),bn=add(an,add(sc(dr,rho),sc(perp(dr),R(disc)))),ec=unit(sub(bn,an));
const x2=place([z,z],an,ec,-1),x3=place([o,z],an,ec,-1),y2=place(y2p,an,ec,-1),Ac=[z,z],Bc=[w,z];
function ell(p,j,d,t){const dif=sub(j,p),e=unit(dif),n=perp(e),a=D(d,two),b=D(R(M(Q(d),dot(dif,dif))),two),[c,s]=tr(t);return [add(sc(add(p,j),D(o,two)),add(sc(e,X(a,c)),sc(n,X(b,s)))),add(sc(e,D(c,a)),sc(n,D(s,b))),b]}
const el=[ell(x1,y2,J,'257.00279505655'),ell(y1,x2,J,'72.17358437601'),ell(y1,x3,J13,'124.68910512712')],ks=[Ac,Bc,...el.map(x=>x[0])],ga=add(sc(sub(Ac,x1),D(o,M(tx,o))),sc(sub(Ac,x2),D(o,Dx))),gb=add(sc(sub(Bc,y1),D(o,M(ty,o))),sc(sub(Bc,y2),D(o,Dy))),gs=[ga,gb,...el.map(x=>x[1])];
const mins=gs.map((n,i)=>ks.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,ks[i]))[0]).reduce((a,b)=>a<b?a:b));
if(!(k[0]>0n&&k[1]<U[0]&&k[1]<V[0]&&M(o,P(Q(U),Q(V)))[0]>0n&&disc[0]>0n&&mins.every(x=>x>0n)))throw Error('R88 failure');
const H33=h(3,3,'5.311779854154865672','5.311779854154865674');
const axis=sc(sub(y2,Bc),D(o,Dy));
const slopes=[el[0][0],x2,x3].map(p=>dot(unit(sub(y2,p)),axis));
const threshold=(old,target)=>D(M(M(Q(target),Q(old)),o),X(two,old));
const gaps=[threshold(J,J13),threshold(H,J23),threshold(J23,H33)].map((x,j)=>M(x,slopes[j]));

const C=y2, W=add(C,tr('348.69921496962')),dir=tr('174.76667097859');
const E1=el[0][0],E3=el[2][0],edge=unit(sub(E3,E1)),n=perp(edge);
const sd=p=>dot(sub(p,E1),n),sx=sd(x1);
const Qref=sub(x1,sc(n,X(two,sx))),dW=sub(W,Qref);
const rho1=D(M(Q(J13),dot(dW,dW)),X(two,P(J13,dot(dW,dir))));
const P1=add(W,sc(dir,rho1));
const tLine=D(sd(Qref),M(sd(Qref),sd(P1)));
const Z=add(Qref,sc(sub(P1,Qref),tLine));
const tSeg=D(dot(sub(Z,E1),edge),norm(sub(E3,E1)));
if(!(sx[1]<-q('.19')&&sd(P1)[1]<-q('.12')&&[Ac,Bc,el[1][0]].every(p=>sd(p)[0]>q('.01'))&&rho1[0]>0n&&rho1[1]<J13[0]&&tLine[0]>0n&&tLine[1]<S&&tSeg[0]>0n&&tSeg[1]<S))throw Error('reflective edge');
const Ell2=ell(x2,W,J23,'104.40653612871'),Ell3=ell(x3,W,H33,'96.25334859176');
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
const axX=unit(sub(x3,x2)),axY=unit(sub(W,C)),ch3=ch(I(3)),sh3sq=M(Q(ch3),o),v33=R(M(Q(Q(ch3)),o));
const beta=[1,2,3].map(i=>{const a=ch(I(i));return D(X(R(sh3sq),a),R(M(Q(X(ch3,a)),o)));});

const a0=q('9.5196645'),a1=q('9.51966505');
const frameI=(ax,sg,d)=>{const [cs,sn]=trI(d);return add(sc(ax,cs),sc(perp(ax),sg===1?sn:neg(sn)));};
const origins=[P1,P2],normals=[unit(newG[1]),unit(newG[2])],ef=[Qref,x2];
const ht=(p,j)=>dot(normals[j],sub(p,origins[j]));
const fold=(p,j)=>sub(p,sc(normals[j],X(two,ht(p,j))));
const eps=I('1'),r4=P(I(3),eps), h4=[1,2,3].map(i=>hi(r4,I(i))),h44=hi(r4,r4),
      FFx=[E3,y2,ref(W)], FFy=[fold(Qref,0),fold(x2,1),ref(x3)],
      DDx=[M(h4[0],norm(sub(y1,E3))),h4[1],h4[2]],
      DDy=[...h4];
function capExact(b,ax,F,DL,th,ds){
 const w=frameI(ax,1,I(th)),tip=add(b,sc(w,eps)),pp=[],dir=[],ll=[],gg=[];
 for(let i=0;i<3;i++){
  const u=frameI(ax,1,Array.isArray(ds[i])?ds[i]:I(ds[i])), e=sub(tip,F[i]), rr=norm(e), g=M(DL[i],rr), a=sc(e,D(o,rr)),dx=sub(a,u);
  const root=D(X(g,P(DL[i],rr)),X(two,P(g,D(X(rr,dot(dx,dx)),two))));
  if(root[0]<=0n||root[1]>=DL[i][0])throw Error('bad radius');
  const p=sub(tip,sc(u,root));
  pp.push(p);dir.push(u);ll.push(root);gg.push(unit(sub(p,F[i])));
 }
 return {b,ax,F,w,tip,pp,dir,ll,gg,scaled:ll.map(x=>D(x,eps))};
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
if(minLo([...cx.ll,eps,norm(sub(x3,x2)),norm(sub(cx.pp[0],E3)),norm(sub(P1,Z)),norm(sub(P1,W)),norm(sub(C,Bc))])<=epsGuard)throw Error('old or X short arms');
const cc=(L,H)=>capExact(W,axY,FFy,DDy,'12.79045883',['11.55088918936','10.08729449138',[L,H]]);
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
      cH=M(M(h44,h4[2]),cx.ll[2]),aH=D(neg(cH),two),
      bbH=M(D(Q(norm(sub(BH,AH))),I(4)),Q(aH)), yH=X(I('0.0008392872815384'),norm(sub(BH,AH)));
if(cH[1]>=0n||bbH[0]<=0n||yH[0]<=0n)throw Error('signed hyperbola branch');
const xH=X(aH,R(P(o,D(Q(yH),bbH)))), pH=add(midH,add(sc(vecH,xH),sc(perp(vecH),yH))),
      ellY=M(h4[2],norm(sub(pH,AH))), vC=sub(pH,W),rC=norm(vC), uC=unit(vC),
      aC=D(P(Q(eps),X(M(rC,ellY),P(rC,ellY))),X(two,rC)), bC=R(M(Q(eps),Q(aC)));
if(ellY[0]<=0n||ellY[1]>=h4[2][0]||bC[0]<=0n)throw Error('tip circles');
const TY=add(W,sub(sc(uC,aC),sc(perp(uC),bC))),wY=unit(sub(TY,W)), d1=frameI(axY,1,I('11.55088918936')),d2=frameI(axY,1,I('10.08729449138')),d3=unit(sub(TY,pH));
const Ls=[d1,d2].map((u,i)=>{const v=sub(TY,FFy[i]),rr=norm(v),g=M(DDy[i],rr),a=unit(v),d=sub(a,u), L=D(X(g,P(DDy[i],rr)),X(two,P(g,D(X(rr,dot(d,d)),two))));if(g[0]<=0n||L[0]<=0n||L[1]>=DDy[i][0])throw Error('Y ellipse length');return L;});
const newP=[sub(TY,sc(d1,Ls[0])),sub(TY,sc(d2,Ls[1])),pH], yl=[...Ls,ellY],
      y={b:W,ax:axY,F:FFy,w:wY,tip:TY,pp:newP,dir:[d1,d2,d3],ll:yl,gg:FFy.map((f,i)=>unit(sub(newP[i],f))),scaled:yl.map(x=>D(x,eps))};
const ySupport=minLo(minima(y)),extSupport=minLo([...row(cx,2,unit(sub(cx.pp[2],ref(y.pp[2])))),...row(y,2,unit(sub(y.pp[2],ref(cx.pp[2]))))]),
      upstream=addPortals(y);
if(ySupport<=q('.0000001')||extSupport<=q('.00000002')||upstream<=0n)throw Error('Y or relative support');
if(minLo([...y.ll,eps,norm(sub(W,C))])<=epsGuard)throw Error('Y short arms');
const tSides=[inside(cx.pp[2],W),inside(x3,pH),inside(cx.pp[2],pH)];
const signed=M(norm(sub(pH,BH)),norm(sub(pH,AH))), sErr=M(signed,cH), circ0=M(norm(sub(TY,W)),eps),circ1=M(norm(sub(TY,pH)),ellY), residual=M(P(P(cx.ll[2],norm(sub(ref(cx.pp[2]),pH))),y.ll[2]),h44);
if(signed[1]>=0n||[sErr,circ0,circ1,residual].some(I=>I[0]>0n||I[1]<0n))throw Error('signed geometry check');
// The signed equality and the two circle equalities are exact by the hyperbola and intersection formulas, not by their enclosures here.

const ds5=[1,2,3,4].map(i=>h(5,i)),delta5=M(ds5[3],ds5[2]),
   negativeGap=M(M(y.ll[2],norm(sub(W,pH))),delta5);
if(negativeGap[1]>=-q('.00001'))throw Error('gap direction '+negativeGap.map(String));
const R3=cx.pp, Fx=[...cx.F,ref(pH)], oldF=[...cx.dir,cx.dir[2]],
     oldg=Fx.map((f,i)=>sub(unit(sub(R3[Math.min(i,2)],f)),oldF[i])),
     N5=oldg.map(unit);
const refl5=(v,j)=>sub(v,sc(N5[j],X(two,dot(N5[j],sub(v,R3[Math.min(j,2)])))));
const Fo=[refl5(Fx[0],0),refl5(Fx[1],1),R3[2],refl5(Fx[3],3)],
      B5=[M(ds5[0],norm(sub(y1,E3))),ds5[1],P(M(ds5[2],h4[2]),cx.ll[2]),M(ds5[3],ellY)],
      W5=frameI(cx.w,-1,I('4.67870707193')), T5=add(cx.tip,W5),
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
const qOuter=zz[2]; // fixed reference tangent endpoint, not a moving P54 feeder
const K5=[cx.tip,...P5],gm=[sub(cx.w,W5),...P5.map((p,i)=>add(d5[i],unit(sub(p,T5))))],
      gapK5=gm.map((g,i)=>minLo(K5.filter((_,j)=>j!==i).map(p=>dot(g,sub(p,K5[i])))));
// The nominal K5 row is not an acceptance test; moving P54 changes that geometry.



function commonFiveInverse(data){
const epsilon=I(data.cap),newRad=I(data.radius),tail=M(M(newRad,I(4)),epsilon);
const rot=(d,a)=>{const t=String(a),negate=t.startsWith('-'),v=negate?t.slice(1):t;const [cs,sn]=trI(D(X(I(180),I(v)),Pi));return add(sc(d,cs),sc(perp(d),negate?neg(sn):sn));};
const wO=rot(wY,data.yaw),TT=add(W,wO);
const keepP54=P5[3]; let moveP54=add(T5,rot(sub(keepP54,T5),data.p54??'0'));
const lastK5=[cx.tip,P5[0],P5[1],P5[2],moveP54];
const keepArm=norm(sub(T5,keepP54));let moveArm=norm(sub(T5,moveP54));
if(keepArm[0]<=q('.000001')||moveArm[0]<=q('.000001'))throw Error('last K5 arm');

if(epsilon[0]<=0n||tail[0]<=0n)throw Error('positive cap and tail');
const Fx4=ref(refl5(cx.tip,3)), Fx5=ref(refl5(moveP54,3)),fn=[...FFy,Fx4,Fx5],offs=[z,z,z,z,keepArm],
 H0=[...h4,h44,ds5[3]],HC=H0.map((h,i)=>M(h,offs[i])),HN=[1,2,3,4,5].map(i=>hi(newRad,I(i)));
const v0=fn.map(f=>sub(TT,f)),j0=v0.map((v,i)=>D(M(Q(HC[i]),dot(v,v)),two));
if(minLo(j0)<=0n)throw Error('old focal ellipse');
const delta=HN.map((v,i)=>M(M(v,H0[i]),tail));
const anchorIDs=data.ids??[2,3];
if(anchorIDs[0]===anchorIDs[1]||anchorIDs.some(j=>j<0||j>4))throw Error('bad anchor IDs');
const aa=[rot(data.anchorFrame==='old' ? d3 : wO,data.a0),rot(data.anchorFrame==='old' ? d3 : wO,data.a1)];
const lAnchor=anchorIDs.map((j,i)=>D(j0[j],M(HC[j],dot(v0[j],aa[i]))));
if(minLo([...lAnchor,...lAnchor.map((v,k)=>M(HC[anchorIDs[k]],v))])<=q('.01'))throw Error('anchor old legs');
const ar=anchorIDs.map((j,k)=>P(D(delta[j],epsilon),D(Q(delta[j]),X(two,X(epsilon,lAnchor[k])))));
const br=lAnchor.map(l=>D(epsilon,X(two,l)));
const quo=(a,b)=>{if(b[0]>0n)return D(a,b);if(b[1]<0n)return D(neg(a),neg(b));throw Error('signed denom');};
const det=dot(perp(aa[0]),aa[1]);
const solve=(x,y)=>sc(sub(sc(perp(aa[0]),y),sc(perp(aa[1]),x)),quo(o,det));
const A=solve(ar[0],ar[1]),B=solve(br[0],br[1]),b2=dot(B,B),a2=dot(A,A),mid=P(o,X(two,dot(A,B))),disc=M(Q(mid),X(I(4),X(a2,b2)));
if(minLo([mid,disc])<=0n)throw Error('inverse anchor discriminant');
const rr=D(X(two,a2),P(mid,R(disc))),vs=sub(A,sc(B,rr));
if(rr[0]<=0n||rr[1]>=S)throw Error('inverse virtual tip outside unit disk '+rr);
let hyp5=null;
if(data.hyp5!==undefined){
 const signed=s=>String(s).startsWith('-')?neg(I(String(s).slice(1))):I(s);
 const disp=sc(vs,epsilon),v=unit(disp),mid=add(TT,sc(disp,D(o,two))),dy=signed(data.hyp5);
 const a=D(delta[4],two),b2=D(M(dot(disp,disp),Q(delta[4])),I(4));
 if(a[0]<=0n||b2[0]<=0n)throw Error('fifth signed hyperbola');
 const dx=neg(X(a,R(P(o,D(Q(dy),b2)))));
 hyp5=add(mid,add(sc(v,dx),sc(perp(v),dy)));
 const F0=ref(refl5(T5,3)),r5=M(HC[4],norm(sub(hyp5,TT))),f=sub(hyp5,F0),g=norm(f),vv=unit(f);
 const a5=D(P(M(Q(keepArm),Q(r5)),Q(g)),X(two,g)),b52=M(Q(keepArm),Q(a5));
 if(r5[0]<=0n||b52[0]<=0n)throw Error('fifth inverse circles');
 const branch=data.fBranch===1?R(b52):neg(R(b52));
 const newF=add(F0,add(sc(vv,a5),sc(perp(vv),branch)));
 moveP54=refl5(ref(newF),3); moveArm=norm(sub(T5,moveP54));lastK5[4]=moveP54;
 fn[4]=newF;v0[4]=sub(TT,fn[4]);j0[4]=D(M(Q(HC[4]),dot(v0[4],v0[4])),two);
 if(j0[4][0]<=0n)throw Error('fifth inverse ellipse degeneracy');
}

const w=rot([o,z],data.heading),Tnew=add(TT,sc(w,epsilon));
const capN=unit(sub(w,vs)),ca=D(dot(capN,add(w,vs)),two);
if(ca[0]<=0n||M(dot(capN,w),ca)[0]<=0n||M(ca,dot(capN,vs))[0]<=0n)throw Error('new reflection sides');
const av=delta.map((d,i)=>D(M(Q(d),X(Q(epsilon),rr)),X(two,X(epsilon,j0[i]))));
const dirs=av.map((a,i)=>{
 const k=anchorIDs.indexOf(i);if(k>=0)return aa[k];if(i===4&&hyp5)return unit(sub(TT,hyp5));
 const axis=add(vs,sc(v0[i],a)),v=unit(axis),b=D(P(D(delta[i],epsilon),X(a,HC[i])),norm(axis));
 if(b[0]<=0n||b[1]>=S)throw Error('angle solve');
 return sub(sc(v,b),sc(perp(v),R(M(o,Q(b)))));
});
const ll=dirs.map((u,i)=>i===4&&hyp5?norm(sub(TT,hyp5)):D(j0[i],M(HC[i],dot(v0[i],u)))), pts=dirs.map((u,i)=>i===4&&hyp5?hyp5:sub(TT,sc(u,ll[i])));
if(minLo([...ll,...ll.map((v,i)=>M(HC[i],v))])<=q('.01'))throw Error('old rays');
const yK=[W,...pts], yN=[sub(axY,wO),...pts.map((p,i)=>sub(unit(sub(p,fn[i])),dirs[i]))],
 rawY=yN.map((g,i)=>minLo(yK.filter((_,j)=>i!==j).map(p=>dot(g,sub(p,yK[i])))));
if(rawY.some(x=>x<=q('.000000001')))throw Error('old Y4 gate determinant '+rawY);
const Vtip=add(TT,sc(vs,epsilon)), earlyY=pts.map((p,i)=>{
 const g=add(unit(sub(p,fn[i])),unit(sub(p,Vtip)));
 return minLo(yK.filter((_,j)=>j!==i+1).map(x=>dot(g,sub(x,p))));
});
if(minLo(earlyY.map(x=>[x,x]))<=q('.000000001'))throw Error('old Y4 virtual feeder support: '+earlyY);
const ksNew=dirs.map((u,i)=>{
 const arm=D(ll[i],epsilon), vv=sc(u,neg(arm)), den=dot(capN,sub(vv,vs)), t=D(M(ca,dot(capN,vs)),den);
 if(t[0]<=0n||t[1]>=S)throw Error('new five actual crossing between');
 return add(vs,sc(sub(vv,vs),t));
});
const ctr=ksNew.map(p=>add(TT,sc(p,epsilon))), kappa=ksNew.map(p=>dot(sub(wO,w),p));
if(minLo(kappa)<=q('.000001'))throw Error('new Y5 axial support');
const maxOld=ctr.map((p,i)=>{
 const gr=add(unit(sub(pts[i],fn[i])),unit(sub(pts[i],p)));return minLo(yK.filter((_,j)=>j!==i+1).map(q=>dot(gr,sub(q,pts[i]))));
});
if(maxOld.some(x=>x<=q('.000000001')))throw Error('old Y4 cross support to preregistered new feeders '+maxOld);
const ps=(aa,bb,C,n)=>{
 const al=dot(n,sub(aa,C)),bl=dot(n,sub(bb,C));
 if(al[0]<=0n||bl[1]>=0n)throw Error('crossing signs');
 return add(aa,sc(sub(bb,aa),D(al,M(al,bl))));
};
const ob=qOuter;
const tar=perp(N5[3]),tau=dot(tar,sub(ob,R3[2]))[0]>0n?tar:sc(tar,neg(o)),eR=add(ob,sc(tau,I('.001')));
const q3n=[ps(refl5(cx.tip,3),ref(pts[3]),R3[2],N5[3]),ps(refl5(moveP54,3),ref(pts[4]),R3[2],N5[3])];
const u3=q3n.map(p=>dot(tau,sub(p,R3[2]))),uR=dot(tau,sub(eR,R3[2]));
if(minLo([...u3,...u3.map(x=>M(uR,x))])<=q('.001'))throw Error('K3 projections not interior');
const k3a=[cx.b,...R3,zz[0],zz[1],eR],N3=[g0,...oldg],k3Min=N3.map((g,i)=>{
 const j=Math.min(i,3),ex=i===1?4:i===2?5:i===4?6:-1;
 return minLo(k3a.filter((_,k)=>k!==j&&k!==ex).map(p=>dot(g,sub(p,k3a[j]))));});
const y3old=minLo(k3a.filter((_,j)=>j!==3).map(p=>dot(Y3K3,sub(p,R3[2]))));
if(k3Min.some(x=>x<=0n)||y3old<=0n)throw Error('old K3 guards');
const K2pr=[inside(x3,pts[2]),inside(q3n[0],pts[3]),inside(q3n[1],pts[4])];
const in2=ef.map((f,i)=>ps(fold(f,i),pts[i],origins[i],normals[i]));
const p_1=ps(Qref,in2[0],E1,n), tu=D(dot(sub(p_1,E1),edge),norm(sub(E3,E1)));
if(tu[0]<=q('.02')||tu[1]>=q('.30'))throw Error('first K1 projector');
const kt2=[...Kt,...in2],min2=newG.map((g,i)=>minLo(kt2.filter((_,j)=>j!==i&&!(i===3&&(j===4||j===5))&&!(i===1&&j===6)&&!(i===2&&j===7)).map(p=>dot(g,sub(p,Kt[i])))));
if(min2.some(x=>x<=0n))throw Error('K2 guards');
const f5n=add(unit(sub(moveP54,refl5(ref(pts[4]),3))),unit(sub(moveP54,T5))),min5=minLo(lastK5.slice(0,4).map(p=>dot(f5n,sub(p,moveP54))));
if(min5<=q('.00000001'))throw Error('K5 replaced support');
const guardArms=[...pts.map((p,i)=>norm(sub(p,ctr[i]))),...ctr.map(p=>norm(sub(p,Tnew))),...ll,epsilon,norm(sub(W,TT)),...u3];
if(minLo(guardArms)<=q('.00000000001'))throw Error('new guard arms');

const bases=[x3,q3n[0],q3n[1]], z2=bases.map((p,i)=>ps(ref(p),pts[i+2],P3,NN));
const pref=[[x1,p_1,in2[0],pts[0]],[x2,in2[1],pts[1]],[x3,z2[0],pts[2]],
[cx.tip,q3n[0],z2[1],pts[3]],[T5,moveP54,q3n[1],z2[2],pts[4]]];
const armrow=p=>p.slice(1).map((x,i)=>norm(sub(x,p[i])));
const foldTip=add(TT,sc(vs,epsilon));
const check0=pref.map((seq,i)=>M(armrow([...seq,TT]).reduce(P,z),H0[i]));
const checkN=pref.map((seq,i)=>M(P(armrow([...seq,ctr[i],Tnew]).reduce(P,z),tail),HN[i]));
const allArms=[...pref.flatMap(armrow),...pts.map(p=>norm(sub(p,TT))),...ctr.flatMap((q,i)=>armrow([pts[i],q,Tnew])),norm(sub(W,TT)),norm(sub(Tnew,TT))];
const moreReal=[in2[0],in2[1],...z2];
const k4phys=minLo(pts.flatMap((p,i)=>yK.filter(v=>v!==p).flatMap(v=>[TT,ctr[i]].map(u=>dot(add(unit(sub(p,moreReal[i])),unit(sub(p,u))),sub(v,p))))));
const realK5n=[sub(unit(sub(cx.tip,x3)),unit(sub(T5,cx.tip))),...[zz[0],zz[1],R3[2],q3n[1]].map((p,j)=>add(unit(sub(lastK5[j+1],p)),unit(sub(lastK5[j+1],T5))))];
const k5Rows=realK5n.map((g,i)=>minLo(lastK5.filter((_,j)=>i!==j).map(p=>dot(g,sub(p,lastK5[i])))));
if(k5Rows.some(x=>x<=q('.000000001')))throw Error('moved K5 axis/Y1/Y2/Y3/Ynew row '+k5Rows);
const k5phys=k5Rows[4],k5all=k5Rows.reduce((a,b)=>a<b?a:b);
const ZY3=ps(ref(R3[2]),W,P3,NN);
const old5routes=[[y1,E3,zz[0],P5[0],T5],[y2,zz[1],P5[1],T5],[W,ZY3,R3[2],P5[2],T5]];
const old5length=old5routes.map((p,i)=>M(armrow(p).reduce(P,z),ds5[i]));
const old5guardMin=minLo(old5routes.flatMap(armrow));
const k6norm=ctr.map((p,i)=>add(unit(sub(p,pts[i])),unit(sub(p,Tnew))));
const k6pos=minLo(k6norm.map(n=>neg(dot(n,capN))));
const tangentResidual=ctr.map((p,i)=>dot(perp(capN),k6norm[i]));
const exterior=minLo([Tnew,...pts].map(p=>M(dot(capN,sub(p,TT)),X(epsilon,ca))));
 if(exterior<=q('.00000001'))throw Error('direct physical exterior');
const axialReal=minLo(ctr.map(p=>dot(sub(unit(sub(TT,W)),unit(sub(Tnew,TT))),sub(p,TT))));
const contains0=r=>r[0]<=0n&&r[1]>=0n;
const invRoot=M(dot(vs,vs),rr);
const invAnchors=anchorIDs.map((j,k)=>M(dot(aa[k],vs),M(ar[k],X(br[k],rr))));
const collinearRes=ctr.map((p,i)=>dot(perp(sub(foldTip,pts[i])),sub(p,pts[i])));
const lineRes=ctr.map(p=>M(dot(capN,sub(p,TT)),X(epsilon,ca)));
if([invRoot,M(moveArm,keepArm),...invAnchors,...collinearRes,...lineRes,...old5length].some(x=>!contains0(x))||old5guardMin<=q('.00000002'))throw Error('exact identities enclosure');
const distinct=minLo([TT,...ctr].flatMap((p,i)=>[TT,...ctr].slice(i+1).map(q=>norm(sub(p,q)))));
if(distinct<=q('.0000000001'))throw Error('distinct portal control');
const hFields=[...check0,...checkN,...tangentResidual];
if(hFields.some(x=>x[0]>0n||x[1]<0n)||minLo(allArms)<=q('.00000002')||k4phys<=q('.000000001')||k5phys<=q('.000000001')||k6pos<=0n||axialReal<=q('.0000000000004'))throw Error("independent R108 guard/routing audit");
const view=x=>Array.isArray(x)?x.map(view):Number(x)/1e54;
console.log({trueMinArm:view(minLo(allArms)),k4phys:view(k4phys),k5phys:view(k5phys),k5all:view(k5all),k5Rows:view(k5Rows),old5guardMin:view(old5guardMin),k6pos:view(k6pos),axialReal:view(axialReal),exterior:view(exterior),distinct:view(distinct),check0:view(check0),checkN:view(checkN),tangentResidual:view(tangentResidual)});

const out=x=>Array.isArray(x)?x.map(out):Number(x)/1e54;
return Object.fromEntries(Object.entries({rawY,maxOld,kappa,u3,K2pr,min2,k3Min,y3old,min5,TT,Tnew,pts,ctr,ksNew,ca,vs,rr,tail,ar,br,det,earlyY,moveP54,guard:minLo(guardArms)}).map(([k,v])=>[k,out(v)]));
}

console.log(JSON.stringify(commonFiveInverse({"radius":"4.07","cap":"0.05929863268561713","yaw":"-0.003992280914577975","anchorFrame":"old","a0":"-0.0055201825329180484","a1":"-0.0057726468592771835","heading":"0.02582163458419725","p54":"0","hyp5":"0.09735895487182121","fBranch":-1})));