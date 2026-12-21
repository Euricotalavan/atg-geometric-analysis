// R135b: exact chord gap for five collinear stations plus one perpendicular probe.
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
const stations=[-2,-1,0,1,2], c0=cosh(I('.1'));
const H2=new Map(stations.map(t=>[t,sq(acosh(mul(c0,cosh(I(Math.abs(t))))))]));
let least=null;
for(const a of stations)for(const b of stations)for(const c of stations)if(a<b&&b<c){
 const z=div(I(b-a),I(c-a));
 const gap=sub(sub(add(mul(sub(one,z),H2.get(a)),mul(z,H2.get(c))),I((b-a)*(c-b))),H2.get(b));
 if(gap[0]<=q('.00223'))throw Error(`gap for ${a},${b},${c}`);
 least=least===null||gap[0]<least?gap[0]:least;
}
const eps=I('.000000005'), dis=sub(add(eps,sqrt(mul(I('11.25'),eps))),z);
const sqErr=mul(dis,add(I('4.2'),dis));
const perturb=add(mul(two,sqErr),mul(I('2.25'),eps));
if(perturb[1]>=q('.002069'))throw Error('error budget');
console.log({minChordGapLower:Number(least)/1e54,perturbUpper:Number(perturb[1])/1e54});
