const assert=(p)=>{if(!p)throw Error("failed enclosure")};
function gcd(x,y){return y?gcd(y,x%y):(x<0n?-x:x)}
function rat(a,b=1n){let g=gcd(a,b)*(b<0n?-1n:1n);return[a/g,b/g]}
function q(x){x=String(x);let neg=x.startsWith("-");if(neg)x=x.slice(1);let [a,b=""]=x.split(".");return rat((neg?-1n:1n)*BigInt((a||"0")+b),10n**BigInt(b.length))}
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(x,y)=>add(x,neg(y)),mul=([a,b],[c,d])=>rat(a*c,b*d),div=([a,b],[c,d])=>rat(a*d,b*c);
const cmp=(x,y)=>{let a=sub(x,y)[0];return a>0n?1:a<0n?-1:0};
const I=(a,b=a)=>[q(a),q(b)],A=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],B=(x,y)=>[sub(x[0],y[1]),sub(x[1],y[0])],N=(x)=>[neg(x[1]),neg(x[0])];
const M=(x,y)=>{let z=x.flatMap(a=>y.map(b=>mul(a,b))).sort(cmp);return[z[0],z[3]]};
const V=(x,y)=>{assert(cmp(y[0],q(0))*cmp(y[1],q(0))>0);return M(x,[div(q(1),y[1]),div(q(1),y[0])])};
const Q=x=>M(x,x),one=I(1),two=I(2);
function isqrt(n){if(n<2n)return n;let l=1n,u=2n;while(u*u<=n){l=u;u*=2n}while(u-l>1n){let h=(u+l)/2n;if(h*h<=n)l=h;else u=h}return l};
const scale=10n**18n;
function S(x){assert(cmp(x[0],q(0))>=0);let f=([a,b])=>isqrt(a*scale*scale/b);return[rat(f(x[0]),scale),rat(f(x[1])+1n,scale)]}
const inside=(x,a,b)=>assert(cmp(q(a),x[0])<0&&cmp(x[1],q(b))<0);
function cosh(x){
  const X=mul(x,x);let term=q(1),sum=q(1);
  for(let n=1;n<=16;n++){term=div(mul(term,X),q((2*n-1)*(2*n)));sum=add(sum,term)}
  return[sum,add(sum,div(div(mul(term,X),q(33*34)),sub(q(1),div(X,q(35*36)))))]
}
const L=I("1.513374006596","1.513374006597"),J=I("2.444428949861","2.444428949862"),H=I("3.341902448189","3.341902448190");
const C1=cosh(q(1)),C2=cosh(q(2));
for(const [x,y] of [[L,Q(C1)],[J,M(C1,C2)],[H,Q(C2)]])
  assert(cmp(cosh(x[0])[1],y[0])<0&&cmp(y[1],cosh(x[1])[0])<0);
const c=V(B(Q(L),two),two),E=B(J,two),t=V(B(one,Q(E)),M(two,B(E,c))),lam=B(two,t),d1t=A(t,E);
inside(t,"1.34069","1.34071");

const m=V(L,two),u=N(V(A(t,c),d1t));
inside(u,"-.833","-.832");
assert(cmp(u[1],neg(m[1]))<0);
const high=A(M(t,L),M(two,lam));
inside(high,"3.347","3.349");
assert(cmp(H[1],high[0])<0);
const p=I(".125");
assert(cmp(p[0],lam[0])<0);
const fp=S(A(A(Q(lam),M(M(M(two,lam),u),p)),Q(p)));
const lowTest=A(M(A(t,p),L),M(two,fp));
inside(lowTest,"3.33727","3.33729");
assert(cmp(lowTest[1],H[0])<0);
console.log("R186 full signed equal two-radius cross: PASS");
