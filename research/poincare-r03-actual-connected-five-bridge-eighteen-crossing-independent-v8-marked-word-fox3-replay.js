
// Exact necessary nonconstant Fox3 solution (actual meridian S3 colorability).
function color(l,w){
 const n=w.length/2,A=Array.from({length:n},()=>Array(n-1).fill(0));
 let cur=n-1,next=0,p=0;
 for(let j=0;j<l.length;j++)for(let q=0;q<l[j];q++){let x=w[p++];if(j&1){if(cur<n-1)A[x][cur]=(A[x][cur]+2)%3;cur=next++;if(cur<n-1)A[x][cur]=(A[x][cur]+2)%3;}else if(cur<n-1)A[x][cur]=(A[x][cur]+2)%3}
 if(next!==n)throw Error("under count");let r=0;
 for(let j=0;j<n-1;j++){let i=r;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[r],A[i]]=[A[i],A[r]];
  let inv=A[r][j];for(let a=r+1;a<n;a++)if(A[a][j]){let v=A[a][j]*inv%3;for(let b=j;b<n-1;b++)A[a][b]=(A[a][b]-v*A[r][b]+6)%3;}r++;
 }
 return r<n-1;
}
function lex(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=lex(a[i],b[i]);if(d)return d;}return a.length-b.length;}

{
// Every genuine support/slot assignment and full permutation, using even-degree position parity pruning.
let R=rows;const n=10,k=8,N=n+k;
const supports=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2)supports.push([a,b]);
let cnt=[0,0,0,0,0,0,0,0],W=new Map,COL=new Map,gh=[];
function odd(x){let z=0;while(x){x&=x-1;z^=1}return z}
function perm(a,at,cb){if(at===a.length){cb();return}for(let i=at;i<a.length;i++){[a[i],a[at]]=[a[at],a[i]];perm(a,at+1,cb);[a[i],a[at]]=[a[at],a[i]];}}
for(let [g,rows] of R){let local=[0,0,0,0,0,0,0,0],phys=new Set;let V=Array.from({length:n},(_,j)=>[1<<j,(g>>j&1)?(1<<j)|(1<<((j+1)%n)):0,1<<((j+1)%n)]);
const O=Array.from({length:1024},()=>[]),Z=Array.from({length:25},()=>Array.from({length:1024},()=>[]));
for(let [s,[a,b]] of supports.entries())for(let u=0;u<3;u++)for(let v=0;v<3;v++)if(!(V[a][u]&V[b][v])){let m=V[a][u]^V[b][v],q=[s,u,v];O[m].push(q);Z[s][m].push(q);}
for(let mm of rows){let options=mm.map(m=>O[m]),Q=[];
 function add(r){if(r===k){let canon=Q.slice().sort((a,b)=>lex(a,b)),key=String.fromCharCode(...canon.map(([s,u,v])=>(9*s+3*u+v)));if(phys.has(key))return;phys.add(key);local[1]++;let NN=Array(supports.length).fill(0),ok=false;for(let [s,u,v] of canon){let [a,b]=supports[s];if((a-b+n)%n!==1&&(a-b+n)%n!==n-1&&++NN[s]>=2)ok=true;}if(!ok)return;local[2]++;let slots=Array.from({length:n},()=>[[],[],[]]);for(let [j,x] of canon.entries()){let [s,u,v]=x,[a,b]=supports[s];slots[a][u].push(n+j);slots[b][v].push(n+j)}
 let start=Array.from({length:n},()=>[]),dpos=Array.from({length:n},()=>[]),cur=0;for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];start[j][0]=cur;cur+=slots[j][0].length;dpos[a].push(cur++);start[j][1]=cur;cur+=slots[j][1].length;dpos[b].push(cur++);start[j][2]=cur;cur+=slots[j][2].length;}if(dpos.some(([a,b])=>!((a^b)&1)))return;const pp=Array(k).fill(-1);function check(){local[3]++;let w=[],lens=[];for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];let t=slots[j];w.push(...t[0],a,...t[1],b,...t[2]);lens.push(t[0].length+t[1].length+t[2].length+2)}
 let pos=Array.from({length:N},()=>[]);w.forEach((x,i)=>pos[x].push(i));let adj=Array(N).fill(0);for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let [p,q]=pos[i],[r,s]=pos[j];if((p<r&&r<q)!==(p<s&&s<q)){adj[i]|=1<<j;adj[j]|=1<<i}}
 if(adj.some(odd))throw Error("even position guard");local[4]++;let S=1,prev=0;while(S!==prev){prev=S;for(let j=0;j<N;j++)if(S>>j&1)S|=adj[j];}if(S!==(1<<N)-1)return;local[5]++;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!(adj[i]>>j&1)&&odd(adj[i]&adj[j]))return;local[6]++;
 let ren=new Map,lab=w.map(x=>{if(!ren.has(x))ren.set(x,ren.size);return ren.get(x)}),key=lens.join(",")+"|"+lab.join(",");if(!COL.has(key))COL.set(key,color(lens,lab));if(!COL.get(key))return;local[7]++;if(!W.has(key))W.set(key,[lens,lab]);
 
 }
 function ord(j,k0){if(j===n){check();return}if(k0===3){ord(j+1,0);return}let a=slots[j][k0];function P(z){if(z===a.length){ord(j,k0+1);return;}let v=(start[j][k0]+z)&1;for(let i=z;i<a.length;i++){let x=a[i]-n,old=pp[x];if(old===v)continue;[a[i],a[z]]=[a[z],a[i]];if(old===-1)pp[x]=v;P(z+1);pp[x]=old;[a[i],a[z]]=[a[z],a[i]];}}P(0)}ord(0,0);return;}
 for(let o of options[r]){Q.push(o);add(r+1);Q.pop()}
 }
 local[0]++;add(0);
}
for(let j=0;j<cnt.length;j++)cnt[j]+=local[j];gh.push([g,...local]);
}
const WS={cnt,unique:W.size,gh};var WORDS=[...W.values()].sort(lex);console.log(JSON.stringify(WS));console.log(JSON.stringify(WORDS));
}