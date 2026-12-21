// R98 independent Q54 certificate: open limit and explicit fourth radius 3.000001. Run with Node.js.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>49n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=S,r=7n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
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
const U=I('.16064385722042063'),V=I('.9775828890241682'),tx=I('1.853160025135148'),ty=I('1.2445453758677467'),u=R(M(o,Q(U))),v=R(M(o,Q(V))),k=D(M(P(U,V),R(M(Q(L),Q(P(u,v))))),two);
const xx=r=>[X(u,r),M(k,X(U,r))],yy=r=>[neg(X(v,r)),M(X(V,r),k)];
const a=xx(tx),b=yy(ty),en=unit(sub(b,a)),w=norm(sub(b,a)),place=(p,x,e,sg)=>[dot(sub(p,x),e),X(I(sg),dot(sub(p,x),perp(e)))];
const x1=place(xx(o),a,en,1),y1=place(yy(o),a,en,1),g=D(M(M(Q(J23),Q(H)),o),X(two,H)),y2p=[neg(X(g,H)),X(R(M(o,Q(g))),H)],Dx=M(two,tx),Dy=M(two,ty),an=[neg(Dx),z],dd=sub(y2p,an),r=norm(dd),dr=unit(dd),rho=D(M(P(Q(w),dot(dd,dd)),Q(Dy)),X(two,r)),disc=M(Q(w),Q(rho)),bn=add(an,add(sc(dr,rho),sc(perp(dr),R(disc)))),ec=unit(sub(bn,an));
const x2=place([z,z],an,ec,-1),x3=place([o,z],an,ec,-1),y2=place(y2p,an,ec,-1),Ac=[z,z],Bc=[w,z];
function ell(p,j,d,t){const dif=sub(j,p),e=unit(dif),n=perp(e),a=D(d,two),b=D(R(M(Q(d),dot(dif,dif))),two),[c,s]=tr(t);return [add(sc(add(p,j),D(o,two)),add(sc(e,X(a,c)),sc(n,X(b,s)))),add(sc(e,D(c,a)),sc(n,D(s,b))),b]}
const el=[ell(x1,y2,J,256.5),ell(y1,x2,J,70.5),ell(y1,x3,J13,124.5)],ks=[Ac,Bc,...el.map(x=>x[0])],ga=add(sc(sub(Ac,x1),D(o,M(tx,o))),sc(sub(Ac,x2),D(o,Dx))),gb=add(sc(sub(Bc,y1),D(o,M(ty,o))),sc(sub(Bc,y2),D(o,Dy))),gs=[ga,gb,...el.map(x=>x[1])];
const mins=gs.map((n,i)=>ks.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,ks[i]))[0]).reduce((a,b)=>a<b?a:b));
if(!(k[0]>0n&&k[1]<U[0]&&k[1]<V[0]&&M(o,P(Q(U),Q(V)))[0]>0n&&disc[0]>0n&&mins.every(x=>x>q('.00563'))))throw Error('R88 failure');
const H33=h(3,3,'5.311779854154865672','5.311779854154865674');
const axis=sc(sub(y2,Bc),D(o,Dy));
const slopes=[el[0][0],x2,x3].map(p=>dot(unit(sub(y2,p)),axis));
const threshold=(old,target)=>D(M(M(Q(target),Q(old)),o),X(two,old));
const gaps=[threshold(J,J13),threshold(H,J23),threshold(J23,H33)].map((x,j)=>M(x,slopes[j]));

const C=y2, W=add(C,tr('348.54666')),dir=tr('174.54909');
const E1=el[0][0],E3=el[2][0],edge=unit(sub(E3,E1)),n=perp(edge);
const sd=p=>dot(sub(p,E1),n),sx=sd(x1);
const Qref=sub(x1,sc(n,X(two,sx))),dW=sub(W,Qref);
const rho1=D(M(Q(J13),dot(dW,dW)),X(two,P(J13,dot(dW,dir))));
const P1=add(W,sc(dir,rho1));
const tLine=D(sd(Qref),M(sd(Qref),sd(P1)));
const Z=add(Qref,sc(sub(P1,Qref),tLine));
const tSeg=D(dot(sub(Z,E1),edge),norm(sub(E3,E1)));
if(!(sx[1]<-q('.19')&&sd(P1)[1]<-q('.14')&&[Ac,Bc,el[1][0]].every(p=>sd(p)[0]>q('.026'))&&rho1[0]>0n&&rho1[1]<J13[0]&&tLine[0]>0n&&tLine[1]<S&&tSeg[0]>0n&&tSeg[1]<S))throw Error('reflective edge');
const Ell2=ell(x2,W,J23,'100.22196'),Ell3=ell(x3,W,H33,'93.34795');
const newK=[C,P1,Ell2[0],Ell3[0]];
const newG=[add(axis,unit(sub(C,W))),add(unit(sub(P1,Qref)),unit(sub(P1,W))),Ell2[1],Ell3[1]];
const newMins=newG.map((n,i)=>newK.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,newK[i]))[0]).reduce((a,b)=>a<b?a:b));
if(newMins.some(a=>a<=q('.00009'))||norm(sub(P1,Z))[0]<=0n||Dy[0]<q('.75')||k[0]<q('.1')||M(X(U,V),X(u,v))[1]>=-q('.05'))throw Error('stage two support or probes');


