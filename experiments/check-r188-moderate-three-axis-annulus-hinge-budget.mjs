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

function sinh(x){
  const X=mul(x,x);let term=x,sum=x;
  for(let n=1;n<=16;n++){term=div(mul(term,X),q((2*n)*(2*n+1)));sum=add(sum,term)}
  return[sum,add(sum,div(div(mul(term,X),q(34*35)),sub(q(1),div(X,q(36*37)))))]
}
function zero(){return Array.from({length:3},()=>Array.from({length:3},()=>I(0)))}
function P(x){const a=zero();a[0][0]=x;return a;}
const PA=(a,b)=>a.map((r,i)=>r.map((x,j)=>A(x,b[i][j])));
const PS=(a,b)=>a.map((r,i)=>r.map((x,j)=>B(x,b[i][j])));
const PM=(a,b)=>{const o=zero();for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)for(let a_i=0;a_i<=i;a_i++)for(let a_j=0;a_j<=j;a_j++)
o[i][j]=A(o[i][j],M(a[a_i][a_j],b[i-a_i][j-a_j]));
return o;};
const PI=(a,x)=>a.map(r=>r.map(v=>M(v,x)));
const r=I(".9"),r2=Q(r),r3=M(r2,r),r4=Q(r2),t=V(one,r);
const co=cosh(q(".9")),si=sinh(q(".9"));
const z0=Q(co);
const h0=I("1.347441466088","1.347441466089");
assert(cmp(cosh(h0[0])[1],z0[0])<0&&cmp(z0[1],cosh(h0[1])[0])<0);
const w=B(Q(z0),one),rt=S(w);
const h1=V(one,rt),h2=N(V(z0,M(w,rt)));
const h3=V(A(M(two,Q(z0)),one),M(Q(w),rt));
const h4=N(V(A(M(I(6),M(Q(z0),z0)),M(I(9),z0)),M(M(Q(w),w),rt)));
const z=zero(),coeff=[co,N(M(si,r2)),A(M(si,r3),V(M(co,r4),two))];
for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)if(i+j>0)z[i][j]=M(coeff[i],coeff[j]);
const zh2=PM(z,z),zh3=PM(zh2,z),zh4=PM(zh2,zh2);
let hh=P(h0);for(let [p,a,k] of [[z,h1,1],[zh2,h2,2],[zh3,h3,6],[zh4,h4,24]]) hh=PA(hh,PI(p,V(a,I(k))));
const sqr=zero();sqr[0][0]=M(two,r2);sqr[1][0]=sqr[0][1]=N(M(two,r3));sqr[2][0]=sqr[0][2]=M(I(3),r4);
const tu=zero();tu[0][0]=Q(t);tu[0][1]=tu[1][0]=t;tu[1][1]=one;
const k=PI(PM(PS(PM(hh,hh),sqr),tu),V(one,two)),k0=k[0][0],a=N(k[1][0]),m=k[1][1];
inside(k0,".1207",".1208");inside(a,".0963",".0964");inside(m,".0742",".0744");
inside(M(two,k[2][0]),".143",".145");
inside(M(two,k[2][1]),"-.106","-.104");
inside(M(I(4),k[2][2]),".133",".136");
const varcov=B(Q(a),M(k0,m));inside(varcov,".00030",".00040");
const budget=B(A(A(M(Q(t),m),M(M(two,t),a)),V(M(two,Q(a)),m)),k0);
inside(budget,".434",".436");
console.log("R188 r=.9 moderate signed annulus derivative budget PASS");
