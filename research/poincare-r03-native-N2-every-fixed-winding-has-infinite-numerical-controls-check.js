function must(ok,msg){if(!ok)throw Error(msg);}
function root(n){
  if(n===0n)return 0n;
  let x=n,y=(x+1n)/2n;
  while(y<x){x=y;y=(x+n/x)/2n;}
  return x;
}
function mul(a,b,D,mod=0n){
  const p=a[0]*b[0]+D*a[1]*b[1],q=a[0]*b[1]+a[1]*b[0];
  return mod?[p%mod,q%mod]:[p,q];
}
function positivePell(D){
  const a0=root(D);
  let m=0n,d=1n,a=a0,p0=0n,p1=1n,q0=1n,q1=0n;
  for(;;){
    [p0,p1]=[p1,a*p1+p0]; [q0,q1]=[q1,a*q1+q0];
    if(p1*p1-D*q1*q1===1n)return [p1,q1];
    m=d*a-m; d=(D-m*m)/d; a=(a0+m)/d;
  }
}
function power(b,k,D){
  let a=[1n,0n];
  while(k){if(k%2n)a=mul(a,b,D); k/=2n; if(k)b=mul(b,b,D);}
  return a;
}
const out=[];
function check(q,m,s,v){
  const c=12n*m-2n,r=m-2n*q,w=-q,u=-m,N=m*v*v/(m-1n);
  const p=(-c+s)/2n,t=(-c-s)/2n,x=(N+v)/2n,y=(N-v)/2n;
  const A=p+t-2n,D0=p*t-1n,ep=D0-A*N,num=N*(12n-A*(N-2n)),M=num/12n;
  must((r===1n||r===-1n)&&2n*w-r===u&&s%2n===0n&&v%2n===0n&&N%2n===0n,"signed parity");
  must(N*(m-1n)===m*v*v&&s*s===c*c+48n*m*N&&x>y&&y>0n&&x+y===N,"norm/phases");
  must(A===-12n*m&&D0===A*N-1n&&ep===-1n&&D0< -1n&&D0%2n===-1n,"marked determinant");
  must(num%12n===0n&&M===N*(1n+m*(N-2n))&&(M+r*N)%2n===0n,"signed singleton");
  must(M===u*(N-4n*x*y)&&N*N-4n*x*y===v*v,"exact Walker root test");
  return N;
}
for(let q=2n;q<=12n;q++){
  let m=2n*q-1n,D=48n*(m-1n);
  if(root(D)**2n===D){m+=2n;D=48n*(m-1n);}
  must(root(D)**2n!==D,"alternative m nonsquare");
  const L=2n*m*(m-1n),U0=positivePell(D);
  let order=1n,M=[U0[0]%L,U0[1]%L];
  while(M[0]!==1n||M[1]!==0n){
    M=mul(M,U0,D,L);order++;
    must(order<=L*L,"finite unit ring");
  }
  const U=power(U0,order,D);
  must(U[0]%L===1n&&U[1]%L===0n&&U[0]**2n-D*U[1]**2n===1n,"positive congruent norm-one unit");
  let X=(m-1n)*(12n*m-2n),Y=0n,prev=0n;
  for(let j=1;j<=3;j++){
    [X,Y]=mul([X,Y],U,D);
    must(X%(2n*(m-1n))===0n&&Y%L===0n,"actual modular guards");
    const N=check(q,m,X/(m-1n),Y/m);
    must(N>prev&&N%4n===0n,"strict total increase");
    prev=N;
  }
  out.push([q,m,D,order,"three exact rows"].join(" "));
}
const q2=check(2n,3n,16490n,1122n);
must(q2===1888326n,"explicit winding-two example");
out.push("explicit q2: "+q2.toString());
const result=out.join("\n");
if(typeof console!=="undefined")console.log(result);else text(result);
