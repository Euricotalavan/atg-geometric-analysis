
function solve(g,max=350000){const {n,E,req}=g,f=E.length,ALL=(1<<req.length)-1;
let ce=-1;if(g.kind){const ord=f-(g.root>=0?1:0);for(let i=0;i<ord;i++){let[u,v]=E[i];let seen=new Set([u]);let k;do{k=seen.size;for(let j=0;j<ord;j++)if(j!==i){let[x,y]=E[j];if(seen.has(x))seen.add(y);if(seen.has(y))seen.add(x)}}while(seen.size!==k);if(seen.has(v)){ce=i;break}}if(ce<0)throw Error("no cycle")}
let loop=ce>=0&&E[ce][0]===E[ce][1];function xor(mask,b){let t=0;for(let i=0;i<(loop?4:2);i++)if(mask>>i&1)t|=1<<(i^b);return t}const hit=Array.from({length:n},()=>Array(f).fill(0));for(let i=0;i<req.length;i++)hit[req[i][0]][req[i][1]]=1<<i;
function list(e,s){return e<0?[s]:E[e][0]===E[e][1]?[E[e][0]]:E[e]}
function nc(l,r){let w=l+[...r].reverse().join("");if(g.kind&&w.length){let runs=[];for(let c of w)if(runs.at(-1)!==c)runs.push(c);if(runs.length>1&&runs[0]===runs.at(-1))runs.pop();if(new Set(runs).size!==runs.length)return false;}for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){if(w[i]===w[j])continue;let k=w.indexOf(w[i],j+1);if(k>=0&&w.indexOf(w[j],k+1)>=0)return false}return true}
let seen=new Map,states=0,steps=0,stop=false,ans=null,path=[];
for(let s=0;s<n&&!stop&&!ans;s++){
function dfs(l,r,e,d,p,h,flux){let U=list(e,s),V=list(d,s);if(e>=0&&U.length===1)p|=xor(p,1|(loop&&e===ce?2:0));if(d>=0&&V.length===1)p|=xor(p,1|(loop&&d===ce?2:0));if(e>=0)for(let v of V)h|=hit[v][e];if(d>=0)for(let u of U)h|=hit[u][d];let key=s+"/"+l+"/"+r+"/"+p+"/"+flux;let old=seen.get(key)||[];if(old.some(x=>(x&h)===h))return;old=old.filter(x=>(x&h)!==x);old.push(h);seen.set(key,old);states++;if(states>max){stop=true;return}
let ends=U.filter(x=>V.includes(x));function good(t){let b=(t!==U[0]?1:0)^(t!==V[0]?1:0),ff=flux+(!loop&&ce>=0&&e===ce&&t!==U[0]?1:0)-(!loop&&ce>=0&&d===ce&&t!==V[0]?1:0);return (xor(p,b)&(loop?8:2))!==0&&(!g.kind||loop||Math.abs(ff)===1)}
if(h===ALL&&ends.some(good)){ans={start:s,phases:path.slice(),end:ends.find(good),p,flux};return}
for(let i=0;i<req.length;i++)if(!(h>>i&1)){let tar=req[i][1];if(tar!==e&&tar!==d&&!nc(l+tar,r)&&!nc(l,r+tar))return}
steps++;for(let side=0;side<2;side++){let W=side===0?U:V,wlast=side===0?e:d;for(let z=0;z<f;z++)if(z!==wlast){let Z=list(z,s),joints=W.filter(x=>Z.includes(x));if(!joints.length)continue;let ll=side===0?l+z:l,rr=side===1?r+z:r;if(!nc(ll,rr))continue;let ps=[];for(let j of joints){let b=(j!==W[0]?1:0)^(j!==Z[0]?1:0)^(Z.length===1?1|(loop&&z===ce?2:0):0),pp=xor(p,b),ff=flux+(!loop&&ce>=0?(side===0?1:-1)*((wlast===ce&&j!==W[0]?1:0)-(z===ce&&j!==Z[0]?1:0)):0),sig=pp+"/"+ff;if(ps.includes(sig))continue;ps.push(sig);path.push([side,z,j]);dfs(ll,rr,side===0?z:e,side===1?z:d,pp,h,ff);path.pop();if(stop||ans)return}}}
}dfs("","",-1,-1,1,0,0)
}
return {ok:ans?true:stop?null:false,states,steps,keys:seen.size,witness:ans}
}return solve
