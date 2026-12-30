
function solve(g,max=350000){const {n,E,req}=g,f=E.length,ALL=(1<<req.length)-1;
let ce=-1;if(g.kind){let ord=f-(g.root>=0?1:0);let deg=Array(n).fill(0),active=Array(ord).fill(true);for(let i=0;i<ord;i++){let[u,v]=E[i];deg[u]++;deg[v]++}while(true){let v=deg.findIndex(x=>x===1);if(v<0)break;for(let i=0;i<ord;i++)if(active[i]&&E[i].includes(v)){active[i]=false;deg[E[i][0]]--;deg[E[i][1]]--;break}}ce=active.findIndex(Boolean);if(ce<0)throw Error("no cycle")}
let loop=ce>=0&&E[ce][0]===E[ce][1];function moveFlux(z,side,u,f){return z!==ce||ce<0?f:loop?(f^1):f+(side===0?1:-1)*(u===E[z][0]?1:-1)}
const hit=Array.from({length:n},()=>Array(f).fill(0));for(let i=0;i<req.length;i++)hit[req[i][0]][req[i][1]]=1<<i;
const pairs=[];for(let a=0;a<f;a++)for(let b=0;b<f;b++)if(a!==b)pairs.push([a,b]);const mate=pairs.map(([a,b])=>pairs.findIndex(([x,y])=>x===b&&y===a));
const lprof=pairs.length;
const zero="0".repeat(lprof)+"--"+"0".repeat(f);
const updates=new Map;function append(p,e){let key=p+"/"+e;if(updates.has(key))return updates.get(key);let arr=pairs.map(([a,b],i)=>{let l=Number(p[i]);if(!l)return e===a?1:0;let last=l%2?a:b,other=l%2?b:a;return e===other?Math.min(l+1,4):l});
let first=p[lprof]==="-"?String(e):p[lprof],last=String(e),run=Array.from(p.slice(lprof+2),Number);if(p[lprof+1]!==last)run[e]++;
let r=arr.join("")+first+last+run.join("");updates.set(key,r);return r}
function noncross(a,b){for(let i=0;i<mate.length;i++)if(Number(a[i])+Number(b[mate[i]])>=4)return false;
if(g.kind){let af=a[lprof],al=a[lprof+1],bf=b[lprof],bl=b[lprof+1];
for(let e=0;e<f;e++){let c=String(e),r=Number(a[lprof+2+e])+Number(b[lprof+2+e]);
if(af!=="-"&&bf!=="-"){if(al===c&&bl===c)r--;if(af===c&&bf===c)r--}
else if(af!=="-"){if(af===c&&al===c)r--}
else if(bf!=="-"){if(bf===c&&bl===c)r--}
if(r>1)return false}}
return true}
function other(e,u){if(e<0)return -1;let[x,y]=E[e];return u===x?y:u===y?x:-1}
let seen=new Map,Q=[],qi=0,states=0,steps=0,ans=false,cut=false;
function enqueue(a,b,e,d,u,v,p,mask,flux){let configs=[],ms=new Set,all=mask;function add(u,v,p,f){let key=[u,v,p,f].join(",");if(!ms.has(key)){ms.add(key);configs.push([u,v,p,f])}}add(u,v,p,flux);
for(let j=0;j<configs.length;j++){let[x,y,z,f]=configs[j];if(e>=0){let q=other(e,x);if(q>=0){all|=hit[y][e];add(q,y,1-z,moveFlux(e,0,x,f))}}if(d>=0){let q=other(d,y);if(q>=0){all|=hit[x][d];add(x,q,1-z,moveFlux(d,1,y,f))}}}
configs.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]||a[3]-b[3]);let key=[a,b,e,d,...configs[0]].join("/");
let old=seen.get(key)||[];if(old.some(x=>(x&all)===all))return;old=old.filter(x=>(x&all)!==x);old.push(all);seen.set(key,old);states++;
if(all===ALL&&configs.some(([x,y,z,f])=>x===y&&z===1&&(!g.kind||Math.abs(f)===1))){ans=true;return}
for(let i=0;i<req.length;i++)if(!(all>>i&1)){let z=req[i][1];if(z!==e&&z!==d&&!noncross(append(a,z),b)&&!noncross(a,append(b,z)))return}
if(states>max){cut=true;return}Q.push({a,b,e,d,configs,mask:all,key});
}
for(let s=0;s<n&&!ans&&!cut;s++)enqueue(zero,zero,-1,-1,s,s,0,0,0);
while(qi<Q.length&&!ans&&!cut){let x=Q[qi++];if(!seen.get(x.key).includes(x.mask))continue;steps++;
for(let side=0;side<2&&!ans&&!cut;side++){let last=side===0?x.e:x.d;for(let z=0;z<f&&!ans&&!cut;z++)if(z!==last){let a=side===0?append(x.a,z):x.a,b=side===1?append(x.b,z):x.b;if(!noncross(a,b))continue;for(let[u,v,p,f]of x.configs){let to=other(z,side===0?u:v);if(to<0)continue;enqueue(a,b,side===0?z:x.e,side===1?z:x.d,side===0?to:u,side===1?to:v,1-p,x.mask|hit[side===0?v:u][z],moveFlux(z,side,side===0?u:v,f));if(ans||cut)break}}}}
return {ok:ans?true:cut?null:false,states,steps,keys:seen.size}
}return solve
