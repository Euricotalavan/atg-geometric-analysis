function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function snf(M){let N=M.length,swapR=(i,j)=>[M[i],M[j]]=[M[j],M[i]],swapC=(i,j)=>{for(let r=0;r<N;r++)[M[r][i],M[r][j]]=[M[r][j],M[r][i]]},out=[];
for(let k=0;k<N;k++){let init=null;for(let i=k;i<N&&!init;i++)for(let j=k;j<N;j++)if(M[i][j]){init=[i,j];break}if(!init){out.push(0n);continue}swapR(k,init[0]);swapC(k,init[1]);while(true){let red=false;
for(let i=k+1;i<N;i++)if(M[i][k]){let q=M[i][k]/M[k][k];for(let j=k;j<N;j++)M[i][j]-=q*M[k][j];if(M[i][k])swapR(i,k);red=true;break}if(red)continue;
for(let j=k+1;j<N;j++)if(M[k][j]){let q=M[k][j]/M[k][k];for(let i=k;i<N;i++)M[i][j]-=q*M[i][k];if(M[k][j])swapC(j,k);red=true;break}if(red)continue;
let bad=null;for(let i=k+1;i<N&&!bad;i++)for(let j=k+1;j<N;j++)if(M[i][j]%M[k][k]){bad=[i,j];break}
if(bad){for(let j=k;j<N;j++)M[k][j]+=M[bad[0]][j];continue}break}
if(M[k][k]<0n)for(let j=k;j<N;j++)M[k][j]=-M[k][j];out.push(M[k][k])}
return out}
function matrix(n,p,q){p=BigInt(p);q=BigInt(q);let M=Array.from({length:2*n},()=>Array(2*n).fill(0n));for(let j=0;j<n;j++){let jp=(j+1)%n;M[j][j]-=q;M[jp][j]+=q+1n;M[j][n+j]-=2n*p;M[jp][n+j]+=2n*p;M[n+j][n+j]-=q+1n;M[n+jp][n+j]+=q}return M}
let bad=[],count=0,examples=[];for(let n=2;n<=9;n++)for(let p=-3;p<=3;p++)for(let q=-5;q<=5;q++){let d=BigInt(2*q+1);if(d<0n)d=-d;let D=BigInt(q+1)**BigInt(n)-BigInt(q)**BigInt(n);if(D<0n)D=-D;let g=n%2?D:(D/d)*gcd(d,BigInt(p));let predicted=[g,D*D/g].filter(x=>x!==1n).map(String),got=snf(matrix(n,p,q)).filter(x=>x!==1n).map(String);if(JSON.stringify(predicted)!==JSON.stringify(got))bad.push({n,p,q,predicted,got});if(q===1&&((n===2&&(p===0||p===1))||(n===3&&p===0)))examples.push({n,p,q,got});count++}
return {count,bad,examples}