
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
 if(b>12n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=78;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(79));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}
const p=(x,h)=>[I(x),I(h)],p1=p(-1,2),p3=p(1,'.2'),X2=I(-1);
function dist([x,h],[y,k]){const delta=sub(x,y),dn=sqrt(add(sq(delta),sq(add(h,k))));return sqrt(mul(mul(T,exp(add(x,y))),sub(cosh(dn),cosh(delta))));}
const len=dist(p1,p3);
const R2=h=>sub(add(dist(p1,[X2,h]),dist([X2,h],p3)),len);
const H2=[f('1.08729614729536'),f('1.08729614729540')],p2=[X2,H2],a2=dist(p1,p2);
const out=x=>x.map(a=>Number(a)/1e54);
const lo=(x,b,tag)=>{if(x[0]<=f(b))throw Error(tag+': '+out(x));};
const hi=(x,b,tag)=>lo(neg(x),String(b).startsWith('-')?String(b).slice(1):'-'+b,tag);
hi(R2([H2[0],H2[0]]),'-.00000000000001','h2 lower');
lo(R2([H2[1],H2[1]]),'.00000000000001','h2 upper');
const R4=(x,h)=>sub(add(dist(p1,[x,h]),dist([x,h],p3)),len);
const res=(x,h)=>add(sub(dist([x,h],p2),a2),dist(p1,[x,h]));
const endpoints=[
 ['-4.9','2.55301229870384','2.55301229870392'],
 ['-4.8','2.52426873127841','2.52426873127850']
];
const output=[];
for(let i=0;i<2;i++){
 const [x,l,h]=endpoints[i],X=I(x),G=[f(l),f(h)];
 hi(R4(X,I(l)),'-.00000000000001','h4 lower');
 lo(R4(X,I(h)),'.00000000000001','h4 upper');
 const R=res(X,G);
 if(i===0)hi(R,'-.0037302','endpoint negative');else lo(R,'.0070196','endpoint positive');
 output.push(out(R));
}
let minReach=10n*S, minOrder=10n*S;
for(let j=0;j<100;j++){
 const a=f('-4.9')+BigInt(j)*(S/1000n),X=[a,a+S/1000n];
 const H=[f('2.49'),f('2.59')];
 hi(R4(X,[H[0],H[0]]),'-.02','wide h4 lower');
 lo(R4(X,[H[1],H[1]]),'.02','wide h4 upper');
 const a4=dist(p1,[X,H]),gap=sub(a2,a4);
 lo(a4,'.9','positive horizontal first arm');
 lo(gap,'.5','strictly before middle horizontal mark');
 if(gap[0]<minOrder)minOrder=gap[0];
 if(a4[0]<minReach)minReach=a4[0];
}
console.log(JSON.stringify({endpoints:output,reach:out([minReach,minReach]),middleGap:out([minOrder,minOrder]),cells:100}));
