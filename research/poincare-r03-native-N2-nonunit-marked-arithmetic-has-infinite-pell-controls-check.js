let v=1n,N=1n;
function must(ok,name){if(!ok)throw Error(name);}
let rows=[];
for(let j=1;j<=10;j++){
 [v,N]=[5n*v+4n*N,6n*v+5n*N];
 must(3n*v*v-2n*N*N===1n&&v%2n===1n&&N%2n===1n&&v<N,"Pell and parity");
 const p=2n*N,t=2n*N-2n,A=p+t-2n,D=p*t-1n,ep=D-A*N;
 const x=(N+v)/2n,y=(N-v)/2n;
 must(x>0n&&y>0n&&ep===-1n&&D>1n&&D%2n===1n,"det and positivity");
 const num=N*(12n-A*(N-2n)),M=num/12n,u=N;
 must(num%12n===0n&&M%2n!==0n&&M===u*(N-4n*x*y),"Walker");
 must(N*N-4n*x*y===v*v,"discriminant");
 for(const r of [-1n,1n]){
  const w=(N+r)/2n;
  must((M+r*N)%2n===0n&&2n*w-r===u&&w>=5n,"integral singleton/original");
 }
 rows.push([j,p,t,N,v,x,y,M].join(" "));
}
const out=rows.join("\n");
if(typeof console!=="undefined") console.log(out); else text(out);


// Independent fixed-winding controls (with the original Pell runner intact).
const fixedRows=[];
for(let j=1n;j<=10n;j++){
 const p=360n*j,t=-p-58n,N=p*(p+58n)/60n,A=p+t-2n,D=p*t-1n,ep=D-A*N;
 const x=5n*N/6n,y=N/6n,u=-9n,num=N*(12n-A*(N-2n)),M=num/12n;
 must(60n*N===p*(p+58n)&&N%6n===0n&&N>0n,"fixed exact N");
 must(A===-60n&&D===-60n*N-1n&&ep===-1n&&D%2n===-1n,"fixed determinant");
 must(x>0n&&y>0n&&x+y===N&&num%12n===0n&&M===N*(5n*N-9n),"fixed Walker integer");
 must(M===u*(N-4n*x*y)&&N*N-4n*x*y===(2n*N/3n)**2n,"fixed Walker and square");
 for(const r of [-1n,1n]){
   const w=(u+r)/2n;
   must((M+r*N)%2n===0n&&2n*w-r===u&&w===(r===1n?-4n:-5n),"fixed winding and singleton");
 }
 fixedRows.push([j,p,t,N,x,y,D,M].join(" "));
}
const fixedOut=fixedRows.join("\n");
if(typeof console!=="undefined")console.log(fixedOut);else text(fixedOut);
