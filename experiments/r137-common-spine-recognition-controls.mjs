// R137 reproducibility controls. Two rational positives and literal R136 tower negative.
{
// R137: exact positive recognition controls on 2+2+2+1.
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero divisor');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const p=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]],m=(a,b)=>p(a,neg(b)),x=(a,b)=>R(a[0]*b[0],a[1]*b[1]),d=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const s=a=>x(a,a),eq=(a,b)=>m(a,b)[0]===0n,sg=a=>a[0]<0n?-1:a[0]>0n?1:0;
function root(n){if(n<0n)throw Error('bad root');if(!n)return 0n;let r=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let t=(r+n/r)>>1n;if(t>=r)return r;r=t}}
function rt(a){if(sg(a)<0)return null;const n=root(a[0]),h=root(a[1]);return n*n===a[0]&&h*h===a[1]?R(n,h):null}
const z=R(0),o=R(1),t=R(2),f=R(4),vM=(a,b)=>a.map((v,i)=>m(v,b[i])),vP=(a,b)=>a.map((v,i)=>p(v,b[i])),vs=(a,b)=>a.map(i=>x(i,b)),dot=(a,b)=>a.map((v,i)=>x(v,b[i])).reduce(p,z),dist=(a,b)=>dot(vM(a,b),vM(a,b)),det=(a,b)=>m(x(a[0],b[1]),x(a[1],b[0])),show=a=>String(a[0])+'/'+String(a[1]);
const pages=[0,0,1,1,2,2,3], e0=[z,z],e1=[o,z];
function data(raw){
 const D=raw.map(([a,b],i)=>raw.map(([c,k],j)=>R((a-c)**2+(pages[i]===pages[j]?b-k:b+k)**2)));
 const L2=D[0][1];return D.map(row=>row.map(val=>d(val,L2)));
}
function test(raw){
 const D=data(raw);let choices=[],unresolved=0;
 for(let i=2;i<7;i++){
  const X=d(p(m(D[0][i],D[1][i]),o),t),v=m(D[0][i],s(X));
  if(sg(v)<0)throw Error('inconsistent input control');
  const H=rt(v);if(!H)throw Error('nonrational chosen control sign coordinates');
  choices.push(sg(H)?[[X,H],[X,neg(H)]]:[[X,H]]);
 }
 const result=[];
 function tryBranch(P){
  if(!eq(dist(P[2],P[3]),D[2][3])||!eq(dist(P[4],P[5]),D[4][5]))return;
  const K=(i,j)=>d(m(D[i][j],dist(P[i],P[j])),f);
  for(let i=2;i<7;i++)for(let j=i+1;j<7;j++)if(pages[i]!==pages[j]&&sg(K(i,j))<=0)return;
  const S=d(x(K(6,2),K(6,4)),K(2,4)), scores=Array.from({length:7},(_,i)=>i===6?S:i>=2?K(6,i):z);
  for(let i=2;i<=3;i++)for(let j=4;j<=5;j++)if(!eq(x(S,K(i,j)),x(scores[i],scores[j])))return;
  const E=[];for(let i=2;i<6;i++)E.push([vM(P[i],P[6]),m(S,scores[i])]);
  const row=E.find(([w])=>sg(dot(w,w)));if(!row)return;
  const other=E.find(([w])=>sg(det(row[0],w))); const normals=[];
  if(other){
   const [u,k]=row,[v,j]=other,J=det(u,v);
   normals.push([d(m(x(k,v[1]),x(u[1],j)),J),d(m(x(u[0],j),x(k,v[0])),J)]);
  }else{
   const [w,c]=row, w2=dot(w,w), N0=vs(w,d(c,w2));
   if(E.some(([u,k])=>!eq(dot(u,N0),k)))return;
   const lam2=d(m(S,d(s(c),w2)),w2);if(sg(lam2)<0)return;
   const lam=rt(lam2);if(!lam){unresolved++;return}
   const off=vs([neg(w[1]),w[0]],lam);
   normals.push(vP(N0,off));if(sg(lam))normals.push(vM(N0,off));
  }
  for(const N of normals){
   if(!eq(dot(N,N),S)||E.some(([u,k])=>!eq(dot(u,N),k)))continue;
   const H=p(S,dot(N,P[6]));
   if(sg(m(dot(N,e0),H))<=0||sg(m(dot(N,e1),H))<=0)continue;
   if(P.slice(2).some((v,j)=>!eq(m(H,dot(N,v)),scores[j+2])))throw Error('height');
   for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
    const ds=i>=2&&pages[i]!==pages[j]?p(dist(P[i],P[j]),d(x(f,x(scores[i],scores[j])),S)):dist(P[i],P[j]);
    if(!eq(ds,D[i][j]))throw Error('reconstruction');
   }
   result.push({rank:other?2:1,N:N.map(show),H:show(H),S:show(S),zeroAnchorHeight:P.slice(2).some(v=>!sg(v[1])),coincidentImages:P.slice(2).some((v,i)=>P.slice(2).some((w,j)=>i!==j&&eq(dist(v,w),z)))});
  }
 }
 function rec(i,P){if(i===5){tryBranch(P);return}for(const v of choices[i])rec(i+1,[...P,v])}
 rec(0,[e0,e1]);return{result,unresolved};
}
const fixture1=[[-3,1],[0,5],[-6,3],[1,2],[1,2],[4,1],[-2,4]];
const fixture2=[[-3,1],[0,5],[2,1],[2,2],[2,3],[2,4],[2,5]];
const f1=test(fixture1),f2=test(fixture2);
if(f1.unresolved||f2.unresolved||!f1.result.some(x=>x.rank===2&&x.zeroAnchorHeight&&x.coincidentImages)||!f2.result.some(x=>x.rank===1))throw Error('missing exact positive controls');
console.log(JSON.stringify({positiveWithDegeneracies:f1,positiveRankOne:f2}));

}
{
// R134: six hyperbolic marks in a genuine priced three-page book.
// All decimal inputs are exact rationals. Arithmetic encloses reals outward on the 10^-54 grid.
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
function cosh(x){if(x[0]<0n||x[1]>3n*S)throw Error('cosh range');let a=sq(x),p=one,c=one;for(let n=1;n<=60;n++){p=div(mul(p,a),I((2*n-1)*(2*n)));c=add(c,p)}const first=div(mul(p,a),I(121*122));return[c[0],c[1]+2n*first[1]]}
function inv(c){let a=S/100n,b=3n*S;if(cosh([a,a])[1]>=c||cosh([b,b])[0]<=c)throw Error('acosh range');while(b-a>10n**9n){const x=(a+b)/2n, y=cosh([x,x]);if(y[1]<c)a=x;else if(y[0]>c)b=x;else throw Error('acosh undecided')}return[a,b]}
function acosh([a,b]){return[inv(a)[0],inv(b)[1]]}

const T=[-2,-1,1,2].map(I),G=['.1','.3','.8'].map(I),labels=['T-2','T-1','T+1','T+2','A.1','A.3','A.8'];
function D2(i,j){
 if(i===j)return z;
 if(i>j)return D2(j,i);
 if(j<4)return sq(sub(T[i],T[j]));
 if(i>=4)return sq(sub(G[i-4],G[j-4]));
 const eta=i<2?[-T[i][1],-T[i][0]]:T[i];
 return sq(acosh(mul(cosh(eta),cosh(G[j-4]))));
}
const sqD=labels.map((_,i)=>labels.map((_,j)=>D2(i,j)));
const at=(a,b,c)=>div(sub(add(sqD[a][b],sqD[a][c]),sqD[b][c]),two);
const det=m=>add(sub(mul(m[0][0],sub(mul(m[1][1],m[2][2]),mul(m[1][2],m[2][1]))),mul(m[0][1],sub(mul(m[1][0],m[2][2]),mul(m[1][2],m[2][0])))),mul(m[0][2],sub(mul(m[1][0],m[2][1]),mul(m[1][1],m[2][0]))));
const digs=[];
let min=S,nonzero=0,exactZero=0,unresolved=0,neg=0;
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)for(let d=c+1;d<7;d++){
 const V=[b,c,d],detV=det(V.map(i=>V.map(j=>at(a,i,j))));
 if(detV[0]>0n||detV[1]<0n){
  const gap=detV[0]>0n?detV[0]:-detV[1];nonzero++;if(detV[1]<0n)neg++;
  if(gap<min)min=gap;
 }else if(detV[0]===0n&&detV[1]===0n){exactZero++;digs.push([a,b,c,d]);}
 else{unresolved++;digs.push([a,b,c,d]);}
}

if(nonzero!==34||exactZero!==1||unresolved!==0||min<=q('.0000578647')||String(digs)!=='0,1,2,3')throw Error('tower determinant bounds');
function parts(X){
 if(!X.length)return [[]];
 return X.slice(1).flatMap((j,k)=>parts(X.filter((_,i)=>i!==0&&i!==k+1)).map(P=>[[X[0],j],...P]));
}
let assignments=0,failed=0;
for(let singleton=0;singleton<7;singleton++){
 for(const J of parts(Array.from({length:7},(_,i)=>i).filter(i=>i!==singleton))){
  for(let p=0;p<3;p++){
   assignments++;
   const others=J.filter((_,i)=>i!==p);
   if(others.some(Q=>[...J[p],...Q].sort().join(',')!=='0,1,2,3'))failed++;
  }
 }
}
if(assignments!==315||failed!==315)throw Error('tower assignment enumeration');
console.log(JSON.stringify({nonzero,exactZero,unresolved,neg,smallestAbsMinor:Number(min)/1e54,digs,assignments,failed}));


}

