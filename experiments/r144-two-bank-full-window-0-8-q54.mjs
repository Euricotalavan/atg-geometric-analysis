// R144: exact normalized optical curvature and monotonicity over the whole t∈[0,8] window.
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


const neg=([a,b])=>[-b,-a], abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,-a>b?-a:b];
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const sc=(a,k)=>a.map(v=>mul(v,k)), plus=(a,b)=>a.map((v,i)=>add(v,b[i])),
  minus=(a,b)=>a.map((v,i)=>sub(v,b[i])), dot=(a,b)=>a.map((v,i)=>mul(v,b[i])).reduce(add,z);
const norm=a=>sqrt(a.map(sq).reduce(add,z)), unit=a=>{const r=norm(a);return a.map(v=>div(v,r));};
const fmt=a=>Number(a)/1e54;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=52;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(105*106))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(106*107))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=62;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(127));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
}
const LN2=logNear(two);
function logAt(x){
 if(x<S)throw Error('non-positive log branch');
 let X=[x,x],k=0;
 while(X[1]>2n*S){X=div(X,two);k++;}
 return add(logNear(X),mul(I(k),LN2));
}
const Log=x=>[logAt(x[0])[0],logAt(x[1])[1]];
const acosh=x=>Log(add(x,sqrt(sub(sq(x),one))));
const a=I(1), b=I(2), ca=Log(ch(a)), cb=Log(ch(b)), FA=[neg(ca),z], FB=[neg(cb),z];
const chA=ch(a),shA=sh(a),chB=ch(b),shB=sh(b);

const wc=t=>{const [c,s]=coshsinh(t);return div(one,add(c,s));};
const ta=div(shA,chA),tb=div(shB,chB), ia2=div(one,sq(chA)),ib2=div(one,sq(chB));
function logc(x){
 // 2/(2+x) * (atanh(v)/v), v=x/(2+x).
 if(x[0]<0n||x[1]>S)throw Error('logc range '+x.map(fmt));
 const d=add(two,x),v=div(x,d),q=sq(v);let p=one,y=one;
 for(let i=1;i<=45;i++){p=mul(p,q);y=add(y,div(p,I(2*i+1)));}
 const tail=div(mul(p,q),I(93));y=[y[0],y[1]+2n*tail[1]];
 return mul(div(two,d),y);
}
const AProfile=(t,u,c,k,i2)=>{
 const a=add(t,c),B=sub(one,u),k2=sq(k),s=pos(sqrt(add(sq(B),mul(I(4),mul(u,k2)))),'cosh law scale');
 const e0=div(mul(two,k2),add(B,s)), f=mul(u,e0),E=add(one,f),X=div(mul(u,i2),E);
 const dP=mul(e0,logc(f)),H=add(a,mul(u,dP));
 const Cos=div(B,s),Q=div(mul(two,k),sub(E,X)),Vp=div(sq(Q),add(one,Cos));
 const g=add(dP,mul(a,Vp)),R=div(mul(dP,add(mul(two,a),mul(u,dP))),mul(two,g));
 const m=div(sub(mul(H,Vp),dP),mul(H,Q));
 const hv=div(add(E,X),sub(E,X));
 const Xp=div(mul(mul(sq(Q),H),sub(one,mul(R,hv))),g);
 const gam=div(mul(div(g,H),sub(add(E,X),div(sub(E,X),H))),mul(mul(two,k),add(one,mul(u,sq(m)))));
 return {a,H,Cos,Q,Vp,R,m,Xp,gam,s,dP};
};
const intervals=(a,b)=>[a[0]>b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1]];
function coords(T,delta,u,G){
 const nu=wc(delta),H=AProfile(add(T,delta),mul(u,sq(nu)),ca,ta,ia2),Y=mul(nu,mul(H.R,H.Q));
 return {nu,H,Y,G};
}
const vCache=new Map();
function endpoint(t){
 const k=String(t);if(vCache.has(k))return vCache.get(k);
 let l=0n,r=S;if(t===0n)return z;
 const T=[t,t],u=sq(wc(T)),G=AProfile(T,u,cb,tb,ib2);
 const F=d=>{const a=coords(T,d,u,G);return sub(mul(a.Y,G.Cos),mul(sub(mul(a.H.R,a.H.Cos),d),G.Q));};
 pos(neg(F(z)),'root left');pos(F(one),'root right');
 for(let n=0;n<59;n++){
  const p=(l+r)/2n,h=F([p,p]);
  if(h[0]>0n)r=p;else if(h[1]<0n)l=p;else throw Error('endpoint sign uncertain');
 }
 const B=[t+l,t+r];vCache.set(k,B);return B;
}
function signs(T){
 // v(t) monotone. Five independent sign tests just encode analytic identities.
 const v0=endpoint(T[0]),v1=endpoint(T[1]),delta=intervals(sub([v0[0],v1[1]],T),[0n,S]),u=sq(wc(T)),G=AProfile(T,u,cb,tb,ib2),{nu,H,Y}=coords(T,delta,u,G);
 const ell=div(Y,G.Q),beta=neg(div(mul(G.Q,add(one,u)),G.s)),m=mul(nu,H.m);
 const qV=div(add(G.Q,mul(ell,beta)),sub(G.Q,mul(m,G.Cos)));
 const omega=add(beta,mul(two,mul(nu,mul(H.gam,div(qV,H.Xp)))));
 const J=add(one,mul(u,sq(m)));
 const Ex=div(neg(add(mul(sub(one,mul(u,sq(m))),G.Cos),mul(two,mul(u,mul(m,G.Q))))),J);
 const Ey=div(sub(mul(two,mul(m,G.Cos)),mul(sub(one,mul(u,sq(m))),G.Q)),J);
 const ex=div(sq(Ey),sub(one,Ex));
 const D=sub(G.H,ell),dx=sub(G.a,mul(ell,G.Cos)),aa=sub(G.dP,mul(ell,G.Vp));
 const L=add(aa,add(mul(dx,ex),mul(Y,Ey)));
 const rho=div(sub(mul(aa,add(D,dx)),sq(Y)),mul(two,L));
 const M=neg(mul(qV,add(Ey,mul(m,Ex))));
 return [neg(add(Y,mul(D,Ey))),add(M,mul(rho,omega)),neg(add(M,mul(D,omega))),rho,sub(D,rho),qV,L];
}
const R=8n*S,stack=[[0n,R]], mins=Array(7).fill(100n*S);let total=0,nleaf=0;
while(stack.length){
 if(++total>8000)throw Error('subdivision budget');
 const T=stack.pop();
 let s;try{s=signs(T);}catch(err){s=null;}
 if(s&&s.every(v=>v[0]>0n)){
  nleaf++;for(let i=0;i<7;i++)mins[i]=min(mins[i],s[i][0]);continue;
 }
 const m=(T[0]+T[1])/2n;
 if(T[1]-T[0]<S/1000000n)throw Error('unresolved cell '+T.map(fmt)+' signs='+s?.map(a=>a.map(fmt)));
 stack.push([T[0],m],[m,T[1]]);
}
console.log(JSON.stringify({end:fmt(R),total,nleaf,mins:mins.map(fmt),numberEndPoints:vCache.size}));
