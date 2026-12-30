function test(k){let n=2*k,rows=[];for(let mask=0;mask<2**n;mask++){let arms=Array.from({length:n},(_,e)=>({e,v:(e+(mask>>e&1))%n})).sort((a,b)=>a.v-b.v||Number(b.e===b.v)-Number(a.e===a.v));let N=arms.length,sg=[];
for(let c=0;c<2;c++){let edges=[];for(let r=0;r<N;r++)if(arms[r].e%2===c)edges.push({a:r,b:(r+1)%n,initial:true});
for(let j=c;j<n;j+=2)edges.push({a:arms.filter(x=>x.v<=j).length%n,b:n,initial:false});
let sig=Array(n+1).fill(0),i=0;for(let t=0;t<edges.length;t++)if(edges[t].initial){let seen=new Set([edges[t].a]),q=[edges[t].a];while(q.length){let p=q.pop();for(let [u,E] of edges.entries()){if(u===t)continue;let z=E.a===p?E.b:E.b===p?E.a:-1;if(z>=0&&!seen.has(z)){seen.add(z);q.push(z)}}}if(seen.has(edges[t].b))throw Error("initial edge not separating");for(let z of seen)sig[z]|=1<<i;i++}if(i!==k)throw Error("initial count");sg.push(sig)}
let pairs=[];for(let a=0;a<=n;a++)for(let b=a+1;b<=n;b++)if(sg.every(S=>(S[a]^S[b])===(1<<k)-1))pairs.push(a+":"+b);if(pairs.length)rows.push({mask,pairs:pairs.sort()})}return{k,states:rows}}
return Array.from({length:6},(_,i)=>test(i+1))
