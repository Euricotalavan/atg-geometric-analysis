// R140: fixed cyclic-doubling seed: global fourth-singleton separation.
// Node.js BigInt uses Q54 directed intervals and no floating point for assertions.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];

const sinhc=x=>{
 if(x[0]<0n||x[1]>12n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function target(t) {
 const X=['2.5','1.5','.5'].map(x=>mul(I(x),t)),
   sides=[two,three,I(4)].map(x=>mul(x,t));
 const qR=X.map((x,i)=>{
   const y=X[(i+1)%3],z=X[(i+2)%3];
   return sub(one,div(mul(sinhc(y),sinhc(z)),mul(sinhc(add(x,y)),sinhc(add(x,z)))));
 });
 qR.forEach(r=>pos(r,'positive angle excess'));
 const H=X.map((x,i)=>mul(x,sqrt(div(mul(qR[(i+1)%3],qR[(i+2)%3]),qR[i]))));
 const sqg=sides.map((u,i)=>sub(sq(u),sq(add(H[(i+1)%3],H[(i+2)%3]))));
 sqg.forEach(g=>pos(g,'positive horizontal radicand'));
 const gx=sqg.map(sqrt),Y=sub(add(gx[0],gx[1]),gx[2]);
 return {H,sqg,gx,Y};
}

const neg=x=>sub(z,x),sum=ar=>ar.reduce(add,z), dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))), cyc=(i,n=1)=>(i+n)%3;
const lower=I('1.08510262535'),upper=I('1.08510262536');
pos(target(lower).Y,'IVT left');pos(neg(target(upper).Y),'IVT right');
const tbox=[lower[0],upper[1]], T=target(tbox), H=T.H, X=[z,T.gx[2],T.gx[1]];
function cosh(x){
 if(x[0]<0n||x[1]>12n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=40;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(81*82));
 return [v[0],v[1]+2n*tail[1]];
}

for(const j of H)pos(j,'strict seed height');
function checkInner(sign){
const cyc=(i,n=1)=>(i+(sign===1?1:2)*n)%3;
const L=(sign===1?[I(4),two,three]:[three,I(4),two]).map(n=>mul(n,tbox)),
 C=L.map(cosh), K=L.map(sinhc), E=L.map((_,i)=>[sub(X[cyc(i)],X[i]),add(H[cyc(i)],H[i])]);
function calc(P,ad){
 const A=H.map((h,i)=>[sub(P[0],X[i]),add(P[1],h)]),
 r=A.map(p=>sqrt(add(...p.map(sq)))),
 c=r.map(cosh), k=r.map(sinhc), v=A.map((a,i)=>dot(E[i],a)),
 V=r.map((_,i)=>sub(sub(mul(C[i],c[i]),c[cyc(i)]),mul(K[i],mul(k[i],v[i]))));
 if(!ad)return V;
 const s=r.map((r,i)=>mul(r,k[i])),d=r.map((r,i)=>div(sub(c[i],k[i]),r));
 return V.map((_,i)=>{const j=cyc(i),D=sub(mul(C[i],s[i]),mul(K[i],mul(d[i],v[i])));
  return [0,1].map(m=>sub(sub(mul(D,div(A[i][m],r[i])),mul(s[j],div(A[j][m],r[j]))),mul(K[i],mul(k[i],E[i][m]))));
 });
}
const disj=x=>x[0]>0n||x[1]<0n;
function isolate(box,name){
 const stack=[box];let n=0,reject=[0,0,0],min=30n*S; 
 while(stack.length){
  if(++n>20000)throw Error(name+' budget');
  const P=stack.pop(), mid=P.map(([a,b])=>[(a+b)/2n,(a+b)/2n]), ws=P.map(([a,b])=>b-a);
  let v=calc(P,false), k=v.findIndex(disj);
  if(k<0){const D=calc(P,true);v=calc(mid,false).map((r,i)=>add(r,dot(D[i],P.map((p,m)=>sub(p,mid[m])))));k=v.findIndex(disj);}
  if(k>=0){reject[k]++;const a=v[k][0]>0n?v[k][0]:-v[k][1];if(a<min)min=a;continue;}
  const j=ws[0]>ws[1]?0:1;
  if(ws[j]<S/1000000n)throw Error(name+' unresolved '+JSON.stringify(P.map(p=>p.map(a=>Number(a)/1e54))));
  for(let m=0;m<2;m++){const Q=P.slice();Q[j]=m===0?[P[j][0],mid[j][0]]:[mid[j][0],P[j][1]];stack.push(Q);}
 }
 const floor=sign===1?'.001496':'.005555';
 if(min<=q(floor))throw Error(name+' designated clearance');
 console.log(JSON.stringify({name,n,reject,clearanceLower:floor}));
}
 isolate([[q(-5),q(5)],[q(0),q(5)]],sign===1?'inner forward':'inner reverse');
}
checkInner(1);checkInner(-1);

