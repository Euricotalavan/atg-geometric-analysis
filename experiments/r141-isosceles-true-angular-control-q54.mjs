// R141c: 54-digit outward interval replay for a scoped angular control.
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
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};

// Q54 directed rounding + interval Jacobian + Krawczyk existence for one isosceles control.
const neg=([a,b])=>[-b,-a],sinH=x=>mul(x,sinhc(x));
const cosH=x=>add(one,mul(two,sq(sinH(div(x,two)))));
const fmt=v=>Number(v)/1e54;
const fmtI=v=>v.map(fmt);
const abshi=([a,b])=>-a>b?-a:b;
const sum=(xs)=>xs.reduce((a,b)=>add(a,b),z);
function acH(B){
 function bracket(b) {
  if(b<=S||cosH(I(8))[0]<=b)throw Error("acosh range");
  let a=0n,c=8n*S;
  for(let k=0;k<115;k++){
   const m=(a+c)>>1n,d=cosH([m,m]);
   if(d[1]<b)a=m; else if(d[0]>b)c=m;
   else {if(c-a>10n**25n)throw Error("acosh unexpected rounding width"); break;}
  }
  return [a,c];
 }
 return [bracket(B[0])[0],bracket(B[1])[1]];
}
const P=(v,d=[z,z,z])=>({v,d}),K=s=>P(I(s)),Psum=x=>x.reduce((a,b)=>A(a,b),K(0));
const A=(a,b)=>P(add(a.v,b.v),a.d.map((x,i)=>add(x,b.d[i])));
const B=(a,b)=>P(sub(a.v,b.v),a.d.map((x,i)=>sub(x,b.d[i])));
const M=(a,b)=>P(mul(a.v,b.v),a.d.map((x,i)=>add(mul(x,b.v),mul(a.v,b.d[i]))));
const D=(a,b)=>P(div(a.v,b.v),a.d.map((x,i)=>div(sub(mul(x,b.v),mul(a.v,b.d[i])),sq(b.v))));
const E=a=>P(sq(a.v),a.d.map(x=>mul(two,mul(a.v,x))));
const U=a=>{let y=sqrt(a.v);return P(y,a.d.map(x=>div(x,mul(two,y))))};
const sh=a=>P(sinH(a.v),a.d.map(x=>mul(x,cosH(a.v))));
const ch=a=>P(cosH(a.v),a.d.map(x=>mul(x,sinH(a.v))));
const ac=a=>P(acH(a.v),a.d.map(x=>div(x,sqrt(sub(sq(a.v),one)))));
function data(a,pA,pB){
 const b=M(a,K(".75")),c=M(b,K(2)),sb=sh(b),sa=sh(a),cb=ch(b),ca=ch(a),cc=ch(c);
 const u=D(M(a,sb),sa),v=D(M(u,ca),cb);
 const h=U(B(E(b),E(u))),k=D(M(b,B(v,b)),h);
 const closure=B(M(k,A(M(K(2),h),k)),B(E(a),E(b)));
 const p=[pA,pB,K(1)],H=[h,h,k],X=[B(K(0),u),u,K(0)],
      dist=[[K(0),c,a],[c,K(0),a],[a,a,K(0)]],cos=[[K(1),cc,ca],[cc,K(1),ca],[ca,ca,K(1)]];
 const T=cos.map(row=>Psum(row.map((V,j)=>M(V,p[j])))),N=U(Psum(p.map((x,i)=>M(x,T[i]))));
 const C=T.map(x=>D(x,N)),L=C.map(ac);
 const F=L.map((r,i)=>{
  const j=(i+1)%3,d=dist[i][j],projected=D(B(M(cos[i][j],C[i]),C[j]),sh(d));
  const terms=A(B(B(E(L[j]),E(r)),E(d)),M(M(K(2),d),M(D(r,sh(r)),projected)));
  return D(terms,M(K(4),H[j]));
 });
 const hh=F[0],bb=L.map((v,i)=>B(E(v),E(A(H[i],hh))));
 const xx=D(B(bb[0],bb[1]),M(K(4),u));
 const first=B(A(B(bb[2],bb[0]),E(u)),M(M(K(2),xx),X[0]));
 const second=B(bb[0],E(B(xx,X[0])));
 return {F:[closure,B(F[1],F[0]),B(F[2],F[0])],first,second,Ps:[hh,xx],a,b,u,h,k};
}
const centers=["2.9720442497538455",".2526737888475121",".29377722301631015"].map(q),r=q(".0000000001");
const C0=centers.map((x,i)=>P([x,x],[0,1,2].map(j=>i===j?one:z)));
const box=centers.map((x,i)=>P([x-r,x+r],[0,1,2].map(j=>i===j?one:z)));
const d0=data(...C0),db=data(...box),J=d0.F.map(f=>f.d.map(([a,b])=>fmt((a+b)/2n)));
function inv(A) {
 A=A.map((row,i)=>[...row,...[0,1,2].map(j=>i===j?1:0)]);
 for(let i=0;i<3;i++){
  let j=i;for(let k=i+1;k<3;k++)if(Math.abs(A[k][i])>Math.abs(A[j][i]))j=k;
  [A[i],A[j]]=[A[j],A[i]];
  const p=A[i][i];
  for(let b=0;b<6;b++)A[i][b]/=p;
  for(let k=0;k<3;k++)if(k!==i){const f=A[k][i];for(let b=0;b<6;b++)A[k][b]-=f*A[i][b];}
 }
 return A.map(a=>a.slice(3));
}
const C=inv(J).map(row=>row.map(v=>I(v.toFixed(14))));
const Kmax=[],rowNorm=[];
for(let i=0;i<3;i++){
 let c=sum(C[i].map((v,j)=>mul(v,d0.F[j].v)));
 const row=[0,1,2].map(j=>sub(i===j?one:z,sum(C[i].map((v,k)=>mul(v,db.F[k].d[j])))));
 const n=row.map(abshi).reduce((a,b)=>a+b,0n);
 if(n>=S)throw Error("norm, or preconditioner invertibility");
 rowNorm.push(fmt(n));
 c=add(neg(c),sum(row.map(u=>mul(u,[-r,r]))));
 if(abshi(c)>=r)throw Error("Krawczyk image not interior: "+i+" "+fmtI(c));
 Kmax.push(fmt(abshi(c)));
}
pos(sub(db.Ps[0].v,I(".09818")),'positive H');
pos(sub(I("-.11058"),db.first.v),'negative linear residual');
pos(sub(db.second.v,I(".03710")),'positive square residual');
console.log(JSON.stringify({Kmax,rowNorm,r:fmt(r),height:fmtI(db.Ps[0].v),X:fmtI(db.Ps[1].v),linear:fmtI(db.first.v),square:fmtI(db.second.v)}));
