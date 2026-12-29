// Independent unrestricted directed F-side walk search with start H+ slot zero;
// no quotient of other disk rotations, no repetition bounds, no square relabeling.
const ds=[4,3,2,2,4,3,2,2],v=[],rho=[],inv=[],start=[];let base=0;
for(let i=0;i<8;i++){start.push(base);for(let j=0;j<ds[i];j++){v.push(i);rho.push(base+(j+1)%ds[i]);inv.push(base+(j+ds[i]-1)%ds[i])}base+=ds[i]}
const allowed=[[],[]];for(let i=0;i<22;i++)if(v[i]!==0&&v[i]!==4)allowed[+(v[i]>=4)].push(i);
let out={faceAttempts:0,partialOK:0,matching:0,connected:0,sphere:0,hist:{},patterns:[],survivors:[]};
function test(F,t0){out.partialOK++;let plus=[],minus=[];for(let i=0;i<22;i++)if(t0[i]===-1)(v[i]<4?plus:minus).push(i);if(plus.length!==minus.length)throw Error("color");
let row={F,count:0,conn:0,sphere:0,hist:{}};out.patterns.push(row);let tau=t0.slice();
function go(j){if(j===plus.length){out.matching++;row.count++;
const adj=Array.from({length:8},()=>[]);for(let i=0;i<22;i++)adj[v[i]].push(v[tau[i]]);let reached=new Set([0]),todo=[0];while(todo.length){let u=todo.pop();for(let w of adj[u])if(!reached.has(w)){reached.add(w);todo.push(w)}}if(reached.size<8)return;out.connected++;row.conn++;
let permutation=tau.map(a=>rho[a]),remaining=new Set([...Array(22).keys()]),lengths=[];while(remaining.size){let a=remaining.values().next().value,k=0;while(remaining.has(a)){remaining.delete(a);k++;a=permutation[a]}lengths.push(k)}
const rim=lengths.sort((a,b)=>a-b).join();out.hist[rim]=(out.hist[rim]||0)+1;row.hist[rim]=(row.hist[rim]||0)+1;
if(rim==="4,4,4,4,6"){out.sphere++;row.sphere++;out.survivors.push({F:F.slice(),tau:tau.join(",")})}return}
for(let k=j;k<minus.length;k++){[minus[j],minus[k]]=[minus[k],minus[j]];let a=plus[j],c=minus[j];tau[a]=c;tau[c]=a;go(j+1);tau[a]=tau[c]=-1;[minus[j],minus[k]]=[minus[k],minus[j]]}}
go(0)}
function walk(F,tau){if(F.length===6){out.faceAttempts++;let a=F[5],c=inv[F[0]];if((tau[a]!==-1&&tau[a]!==c)||(tau[c]!==-1&&tau[c]!==a))return;let t=tau.slice();t[a]=c;t[c]=a;test(F.slice(),t);return}
let a=F[F.length-1];for(let z of allowed[F.length%2])if(!F.includes(z)){let c=inv[z];if((tau[a]!==-1&&tau[a]!==c)||(tau[c]!==-1&&tau[c]!==a))continue;let t=tau.slice();t[a]=c;t[c]=a;walk(F.concat(z),t)}}
walk([start[1]],Array(22).fill(-1));return out;