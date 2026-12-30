let n=6,rows=[];for(let mask=0;mask<2**n;mask++){let arms=Array.from({length:n},(_,e)=>({e,v:(e+(mask>>e&1))%n})).sort((a,b)=>a.v-b.v||Number(b.e===b.v)-Number(a.e===a.v)),sig=[];
for(let sign=0;sign<2;sign++){let ed=[];for(let r=0;r<n;r++)if(arms[r].e%2===sign)ed.push({a:r,b:(r+1)%n,spoke:true});for(let j=sign;j<n;j+=2)ed.push({a:arms.filter(x=>x.v<=j).length%n,b:n,spoke:false});let z=Array(n+1).fill(0),q=0;
for(let t=0;t<ed.length;t++)if(ed[t].spoke){let seen=new Set([ed[t].a]),todo=[ed[t].a];while(todo.length){let u=todo.pop();for(let [i,E] of ed.entries())if(i!==t){let v=E.a===u?E.b:E.b===u?E.a:-1;if(v>=0&&!seen.has(v)){seen.add(v);todo.push(v)}}}if(seen.has(ed[t].b))throw Error("not separating");for(let v of seen)z[v]|=1<<q;q++}if(q!==3)throw Error("count");sig.push(z)}
let pairs=[];for(let a=0;a<=n;a++)for(let b=a+1;b<=n;b++)if(sig.every(s=>(s[a]^s[b])===7))pairs.push(a+":"+b);pairs.sort();if(!pairs.length)continue;
let free=Array.from({length:n},(_,v)=>v).filter(v=>!arms.some(x=>x.v===v)).reduce((m,v)=>m|(1<<v),0);
for(let inner=0;inner<2**n;inner++){if(inner&~free)continue;let T=Array.from({length:n},(_,e)=>{let v=(e+1-(mask>>e&1))%n;if(inner>>v&1)return n;return arms.filter(a=>a.v<v||a.v===v&&a.e===v&&e!==v).length%n});if([0,2,4].some(v=>T[v]!==T[(v+n-1)%n]))continue;rows.push({mask,inner,pairs,T})}}
return rows
