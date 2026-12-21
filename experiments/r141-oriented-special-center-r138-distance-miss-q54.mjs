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

const sinH=x=>mul(x,sinhc(x));
const cosH=x=>add(one,mul(two,sq(sinH(div(x,two)))));
const SUM=x=>x.reduce((a,b)=>add(a,b),z);
const fmt=v=>Number(v)/1e54;
const n=512n,L=S/4n;
let mins=[10n*S,10n*S,10n*S],maxs=[-10n*S,-10n*S,-10n*S];
for(let k=0n;k<n;k++) {
 const t=[S+lo(k*L,n),S+hi((k+1n)*L,n)],qT=target(t);
 const d0=mul(two,t),d1=mul(three,t),d2=mul(I(4),t);
 const ds=[[z,d0,d2],[d0,z,d1],[d2,d1,z]];
 const C=ds.map(row=>row.map(cosH)),D=ds.map(row=>row.map(sinhc));
 const A=[qT.H[1],qT.H[2],qT.H[0]],x=[z,qT.gx[0],add(qT.gx[0],qT.gx[1])];
 const gamma=A.map((_,i)=>sqrt(div(mul(D[i][(i+1)%3],D[i][(i+2)%3]),D[(i+1)%3][(i+2)%3])));
 const inv=A.map(a=>div(one,a)),H=div(one,SUM(inv)),w=inv.map(a=>mul(a,H));
 const X=SUM(x.map((x,i)=>mul(x,w[i]))),lam=w.map((v,i)=>div(v,gamma[i]));
 const T=C.map(row=>SUM(row.map((v,j)=>mul(v,lam[j]))));
 const N=sqrt(SUM(T.map((v,i)=>mul(v,lam[i]))));
 const dif=x.map((x,i)=>sub(cosH(sqrt(add(sq(sub(x,X)),sq(add(A[i],H))))),div(T[i],N)));
 for(let i=0;i<3;i++){
  pos(sub(dif[i],I(".30")),'book cosh strictly greater');
  if(dif[i][0]<mins[i])mins[i]=dif[i][0]; if(dif[i][1]>maxs[i])maxs[i]=dif[i][1];
 }
}
console.log(JSON.stringify({cells:Number(n),mins:mins.map(fmt),maxs:maxs.map(fmt)}));