// R126 exact Q54 outward arithmetic: one contraction and six physical reflectors.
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


const one=I0(1),TWO=I0(2),cA=I0('-.7'),cB=I0('-.98'),rA=I0('.12'),SH=r=>SR(SUB(SQ(CS(r)),one));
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
const base=['.8071819075562382','.16314801618654648',0].map(I),wd=q('.000000001'), raw=base.map(([a])=>[a-wd,a+wd]);
const Ci=[["104.24775764","340.53966364"],["135.74623601","-653.61744748"]].map(a=>a.map(I));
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

const plus=(a,b)=>a.map((v,i)=>P(v,b[i])),sub=(a,b)=>a.map((v,i)=>M(v,b[i])),times=(a,b)=>a.map(v=>X(v,b)),
nrm=a=>R(a.map(Q).reduce(P,z)),unit=a=>times(a,D(o,nrm(a))),mid=(a,b)=>times(plus(a,b),I('.5')),perp=a=>[neg(a[1]),a[0]];
const check=(x,key)=>{if(x[0]<=0n)throw Error(key+' '+vw(x));return x;};

const det=(a,b)=>M(X(a[0],b[1]),X(a[1],b[0]));
function contactNormal(F,Z,L,slope){
 const n=unit([slope,o]),d=dot0(n,sub(Z,F)),R0=Q(nrm(sub(Z,F))),disc=check(P(Q(d),M(Q(L),R0)),'optical radical');
 const e=check(X(I('.5'),P(d,R(disc))),'old exterior new focus'),f=check(M(e,d),'old exterior old focus'),h=M(dot0(n,Z),e),
 V=sub(Z,times(n,X(two,e))),gate=times(plus(times(F,e),times(V,f)),D(o,P(e,f)));
 return {n,h,gate,e,f,disc,V};
}
function fold(s,d,data,order){
 const A=[z,neg(d)],Z=[z,M(s,X(two,d))];
 const xg=old.t[0], signedX=['X+','X-'], qp=old.p.map(a=>[a.v[0][0],neg(a.v[1][0])]);
 const dx=M(P(s,xg),M(two,h(1,1))), labels={
   "X+":[[xg,z],dx], "X-":[[neg(xg),z],dx],
 };
 for(let j=0;j<2;j++)for(let sign of [1,-1]){
    const n=j===0?'A':'B', tag=n+(sign===1?'+':'-'),sg=I(sign);
    let F=times(qp[j],sg),D=hcos(old.r[j],one,me(X(sg,old.sv[j][0])))[0];
    labels[tag]=[F,M(D,P(M(o,s),old.p[j].tail[0]))];
 }
 if(order.length!==6||new Set(order).size!==6)throw Error('order');
 const rows=[{n:[z,o],h:neg(d),gate:A},...order.map((a,i)=>{
 const [F,D]=labels[a], k=contactNormal(F,Z,D,data[i]);
 return {...k,F,D};
 })];
 const slacks=[],od=[];
 check(M(o,s),'outer tail');check(d,'positive apex');check(M(s,d),'nonzero cap arm');
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j)slacks.push(check(M(rows[i].h,dot0(rows[i].n,rows[j].gate)),'cross support '+i+'/'+j));
 const sides=rows.slice(1).flatMap(row=>[row.e,row.f]);
 const vWmin=a=>Number(a.map(x=>x[0]).reduce((a,b)=>a<b?a:b))/1e54;
 return {order,s:vw(s),d:vw(d),axisCap:vw(M(s,d)),tail:vw(M(o,s)),minSupport:vWmin(slacks),minExterior:vWmin(sides),
 oldF:rows.slice(1).map(a=>a.F.map(vw)),targets:rows.slice(1).map(a=>vw(a.D)),gates:rows.map(q=>q.gate.map(vw)),sides:rows.slice(1).map(q=>[vw(q.e),vw(q.f)])};
}

const result=fold(I('.999'),I('.1'),['.07','-.05','-.0055','.016','-.034','.032'].map(I),['X+','X-','A+','A-','B+','B-']);
console.log(JSON.stringify({datum,result},null,2));