function test(k){let m=2*k,states=[];for(let mask=0;mask<(1<<m);mask++){let arms=[],mid=[];for(let i=0;i<m;i++){if(!(mask>>i&1))arms.push(i);if(mask>>((i+m-1)%m)&1)arms.push((i+m-1)%m);mid.push(arms.length%m)}
let ed=[[],[]];for(let i=0;i<m;i++)ed[arms[i]%2].push([i,(i+1)%m,1]);for(let i=0;i<m;i++)ed[i%2].push([mid[i],m,0]);let pass=[];
for(let s=0;s<2;s++){let adj=Array.from({length:m+1},()=>[]);for(let[a,b,z]of ed[s]){adj[a].push([b,z]);adj[b].push([a,z])}let good=new Set;for(let a=0;a<=m;a++){let seen=new Set([a]),stack=[[a,0]];while(stack.length){let[b,r]=stack.pop();if(r===k&&a<b)good.add(a+":"+b);for(let[c,z]of adj[b])if(!seen.has(c)){seen.add(c);stack.push([c,r+z])}}if(seen.size!==m+1)throw Error("not a tree")}pass.push(good)}
let pairs=[...pass[0]].filter(x=>pass[1].has(x)).sort();if(pairs.length)states.push({mask,pairs})}return{k,states}}
return Array.from({length:6},(_,i)=>test(i+1))
