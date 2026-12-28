function candidateRotations(w){
 const n=w.length/2,pos=Array.from({length:n},()=>[]);
 w.forEach((x,i)=>pos[x].push(i));
 const adj=Array(n).fill(0),par=x=>{let z=0;while(x){x&=x-1;z^=1}return z};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [p,q]=pos[i],[r,s]=pos[j];if((p<r&&r<q)!==(p<s&&s<q)){adj[i]|=1<<j;adj[j]|=1<<i}}
 if(adj.some(par))return [];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(adj[i]>>j&1)&&par(adj[i]&adj[j]))return [];
 const d=Array(n).fill(-1),groups=[];
 for(let s=0;s<n;s++)if(d[s]<0){let Q=[s];d[s]=0;for(let i of Q)for(let j=0;j<n;j++)if(adj[i]>>j&1){let x=d[i]^1^par(adj[i]&adj[j]);if(d[j]<0){d[j]=x;Q.push(j)}else if(d[j]!==x)return []}groups.push(Q.reduce((m,j)=>m|(1<<j),0));}
 let g=0;for(let i=0;i<n;i++)if(d[i]^(pos[i][0]&1))g|=1<<i;
 let a=[g];for(let q of groups)a=a.concat(a.map(x=>x^q));return a.sort((a,b)=>a-b);
}
function lex(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=lex(a[i],b[i]);if(d)return d;}return a.length-b.length;}
{
// All actual ordinary rotations, actual marked endpoint monogons/interior bigons.
let U=new Map;for(let [l,w] of WORDS){let key=w.join(",");if(!U.has(key))U.set(key,[w,[]]);U.get(key)[1].push(l)}
let out=[],cnt=[0,0,0,0,0],surv=[];
for(let [w,LL] of U.values()){let n=w.length/2,m=w.length,D=2*m,pos=Array.from({length:n},()=>[]);w.forEach((x,i)=>pos[x].push(i));let flip=Array.from({length:D},(_,i)=>i%2===0?2*((i/2+1)%m)+1:2*((Math.floor(i/2)+m-1)%m)),rho=new Uint8Array(D),F=new Uint8Array(D),seen=new Uint8Array(D),good=[],ff=[];
for(let g of candidateRotations(w)){for(let i=0;i<n;i++){let [p,q]=pos[i],a=2*p,b=2*q,c=a+1,d=b+1;if(g>>i&1){rho[a]=d;rho[d]=c;rho[c]=b;rho[b]=a}else{rho[a]=b;rho[b]=c;rho[c]=d;rho[d]=a}}for(let d=0;d<D;d++)F[d]=rho[flip[d]];seen.fill(0);let faces=0,one=[],two=[];for(let i=0;i<D;i++)if(!seen[i]){let x=i,len=0;do{seen[x]=1;len++;x=F[x]}while(x!==i);faces++;if(len===1)one.push(i);if(len===2)two.push([i,F[i]])}if(faces===n+2){good.push(g);ff.push([g,one,two])}}
cnt[0]++;cnt[1]+=good.length;
for(let l of LL){let arc=l.flatMap((n,i)=>Array(n).fill(i));let yes=[],no=[];for(let [g,one,two] of ff){let P=one.filter(i=>arc[i>>1]!==arc[flip[i]>>1]&&w[i>>1]===w[flip[i]>>1]),Q=two.filter(([i,j])=>j!==flip[i]&&w[i>>1]!==w[j>>1]&&arc[i>>1]===arc[flip[i]>>1]&&arc[j>>1]===arc[flip[j]>>1]&&(arc[i>>1]%2)!==(arc[j>>1]%2));if(P.length||Q.length)yes.push([g,P,Q]);else no.push(g)}
cnt[2]+=ff.length;cnt[3]+=yes.length;cnt[4]+=no.length;if(no.length)surv.push([l,w,no]);
out.push([l,w,yes,no]);
}}
console.log(JSON.stringify({cnt,words:out.length,surv:surv.length,distinctSurvOrdinary:new Set(surv.map(x=>x[1].join(","))).size}));
console.log(JSON.stringify(out.sort((a,b)=>lex(a.slice(0,2),b.slice(0,2)))));
}
