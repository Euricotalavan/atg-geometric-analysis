// R125 independent full IVT certificate for both fold controllers on exact old 3-Q root box. No optimization.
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

const oldQ=old.p.map(p=>p.v.map(a=>a[0])), t=old.t[0], k=M(two,hi(o,o)), Xp=[t,z], O=[z,z], s=I('.999'), depth=I('.25'), tail=M(o,s), A0=[z,neg(depth)], Z=[z,M(s,X(two,depth))], V0=[z,neg(s)];
const plus=(a,b)=>a.map((x,i)=>P(x,b[i])),minus=(a,b)=>a.map((x,i)=>M(x,b[i])),times=(a,v)=>a.map(x=>X(x,v)),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),
 sqI=a=>{let v=Q(a);return[a[0]<=0n&&a[1]>=0n?0n:v[0],v[1]]},norm=a=>R(P(sqI(a[0]),sqI(a[1]))),rot=a=>[neg(a[1]),a[0]],unit=a=>times(a,D(o,norm(a))),
 yes=(a)=>a[0]<=0n&&a[1]>=0n, mir=p=>[neg(p[0]),p[1]],flip=p=>[p[0],neg(p[1])];
const Vrefl=(P0,Base,n)=>minus(P0,times(n,D(X(two,dot(n,minus(P0,Base))),dot(n,n))));
const ff=a=>Array.isArray(a)?a.map(ff):Number(a)/1e54;
function signcase(sg){
 const Qd=oldQ.map(q=>sg===1?flip(q):q),DY=old.p.map((p,i)=>M(M(hcos(old.r[i],one,sg===1?old.sv[i]:NG(old.sv[i]))[0],tail),p.tail[0])),DX=M(P(s,t),k);
 const right=(src,δ)=>{
 const v=minus(src,Xp),l=norm(v),e=unit(v),a=D(P(M(Q(DX),Q(δ)),Q(l)),X(two,l)),b=R(M(Q(DX),Q(a))),
 vRoots=[plus(plus(Xp,times(e,a)),times(rot(e),b)),plus(plus(Xp,times(e,a)),times(rot(e),neg(b)))];
 const V=vRoots.find(v=>v[0][1]<0n&&v[1][1]<0n&&M(s,neg(v[1]))[0]>0n);
 if(!V)throw Error("no true circle branch");
 const pp=neg(V[0]),qy=neg(V[1]),hd=M(s,qy),dstar=M(D(P(s,qy),two),D(Q(pp),X(two,hd))),bR=D(X(hd,M(dstar,depth)),pp),m=D(pp,M(P(s,qy),X(two,depth))),l0=[bR,neg(depth)],n=[m,o];
 if(m[0]<=0n||bR[0]<=0n||!minus(Vrefl(Z,l0,n),V).every(yes))throw Error("reflector or left/right face alignment");
 const h=f=>dot(n,minus(f,l0));
 const meet=(f,target)=>{
  const vF=h(f),vV=h(V);
  if(vF[0]<=0n||vV[1]>=0n||h(Z)[0]<=0n)throw Error("physical side of tangent");
  const q=plus(V,times(minus(f,V),D(neg(vV),M(vF,vV))));
  if(M(q[0],bR)[0]<=0n||!yes(M(P(norm(minus(q,f)),norm(minus(q,Z))),target)))throw Error("physical right contact");
  return q;
 };
 return {bR,m,l0,n,Cx:meet(Xp,DX),Cq:meet(src,δ)};
 };
 const R0=right(Qd[0],DY[0]),L0=right(mir(Qd[1]),DY[1]),
    Ls={l0:mir(L0.l0),n:mir(L0.n),Cx:mir(L0.Cx),Cq:mir(L0.Cq)},
 hR=p=>dot(R0.n,minus(p,R0.l0)),hL=p=>dot(Ls.n,minus(p,Ls.l0)),h0=p=>P(depth,p[1]);
 const mandatory=[A0,R0.Cx,R0.Cq,Ls.Cx,Ls.Cq];
 if([A0,Ls.Cx,Ls.Cq].some(p=>hR(p)[1]>=0n)||
    [A0,R0.Cx,R0.Cq].some(p=>hL(p)[1]>=0n)||
    mandatory.slice(1).some(p=>h0(p)[1]>=0n))throw Error("joint mandatory support");
 // All other incident halfplane equalities are exact from the line-segment reflection formulas.
 const E=minus(R0.Cq,A0),nu=times(rot(E),neg(o)),hAux=p=>dot(nu,minus(p,A0));
 if([R0.Cx,Ls.Cx,Ls.Cq].some(p=>hAux(p)[0]<=0n)||hAux(Z)[1]>=0n)throw Error("mandatory hull lower supporting face");
 const reflectAux=Vrefl(Z,A0,nu),floor=norm(minus(Qd[2],reflectAux)),down=M(floor,DY[2]);
 const probe=sg===1?[I('.04875'),neg(depth)]:[I('.02225'),M(neg(depth),X(R0.m,M(I('.02225'),R0.bR)))];
 if(hR(probe)[1]>=0n&&sg===1||hL(probe)[1]>=0n||h0(probe)[1]>=0n&&sg===-1||sg===-1&&!yes(hR(probe)))throw Error("upper probe support");
 const br=P(norm(minus(probe,Qd[2])),norm(minus(probe,Z))),up=M(DY[2],br);
 if(down[0]<=q('.0004')||up[0]<=q('.00006'))throw Error("no strict Q3 IVT bracket "+ff(down)+" "+ff(up));
 // K(lambda)=conv(mandatory union {(1-lambda)A0+lambda probe}) lies in all three verified halfplanes. The Q3-minimum is continuous, so choose an exact lambda.
 return {r:s,depth,down,up,Rx:R0.Cx[0],Rq:R0.Cq[0],Lx:Ls.Cx[0],Lq:Ls.Cq[0],probe,targets:DY,guardLength:M(s,depth)};
}
console.log(JSON.stringify({oldT:ff(t),oldTail:old.p.map(v=>ff(v.tail[0])),plus:Object.fromEntries(Object.entries(signcase(1)).map(([k,v])=>[k,ff(v)])),minus:Object.fromEntries(Object.entries(signcase(-1)).map(([k,v])=>[k,ff(v)]))}));
