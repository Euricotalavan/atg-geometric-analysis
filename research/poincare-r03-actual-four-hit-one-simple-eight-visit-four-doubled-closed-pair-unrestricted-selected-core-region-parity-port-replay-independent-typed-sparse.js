// R683 independent typed-ray selected-core sphere/dual winding and sparse region parity.
const N=8,F=6;
function allmatch(a){if(a.length===0)return [[]];let x=a[0],ans=[];for(let y of a.slice(1))for(let rest of allmatch(a.filter(t=>t!==x&&t!==y)))ans.push([[x,y],...rest]);return ans;}
const pairsE=allmatch([0,1,2,3,4,5,6,7]),pairsO=[[]];
const maskSubs=(k)=>Array.from({length:16},(_,i)=>i).filter(i=>i.toString(2).replace(/0/g,'').length===k);
const ray=(r,i,s)=>[r,i,s].join(":");
const parse=x=>x.split(":").map(Number);
function twin(x){let [r,i,s]=parse(x);return ray(r,(i+(s===0?1:7))%8,1-s);}
function key(x){let [r,i,s]=parse(x);return 2*(8*r+(s===0?i:(i+7)%8))+s;}
function build(ps,mask,orient,rotation){
 let P=Array.from({length:12},()=>[]),pos=[Array(8),Array(8)],returns=[];
 function put(l,r,i){P[l].push(ray(r,i,0),ray(r,i,1));pos[r][i]=l;}
 for(let l=0;l<4;l++){
  let a=ps[l][0],b=ps[l][1],c=4+2*l,d=c+1;
  if(mask>>l&1){put(c,0,a);put(d,0,b);put(l,1,a);put(l,1,b);returns.push([a,b]);}
  else if(orient>>l&1){put(l,0,a);put(c,1,a);put(d,0,b);put(l,1,b);}
  else{put(c,0,a);put(l,1,a);put(l,0,b);put(d,1,b);}
 }
 let su=new Map(),orig=new Map(),all=[];
 for(let p=0;p<P.length;p++){
  let L=P[p];for(let x of L){orig.set(x,p);all.push(x);}
  if(L.length===4){ // First A incidence is ordered role first, then position.
   let H=[L.slice(0,2),L.slice(2)].sort((u,v)=>parse(u[0])[0]-parse(v[0])[0]||parse(u[0])[1]-parse(v[0])[1]);
   let [u,v]=H;L=(rotation>>p&1)?[u[0],v[1],u[1],v[0]]:[u[0],v[0],u[1],v[1]];
  }
  for(let i=0;i<L.length;i++)su.set(L[i],L[(i+1)%L.length]);
 }
 all.sort((a,b)=>key(a)-key(b));let side=new Map(),faces=[];
 for(let a of all)if(!side.has(a)){let u=a,W=[];do{if(side.has(u))throw Error("closed.");W.push(u);side.set(u,faces.length);u=su.get(twin(u));}while(u!==a);faces.push(W);}
 if(faces.length!==6)return null;
 let q=faces.map(w=>w.reduce((s,x)=>s+(orig.get(x)<4),0)),adj=[];
 for(let l=0;l<4;l++)adj.push([P[4+2*l].map(x=>side.get(x)),P[5+2*l].map(x=>side.get(x))]);
 return {q,adj,faces,orig,side,returns};
}
function winds(c,e,pred,mod2=false){
 let graph=Array.from({length:F},()=>[]);
 for(let r=0;r<2;r++)for(let i=0;i<8;i++){
  let z=ray(r,i,0),a=c.side.get(z),b=c.side.get(twin(z)),x=pred(r,i)?1:0;
  graph[a].push([b,-x]);graph[b].push([a,x]);
 }
 let w=Array(F).fill(null),Q=[e];w[e]=0;
 for(let i=0;i<Q.length;i++)for(let [b,x] of graph[Q[i]]){let v=w[Q[i]]+x;if(mod2)v=(v+2)%2;if(w[b]===null){w[b]=v;Q.push(b);}else if(w[b]!==v)throw Error("dual");}
 if(w.includes(null))throw Error("incomplete dual");return w;
}
function* assign(count,rest,ans=[]){if(!count.length){if(rest===0)yield ans;return;}let [first,...tail]=count;for(let n=0;n<=rest;n++)if(first(n))yield* assign(tail,rest-n,[...ans,n]);}
function* perm(count,a=[]){if(a.length===4){yield a;return;}
 for(let i=0;i<count.length;i++)if(count[i]){count[i]--;yield* perm(count,[...a,i]);count[i]++;}}
