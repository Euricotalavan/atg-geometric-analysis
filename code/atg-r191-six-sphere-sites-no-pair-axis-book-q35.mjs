// Outward fixed-point replay. No exp/log/acosh floating routines.
const S=10n**35n, I=(a,b=a)=>[a,b], Z=I(0n), ONE=I(S);
const floor=(a,b)=>{if(b<=0n)throw "bad divisor";let q=a/b,r=a%b;return q-(r<0n?1n:0n);};
const ceil=(a,b)=>-floor(-a,b);
const neg=a=>I(-a[1],-a[0]), add=(a,b)=>I(a[0]+b[0],a[1]+b[1]), sub=(a,b)=>add(a,neg(b));
const min=a=>a.reduce((x,y)=>x<y?x:y), max=a=>a.reduce((x,y)=>x>y?x:y);
const times=(a,n)=>n>=0n?I(a[0]*n,a[1]*n):neg(times(a,-n));
const int=n=>I(BigInt(n)*S), rat=(a,b)=>I(floor(a*S,b),ceil(a*S,b));
const mul=(a,b)=>{let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return I(floor(min(v),S),ceil(max(v),S));};
const div=(a,b)=>{if(b[0]<=0n)throw "bad interval divisor";let v=[[a[0]*S,b[0]],[a[0]*S,b[1]],[a[1]*S,b[0]],[a[1]*S,b[1]]];return I(min(v.map(([p,q])=>floor(p,q))),max(v.map(([p,q])=>ceil(p,q))));};
const sq=a=>a[0]>=0n?I(floor(a[0]*a[0],S),ceil(a[1]*a[1],S)):a[1]<=0n?sq(neg(a)):I(0n,ceil(max([a[0]*a[0],a[1]*a[1]]),S));
const isqrt=n=>{if(n<0n)throw "negative radicand";if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2)),y=(x+n/x)/2n;while(y<x){x=y;y=(x+n/x)/2n;}return x;};
const sqrt=a=>{if(a[0]<0n)throw "negative interval radicand";return I(isqrt(a[0]*S),isqrt(a[1]*S)+1n);};
const unitDomain=a=>{if(a[1]<S)throw "invalid cosh";return I(max([a[0],S]),a[1]);};
// log x = 2 sum t^(2k+1)/(2k+1), t=(x-1)/(x+1).
// Terms through power 191; positive tail <= 2 t^193/(193(1-t²)).
function logCore(x){
  if(x[0]<S||x[1]>3n*S)throw "log core domain";
  const t=div(sub(x,ONE),add(x,ONE)),q=sq(t);
  let p=t,z=Z;for(let k=0;k<96;k++){z=add(z,div(p,int(2*k+1)));p=mul(p,q);}
  const R=div(times(p,2n),times(sub(ONE,q),193n));
  return add(times(z,2n),I(0n,R[1]));
}
const LOG2=logCore(int(2));
function log(x){let k=0n;while(x[0]>=2n*S){x=div(x,int(2));k++;}return add(times(LOG2,k),logCore(x));}
function a2(x){x=unitDomain(x);return sq(log(add(x,sqrt(sub(sq(x),ONE)))));}
const dot=(x,y)=>x.reduce((s,a,i)=>add(s,(i?mul(a,y[i]):neg(mul(a,y[i])))),Z);
const raw=[[-7n,9n],[-11n,-6n],[-5n,-5n],[3n,-16n],[4n,4n],[-5n,4n]];
// Sphere in the Poincaré ball of Euclidean radius 2/5 from stereographic
// sphere parameters (p/10,q/10). Apply the exact Lorentz conversion.
const X=raw.map(([p,q])=>{let d=100n+p*p+q*q;return [rat(29n,21n),rat(400n*p,21n*d),rat(400n*q,21n*d),rat(20n*(100n-p*p-q*q),21n*d)];});
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
// Each reference line: local cyclic triangle inequality written
// U[e1]+U[e2]-U[e3] <= 1. Local labels are the 4 unused marks ascending.
const refs=[[0,2,4],[0,3,1],[2,5,1],[3,4,5],[1,5,2],[3,5,4],[2,4,0],[2,4,0],[1,3,0],[4,5,3],[0,3,1],[3,5,4],[0,3,1],[0,3,1],[0,3,1]];
let k=0,minGap=null,minRhoSq=null;const table=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  const ids=[0,1,2,3,4,5].filter(i=>i!==a&&i!==b);
  const C=neg(dot(X[a],X[b])),D=sub(sq(C),ONE);
  const P=ids.map(i=>{
    const p=neg(dot(X[a],X[i])),q=neg(dot(X[b],X[i]));
    return [div(sub(mul(C,q),p),D),div(sub(mul(C,p),q),D),p,q];
  });
  const N=(i,j)=>add(dot(X[ids[i]],X[ids[j]]),add(mul(P[i][0],P[j][2]),mul(P[i][1],P[j][3])));
  const rr=ids.map((_,i)=>{let v=N(i,i);if(v[0]<=0n)throw "off-axis not strict";minRhoSq=minRhoSq===null?v[0]:min([minRhoSq,v[0]]);return sqrt(v);});
  const U=edges.map(([i,j])=>{
    const g=neg(dot(X[ids[i]],X[ids[j]])),B=mul(rr[i],rr[j]),A=sub(add(g,N(i,j)),B);
    const f0=a2(A),f1=a2(add(A,times(B,2n))),fg=a2(g);
    return div(sub(f1,fg),sub(f1,f0));
  });
  const [e1,e2,e3]=refs[k++];
  for(let i=0;i<4;i++){
    const d1=edges[e1].includes(i),d2=edges[e2].includes(i),d3=edges[e3].includes(i);
    if((d1&&d2&&d3)||(d3&&!d1&&!d2)||((d1||d2)&&!d3&&!(d1&&d2)))throw "not a transitivity triangle";
  }
  const h=sub(sub(add(U[e1],U[e2]),U[e3]),ONE);
  if(h[0]<=12n*S/100n)throw "transitivity margin failed";
  minGap=minGap===null?h[0]:min([minGap,h[0]]);
  table.push([a,b,e1,e2,e3,h[0].toString(),h[1].toString()]);
}
console.log({test:"PASS",scale:S.toString(),minGap:minGap.toString(),minRhoSq:minRhoSq.toString(),table});