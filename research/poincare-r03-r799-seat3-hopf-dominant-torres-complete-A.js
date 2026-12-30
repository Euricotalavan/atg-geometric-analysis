let rows=[];let gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
for(let A=2;A<=13;A++)for(let u=1;u<=12;u++)for(let B=1;B<=13;B++)for(let v=1;v*B<=u+2;v++){
let T=u*A-v*B;
if(T<3||gcd(u*A,v*B)!=1)continue;
if(u===1){if(T>10)continue}else if(A===2){if(v===1){if(T>9||B-u< -5)continue}else if(B>7)continue}else {if(A>9||u>8||B>10||(u-1)*(A-2)>7)continue}
for(let d of [-1,1]){let K=A*B-T*d;if(!K)throw Error("unexpected zero factor");for(let i=-Math.abs(K);i<=Math.abs(K);i++){if(!i||K%i)continue;
let U=(i+A)/T,W=(K/i+B)/T;if(!Number.isInteger(U)||!Number.isInteger(W)||!U||!W||gcd(A,U)!=1||gcd(B,W)!=1)continue;
let l=1-u*U,m=1+v*W;if(Math.abs(m)==1)continue;let N=l*u*A-m*v*B;
for(let e of [-1,1]){let p=(N-e)/T;if(Number.isInteger(p))rows.push([A,B,u,v,T,U,W,l,m,p,A-T*U,B-T*W]);}
}}}
return rows.sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y)));