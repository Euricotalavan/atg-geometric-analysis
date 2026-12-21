// R154j: directed checks for the small/intermediate-radius asymmetric limit.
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
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}


const tiny=q('.000000000001'), Qp=a=>[a,a],
 abs=x=>x<0n?-x:x, Iabs=([a,b])=>abs(a)>abs(b)?abs(a):abs(b),
 negv=a=>sub(z,a), sm=([a,b])=>Qp((a+b)/2n);
function ab(qval){
 const x=q(Math.acosh(Number(qval)/1e54).toFixed(12)),u=10n**42n,lo=Qp(x>3n*u?x-3n*u:0n),hi=Qp(x+3n*u);
 if(!(cosh(lo)[1]<qval&&cosh(hi)[0]>qval))throw Error('acosh fast proposal rejected');
 return [lo[0],hi[0]];
}
function ach([a,b]){return [ab(a)[0],ab(b)[1]]}
function xa(x){
 if(x[0]<0n||x[1]>50n*S)throw Error('exp');
 const h=div(x,I(128));
 let p=one,v=one;
 for(let j=1;j<=19;j++){p=div(mul(p,h),I(j));v=add(v,p);}
 const tail=div(mul(p,h),I(20));v=[v[0],v[1]+2n*tail[1]];
 for(let j=0;j<7;j++)v=sq(v);
 return v;
}
function lg(y){
 const h=q(Math.log(out(y)[0]).toFixed(12)),eps=10n**42n, a=h-3n*eps,b=h+3n*eps;
 if(xa(Qp(a))[1]>=y[0]||xa(Qp(b))[0]<=y[1])throw Error('log proposal rejected');
 return [a,b];
}

function lgPoint(x){
 const h=q(Math.log(Number(x)/1e54).toFixed(12)),e=10n**42n;
 if(!(xa(Qp(h-3n*e))[1]<x&&xa(Qp(h+3n*e))[0]>x))throw Error('ln proposal');
 return [h-3n*e,h+3n*e];
}
function lnI([a,b]){return [lgPoint(a)[0],lgPoint(b)[1]];}


const rr=[q('.5'),q(1)], ss=[0n,q('.56')],
 exneg=x=>div(one,xa(x)), thr=q('-.01');
let todo=[[rr,ss]],n=0,c=0,up=-S;
while(todo.length){
 const [r,s]=todo.pop(),psi=lnI(add(one,exneg(mul(two,s)))),l=lnI(cosh(r)),d=ach(mul(cosh(r),cosh(s))),
  j=sub(sub(sq(d),sq(add(s,l))),mul(mul(two,r),psi));
 n++;
 if(j[1]<thr){c++;if(j[1]>up)up=j[1];continue;}
 const a=r[1]-r[0],b=s[1]-s[0];
 if(a+b<q('.000001')||n>20000)throw Error('middle radius sign unresolved');
 if(a>b){const m=(r[0]+r[1])/2n;todo.push([[r[0],m],s],[[m,r[1]],s]);}
 else {const m=(s[0]+s[1])/2n;todo.push([r,[s[0],m]],[r,[m,s[1]]]);}
}
const A=lgPoint(div(I(4),I(3))[0]),twocosh=mul(I(2),sub(cosh(I('.5')),one));
pos(sub(mul(two,A),mul(I('2.2'),twocosh)),'small radius ratio comparison');
pos(sub(I('1.1'),lnI(I(3))),'mu coth mu = ln 3 below 1.1');
console.log(JSON.stringify({middleCells:n,leaves:c,upper:out(Qp(up)),smallMargin:out(sub(mul(two,A),mul(I('2.2'),twocosh)))}));
