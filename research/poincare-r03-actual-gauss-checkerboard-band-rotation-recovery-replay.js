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
// Verify all distinct ordinary word mask sets in each complete prior marked archive.
for(const [k,raw] of RECORDS){
 const rows=JSON.parse(raw.trimEnd().split("\n").at(-1)),U=new Map;
 for(let [l,w,y,n] of rows){let key=w.join(","),m=[...y.map(x=>x[0]),...n].sort((a,b)=>a-b);
 if(U.has(key)&&JSON.stringify(U.get(key)[1])!==JSON.stringify(m))throw Error("archive ordinary rotation discrepancy");
 U.set(key,[w,m]);}
 let err=[];for(let [w,m] of U.values()){let r=candidateRotations(w);if(JSON.stringify(r)!==JSON.stringify(m))err.push([w,m,r]);}
 console.log(JSON.stringify({k,ordinaryWords:U.size,mismatches:err}));
}