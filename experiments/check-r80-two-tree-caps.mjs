// Exact rational certificate for R80 (Node.js or another ES2020 BigInt runtime).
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
const k=D(B(Q(L),I(2)),I(2)), e=B(J,I(2)), K=B(I(4),H);
function test(u) {
  const b=A(e,D(B(Q(e),I(1)),M(I(2),u)));
  const c=A(B(I(1),D(M(I(2),K),u)),D(Q(K),M(I(2),Q(u))));
  const alpha=D(B(b,k),B(b,D(k,u))), speed2=D(k,M(I(2),Q(B(I(1),alpha))));
  return {b,c,alpha,speed2,F:B(M(k,c),Q(b))};
}
inside(test(I('1.74')).F,'0.0000120182560','0.0000120182573');
inside(test(I('1.75')).F,'-0.0000441489776','-0.0000441489763');
const z=test(I('1.74','1.75'));
inside(z.b,'0.2138304','0.2151482'); inside(z.c,'0.3142749','0.3194126');
inside(z.alpha,'0.5194959','0.5367483'); inside(z.speed2,'0.3143361','0.3381850');
// Single-tree obstruction: homogeneous kernel forces equal caps v.
const v = D(B(I(1),Q(e)),M(I(2),B(e,k)));
inside(v,'1.34069','1.34071');
inside(B(B(I(4),M(B(I(2),L),v)),H),'0.00568010','0.00568011');

inside(test(I('1.42')).F,'-0.000001273','-0.000001271');
inside(test(I('1.425')).F,'0.00003965','0.00003966');
const small = test(I('1.42','1.425'));
inside(small.alpha,'0.27','0.30'); inside(small.speed2,'0.13','0.16');
console.log('R80 exact interval certificate: PASS');