const out=p=>p.map(x=>Number(x)/1e54);
const clip=(p,q)=>[p[0]>q[0]?p[0]:q[0],p[1]<q[1]?p[1]:q[1]];
const abs=p=>p[0]>=0n?p:p[1]<=0n?neg(p):[0n,-p[0]>p[1]?-p[0]:p[1]];
function posExp(x){
 if(x[0]<0n || x[1]>60n*S)throw Error('exp range');
 let n=0;while(x[1]>5n*S){x=div(x,two);n++;}
 let t=one,s=one;
 for(let j=1;j<=44;j++){t=div(mul(t,x),I(j));s=add(s,t);}
 t=div(mul(t,x),I(45));
 s=[s[0],s[1]+2n*t[1]];
 for(let j=0;j<n;j++)s=sq(s);
 return s;
}
const expAt=a=>a>=0n?posExp([a,a]):div(one,posExp([-a,-a]));
const exp=p=>[expAt(p[0])[0],expAt(p[1])[1]];
const CP=expAt(-60n*S)[1];
function dExpAt(d,hi){
 if(d>=30n*S)return hi?CP:0n;
 return expAt(-2n*d)[hi?1:0];
}
function dExp(R,k){
 const a=div([k[0],k[0]],[R[1],R[1]])[0];
 return [R[0]<=0n?0n:dExpAt(div([k[1],k[1]],[R[0],R[0]])[1],false),dExpAt(a,true)];
}
const norm2=A=>add(...A.map(sq)),U=H.map((h,i)=>[X[i],neg(h)]),nU=U.map(norm2),uNorm=nU.map(sqrt);
for(const v of uNorm)pos(sub(I(5),v),'strict outer lower radial bound');
function run(sign,sgn){
 const jj=i=>(i+3+sgn)%3,
 L=(sgn===1?[I(4),two,three]:[three,I(4),two]).map(n=>mul(n,tbox)),
 C=L.map(cosh),sL=L.map(l=>mul(l,sinhc(l))),
 E=L.map((_,i)=>[sub(X[jj(i)],X[i]),add(H[jj(i)],H[i])]);
 function calc([P,R]){
  const denom=add(one,sq(P)),pb=div(sub(one,sq(P)),denom),
   v=[sign===1?pb:neg(pb),div(mul(two,P),denom)], vU=U.map(p=>dot(v,p));
  const A=U.map(p=>v.map((v,i)=>sub(v,mul(R,p[i]))));
  const k=A.map((p,i)=>sqrt(clip(norm2(p),[sq(sub(one,mul(R,uNorm[i])))[0],sq(add(one,mul(R,uNorm[i])))[1]])));
  const df=k.map((k,i)=>div(sub(mul(R,nU[i]),mul(two,vU[i])),add(one,k)));
  const aa=k.map(k=>dExp(R,k)),eg=df.map((a,i)=>exp(clip(sub(df[jj(i)],a),[-L[i][1],L[i][1]])));
  return eg.map((e,i)=>sub(
    div(sub(mul(C[i],add(one,aa[i])),mul(e,add(one,aa[jj(i)]))),mul(sinhc(L[i]),sub(one,aa[i]))),
    div(dot(E[i],A[i]),k[i])
  ));
 }
 const stack=[[[0n,S],[0n,S/5n]]];let n=0,rej=[0,0,0],min=1000n*S;
 while(stack.length){
  if(++n>80000)throw Error('Budget '+sign+' '+sgn);
  const P=stack.pop(), V=calc(P),i=V.findIndex(x=>x[0]>0n||x[1]<0n);
  if(i>=0){rej[i]++;const p=abs(V[i])[0];if(p<min)min=p;continue;}
  const ws=P.map(([a,b])=>b-a),j=ws[0]>4n*ws[1]?0:1;
  if(ws[j]<S/10000000n)throw Error('unresolved '+sign+' '+sgn+' '+P.map(out)+' rows:'+V.map(out));
  const m=(P[j][0]+P[j][1])/2n;
  for(let d=0;d<2;d++){const W=P.slice();W[j]=d===0?[P[j][0],m]:[m,P[j][1]];stack.push(W);}
 }
 const floor=sgn===1?(sign===1?'.000001499':'.0454078'):(sign===1?'.00265515':'.02337307');
 if(min<=q(floor))throw Error('outer designated clearance');
 console.log(JSON.stringify({xSign:sign,cycle:sgn,n,reject:rej,clearanceLower:floor}));
}
for(let sgn of [1,-1])for(let sign of [1,-1])run(sign,sgn);
