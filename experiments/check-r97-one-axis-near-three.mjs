// R88 directed rational support certificate. Run with Node.js.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>49n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=S,r=7n*S;while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}
const Pi=[q('3.141592653589793238462643383'),q('3.141592653589793238462643384')];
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

function rad(t){const x=I(t),xx=Q(x);let cs=o,sn=x,c=o,s=x;for(let j=1;j<=45;j++){c=D(X(c,xx),I(2*j*(2*j-1)));s=D(X(s,xx),I(2*j*(2*j+1)));cs=j%2?M(cs,c):P(cs,c);sn=j%2?M(sn,s):P(sn,s)}return[[cs[0]-c[1],cs[1]+c[1]],[sn[0]-s[1],sn[1]+s[1]]]}
const eps=I('.000000001'),basis=unit(sub(x3,x2)),other=perp(basis);
function orient(t){let[c,s]=rad(t);return add(sc(basis,c),sc(other,s))}
const wX=orient('.24611'),TX=add(x3,sc(wX,eps)),FF=[E3,y2,Ell3[0]],tails=[norm(sub(y1,FF[0])),z,norm(sub(W,FF[2]))];
const targets=[1,2,3].map(r=>hi(P(I(3),eps),I(r)));
const ds=['.17181784782','.15083374886','.15174888511'].map(orient);
const contacts=FF.map((f,i)=>{
 const b=M(targets[i],tails[i]),v=sub(TX,f),lambda=D(M(Q(b),dot(v,v)),X(two,M(b,dot(v,ds[i])))),p=sub(TX,sc(ds[i],lambda));
 if(lambda[0]<=q('.000000002')||lambda[1]>=q('.000000017')||lambda[1]>=b[0])throw Error('bad ellipse root');
 return[p,sub(unit(sub(p,f)),ds[i]),lambda];
});
const minDot=(normal,origin,others)=>others.map(p=>dot(normal,sub(p,origin))[0]).reduce((a,b)=>a<b?a:b);
const cap=[x3,...contacts.map(x=>x[0])],normals=[sub(basis,wX),...contacts.map(x=>x[1])],margins=normals.map((a,i)=>minDot(a,cap[i],cap.filter((_,j)=>j!==i)));
const supportPast=(focus,gate,portal,verts)=>minDot(add(unit(sub(gate,focus)),unit(sub(gate,portal))),gate,verts.filter(p=>p!==gate));
const old=[supportPast(y1,FF[0],contacts[0][0],ks),supportPast(W,FF[2],contacts[2][0],newK)];
if(margins.some(x=>x<=q('.0000000000000056'))||old[0]<=q('.00009')||old[1]<=q('.00007'))throw Error('support');
const shortArmBounds=[norm(sub(x3,x2)),norm(sub(TX,x3)),norm(sub(contacts[0][0],FF[0])),norm(sub(TX,contacts[0][0])),norm(sub(contacts[2][0],FF[2])),norm(sub(TX,contacts[2][0]))];
if(shortArmBounds.some(v=>v[0]<=q('.0000000005')))throw Error('local guard length');
const answer={margins,old,roots:contacts.map(x=>x[2]),distances:targets};
console.log(JSON.stringify(answer,(_,x)=>typeof x==='bigint'?String(x):x));

const c3=ch(I(3)),s3=R(M(Q(c3),o));
const aG=FF.map(f=>unit(sub(x3,f)));
const beta=[1,2,3].map(i=>{const ci=ch(I(i));return D(X(s3,ci),R(M(Q(X(c3,ci)),o)));});
const denom=aG.map((a,i)=>M(o,dot(a,ds[i]))),qq=aG.map((a,i)=>M(beta[i],dot(a,wX)));
const scaledDenom=denom.reduce((a,b)=>a[0]<b[0]?a:b);
if(scaledDenom[0]<=q('.0000002427')||qq.some(v=>v[0]<=q('.000003605')))throw Error('strict limits');
const scRoot=qq.map((x,i)=>D(x,denom[i]));
const zero=[z,z],loc=[zero,...scRoot.map((r,i)=>sub(wX,sc(ds[i],r)))];
const limitNormals=[sub(basis,wX),...aG.map((a,i)=>sub(a,ds[i]))];
const limitDot=limitNormals.map((n,i)=>minDot(n,loc[i],loc.filter((_,j)=>j!==i)));
if(limitDot.some(x=>x<=q('.0000057273')))throw Error('scaled support');
console.log(JSON.stringify({limitSupportLower:limitDot.map(String)}));
