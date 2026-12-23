const rows=[];
function factors(n){
 const z=n<0n?-n:n,R=[];
 for(let a=-z;a<=z;a++)if(a&&n%a===0n&&a<=n/a)R.push([a,n/a]);return R;
}
const sg=x=>x<0n?-1n:x>0n?1n:0n;
const ab=x=>x<0n?-x:x;
function calc(p,t,S,ep){
 const D=p*t-1n,A=p+t-2n;
 if(D-ep!==A*S)throw Error("determinant");
 const chi=sg(p)+sg(t),ds=sg(D);
 const F=-(A+2n)*(ep+1n)+3n*D*chi
  + S*(D+ep-10n-2n*A-3n*ab(A)*(1n+ds))+3n*sg(S)*(ds-ep);
 if(F%12n)throw Error("Walker integer");
 return -F/12n;
}
for(const S of [1n,-1n,2n,-2n])for(const ep of [-1n,1n]){
 const n=(S-1n)**2n+ep;if(!n)continue;
 for(const [a,b] of factors(n)){
   const p=a+S,t=b+S,D=p*t-1n;
   if(ab(D)<=1n)continue;
   let M=calc(p,t,S,ep),hits=[];
   for(let u=-ab(M);u<=ab(M);u++){
    if(ab(u)<3n||u%2n===0n||M%u!==0n)continue;
    const v=S-M/u;if(v%4n!==0n)continue;
    const P=v/4n,dis=S*S-4n*P;if(dis<0n)continue;
    let k=0n;while(k*k<dis)k++;
    if(k*k===dis&&(S+k)%2n===0n)hits.push([u,(S-k)/2n,(S+k)/2n].join("/"));
   }
   rows.push([S,ep,p,t,M,hits.join(",")].join(":"));
 }
}
const want=[
 "1:1:2:2:1:","-1:-1:-4:-2:1:","-1:1:-6:-2:1:","2:1:3:4:2:",
 "-2:-1:-10:-3:8:","-2:-1:-6:-4:6:-3/-2/0","-2:-1:-1:6:-4:",
 "-2:1:-12:-3:8:","-2:1:-7:-4:6:-3/-2/0","-2:1:-1:8:-4:"
];
if(rows.slice().sort().join("\n")!==want.slice().sort().join("\n"))throw Error(rows.join("\n"));
for (let t=-40n;t<=40n;t++)if(t!==0n&&t!==1n&&calc(2n,t,2n,-1n)!==2n)throw Error("infinite-family example");
const result=rows.join("\n");if(typeof console!=="undefined")console.log(result);else text(result);
