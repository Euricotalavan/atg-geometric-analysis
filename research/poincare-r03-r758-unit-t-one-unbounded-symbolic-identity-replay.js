// Exact formal polynomial identities. No numerical coefficient search.
const vars=4, zero=Array(vars).fill(0).join(",");
function mon(v,ex=Array(vars).fill(0)){v=BigInt(v);return v===0n?{}:{[ex.join(",")]:v}}
function add(...ps){let out={};for(const p of ps)for(const [k,v] of Object.entries(p))out[k]=(out[k]??0n)+v;for(const k of Object.keys(out))if(!out[k])delete out[k];return out}
function sc(p,n){n=BigInt(n);return add(Object.fromEntries(Object.entries(p).map(([k,v])=>[k,v*n])))}
function mul(p,q){let out={};for(const [k,v] of Object.entries(p))for(const [l,w] of Object.entries(q)){let key=k.split(",").map((x,i)=>+x+(+l.split(",")[i])).join(",");out[key]=(out[key]??0n)+v*w}return add(out)}
const variable=i=>mon(1,Array(vars).fill(0).map((_,j)=>+(j===i)));
function assertZero(p,descr){if(Object.keys(p).length)throw Error(descr+" nonzero "+JSON.stringify(Object.fromEntries(Object.entries(p).map(([k,v])=>[k,String(v)]))));}
function compatScaled(t,a,coef,scale){const [aa,b,c,d,e,f,g,h,k]=coef;
 const dd=x=>+(x===t);
 let rows=[[t,5,aa],[-3,3,b],[-1,3,c],[1,3,d],[3,3,e],[-3,1,f],[-1,1,g],[1,1,h],[3,1,k]].flatMap(([x,y,v])=>[[x,y,v],[-x,-y,v]]);
 // Vscaled=scale² V; returns integral polynomials.
 function V(x,y){let p={};for(const [i,j,m] of rows)for(const [I,J,n] of rows)if(i+I===2*x&&j+J===2*y)p=add(p,sc(mul(m,n),(J-1)%4===0?1:-1));return p}
 const m=scale*scale;
 // Return 2*scale² times the four compatibilities.
 return [
  add(sc(V(3,1),2),sc(V(2,3),-1),mon(-4*m*dd(1))),
  add(V(-2,1),V(0,3),sc(V(-3,3),2),mon(2*m*dd(-1))),
  add(sc(V(1,3),2),sc(V(-3,1),4),sc(V(2,1),-1)),
  add(sc(V(-1,1),2),sc(V(-1,3),4),sc(V(-2,3),5),V(0,1),mon(8*m*dd(-3)))
 ];
}
const [A,S,z,r]=[0,1,2,3].map(variable);
let result=[];
for(const t of [-3,-1,1])for(const a of [-1,1]){
 const dd=x=>+(t===x);
 const K=add(A,mul(z,add(mon(1),sc(A,-3),sc(S,-1))));
 const e3=sc(mul(A,z),3),k3=add(sc(mul(z,S),3),mon(-3*dd(1)*a));
 const f3=add(K,sc(r,-1)),d3=add(sc(K,2),r);
 const b3=add(mon(3*a*(dd(1)-dd(-3))),sc(mul(z,add(A,S)),-3),sc(f3,-1));
 const c3=add(mon(1+3*(1-t)*a/2),sc(S,-1),mul(z,add(sc(A,3),sc(S,4),mon(-1))),sc(r,-2));
 const g3=add(mon(3*a*(t-5)/2),sc(b3,3),sc(c3,2),d3,sc(f3,-2),k3);
 const h3=add(mon(3*(1-(1-dd(-3))*a)),sc(c3,-1),sc(d3,-1),sc(g3,-1));
 const [E1,E2,E3,E4]=compatScaled(t,a,[mon(3*a),b3,c3,d3,e3,f3,g3,h3,k3],3);
 const want1=sc(mul(z,add(mul(A,r),mul(z,mul(S,S)),sc(S,-3*a*dd(1)))),18);
 const B=add(S,sc(A,-1));
 const wantSum=sc(add(sc(mul(A,z),-1),mul(A,B),sc(B,3*a),mon(3*a*dd(1)),sc(r,-1)),6);
 assertZero(add(E1,sc(want1,-1)),"E1 "+t+","+a);
 assertZero(add(E2,E3,sc(E1,-2),sc(wantSum,-1)),"sum "+t+","+a);
 assertZero(add(sc(E2,3),E3,E4,sc(E1,-1)),"combo "+t+","+a);
 result.push({t,a,nonconstantFormal:true});
}
// F=1,t=1. Unscaled formal c,d,f, fourth variable unused.
const [c,d,f]=[0,1,2].map(variable), K=add(d,f), rr=add(d,sc(f,-2));
for(const a of [-1,1]){
 const b=add(mon(a),sc(f,-1)),e=mon(0),k=mon(-a);
 const g=add(mon(-2*a),sc(b,3),sc(c,2),d,sc(f,-2),k);
 const h=add(mon(1-a),sc(c,-1),sc(d,-1),sc(g,-1));
 const [E1,E2,E3,E4]=compatScaled(1,a,[mon(a),b,c,d,e,f,g,h,k],1);
 const want2=add(mul(c,add(mon(6*a),sc(K,-1))),sc(mul(f,add(K,mon(3*a-1))),-1),sc(rr,3*a),mon(-a));
 const want3=add(sc(mul(rr,add(K,mon(6*a))),-1),sc(c,-9*a),mon(3*a));
 assertZero(E1,"F1 E1 "+a);assertZero(add(E2,sc(want2,-2)),"F1 E2 "+a);assertZero(add(E3,sc(want3,-2)),"F1 E3 "+a);
 result.push({t:1,a,constantFormal:true});
}
return result;