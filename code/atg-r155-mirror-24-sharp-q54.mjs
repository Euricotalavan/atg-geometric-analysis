// R153: exact six with two mirror orbits and stations on different pages.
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
 if(x[0]<0n||x[1]>14n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>14n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=14n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(14))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}


const negv=v=>sub(z,v), tp=[I(1),I(2)];
function G(r,s){return sub(sub(sq(acosh(mul(cosh(r),cosh(s)))),sq(r)),sq(s))}
function calc(s){
 const S2=mul(two,s), g=tp.map(r=>[G(r,s),G(r,S2)]),A=g.map(([a,b])=>div(sub(b,a),mul(two,s))),
 B=g.map(([a],i)=>sub(a,mul(two,mul(A[i],s)))),
 Z=g.map((_,i)=>sub(add(B[i],sq(tp[i])),sq(A[i]))),w=sub(A[1],A[0]),c=sqrt(sub(one,sq(w))),
 F=sub(add(sqrt(Z[0]),sqrt(Z[1])),c), b=div(sub(B[0],B[1]),mul(two,w));
 return {A,B,Z,w,c,F,b,ts:[sub(b,s),sub(b,S2)]};
}
const x=q('2.74340'),y=q('2.74342'),a=calc([x,x]),b=calc([y,y]),X=calc([x,y]);
pos(sub(a.F,I('.000001')),'altitude sum positive at lower endpoint');
pos(sub(negv(b.F),I('.000001')),'altitude sum negative at upper endpoint');
pos(sub(X.w,I('.888')),'w> .888');
pos(sub(I('.890'),X.w),'w < .890');
pos(sub(I('.433'),X.A[0]),'a1<.433');
pos(sub(I('1.321'),X.A[1]),'a2<1.321');
pos(negv(X.ts[0]),'first station strictly negative');
// Slope/2 = ln cosh r + a_r - 2w r.
// ln cosh 1<.44 and ln cosh 2<1.33, verified by interval cosh and elementary exp series.
function ex(u){
 let p=one,a=one;
 for(let i=1;i<=22;i++){p=div(mul(p,u),I(i));a=add(a,p);}
 return a; // lower endpoint only, positive terms
}
pos(sub(ex(I('.44')),cosh(I(1))),'ln cosh 1 <.44');
pos(sub(ex(I('1.33')),cosh(I(2))),'ln cosh 2 <1.33');
pos(sub(mul(two,X.w),add(I('.44'),X.A[0])),'positive page radial slope negative r1');
pos(sub(mul(I(4),X.w),add(I('1.33'),X.A[1])),'positive page radial slope negative r2');
console.log(JSON.stringify({bracket:out([x,y]),F:[out(a.F),out(b.F)],w:out(X.w),a:X.A.map(out),stations:X.ts.map(out)}));
