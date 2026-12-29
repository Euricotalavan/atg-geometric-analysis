// Cap-labelled input independent replay, reconstruct the actual native cycles;
// independently enumerate all opposite-color matchings by in-place permutations.
const sigma=[1,2,3,4,5,0,7,8,9,6],out={rows:[],rawSurvivors:[]};
for(const [key,reg] of rows){let t0=[...key].map(Number),rho=t0.map(b=>sigma[b]),cycles=[],v=Array(10).fill(-1);
for(let i=0;i<10;i++)if(v[i]<0){let q=[],j=i;do{v[j]=cycles.length;q.push(j);j=rho[j]}while(j!==i);cycles.push(q)}
if(cycles.map(c=>c.length).sort((a,b)=>a-b).join()!=="2,3,5")throw Error("native");
let order=cycles.map((c,i)=>i).sort((a,b)=>cycles[a].length-cycles[b].length),ren=[];order.forEach((i,j)=>ren[i]=j);v=v.map(i=>ren[i]);
for(let i=10;i<22;i++){v[i]=i<14?3:4+Math.floor((i-14)/2);rho[i]=i<14?10+(i-9)%4:14+2*Math.floor((i-14)/2)+1-(i-14)%2}
const row={key,counts:[]};
for(let colorO=0;colorO<2;colorO++){
const colors=[1,1,0,colorO,1,1,1,1];let need=6-(colorO===0?4:0);for(let i=4;need>0;i++,need-=2)colors[i]=0;
const P=[],M=[];for(let i=6;i<22;i++)(colors[v[i]]===0?P:M).push(i);if(P.length!==8||M.length!==8)throw Error("color");
const R={total:0,noCC:0,max1CO:0,connected:0,sphere:0,connectedCapHist:{}};
function calc(){R.total++;
const tau=[3,4,5,0,1,2];for(let i=0;i<8;i++){tau[P[i]]=M[i];tau[M[i]]=P[i]}
let nOC=0;for(let i=6;i<=9;i++){if(tau[i]>=6&&tau[i]<=9)return;if(tau[i]>=10&&tau[i]<=13)nOC++}
R.noCC++;if(nOC>1)return;R.max1CO++;
const adj=Array.from({length:8},()=>[]);for(let i=0;i<22;i++)adj[v[i]].push(v[tau[i]]);let q=[0],got=new Set([0]);while(q.length){let z=q.pop();for(const w of adj[z])if(!got.has(w)){got.add(w);q.push(w)}}if(got.size!==8)return;R.connected++;
let permutation=tau.map(b=>rho[b]),todo=new Set([...Array(22).keys()]),lengths=[];while(todo.size){let j=todo.values().next().value,len=0;while(todo.has(j)){todo.delete(j);len++;j=permutation[j]}lengths.push(len)}
const rim=lengths.sort((a,b)=>a-b).join();R.connectedCapHist[rim]=(R.connectedCapHist[rim]||0)+1;if(rim==="4,4,4,4,6"){R.sphere++;out.rawSurvivors.push([key,colorO,tau.join(",")])}}
function perm(j){if(j===M.length){calc();return}for(let k=j;k<M.length;k++){[M[j],M[k]]=[M[k],M[j]];perm(j+1);[M[j],M[k]]=[M[k],M[j]]}}
perm(0);row.counts.push(R);
}out.rows.push(row);}return out;