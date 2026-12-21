// R143: R90's seven positive marks exclude an arbitrary Hilbert/real-tree l2 product, robustly.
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


function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const xx=sq(x);let p=one,y=one;
 for(let k=1;k<=28;k++){p=div(mul(p,xx),I((2*k-1)*2*k));y=add(y,p);}
 const next=div(mul(p,xx),I(57*58));
 return [y[0],y[1]+2n*next[1]];
}
const centers=[
 ['1.51337400659650','2.44442894986105','3.43521903174797'],
 ['2.44442894986105','3.34190244818928','4.32730412601170'],
 ['3.43521903174797','4.32730412601170','5.31177985415487']
];
const X=[1,2,3],Y=[1,2,3],c=[1,-2,1],e=q('.000000000001');
let stencil=z,C=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const m=q(centers[i][j]),a=m-e,b=m+e,D=mul(cosh(I(X[i])),cosh(I(Y[j])));
 if(cosh([a,a])[1]>=D[0]||cosh([b,b])[0]<=D[1])throw Error('acosh comparison');
 stencil=add(stencil,mul(I(c[i]*c[j]),sq([a,b])));
}
if(stencil[1]>=q('-.0231619716'))throw Error('mixed second-difference negative margin');
const eps=I('.0000000001'),Q=I('.00005'),eta=I('.00011');
if(mul(I('16.25'),eps)[1]>=sq(Q)[0])throw Error('chord displacement upper');
if(add(eps,mul(two,Q))[1]>=eta[0])throw Error('pair distance displacement upper');
const err=mul(I(16),mul(add(I(12),eta),eta));
if(add(err,stencil)[1]>=0n)throw Error('uniform error test');
const fm=x=>Number(x)/1e54;
console.log(JSON.stringify({X,Y,stencil:stencil.map(fm),stencilErrorAtOneTenBillionth:err.map(fm)}));
