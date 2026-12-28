// Independent exact Fox determinant of every marked ordinary-double residual.
const out=[];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function det(A){A=A.map(r=>r.map(BigInt));let n=A.length,prev=1n,s=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[k],A[p]]=[A[p],A[k]];s=-s}const v=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=A[i][j]*v-A[i][k]*A[k][j];if(z%prev)throw Error("nonexact");A[i][j]=z/prev}A[i][k]=0n}prev=v}return s*A[n-1][n-1]}
for(const [l,w,yes,no] of DATA){if(!no.length)continue;const n=w.length/2;let over=Array(n),under=Array(n),cur=n-1,next=0,p=0;for(let j=0;j<l.length;j++)for(let z=0;z<l[j];z++){let x=w[p++];if(j%2){under[x]=[cur,next];cur=next++}else over[x]=cur}if(over.some(x=>x===undefined)||under.some(x=>x===undefined)||next!==n)throw Error("bad over-under");const A=over.map((o,i)=>{const row=Array(n).fill(0);row[o]+=2;for(let x of under[i])row[x]--;return row.slice(0,-1)});const minors=A.map((r,i)=>det(A.filter((s,j)=>i!==j))),d=minors.reduce(gcd,0n);out.push({l,w,no,gcd:String(d),minors:minors.map(String)});}
console.log(JSON.stringify(out));