function listTips(C,ex){
 let w=[winds(C,ex,r=>r===0),winds(C,ex,r=>r===1)],g=C.returns.map(([a,b])=>winds(C,ex,(r,i)=>r===1&&a<=i&&i<b,true)),out=[];
 let test=C.q.map((q,f)=>j=>f===ex||(q+3*j>=4&&(q+3*j)%2===0));
 for(let j of assign(test,4)){
  let X=0;for(let f=0;f<6;f++)if(f!==ex)X+=C.q[f]+3*j[f]-4;if(X>6)continue;
  if(j.reduce((s,n,i)=>s+(w[0][i]!==0?n:0),0)!==2)continue;
  if(g.some(v=>j.reduce((s,n,i)=>s+n*v[i],0)%2===0))continue;
  for(let t of perm(j)){let ok=false;for(let m of [0,1]){let a=0,b=0;for(let k=0;k<4;k++){let sign=k===m?-1:1;a+=sign*w[0][t[k]];b+=sign*w[1][t[k]];}if(Math.abs(a)===Math.abs(b))ok=true;}if(ok)out.push(t);}
 }return out.sort((a,b)=>a.join("").localeCompare(b.join("")));
}
const code=(c,a,b)=>36*c+6*a+b;
function xor(u,v){let a=new Set(u);for(let b of v)if(a.has(b))a.delete(b);else a.add(b);return [...a].sort((a,b)=>a-b);}
function event(a,b,n){let out=[];for(let c=0;c<n;c++)for(let O of [[a,b],[b,a]])for(let r=0;r<2;r++)out.push(xor([code(c,O[0][0],O[1][r])],[code(c,O[0][1],O[1][1-r])]));return out;}
function ep(t,e){return xor(xor([code(0,e,t[0])],[code(0,e,t[1])]),xor([code(1,e,t[3])],[code(1,t[2],e)]));}
function join(A,B){let M=new Map();for(let x of A)for(let y of B){let k=xor(x,y).join(",");M.set(k,(M.get(k)||0)+1);}return M;}
function check(T,e,C,n){let a=C.adj.map(([u,v])=>event(u,v,n)),M=join(a[0],a[2]),K=join(a[1],a[3]),nums=[],p=0,t=0;
 for(let U of T){let x=ep(U,e),count=0;for(let [k,m] of K){let v=k===""?[]:k.split(",").map(Number);count+=m*(M.get(xor(x,v).join(","))||0);}
 nums.push(count);if(count){p+=count;t++;}}
 return [p,t,nums];
}
function port(C,ex,t){const count=Array(F).fill(0);for(let p of t)count[p]++;for(let f=0;f<F;f++)if(f!==ex&&!count[f]){
 let walk=C.faces[f].map(x=>C.orig.get(x));
 if(new Set(walk).size!==walk.length)continue;
 let u=[];walk.forEach((x,i)=>{if(x>=4)u.push(i);});if(u.length!==2)continue;
 let [a,b]=u,qa=0,qb=0;for(let k=a+1;k<b;k++)qa+=walk[k]<4;
 for(let k=b+1;k<walk.length;k++)qb+=walk[k]<4;for(let k=0;k<a;k++)qb+=walk[k]<4;
 if(!qa||!qb)return {f,walk,ports:u.map(i=>walk[i])};
 }return null;
}
let tot=[0,0,0,0,0,0,0,0],rows=[],wits=[];
for(let ep of pairsE)for(let op of pairsO){let ps=[...ep,...op].sort((a,b)=>a[0]-b[0]);
for(let own of maskSubs(2))for(let ori=0;ori<16;ori++)if(!(ori&own))for(let z=0;z<16;z++){
 tot[0]++;let C=build(ps,own,ori,z);if(!C)continue;tot[1]++;
 let ne=0,nt=0,ns=0,ts=0,na=0,ta=0;
 for(let ex=0;ex<6;ex++){let T=listTips(C,ex);nt+=T.length;if(!T.length)continue;ne++;
 let s=check(T,ex,C,2),a=check(T,ex,C,3);
 ns+=s[0];ts+=s[1];na+=a[0];ta+=a[1];
 if(a[1])wits.push({ps,own,ori,z,ex,T:T.length,sole:s.slice(0,2),any:a.slice(0,2),W:T.map((t,i)=>[t,a[2][i]]).filter(x=>x[1]).map(([t,n])=>({t,n,bad:port(C,ex,t)}))});
 }
 rows.push([ep.join(""),op.join(""),own,ori,z,ne,nt,ns,ts,na,ta]);tot[2]+=ne;tot[3]+=nt;tot[4]+=ns;tot[5]+=ts;tot[6]+=na;tot[7]+=ta;
}}
return {tot,rows,wits};