// R143: four-page six-site non-sliver benchmark, with local seventh-point screen.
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
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=v=>sub(z,v), abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,-a>b?-a:b];
const A=I('.4'),w=I('.25'),c=div(sqrt(I(15)),I(4)),X=neg(div(A,c));
const D=t=>sqrt(add(add(sq(t),one),add(div(sq(A),I(15)),div(abs(sub(t,A)),two))));
const C1=cosh(one), F=t=>sub(mul(C1,cosh(abs(t))),cosh(D(t)));
const boxes=[['-3','-2.5'],['.30','.36'],['.50','.65'],['1','1.5']].map(([a,b])=>[q(a),q(b)]);
const out=p=>p.map(x=>Number(x)/1e54);
function bisect(b,s){
 const test0=F([b[0],b[0]]),test1=F([b[1],b[1]]);
 if((s===1?test0:neg(test0))[0]<=q('.0049')||(s===1?neg(test1):test1)[0]<=q('.0049'))
   throw Error('bracket endpoint sign or margin');
 for(let i=0;i<32;i++){
   const m=(b[0]+b[1])/2n,t=F([m,m]);
   if(t[0]>0n)b=s===1?[m,b[1]]:[b[0],m];
   else if(t[1]<0n)b=s===1?[b[0],m]:[m,b[1]];
   else throw Error('unresolved bisection sign');
 }
 return {bracket:b,originalSigns:[out(test0),out(test1)]};
}
const roots=boxes.map((b,i)=>bisect(b,i%2===0?1:-1));
for(const r of roots)pos(sub(mul(w,abs(sub(r.bracket,A))),I('.01')),'strictly away from spine');
for(let i=1;i<roots.length;i++)
 pos(sub(sub(roots[i].bracket,roots[i-1].bracket),I('.14')),'strict tower separation');
function slope(t,sgn){
 const S0=t[1]<0n?neg(sinh(abs(t))):sinh(t);
 const ax=sub(mul(c,sub(t,A)),X);
 return mul(C1,sub(mul(I(2*sgn),ax),div(mul(two,S0),sinhc(D(t)))));
}
const sl=[1,-1].map(s=>[slope(roots[0].bracket,s),slope(roots[3].bracket,s)]);
pos(sub(neg(sl[0][0]),I('1')), 'positive-orientation far left negative');
pos(sub(sl[0][1],I('.5')), 'positive-orientation far right positive');
pos(sub(sl[1][0],I(10)), 'negative-orientation far left positive');
pos(sub(neg(sl[1][1]),I(6)), 'negative-orientation far right negative');
console.log(JSON.stringify({roots:roots.map(r=>out(r.bracket)),originalSigns:roots.map(r=>r.originalSigns),outerDerivativeSigns:sl.map(v=>v.map(out))}));

const Ls=roots.map(r=>r.bracket),hs=Ls.map(t=>mul(w,abs(sub(t,A)))),k=div(c,w);
function signedDiv(x,y){if(y[1]<0n)return div(neg(x),neg(y));return div(x,y);}
function wireNo(branch){
 const [j,v]=branch===1?[2,3]:[1,0], x=branch===1?X:neg(X);
 const lamB=[hs[j][0],hs[v][1]];
 function calc([lam,r]){
  const b=div(sub(x,mul(k,lam)),add(one,lam)),a=div(mul(lam,add(x,k)),add(one,lam));
  const H=mul(r,div(a,sub(k,b))),Y0=add(a,mul(b,H)),Y=branch===1?Y0:neg(Y0);
  const aXY=sq(sub(Y,X)),RP=sqrt(add(aXY,sq(sub(H,one)))),RM=sqrt(add(aXY,sq(add(H,one))));
  const U0=div(add(cosh(RP),cosh(RM)),mul(two,C1));
  const Ui=Ls.slice(0,2).map((t,i)=>{
    const d=sqrt(add(sq(sub(mul(c,sub(t,A)),Y)),sq(add(hs[i],H))));
    const st=mul(t,sinhc(abs(t)));
    return signedDiv(sub(mul(U0,cosh(abs(t))),cosh(d)),st);
  });
  return sub(Ui[1],Ui[0]);
 }
 const stack=[[lamB,[0n,S]]];let n=0,r=0,max=-S;
 while(stack.length){
   if(++n>30000)throw Error('unresolved branch budget');
   const P=stack.pop(), f=calc(P);
   if(f[1]<q('-.001')){r++;if(f[1]>max)max=f[1];continue;}
   const widths=P.map(([a,b])=>b-a),j=widths[0]>widths[1]/3n?0:1;
   if(widths[j]<S/100000n)throw Error('unresolved '+branch+' '+P.map(out)+' '+out(f));
   const m=(P[j][0]+P[j][1])/2n,Q=P.slice(),R=P.slice();
   Q[j]=[P[j][0],m];R[j]=[m,P[j][1]];stack.push(Q,R);
 }
 console.log(JSON.stringify({branch,visited:n,rejected:r,upper:out([max,max])[0]}));
}
wireNo(1);wireNo(-1);
