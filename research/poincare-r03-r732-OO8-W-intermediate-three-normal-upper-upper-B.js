let caps=[[0,4,8],[1,7,9],[2,6],[3,5],[10],[11],[12],[13],[14],[15]],rho=[1,2,3,0,5,6,7,4,9,8,11,10,13,12,15,14],nd=[0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,5],cap=Array(16);caps.forEach((a,i)=>a.forEach(x=>cap[x]=i));
let r=Array(16).fill(-1),counts={total:0,upper:0,conn:0,cap:0,shared:0},out=[],F=[0,1,2,3,4,5],opp=(a,b)=>(a^1)===b;
function check(){counts.total++;let e=new Set;for(let i=0;i<16;i++)if(i<r[i]){let [a,b]=[cap[i],cap[r[i]]].sort((x,y)=>x-y),k=16*a+b;if(e.has(k))return;e.add(k);if(a===b&&caps[a].length!==2)return}
let visited=new Set();for(let c=0;c<caps.length;c++)if(!visited.has(c)){let C=[c];visited.add(c);for(let i=0;i<C.length;i++)for(let x of caps[C[i]]){let d=cap[r[x]];if(!visited.has(d)){visited.add(d);C.push(d)}}if(C.length===1){if(caps[c].length!==2||r[caps[c][0]]!==caps[c][1])return;continue}if(C.length>6)return;
let M=Array(caps.length).fill(-1);function fit(i,mask){if(i===C.length){let deg=Array(8).fill(0);for(let x=0;x<16;x++)if(x<r[x]&&M[cap[x]]>=0){let a=M[cap[x]],b=M[cap[r[x]]];for(let v=0;v<8;v++)if((v>>(a>>1)&1)===(a&1)&&(v>>(b>>1)&1)===(b&1))deg[v]++}return deg.every(x=>x<=2)}
let c=C[i];for(let f of F)if(!(mask>>f&1)){M[c]=f;let ok=true;for(let x of caps[c]){let d=cap[r[x]];if(M[d]>=0&&(M[d]>>1)===(f>>1)){ok=false;break}}if(ok){for(let d of C){let z=caps[d];if(z.length<2||M[d]<0)continue;let a=M[cap[r[z[0]]]],b=M[cap[r[z[1]]]];if(a>=0&&b>=0&&!opp(a,b)){ok=false;break}}}if(ok&&fit(i+1,mask|1<<f))return true;M[c]=-1}return false}
if(!fit(0,0))return}
counts.upper++;
let nc=new Set([0]);for(let k=0;k<6;k++)for(let i=0;i<16;i++)if(nc.has(nd[i]))nc.add(nd[r[i]]);if(nc.size!==6)return;counts.conn++;
let cs=[],p=Array(16),q=Array(16);for(let x=0;x<16;x++)if(p[x]===undefined){let c=[],j=x;while(p[j]===undefined){p[j]=cs.length;q[j]=c.length;c.push(j);j=rho[r[j]]}cs.push(c)}if(cs.length!==2||cs.some(c=>c.length!==8))return;counts.cap++;
let g=[[r[0],r[9]],[r[7],r[8]]],ok=g.every(([a,b])=>p[a]!==p[b])&&cs.every(c=>{let z=g.flat().filter(x=>p[x]===p[c[0]]);return z.length===2&&Math.abs(q[z[0]]-q[z[1]])===4});if(ok)counts.shared++;
out.push({r:r.slice(),cs,g,ok})}
function rec(){let i=r.indexOf(-1);if(i<0){check();return}for(let j=i+1;j<16;j++)if(r[j]<0){r[i]=j;r[j]=i;rec();r[i]=r[j]=-1}}rec();out.sort((a,b)=>JSON.stringify(a.r).localeCompare(JSON.stringify(b.r)));delete counts.total;return{counts,out}