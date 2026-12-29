function run(input){
let rows=[],tested=0,accepted=0,invalid=0;
function heap(arr){let a=arr.slice(),out=[a.slice()],n=a.length,c=Array(n).fill(0),i=1;while(i<n){if(c[i]<i){let k=i%2===0?0:c[i];[a[k],a[i]]=[a[i],a[k]];out.push(a.slice());c[i]++;i=1}else{c[i]=0;i++}}return out;}
for(let idx=0;idx<input.length;idx++){
const {o,l,E}=input[idx],n=E.length;
// Each halfedge d = vertex offset+local side; chord vertex incoming/outgoing, own arc index sorted.
let vpos=[];o.forEach((x,i)=>vpos[x]=i);let N=4*n+30,turn=Array(N),mate=Array(N);
function bind(x,y){mate[x]=y;mate[y]=x}
for(let i=0;i<10;i++){
 let x=4*n+3*o[i],y=4*n+3*o[(i+1)%10];
 // endpoint slots: chord, CCW, CW
 bind(x+1,y+2);
 // clockwise turn after reversing an incoming dart (reverse of input disk orientation)
 turn[x]=x+1;turn[x+1]=x+2;turn[x+2]=x;
}
function dart(j,a,s){let k=E[j][0]===a?0:2;return 4*j+k+s} // 0 incoming,1 outgoing
for(let j=0;j<n;j++){
 const [a,b]=E[j],oa=E[j].map(x=>vpos[2*x]),ob=E[j].map(x=>vpos[2*x+1]);
 // b-start on the clockwise or counterclockwise interval on boundary relative to a-start
 const inside=(oa[1]-oa[0]+10)%10 < (ob[0]-oa[0]+10)%10;
 // use CLOCKWISE successor; cyclic signs independent of arc order
 let d=4*j,t=inside?[d,d+3,d+1,d+2]:[d,d+2,d+1,d+3];
 for(let k=0;k<4;k++)turn[t[k]]=t[(k+1)%4];
}
const per=Array.from({length:5},(_,a)=>heap(E.flatMap((e,j)=>e[0]===a||e[1]===a?[j]:[])));
let tot=per.reduce((t,p)=>t*p.length,1);
for(let code=0;code<tot;code++){
 tested++;
 let z=code,ord=[];
 for(let a=0;a<5;a++){ord.push(per[a][z%per[a].length]);z=Math.floor(z/per[a].length)}
 for(let a=0;a<5;a++){let p=4*n+6*a;for(let j of ord[a]){bind(p,dart(j,a,0));p=dart(j,a,1)}bind(p,4*n+6*a+3)}
 // directed turn cycles
 let seen=new Uint8Array(N),F=0;
 for(let s=0;s<N;s++)if(!seen[s]){F++;for(let d=s;!seen[d];d=turn[mate[d]])seen[d]=1}
 if(F!==n+7)continue;
 accepted++;
 // direct selected arc other-slot bit toggles; all even endpoints actual extreme.
 let type=Array(n).fill(-1),edges=[];
 let good=true;
 for(let a=0;a<5;a++){
 let bits=0,v=2*a;
 for(let j of ord[a]){
   let b=E[j][0]===a?E[j][1]:E[j][0],flip=1<<l[b],k=(bits&~flip)===0?0:1;
   if(type[j]>=0&&type[j]!==k)good=false;type[j]=k;
   if(bits===0)edges.push({v:[v,10+j],a});
   bits^=flip;v=10+j;
 }
 if(bits===0)edges.push({v:[v,2*a+1],a});
 // central last end has zero other-bits, mixed last end weight1
 if(((bits&1)+((bits>>1)&1)+((bits>>2)&1))!==(a===0?0:1))good=false;
 }
 if(!good){invalid++;continue;}
 const adj=Array.from({length:10+n},()=>[]);
 for(let k=0;k<edges.length;k++){const {v}=edges[k];adj[v[0]].push(k);adj[v[1]].push(k)}
 const visited=new Set(),P=[],loops=[];
 function trace(s,first){let v=s,V=[s],A=[];do{let k=first;first=-1;if(k<0)k=adj[v].find(k=>!visited.has(k));if(k===undefined)throw Error("path missing edge");visited.add(k);let e=edges[k];A.push(e.a);v=e.v[0]===v?e.v[1]:e.v[0];V.push(v);if(v<10||v===s)break;}while(true);return {v:V,a:A}}
 for(let v=0;v<10;v++)if(adj[v].length===1&&!visited.has(adj[v][0]))P.push(trace(v,adj[v][0]));
 while(visited.size<edges.length){let k=edges.findIndex((e,k)=>!visited.has(k));loops.push(trace(edges[k].v[0],k));}
 rows.push({idx,ord:ord.map(a=>[...a]),h:type.flatMap((v,i)=>v===0?[i]:[]),P,loops});
}}
return {tested,accepted,invalid,rows};}
return run(input);