const GP=Ell3[1],P3=Ell3[0],P2=Ell2[0],NN=unit(GP),EE=sc(perp(NN),neg(o)),
      Kt=[C,P1,P2,P3,add(P3,sc(EE,I('.001'))),sub(P3,sc(EE,I('.001')))];
const ref=p=>sub(p,sc(NN,X(two,dot(NN,sub(p,P3)))));
const bz=newG.map((g,i)=>Kt.filter((_,j)=>i===3?j<3:j!==i).map(p=>dot(g,sub(p,Kt[i]))));
const lower=xs=>xs.map(x=>x[0]).reduce((a,b)=>a<b?a:b);
if(bz.some(row=>lower(row)<=q('.00009'))||
   [x3,W].some(p=>dot(NN,sub(p,P3))[1]>=-q('.07')))throw Error('retuned tangent');
// At the two added vertices P3 +/- .001 EE, G3.EE=0 exactly.
function trI(a){
 const x=D(X(a,Pi),I(180)), xx=Q(x);
 if(xx[1]>S)throw Error('angle outside range');
 let c=o,s=x,p=o,v=x;
 for(let j=1;j<=20;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=D(X(v,xx),I(2*j*(2*j+1)));c=j%2?M(c,p):P(c,p);s=j%2?M(s,v):P(s,v)}
 return [[c[0]-D(X(p,xx),I(41*42))[1],c[1]],[s[0]-D(X(v,xx),I(42*43))[1],s[1]]];
}
const axX=unit(sub(x3,x2)),axY=unit(sub(W,C)),ch3=ch(I(3)),sh3sq=M(Q(ch3),o),v33=R(M(Q(Q(ch3)),o));
const beta=[1,2,3].map(i=>{const a=ch(I(i));return D(X(R(sh3sq),a),R(M(Q(X(ch3,a)),o)));});
function lim(t,ax,F,th,ds){
 const frame=a=>{const [c,s]=trI(a);return add(sc(ax,c),sc(perp(ax),s));};
 const w=frame(I(th)), dd=ds.map(frame), g=F.map(p=>unit(sub(t,p))), n=g.map((v,i)=>sub(v,dd[i]));
 const q0=g.map((v,i)=>M(beta[i],dot(v,w))), den=n.map(v=>D(dot(v,v),two)), lr=q0.map((v,i)=>D(v,den[i]));
 const axN=sub(ax,w), sup=dd.map((d,i)=>M(dot(axN,w),X(lr[i],dot(axN,d))));
 n.forEach((v,i)=>{sup.push(M(neg(q0[i]),dot(v,w)));
   dd.forEach((d,j)=>{if(j!==i)sup.push(M(neg(q0[i]),X(lr[j],dot(v,d))));});});
 return {w,dd,lr,sup,q0,den};
}
const XT=lim(x3,axX,[E3,y2,ref(W)],'14.0989284',['9.9596081','8.6037419','8.6239712'].map(I));
const slider=it=>lim(W,axY,[P1,P2,ref(x3)],'13.8662872',[I('10.2035655'),I('8.447419'),it]);
function eCoeff(F,u){const g=perp(unit(sub(P3,F)));return neg(D(X(dot(EE,g),M(dot(g,u.w),X(u.lr[2],dot(g,u.dd[2])))),norm(sub(P3,F))));}
function Hess(F){const g=perp(unit(sub(P3,F)));return D(Q(dot(EE,g)),norm(sub(P3,F)));}
const aX=eCoeff(x3,XT),mu=P(Hess(x3),Hess(W)),hStar=D(sh3sq,X(Q(v33),v33)),target=X(mu,hStar);
if(lower(XT.sup)<=q('.00000009935')||lower(XT.q0)<=0n||lower(XT.den)<=0n||aX[0]<=0n)throw Error('X limit');
const a0=q('8.1943372'),a1=q('8.1945372');
const low=X(aX,eCoeff(W,slider([a0,a0]))),high=X(aX,eCoeff(W,slider([a1,a1])));
if(low[0]<=target[1]||high[1]>=target[0])throw Error('coefficient bracket');
let yMin=S,yCoef=S;
for(let j=0n;j<64n;j++){
 const Y=slider([a0+fl((a1-a0)*j,64n),a0+ce((a1-a0)*(j+1n),64n)]),m=lower(Y.sup),co=eCoeff(W,Y)[0];
 if(lower(Y.q0)<=0n||lower(Y.den)<=0n||m<=q('.0000002752')||co<=q('.00012144'))throw Error('Y slider cell');
 if(m<yMin)yMin=m;if(co<yCoef)yCoef=co;
}
console.log(JSON.stringify({xSupport:lower(XT.sup),yMin,yCoef,low,high,target},(_,x)=>typeof x==='bigint'?String(x):x));
const frameI=(ax,sg,d)=>{const [cs,sn]=trI(d);return add(sc(ax,cs),sc(perp(ax),sg===1?sn:neg(sn)));};
const eps=I('.000001'),r4=P(I(3),eps), h4=[1,2,3].map(i=>hi(r4,I(i))),h44=hi(r4,r4),
      FFx=[E3,y2,ref(W)], FFy=[P1,P2,ref(x3)],
      DDx=[M(h4[0],norm(sub(y1,E3))),h4[1],h4[2]],
      DDy=[P(M(h4[0],J13),norm(sub(W,P1))),M(h4[1],norm(sub(x2,P2))),h4[2]];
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
const cx=capExact(x3,axX,FFx,DDx,'14.0989284',['9.9596081','8.6037419','8.6239712']);
const minLo=A=>A.map(x=>x[0]).reduce((x,y)=>x<y?x:y);
const past=(f,g,p,K)=>minLo(K.filter(a=>a!==g).map(q=>dot(add(unit(sub(g,f)),unit(sub(g,p))),sub(q,g))));
if(minLo(minima(cx))<=q('.0000000957')||past(y1,E3,cx.pp[0],ks)<=q('.00068571'))throw Error('X stage');
const epsGuard=q('.0000001');
if(minLo([...cx.ll,eps,norm(sub(x3,x2)),norm(sub(cx.pp[0],E3)),norm(sub(P1,Z)),norm(sub(P1,W)),norm(sub(C,Bc))])<=epsGuard)throw Error('old or X short arms');
const cc=(L,H)=>capExact(W,axY,FFy,DDy,'13.8662872',['10.2035655','8.447419',[L,H]]);
function inside(p,v){
 const sp=dot(NN,sub(p,P3)),sv=dot(NN,sub(v,P3));
 if(sp[1]>=-q('.07047')||sv[1]>=-q('.07047'))throw Error('reflection sides');
 const pp=ref(p),tt=D(neg(sp),neg(P(sp,sv))),zz=add(pp,sc(sub(v,pp),tt)),
       x=dot(EE,sub(zz,P3)); 
 if(tt[0]<=0n||tt[1]>=S||x[0]<=-q('.000005')||x[1]>=q('.000005'))throw Error('reflection interior');
 return x;
}
let yM=S, exM=S,pM=S;const N=1024n;
inside(cx.pp[2],W);
for(let j=0n;j<N;j++){
 const y=cc(a0+fl((a1-a0)*j,N),a0+ce((a1-a0)*(j+1n),N));
 const ySupport=minLo(minima(y)),
       extSupport=minLo([...row(cx,2,unit(sub(cx.pp[2],ref(y.pp[2])))),...row(y,2,unit(sub(y.pp[2],ref(cx.pp[2]))))]),
       b1=past(Z,P1,y.pp[0],Kt),b2=past(x2,P2,y.pp[1],Kt);
 const p=b1<b2?b1:b2;
 if(ySupport<=q('.0000003')||extSupport<=q('.00000008')||p<=q('.00032939'))throw Error('Y or gluing supports');
 if(minLo([...y.ll,eps,norm(sub(W,C)),norm(sub(y.pp[0],P1)),norm(sub(y.pp[1],P2))])<=epsGuard)throw Error('Y short arms');
 inside(x3,y.pp[2]);inside(cx.pp[2],y.pp[2]);
 if(ySupport<yM)yM=ySupport;if(extSupport<exM)exM=extSupport;if(p<pM)pM=p;
}
const res=(x)=>{const y=cc(x,x);return M(P(P(cx.ll[2],norm(sub(ref(cx.pp[2]),y.pp[2]))),y.ll[2]),h44);};
const lR=res(a0),hR=res(a1);
if(lR[1]>=0n||hR[0]<=0n)throw Error('finite IVT');
console.log(JSON.stringify({x:String(minLo(minima(cx))),y:String(yM),ext:String(exM),upstream:String(pM),low:lR.map(String),high:hR.map(String),epsGuard:String(epsGuard)}));
