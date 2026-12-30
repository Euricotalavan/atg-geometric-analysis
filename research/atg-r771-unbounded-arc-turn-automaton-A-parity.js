
function solve(g,max=350000){const {n,E,req}=g,f=E.length,ALL=(1<<req.length)-1,hit=Array.from({length:n},()=>Array(f).fill(0));for(let i=0;i<req.length;i++)hit[req[i][0]][req[i][1]]=1<<i;
function list(e,s){return e<0?[s]:E[e][0]===E[e][1]?[E[e][0]]:E[e]}
function nc(l,r){let w=l+[...r].reverse().join("");for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){if(w[i]===w[j])continue;let k=w.indexOf(w[i],j+1);if(k>=0&&w.indexOf(w[j],k+1)>=0)return false}return true}
let seen=new Map,states=0,steps=0,stop=false,ans=null,path=[];
for(let s=0;s<n&&!stop&&!ans;s++){
function dfs(l,r,e,d,p,h){let U=list(e,s),V=list(d,s);if(e>=0)for(let v of V)h|=hit[v][e];if(d>=0)for(let u of U)h|=hit[u][d];let key=s+"/"+l+"/"+r+"/"+p;let old=seen.get(key)||[];if(old.some(x=>(x&h)===h))return;old=old.filter(x=>(x&h)!==x);old.push(h);seen.set(key,old);states++;if(states>max){stop=true;return}
let ends=U.filter(x=>V.includes(x));if(h===ALL&&ends.some(t=>p===2||((p^(t!==U[0]?1:0)^(t!==V[0]?1:0))===1))){ans={start:s,phases:path.slice(),end:ends.find(t=>p===2||((p^(t!==U[0]?1:0)^(t!==V[0]?1:0))===1)),p};return}
for(let i=0;i<req.length;i++)if(!(h>>i&1)){let tar=req[i][1];if(tar!==e&&tar!==d&&!nc(l+tar,r)&&!nc(l,r+tar))return}
steps++;for(let side=0;side<2;side++){let W=side===0?U:V,wlast=side===0?e:d;for(let z=0;z<f;z++)if(z!==wlast){let Z=list(z,s),joints=W.filter(x=>Z.includes(x));if(!joints.length)continue;let ll=side===0?l+z:l,rr=side===1?r+z:r;if(!nc(ll,rr))continue;let ps=[];for(let j of joints){let pp=p===2||Z.length===1?2:p^(j!==W[0]?1:0)^(j!==Z[0]?1:0);if(ps.includes(pp))continue;ps.push(pp);path.push([side,z,j]);dfs(ll,rr,side===0?z:e,side===1?z:d,pp,h);path.pop();if(stop||ans)return}}}
}dfs("","",-1,-1,0,0)
}
return {ok:ans?true:stop?null:false,states,steps,keys:seen.size,witness:ans}
}return solve
