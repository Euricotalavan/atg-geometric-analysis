
const S=10n**54n;
function f(s){s=String(s);if(s.startsWith('-'))return-f(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=x=>[f(x),f(x)],Z=I(0),O=I(1),T=I(2);
const D=(a,b)=>(a-(a<0n?b-1n:0n))/b, U=(a,b)=>-D(-a,b);
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a],sub=(a,b)=>add(a,neg(b));
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return [D(p[0],S),U(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('positive divisor');return[D(a*S,a<0n?c:d),U(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return mul([a,b],[a,b]);if(b<=0n)return mul([-b,-a],[-b,-a]);return[0n,U(a*a>b*b?a*a:b*b,S)];}
function isqrt(n){if(n<0n)throw Error('square root');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const sqrt=([a,b])=>[isqrt(a*S),isqrt(b*S)+1n];
const atoi=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,(-a>b?-a:b)];
function exp([a,b]){
 if(b<0n)return div(O,exp([-b,-a]));
 if(a<0n)return [exp([a,a])[0],exp([b,b])[1]];
 if(b>30n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=180;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(181));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}


const seed=["-2.3591122570105885","0.8344919023317423","-7.8055491514281377","2.5525722404529803","-14.1045901514581740","4.0732173409915724","0.6888366135750501","1.0006423376722493","0.5681526133174873","0.5665141501701987","-0.6589463859625242","3.0550635655337590","0.5681277201988052","-8.9205283570496370"];
const S0=x=>[x,x],mid=([a,b])=>S0((a+b)/2n),out=x=>x.map(a=>Number(a)/1e54);
const amax=([a,b])=>a<0n&&-a>b?-a:b;
const mr=A=>A.reduce((acc,r)=>{const s=r.reduce((v,x)=>v+amax(x),0n);return s>acc?s:acc},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((acc,x,i)=>add(acc,mul(x,B[i][j])),Z)));
const sinh=x=>div(sub(exp(x),exp(neg(x))),T);
const sites=[[I(-1),I('1.7'),Z,I(-1)],null,[null,I('.25'),null,null],null,null,null],
 page=[0,1,2,3,2,3], idx=[[null,null,null,null],[0,1,6,0],[10,null,7,10],[2,3,8,2],[4,5,9,4],[2,11,12,13]];
function model(X){
 const Y=idx.map((r,i)=>r.map((j,k)=>j===null?sites[i][k]:i===5&&k===0?sub(X[j],O):X[j]));
 const C=[],J=[];let miss=null;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const [x,h,v,a]=Y[i],[y,k,w,b]=Y[j],same=page[i]===page[j],u=sub(x,y), ell=sub(a,b),
    s=same?sub(h,k):add(h,k),d=sqrt(add(sq(u),sq(s))),delta=sub(v,w),
    Ez=exp(neg(add(a,b))),B=div(mul(Ez,sq(delta)),T),phi=div(sinh(d),d),
    dx=mul(phi,u), dh=mul(phi,s),dv=mul(Ez,delta), dy=sinh(ell),
    r=sub(sub(cosh(d),cosh(ell)),B);
  if(i===4&&j===5){miss=r;continue;}
  C.push([r]);
  const row=Array(14).fill(Z),di=[dx,dh,neg(dv),sub(B,dy)],dj=[neg(dx),same?neg(dh):dh,dv,add(B,dy)];
  for(let z=0;z<4;z++){
   if(idx[i][z]!==null)row[idx[i][z]]=add(row[idx[i][z]],di[z]);
   if(idx[j][z]!==null)row[idx[j][z]]=add(row[idx[j][z]],dj[z]);
  }
  J.push(row);
 }
 return {C,J,Y,miss};
}
function inverse(A){
 const n=A.length,B=A.map((r,i)=>[...r.map(x=>out(mid(x))[0]),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<n;j++){
  let k=j;for(let z=j+1;z<n;z++)if(Math.abs(B[z][j])>Math.abs(B[k][j]))k=z;
  [B[k],B[j]]=[B[j],B[k]];
  const p=B[j][j];if(Math.abs(p)<1e-10)throw Error('numeric pivot');
  B[j]=B[j].map(x=>x/p);
  for(let i=0;i<n;i++)if(i!==j){let v=B[i][j];B[i]=B[i].map((x,k)=>x-v*B[j][k]);}
 }
 return B.map(r=>r.slice(n).map(x=>I(x.toFixed(15))));
}
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
let P=seed.map(I);const M=inverse(model(P).J);
for(let j=0;j<5;j++){const step=mm(M,model(P).C);P=P.map((x,i)=>mid(sub(x,step[i][0])));}
const rad=f('.000000000000000000000001'),B=P.map(([a])=>[a-rad,a+rad]),K=model(B),
 error=mr(mm(M,K.J).map((r,i)=>r.map((x,j)=>sub(I(i===j?1:0),x)))),
 shift=mr(mm(M,model(P).C));
if(error>=f('.00002195')||shift>=3820n*10n**5n||shift>=rad/4n)throw Error('contraction '+out([error,shift]));
for(let i=0;i<6;i++)if(K.Y[i][1][0]<f('.24'))throw Error('page height');
const idxH=[0,4,5,3,1,2];
for(let i=1;i<idxH.length;i++)if(sub(K.Y[idxH[i]][2],K.Y[idxH[i-1]][2])[0]<f('.000024'))throw Error('strict horizontal order');
const G=sub(K.Y[5][3],K.Y[5][0]),ap=sub(K.Y[5][0],K.Y[3][0]);
if(G[1]>f('-.11497')||ap[1]>f('-.99999')||K.miss[1]>f('-9496'))throw Error('strict omitted wire or nonlocal sign '+JSON.stringify([out(G),out(ap),out(K.miss)]));
console.log(JSON.stringify({intervalRadius:dc(rad),center:P.map(x=>dc(x[0])),error:out(S0(error)),shift:out(S0(shift)),sites:K.Y.map(row=>row.map(out)),missingFifth:out(K.miss),spineLimit:out(G),longitudinalNonlocality:out(ap)}));
