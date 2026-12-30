let n=6,rows=[];for(let mask=0;mask<1<<n;mask++){let arms=[],mid=[],tails=Array(n),free=[];for(let i=0;i<n;i++){let a=i,b=(i+n-1)%n;if(!(mask>>a&1))arms.push(a);else tails[a]=arms.length%n;if(mask>>b&1)arms.push(b);else tails[b]=arms.length%n;if((mask>>a&1)&&!(mask>>b&1))free.push(i);mid.push(arms.length%n)}
let ed=[[],[]];for(let i=0;i<n;i++)ed[arms[i]%2].push([i,(i+1)%n,1]);for(let i=0;i<n;i++)ed[i%2].push([mid[i],n,0]);let pass=[];
for(let s=0;s<2;s++){let adj=Array.from({length:n+1},()=>[]);for(let[a,b,z]of ed[s]){adj[a].push([b,z]);adj[b].push([a,z])}let good=new Set;for(let a=0;a<=n;a++){let seen=new Set([a]),stack=[[a,0]];while(stack.length){let[b,r]=stack.pop();if(r===3&&a<b)good.add(a+":"+b);for(let[c,z]of adj[b])if(!seen.has(c)){seen.add(c);stack.push([c,r+z])}}if(seen.size!==n+1)throw Error("not tree")};pass.push(good)}
let pairs=[...pass[0]].filter(x=>pass[1].has(x)).sort();if(!pairs.length)continue;
for(let bits=0;bits<1<<free.length;bits++){let T=tails.slice(),inner=0;for(let j=0;j<free.length;j++)if(bits>>j&1){let i=free[j];T[i]=T[(i+n-1)%n]=n;inner|=1<<i}if(T.some((x,i)=>i%2===0&&x!==T[(i+n-1)%n]))continue;rows.push({mask,inner,pairs,T})}}
return rows
