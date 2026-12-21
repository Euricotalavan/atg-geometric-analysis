// Exact rational certificate for the R81 trapezoid angle check (Node.js or another ES2020 BigInt runtime).
const ok = x => { if (!x) throw Error('certificate failed'); };
function gcd(x,y){return y?gcd(y,x%y):(x<0n?-x:x);}
function rat(a,b=1n){const g=gcd(a,b)*(b<0n?-1n:1n);return[a/g,b/g];}
function q(s){s=String(s);const neg=s[0]==='-';if(neg)s=s.slice(1);const [a,b='']=s.split('.');return rat((neg?-1n:1n)*BigInt((a||'0')+b),10n**BigInt(b.length));}
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d), sub=(x,[c,d])=>add(x,[-c,d]), mul=([a,b],[c,d])=>rat(a*c,b*d), div=([a,b],[c,d])=>rat(a*d,b*c), cmp=(x,y)=>Number(sub(x,y)[0]>0n)-Number(sub(x,y)[0]<0n);
const I=(x,y=x)=>[q(x),q(y)], A=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])], B=(x,y)=>[sub(x[0],y[1]),sub(x[1],y[0])];
function M(x,y){const z=x.flatMap(a=>y.map(b=>mul(a,b))).sort(cmp);return[z[0],z[3]];}
function D(x,y){ok(cmp(y[0],q(0))*cmp(y[1],q(0))>0);return M(x,[div(q(1),y[1]),div(q(1),y[0])]);}
const Q=x=>M(x,x), inside=(x,a,b)=>ok(cmp(q(a),x[0])<0&&cmp(x[1],q(b))<0);
function cosh(x){
  const X=mul(x,x);let p=q(1),s=p;
  for(let n=1;n<=16;n++){p=div(mul(p,X),q((2*n-1)*(2*n)));s=add(s,p);}
  const t=div(mul(p,X),q(33*34)), tail=div(t,sub(q(1),div(X,q(35*36))));
  return [s,add(s,tail)];
}
const L=I('1.513374006596','1.513374006597'), J=I('2.444428949861','2.444428949862'), H=I('3.341902448189','3.341902448190');
const C1=cosh(q(1)), C2=cosh(q(2));
for(const [x,c] of [[L,Q(C1)],[J,M(C1,C2)],[H,Q(C2)]])
  ok(cmp(cosh(x[0])[1],c[0])<0&&cmp(c[1],cosh(x[1])[0])<0);

const k=D(B(Q(L),I(2)),I(2)), E=B(J,I(2));
const t=D(B(I(1),Q(E)),M(I(2),B(E,k)));
const b=M(t,L), lam=B(I(2),t);
const cosU=D(B(H,b),M(I(2),lam));
const cosDelta=D(M(L,A(t,I(1))),M(I(2),A(t,E)));
const cosBeta=D(L,I(2));
inside(t,'1.34069','1.34071');
inside(lam,'0.65929','0.65931');
inside(cosU,'0.99569','0.99570');
inside(cosDelta,'0.99218','0.99219');
inside(cosBeta,'0.75668','0.75669');
ok(cmp(cosU[0],cosDelta[1])>0 && cmp(cosU[0],cosBeta[1])>0);
console.log('R81 exact cap and angular bounds: PASS');
