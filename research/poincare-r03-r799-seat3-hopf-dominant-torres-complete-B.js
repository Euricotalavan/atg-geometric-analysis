let rows=[];function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
for(let a=4;a<=72;a++)for(let b=1;b<a;b++){let T=a-b;if(T<3||gcd(a,b)!==1)continue;for(let A=2;A<=13;A++){if(a%A)continue;let u=a/A;if(!u)continue;for(let B=1;B<=b;B++){if(b%B)continue;let v=b/B;if(b>u+2)continue;
if(u===1){if(T>10)continue}else if(A===2){if(v===1){if(T>9||u>11||B>13||B-u< -5)continue}else if(u>12||B>7)continue}else if(A>9||u>8||B>10||(u-1)*(A-2)>7)continue;
let M=Math.floor((A+A*B+T)/T);
for(let U=-M;U<=M;U++){if(!U||gcd(A,U)!==1)continue;for(let d of [-1,1]){let den=A-T*U;if(!den)throw Error("unexpected zero");let W=(d-B*U)/den;if(!W||!Number.isInteger(W)||gcd(B,W)!==1)continue;
let l=1-u*U,m=1+v*W;if(m===1||m===-1)continue;
for(let p=Math.floor((l*a-m*b)/T)-1;p<=Math.floor((l*a-m*b)/T)+2;p++)if(Math.abs(-T*p+l*a-m*b)===1)rows.push([A,B,u,v,T,U,W,l,m,p,A-T*U,B-T*W]);}
}}}}
return rows.sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y)));