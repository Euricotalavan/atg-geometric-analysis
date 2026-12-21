// Exact Q54 outward arithmetic. Derivative bounds certify a common old contraction root.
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

const one=I0(1),TWO=I0(2),c1=me(D(o,R(two))),c3=I0('.3'),r1=I0('.2'),SH=r=>SR(SUB(SQ(CS(r)),one));
function hcos(r,s,c){return AC(SUB(MM(CS(r),CS(s)),MM(MM(SH(r),SH(s)),c)));}
function uvert(c){return SR(SUB(one,SQ(c)));}
function all(t,c,r){
 const rr=[r1,r1,r],cc=[c1,c,c3],ss=cc.map(uvert);
 function co(r,c){
  const Bp=SUB(ADD(one,r),hcos(r,one,c)), Bm=SUB(ADD(one,r),hcos(r,one,NG(c))),B=ADD(Bp,Bm),
  rho=ADD(DD(B,TWO),DD(MM(Bp,Bm),SUB(MM(TWO,t),B))),
  x=DD(MM(SUB(Bp,Bm),SUB(MM(TWO,ADD(t,rho)),B)),MM(I0(4),t)),
  y=SR(SUB(SQ(rho),SQ(x)));
  return {v:[x,y],rho,tail:SUB(r,rho),arms:[SUB(ADD(t,rho),Bp),SUB(ADD(t,rho),Bm)]};
 }
 const p=rr.map((r,i)=>co(r,cc[i]));
 const F=[[0,1],[0,2],[1,2]].map(([i,j])=>SUB(ADD(ADD(SR(DSQ(CSU(p[i].v,p[j].v))),p[i].tail),p[j].tail),hcos(rr[i],rr[j],ADD(MM(cc[i],cc[j]),MM(ss[i],ss[j])))));
 return {p,F,r:rr,c:cc,sv:ss,t};
}
const base=['.766464403969957','-.7699961954241038','.17899382883989987'].map(I),wd=q('.000000001'), raw=base.map(([a])=>[a-wd,a+wd]);
const Ci=[[48.60798872,4.01057037,-14.39814514],[-938.02577302,-299.35556641,1074.70122574],[392.14322426,-133.48499185,-116.156525]].map(a=>a.map(I));
const av0=([a,b])=>-a>b?-a:b, sm=x=>x.reduce(P,z),vw=x=>x.map(a=>Number(a)/1e54),dot0=(a,b)=>sm(a.map((v,i)=>X(v,b[i])));
CENT=base;W=[wd,wd,wd];
const old=all(...raw.map(aw)); // exact interval center, derivative, explicit center enclosure
const F=old.F;
const displacement=Ci.map(row=>dot0(row,F.map(a=>a[4])));
const G=Ci.map((row,i)=>[0,1,2].map(j=>M(i===j?o:z,dot0(row,F.map(a=>a[j+1])))));
const norms=G.map(row=>row.reduce((a,v)=>a+av0(v),0n));
if(norms.some(a=>a>=S/1000n))throw Error('bad contraction '+norms.map(a=>Number(a)/1e54));
if(displacement.some((d,i)=>av0(d)+ce(norms[i]*wd,S)>=wd))throw Error('not its own image '+displacement.map(vw));
for(const p of old.p) if(p.tail[0][0]<=0n||p.arms.some(a=>a[0][0]<=0n))throw Error('tail/arm');
const datum={box:raw.map(vw),residual:F.map(a=>vw(a[4])),CiFcenter:displacement.map(vw),derivativeMaxRowNorm:norms.map(a=>Number(a)/1e54),tail:old.p.map(p=>vw(p.tail[0])),points:old.p.map(p=>p.v.map(v=>vw(v[0]))),angles:old.c.map(c=>vw(c[0])),radii:old.r.map(r=>vw(r[0]))};

const plus=(a,b)=>a.map((v,i)=>P(v,b[i])),sub=(a,b)=>a.map((v,i)=>M(v,b[i])),times=(a,b)=>a.map(v=>X(v,b)),
nrm=a=>R(a.map(Q).reduce(P,z)),unit=a=>times(a,D(o,nrm(a))),mid=(a,b)=>times(plus(a,b),I('.5')),perp=a=>[neg(a[1]),a[0]];
const check=(x,key)=>{if(x[0]<=0n)throw Error(key+' '+vw(x));return x;};
const coords=[[['.98','.32'],['.49581374933080324','-.4889858795566491','.10522562924234724','-.11383361098474713','.04051350218141181']],
 [['.9999731761658691','.06465868826996997'],['.693913620907852','-.6773738853873279','.10999054167153158','-.1231093090284976','.03943049245244614']]];
function contact(F,Z,L,x){
 const c=mid(F,Z), U=unit(sub(F,Z)), V=perp(U), a=X(I('.5'),L), b=X(I('.5'),R(check(M(Q(L),Q(nrm(sub(F,Z)))),'ellipse semiminor'))),
 A=times(U,a), B=times(V,b), R_x=nrm([A[0],B[0]]), beta=D(P(X(A[0],A[1]),X(B[0],B[1])),R_x), gamma=D(X(a,b),R_x),
 p=D(M(x,c[0]),R_x), sp=R(check(M(o,Q(p)),'ellipse lower branch')), y=M(P(c[1],X(beta,p)),X(gamma,sp)), s=D(P(beta,D(X(gamma,p),sp)),R_x);
 return {x,y,s};
}
function fold(k){
 const [[ss,dd],xx]=coords[k],s=I(ss),d=I(dd),A=[z,neg(d)],Z=[z,M(s,X(two,d))],sg=I(k===0?-1:1);
 const oldF=[[old.t[0],z],[neg(old.t[0]),z],...old.p.map(p=>[p.v[0][0],X(sg,p.v[1][0])])];
 const dX=M(P(s,old.t[0]),M(two,h(1,1))), L=[dX,dX,...old.r.map((ri,j)=>M(hcos(ri,one,me(X(neg(sg),old.sv[j][0])))[0],P(M(o,s),old.p[j].tail[0])))];
 const rows=[{x:z,y:neg(d),s:z},...oldF.map((F,i)=>contact(F,Z,L[i],I(xx[i])))];
 const cst=[];
 check(M(o,s),'outer tail');check(d,'positive apex');check(M(s,d),'nonzero cap arm');
 for(const [i,RW] of rows.entries()) for(const [j,CL] of rows.entries()) if(i!==j)
  cst.push(check(M(P(RW.y,X(RW.s,M(CL.x,RW.x))),CL.y),'cross tangent '+i+' '+j));
 const bside=(row,pt)=>M(pt[1],P(row.y,X(row.s,M(pt[0],row.x))));
 const gates=oldF.map((F,i)=>[check(bside(rows[i+1],F),'focus above'),check(bside(rows[i+1],Z),'fold above')]);
 check(bside(rows[0],Z),'center fold above');
 return {s:vw(s),d:vw(d),newTail:vw(M(o,s)),oldF:oldF.map(q=>q.map(vw)),Z:Z.map(vw),target:L.map(vw),crossTangentMin:vWmin(cst),strictSidesMin:vWmin(gates.flat()),rows:rows.map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,vw(v)])))};
}
function vWmin(a){return Number(a.map(x=>x[0]).reduce((a,b)=>a<b?a:b))/1e54}
const stages=[fold(0),fold(1)];
console.log(JSON.stringify({datum,stages},null,2));
