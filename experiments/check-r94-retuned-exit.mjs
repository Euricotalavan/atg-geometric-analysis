// R88 directed rational support certificate. Run with Node.js.
const S=10n**27n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(27,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const x=Q(a);if(x[1]>64n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=30;j++){p=D(X(p,x),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,x),I(61*62))[1]]}
function h(a,b,l,u){const y=X(ch(I(a)),ch(I(b))),br=[q(l),q(u)];if(!(ch(I(l))[1]<y[0]&&y[1]<ch(I(u))[0]))throw Error('h');return br}
const Pi=[q('3.141592653589793238462643383'),q('3.141592653589793238462643384')];
// Verify the declared pi bracket by Machin's identity with directed alternating sums.
{
 const W=10n**42n;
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
function tr(d){if(d===270)return[z,neg(o)];const x=D(X(I(d),Pi),I(180)),xx=Q(x);let c=o,s=x,p=o,qx=x;for(let j=1;j<=20;j++){p=D(X(p,xx),I(2*j*(2*j-1)));qx=D(X(qx,xx),I(2*j*(2*j+1)));c=j%2?M(c,p):P(c,p);s=j%2?M(s,qx):P(s,qx)}const ec=2n*D(X(p,xx),I(41*42))[1],es=2n*D(X(qx,xx),I(42*43))[1];return [[c[0]-ec,c[1]+ec],[s[0]-es,s[1]+es]]}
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

const C=y2, W=add(C,tr(348)),dir=tr(174);
const E1=el[0][0],E3=el[2][0],edge=unit(sub(E3,E1)),n=perp(edge);
const sd=p=>dot(sub(p,E1),n),sx=sd(x1);
const Qref=sub(x1,sc(n,X(two,sx))),dW=sub(W,Qref);
const rho1=D(M(Q(J13),dot(dW,dW)),X(two,P(J13,dot(dW,dir))));
const P1=add(W,sc(dir,rho1));
const tLine=D(sd(Qref),M(sd(Qref),sd(P1)));
const Z=add(Qref,sc(sub(P1,Qref),tLine));
const tSeg=D(dot(sub(Z,E1),edge),norm(sub(E3,E1)));
if(!(sx[1]<-q('.19')&&sd(P1)[1]<-q('.14')&&[Ac,Bc,el[1][0]].every(p=>sd(p)[0]>q('.026'))&&rho1[0]>q('1.799')&&rho1[1]<J13[0]&&tLine[0]>q('.57')&&tLine[1]<q('.58')&&tSeg[0]>q('.029')&&tSeg[1]<q('.031')))throw Error('reflective edge');
const Ell2=ell(x2,W,J23,95.25),Ell3=ell(x3,W,H33,84.75);
const newK=[C,P1,Ell2[0],Ell3[0]];
const newG=[add(axis,unit(sub(C,W))),add(unit(sub(P1,Qref)),unit(sub(P1,W))),Ell2[1],Ell3[1]];
const newMins=newG.map((n,i)=>newK.filter((_,j)=>i!==j).map(p=>dot(n,sub(p,newK[i]))[0]).reduce((a,b)=>a<b?a:b));
if(newMins.some(a=>a<=q('.00009'))||norm(sub(P1,Z))[0]<q('.69')||Dy[0]<q('.75')||k[0]<q('.1')||M(X(U,V),X(u,v))[1]>=-q('.05'))throw Error('stage two support or probes');

const H14=h(1,4,'4.43397541589329','4.43397541589332'),H24=h(2,4,'5.32531446807128','5.32531446807132'),H34=h(3,4,'6.30966060346693','6.30966060346698');
const T=add(x3,tr(184.5055)), F=[E3,y2,Ell3[0]];
const tails=[norm(sub(y1,F[0])),z,norm(sub(W,F[2]))];
const lev=[H14,H24,H34].map((d,i)=>M(d,tails[i]));
const contacts=[267.77,239.8,199.455].map((angle,i)=>ell(F[i],T,lev[i],angle));
const points=contacts.map(o=>o[0]);
const K3=[x3,...points],normals3=[sub(unit(sub(x3,x2)),tr(184.5055)),...contacts.map(o=>o[1])];
const minDot=(normal,origin,others)=>others.map(p=>dot(normal,sub(p,origin))[0]).reduce((a,b)=>a<b?a:b);
const m3=normals3.map((n,i)=>minDot(n,K3[i],K3.filter((_,j)=>j!==i)));
const supportPast=(focus,gate,portal,verts)=>minDot(add(unit(sub(gate,focus)),unit(sub(gate,portal))),gate,verts.filter(p=>p!==gate));
const old1=supportPast(y1,E3,points[0],ks),old3=supportPast(W,Ell3[0],points[2],newK);
const lengths=[norm(sub(x3,x2)),norm(sub(T,x3)),norm(sub(points[0],E3)),norm(sub(T,points[0])),norm(sub(points[2],Ell3[0])),norm(sub(T,points[2]))];
if(m3.some(x=>x<=q('.00009'))||old1<=q('.00166')||old3<=q('.000082')||lengths.some(x=>x[0]<=q('.01')))throw Error('retuned supports');
const H44=h(4,4,'7.30752318264834','7.30752318264838'),tau=M(H44,H34);
const Rexit=points[1],exit=add(x3,sc(sub(Rexit,x3),I('1.02')));
const side2=newK.map((p,i)=>dot(perp(sub(newK[(i+1)%4],p)),sub(exit,p)));
const gExit=add(unit(sub(Rexit,T)),unit(sub(Rexit,exit)));
const mExit=minDot(gExit,Rexit,K3.filter(p=>p!==Rexit));
const improvement=M(M(norm(sub(T,Rexit)),norm(sub(x3,Rexit))),tau);
if(side2.some(x=>x[1]>=-q('.00028'))||mExit<=q('.000021')||improvement[1]>=-q('.00001218'))throw Error('exit gates');
console.log(JSON.stringify({supportLower:m3.map(String),exitSupportLower:String(mExit),differenceMinusTarget:improvement.map(String)}));