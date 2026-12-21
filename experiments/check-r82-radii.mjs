// R82: exact outward BigInt intervals. Run: node experiments/check-r82-radii.mjs
const S=10n**30n;
const I=(a,b=a)=>[a,b];
const dp=s=>{s=String(s);const sign=s.startsWith("-")?-1n:1n;if(sign<0n)s=s.slice(1);const [n,f=""]=s.split(".");return sign*(BigInt(n||"0")*S+BigInt((f+"0".repeat(30)).slice(0,30)));};
const R=(a,b=a)=>I(dp(a),dp(b)), plus=([a,b],[c,d])=>I(a+c,b+d), sub=([a,b],[c,d])=>I(a-d,b-c);
const mul=([a,b],[c,d])=>{if(a<0n||c<0n)throw Error("mul needs nonnegative bounds");return I(a*c/S,(b*d+S-1n)/S);};
const div=([a,b],[c,d])=>{if(a<0n||c<=0n)throw Error("div needs positive denominator and nonnegative numerator");return I(a*S/d,(b*S+c-1n)/c);};
const assert=(ok,label)=>{if(!ok)throw Error(label);};
const gt=(x,y)=>x[0]>y[1], inside=(x,a,b)=>gt(x,R(a))&&gt(R(b),x);
function cosh(y){assert(y[0]>=0n&&y[1]<=7n*S,"cosh domain");const yy=mul(y,y); let u=R(1), v=u;
 for(let k=2;k<=60;k+=2){u=div(mul(u,yy),R(k*(k-1)));v=plus(v,u);}
 const next=div(mul(u,yy),R(62*61));return I(v[0],v[1]+2n*next[1]);
}
function invert(x,fn,max=7){let lo=0n,hi=BigInt(max)*S;
 assert(x[0]>=fn(I(0n))[0]&&fn(I(hi))[0]>x[1],"inverse bracket");
 for(let i=0;i<80;i++){const m=(lo+hi)/2n;if(fn(I(m))[1]<x[0])lo=m;else hi=m;}
 const a=lo;lo=0n;hi=BigInt(max)*S;
 for(let i=0;i<80;i++){const m=(lo+hi)/2n;if(fn(I(m))[0]>x[1])hi=m;else lo=m;}
 return I(a,hi);
}
const B=(a,b)=>invert(mul(cosh(a),cosh(b)),cosh);
function cap(a,T){const L=B(a,a),J=B(a,T),H=B(T,T),l=div(L,a), c=sub(div(mul(l,l),R(2)),R(1)), E=sub(J,T);
 const t=div(sub(mul(a,a),mul(E,E)),mul(R(2),sub(E,mul(c,a))));
 const Q=u=>div(sub(H,mul(u,l)),mul(R(2),sub(T,u)));
 const q=Q(t),g=div(mul(l,plus(t,a)),mul(R(2),plus(t,E)));
 return {L,J,H,l,c,E,t,q,g,Q};
}
for(const [k,lo,hi,margin] of [[2,"1.34027","1.34112",".00187"],[3,"1.39678","1.39768",".00652"]]){
 const a=R(".99999","1.00001"),T=R(k===2?"1.99999":"2.99999",k===2?"2.00001":"3.00001"),{l,t,q,g}=cap(a,T);
 assert(inside(t,lo,hi)&&gt(t,a)&&gt(T,t)&&gt(R(1),q)&&gt(q,div(l,R(2)))&&gt(sub(q,g),R(margin)),"box "+k);
}
{
 const a=R(1),T=R("1.5"),{L,J,H,l,t,q,g,Q}=cap(a,T),d=sub(T,a);
 assert(inside(sub(q,g),"-.000403446","-.000403444")&&gt(R(1),q)&&gt(t,a)&&gt(T,t),"negative clamp");
 assert(gt(T,t)&&gt(Q(a),div(l,R(2)))&&gt(H,mul(T,l)),"axial clamp");
 assert(gt(plus(mul(d,d),mul(L,H)),mul(J,J)),"mixed IVT positive end"); 
}

function log(x) {
 const z=div(sub(x,R(1)),plus(x,R(1))), z2=mul(z,z); assert(gt(R(".5"),z),"log domain");
 let p=z,w=R(0);
 for(let k=1;k<=39;k+=2){w=plus(w,div(p,R(k)));p=mul(p,z2);}
 return I(2n*w[0],2n*w[1]+4n*div(p,R(41))[1]);
}
{
 const l=B(R(1),R(1)),c=sub(div(mul(l,l),R(2)),R(1)),e=log(cosh(R(1))),h=log(R(2));
 const t=div(sub(R(1),mul(e,e)),mul(R(2),sub(e,c))),K=sub(h,mul(sub(R(2),l),t));
 assert(inside(l,"1.51337","1.51338")&&inside(c,".14514",".14516")&&inside(e,".43378",".43379"),"large radius anchors");
 assert(inside(t,"1.4062","1.4065")&&inside(K,".0086",".009"),"large radius limiting t, K");
 assert(gt(cosh(R(6)),R("200.00125")),"exp(6)>400 since cosh(log 400)=200.00125");
 const Ec=R(".43378",".43629"), bc=R(".14514",".14516");
 const der=div(sub(plus(R(1),mul(Ec,Ec)),mul(R(2),mul(Ec,bc))),mul(R(2),mul(sub(Ec,bc),sub(Ec,bc))));
 assert(gt(R(8),der),"large radius t derivative");
 const Q=sub(R(1),div(plus(R(".009"),mul(R(".48663"),R(".02"))),mul(R(2),sub(R(3),R("1.4065")))));
 const G=div(mul(R("1.51338"),R("2.3862")),mul(R(2),R("1.81998")));
 assert(gt(Q,R(".99412"))&&gt(R(".99211"),G),"large radius q and g bounds");
}
console.log("R82 exact checks passed: cap repair, radius boxes, and large-radius bounds.");