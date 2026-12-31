// Actual alternating strip register B: independent outside matching on occurrence sockets + all Dyck pairings.
return (function(){
const lex=(a,b)=>{for(let i=0;i<Math.min(a.length,b.length);i++){if(a[i]!==b[i])return a[i]-b[i]}return a.length-b.length};
const words=(m,pos=0,height=0,w=[])=>{if(pos===2*m)return height?[]:[w];let z=[];if(height<m&&pos+height<2*m)z.push(...words(m,pos+1,height+1,[...w,1]));if(height)z.push(...words(m,pos+1,height-1,[...w,0]));return z};
const treeOptions=(ids)=>{
let ans=[];
function rec(todo,last,inSock,order,mask,links,start){
if(!todo.length){if(order[0]<order.at(-1))ans.push({order,mask,links,ends:[start,inSock^1]});return}
for(let v of todo)for(let bit=0;bit<2;bit++){let enter=2*v+bit;rec(todo.filter(x=>x!==v),v,enter,[...order,v],mask|(bit<<v),last<0?links:[...links,[inSock^1,enter]],last<0?enter:start)}}
rec(ids,-1,-1,[],0,[],-1);return ans};
return [4,5].map(m=>{
let n=2*m,order=Array.from({length:n},(_,i)=>2*i).concat(Array.from({length:n},(_,i)=>2*(n-1-i)+1)),at=Object.fromEntries(order.map((x,i)=>[x,i]));
let local=words(n).map(w=>{let st=[],p=[];for(let i=0;i<w.length;i++)if(w[i])st.push(i);else p.push([st.pop(),i]);p.sort((a,b)=>a[0]-b[0]);let pp=p.map(([a,b])=>[order[a],order[b]]);let loc=Array(2*n).fill(-1);for(let[a,b]of pp){loc[a]=b;loc[b]=a}return {pp,loc,cost:pp.reduce((t,[a,b])=>t+((a&1)!=(b&1)),0),key:order.map(x=>at[loc[x]])}}).sort((a,b)=>lex(a.key,b.key));
let other=(s,pos)=>pos%2?([0,2,1][s]):([1,0,2][s]);
const transport=(s,u,v)=>{let i=u>>1,j=v>>1;if(i<j)for(let t=i+1;t<=j;t++)s=other(s,t);if(i>j)for(let t=i;t>j;t--)s=other(s,t);return s};
let rows=[];
let OA=treeOptions(Array.from({length:m},(_,i)=>2*i)),OB=treeOptions(Array.from({length:m},(_,i)=>2*i+1));for(let A of OA)for(let B of OB){
let pairs=A.links.concat(B.links),ends=[A.ends,B.ends],ext=Array(2*n).fill(-1);for(let[a,b]of pairs){ext[a]=b;ext[b]=a}
let stack=[],bad=false;for(let x of order)if(ext[x]>=0){if(at[x]<at[ext[x]])stack.push(x);else if(stack.pop()!==ext[x]){bad=true;break}}if(bad||stack.length)continue;
let out=[],min=Infinity,count=0;for(let {pp,loc,cost}of local){let seen=Array(2*n).fill(false),paths=[],ok=true;
for(let k=0;k<2;k++){let u=ends[k][0],f=k?0:2,path=[];while(1){if(seen[u]){ok=false;break}seen[u]=true;path.push(u);let v=loc[u];if(seen[v]){ok=false;break}seen[v]=true;path.push(v);f=transport(f,u,v);let next=ext[v];if(next<0){if(v!==ends[k][1]||f!==(k?0:2))ok=false;break}if((v&1)===(next&1))f=other(f,next>>1);u=next}
if(!ok)break;paths.push(path)}if(ok&&seen.every(x=>x)){count++;if(cost<min){min=cost;out=[{cost,pp,paths}]}}}
rows.push({a:A.order,b:B.order,mask:A.mask|B.mask,ends,pairs,best:min,count,out})}
rows.sort((x,y)=>lex(x.a,y.a)||lex(x.b,y.b)||x.mask-y.mask);
return {m,local:local.length,rows};})})()