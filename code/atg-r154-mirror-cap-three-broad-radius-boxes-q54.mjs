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


function ex(x){return x[0]>=0n?xa(x):x[1]<=0n?div(one,xa(negv(x))):[div(one,xa(Qp(-x[0])))[0],xa(Qp(x[1]))[1]];}
function glogP(t){
 const b=q(Math.log(Number(t)/1e54).toFixed(12)), p=10n**42n;
 if(!(ex(Qp(b-3n*p))[1]<t&&ex(Qp(b+3n*p))[0]>t))throw Error('log candidate rejected');
 return [b-3n*p,b+3n*p];
}
const lg2=x=>[glogP(x[0])[0],glogP(x[1])[1]], L=lg2(two);
function at(r,p,eta,s){
 const cs=cosh(s),f=lg2(cs),h=div(one,sq(cs)),
  g=div(mul(I(4),mul(p,h)),sq(add(one,p)));
 if(g[1]>=S)return;
 const xi=lg2(div(add(one,sqrt(sub(one,g))),two)),ep=add(eta,xi),
  psi=lg2(add(one,ex(negv(mul(two,s))))),F=add(add(f,s),negv(L)),
  P=mul(psi,F),chi=add(add(mul(two,mul(add(r,f),xi)),mul(two,mul(psi,eta))),mul(add(ep,eta),xi));
 return {f,psi,F,P,chi,xi,ep};
}
function oneBox(r,R){
 const D=sub(R,r),p=ex(negv(mul(two,r))),P=ex(negv(mul(two,R))),
 eta=lg2(add(one,p)),Eta=lg2(add(one,P)),ls=add(sub(r,L),eta),LS=add(sub(R,L),Eta),
 M=mul(two,sub(LS,ls));
 if(M[0]<=0n)throw Error('positive cap min derivative');
 const num=x=>Number(x)/1e54,c=(r[0]+r[1])/2n,C=(R[0]+R[1])/2n,x=num(c),X=num(C);
 const g=(t,s)=>Math.acosh(Math.cosh(t)*Math.cosh(s))**2-t*t-s*s,
  lr=Math.log(Math.cosh(x)),lR=Math.log(Math.cosh(X)),
  Af=s=>g(X,s)-g(x,s)+2*(lR-lr)*s+lR*lR-X*X-lr*lr+x*x;
 let b=0,e=1;for(let n=0;n<35;n++){const m=(b+e)/2;if(Af(m)>0)e=m;else b=m;}
 const q0=q(((b+e)/2).toFixed(12)),s0=Qp(q0),
  a=at(r,p,eta,s0),A=at(R,P,Eta,s0);
 if(!a||!A)return;
 const dEp=sub(A.ep,a.ep),dEta=sub(Eta,eta);
 const val=add(add(mul(two,mul(D,a.F)),mul(two,add(sub(mul(R,A.ep),mul(r,a.ep)),sub(mul(R,Eta),mul(r,eta))))),
   add(mul(dEp,add(mul(two,a.f),add(A.ep,a.ep))),mul(dEta,add(mul(two,sub(s0,L)),add(Eta,eta)))));
 const err=div([0n,Iabs(val)],M)[1], z0=[q0>err?q0-err:0n,q0+err<S?q0+err:S];
 const x0=at(r,p,eta,z0),x1=at(R,P,Eta,z0);
 if(!x0||!x1)return;
 return add(mul(D,x0.P),sub(mul(R,x0.chi),mul(r,x1.chi)));
}
function run(a,b,c,d){
 const Q=[[[q(a),q(b)],[q(c),q(d)]]];let n=0,min=S;
 while(Q.length){
  const [r,R]=Q.pop(),v=oneBox(r,R);n++;
  if(v&&v[1]<0n){if(-v[1]<min)min=-v[1];continue;}
  const u=r[1]-r[0],w=R[1]-R[0];
  if(u+w<q('.0000002')||n>150000)throw Error('radius box unresolved '+[out(r),out(R),v&&out(v),n]);
  if(u>w){const g=(r[0]+r[1])/2n;Q.push([[r[0],g],R],[[g,r[1]],R]);}
  else {const g=(R[0]+R[1])/2n;Q.push([r,[R[0],g]],[r,[g,R[1]]]);}
 }
 console.log(JSON.stringify({box:[a,b,c,d],n,margin:out(Qp(min))}));
}
run('.7','1.4','1.9','2.8');
run(1,2,'2.5','3.25');
run('1.4','2.4','2.9','3.9');
