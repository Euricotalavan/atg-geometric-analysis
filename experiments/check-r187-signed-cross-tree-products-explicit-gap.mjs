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
const centers=[["2.24968321547","3.15012568021","4.13603007197"],["2.44442894986","3.34190244819","4.32730412601"],["2.64091315167","3.53635776384","4.52141285991"]];
const rs=["1.8","2","2.2"],ss=["1","2","3"],coef=[1,-2,1],u=q(".00000000001");
let out=I(0);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const H=[sub(q(centers[i][j]),u),add(q(centers[i][j]),u)],Y=M(cosh(q(rs[i])),cosh(q(ss[j])));
 assert(cmp(cosh(H[0])[1],Y[0])<0&&cmp(Y[1],cosh(H[1])[0])<0);
 const D=V(B(B(Q(H),Q(I(rs[i]))),Q(I(ss[j]))),two);
 out=A(out,M(I(coef[i]*coef[j]),D));
}
inside(out,"-.000581","-.000579");
console.log("R187 explicit signed tree-product cross gap PASS");