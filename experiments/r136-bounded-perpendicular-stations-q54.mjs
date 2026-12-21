// R136: bounded perpendicular-station obstruction, with R134 positive control.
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
const c1=cosh(one),c2=cosh(two),D0=I('.1');
function station(d){const c=cosh(d),w1=sub(sq(acosh(mul(c,c1))),one),w2=sub(sq(acosh(mul(c,c2))),I(4));
 const h=div(sub(w2,w1),two),a=sub(w1,mul(two,h)),rad=sub(a,sq(h));return{h,rad}}
const ref=station(D0);
if(ref.h[0]<=q('.0038')||ref.rad[0]<=q('.0054'))throw Error('fixed real arms');
function residual(d){const v=station(d);return sub(add(sq(add(sqrt(ref.rad),sqrt(v.rad))),sq(sub(ref.h,v.h))),sq(sub(d,D0)))}
const left=residual(I('.5')),right=residual(I(1));
if(left[0]<=q('.04')||right[1]>=q('-.09'))throw Error('IVT ends');
let hmin=S,rmin=S;const cells=64n;
for(let i=0n;i<cells;i++){const d=[S/2n+i*S/(2n*cells),S/2n+(i+1n)*S/(2n*cells)],{h,rad}=station(d);
 hmin=h[0]<hmin?h[0]:hmin;rmin=rad[0]<rmin?rad[0]:rmin}
if(hmin<=q('.08')||rmin<=q('.11'))throw Error('continuity/positivity interval');
const out=x=>x.map(s=>Number(s)/1e54);
console.log(JSON.stringify({cells:Number(cells),leftSquaredResidual:out(left),rightSquaredResidual:out(right),fixedHeight:out(ref.h),
fixedXSquare:out(ref.rad),certifiedHeightLower:Number(hmin)/1e54,certifiedXSquareLower:Number(rmin)/1e54}));


// R136: delta=d^2-2W_1(d)+W_2(d), with fixed tower heights 1,2.
// The reduction W_j''-2=2*(C_j²-1)/(U²-1)*(H cothH-1)
// avoids the cancellation between W_j'' and 2 at all interval endpoints.
// f(H)=H coth(H)-1 is increasing on H>0.
const normAux=(u)=>{
 const v=[u,u],H=acosh(v);
 return sub(div(mul(H,v),sqrt(sub(sq(v),one))),one);
};
const comp=(coshd,C)=>{
 const U=mul(coshd,C), rat=div(sub(sq(C),one),sub(sq(U),one));
 const fun=[normAux(U[0])[0],normAux(U[1])[1]];
 return mul(rat,fun);
};
const N=128n; let derLo=10n*S;
for(let i=0n;i<N;i++){
 const ch=cosh([i*S/N,(i+1n)*S/N]),
  dd=mul(two,sub(comp(ch,c2),mul(two,comp(ch,c1))));
 if(dd[0]<derLo)derLo=dd[0];
}
if(derLo<=q('.3860461'))throw Error('curvature enclosure '+Number(derLo)/1e54);
console.log(JSON.stringify({stationParameterInterval:"[-1,1]",coverCells:Number(N),radialDefectSecondDerivativeLower:Number(derLo)/1e54}));

