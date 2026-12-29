// R732 independently trace true disks/bands through direct slot cycles, DFS from last free port.
const sizes=[6,6,2,2],end=[6,12,14,16],start=[0,6,12,14],node=x=>x<6?0:x<12?1:x<14?2:3,next=x=>x+1===end[node(x)]?start[node(x)]:x+1,name=x=>x<6?x:x<12?(12-x)%6:-1;
let m=Array(16).fill(-1),bands=[],stat={total:0,conn:0,cap:0,pair:0,bip:0,bad:0,badMinOne:0},raw=[];
function test(){stat.total++;let reached=[0];for(let i=0;i<reached.length;i++)for(let [a,b] of bands){let x=node(a),y=node(b);if(x===reached[i]&&!reached.includes(y))reached.push(y);if(y===reached[i]&&!reached.includes(x))reached.push(x)}if(reached.length!==4)return;stat.conn++;
 let cap=[],where=new Map;for(let s=0;s<16;s++)if(!where.has(s)){let f=[],x=s;while(!where.has(x)){where.set(x,cap.length);f.push(x);x=next(m[x])}if(x!==s||f.length!==4)return;cap.push(f)}if(cap.length!==4)return;stat.cap++;
 let all=bands.map(([a,b])=>[Math.min(a,b),Math.max(a,b)]).sort((a,b)=>a[0]-b[0]),pairs=all.map(([a,b])=>[a,b,where.get(a),where.get(b)]),lower=all.filter(([a,b])=>name(b)>=0).map(([a,b])=>[a,b,...[name(a),name(b)].sort((x,y)=>x-y)]);
 let pairOK=lower.every(x=>x[2]!==x[3])&&new Set(lower.map(x=>x.slice(2).join(","))).size===lower.length;
 let adj=Array.from({length:4},()=>new Set);for(let x of pairs){adj[x[2]].add(x[3]);adj[x[3]].add(x[2])}
 let color=[0,-1,-1,-1],q=[0],bip=true;for(let i=0;i<q.length;i++)for(let b of adj[q[i]]){if(color[b]<0){color[b]=color[q[i]]^1;q.push(b)}else if(color[b]===color[q[i]])bip=false}
 let alpha=0,choices=[];function subsets(s,j){if(j===4){if(s.every(x=>s.every(y=>!adj[x].has(y))))alpha=Math.max(alpha,s.length);if(s.length===2){let c=s[0],d=s[1],a=[],b=[];for(let i=0;i<pairs.length;i++){let x=pairs[i];let n=s.includes(x[2])+s.includes(x[3]);if(n===2)a.push(x.slice(0,2));if(n===0)b.push(x.slice(0,2))}if(a.length===1&&b.length===1)choices.push({ch:[c,d],hi:a[0],lo:b[0],cross:node(a[0][0])===0&&node(a[0][1])===1})}return}subsets(s.concat(j),j+1);subsets(s,j+1)}subsets([],0);choices.sort((a,b)=>a.ch[0]-b.ch[0]||a.ch[1]-b.ch[1]);
 if(pairOK){stat.pair++;if(bip)stat.bip++;else{stat.bad++;if(choices.some(x=>x.cross))stat.badMinOne++}}
 raw.push({m:m.slice(),cap,pairs,lower,pairOK,bip,alpha,choices});
}
function match(free){if(!free.length){test();return}let a=free[free.length-1];for(let i=0;i<free.length-1;i++){let b=free[i];bands.push([a,b]);m[a]=b;m[b]=a;match(free.filter(x=>x!==a&&x!==b));m[a]=m[b]=-1;bands.pop()}}match(Array.from({length:16},(_,i)=>i));
raw.sort((a,b)=>a.m.join(",").localeCompare(b.m.join(",")));return{stat,raw};