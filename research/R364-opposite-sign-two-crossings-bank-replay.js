// Exact finite bank trace for the opposite-sign two-double-point roster.
// Run with Node or V8; no dependencies, no numerical geometry.
const rows=["0123","0132","0213","0231","0312","0321"];
const rosters=[["AB","AB"],["AB","BA"],["AAB","B"],["ABA","B"],["BAA","B"],["AA","BB"],["AABB",""],["ABAB",""],["ABBA",""]];
const expect=[
 ["D42D","SSSS","DSSS","SSSS","SSSD","D24D"],
 ["SSSS","D24D","DSSS","D42D","SSSD","SSSS"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"],
 ["D33D","D33D","SSSS","D33D","SSSS","D33D"],
 ["SSSS","SSSS","SSSS","SSSS","SSSS","SSSS"]
];
const totals={S:0,D:0,H2:0,H3:0,H4:0};
function assert(ok,msg){if(!ok)throw Error(msg)}
for(const [jR,words] of rosters.entries()){
 const result=[];
 for(const row of rows){
  let outcomes="";
  for(const code of ["00","01","10","11"]){
   const adj={};const edge=(i,j)=>{(adj[i]??=[]).push(j);(adj[j]??=[]).push(i)};
   const N={A:0,B:0},out={},allEdges=[];
   for(const [i,w] of words.entries()){
    const v=[...w].map(x=>({u:x+N[x],chart:N[x]++}));
    const ends=i===0?[1,0]:[2,3];
    if(v.length===0){const [a,b]=ends;edge("old"+a+"before","old"+b+"after");edge("old"+a+"after","old"+b+"before");allEdges.push(["old"+a+"before","old"+a+"after"]);continue}
    out[ends[0]]=[v[0].u+"i",v[0].chart];out[ends[1]]=[v.at(-1).u+"o",v.at(-1).chart];
    for(let q=0;q+1<v.length;q++){
     const a=v[q].u+"o",b=v[q+1].u+"i",same=v[q].chart===v[q+1].chart;
     edge(a+"L",b+(same?"R":"L"));edge(a+"R",b+(same?"L":"R"));allEdges.push([a+"L",a+"R"]);
    }
   }
   for(const [k,[ray,chart]] of Object.entries(out)){
    const leftBefore=(+k>1?1:0)!==chart;
    edge("old"+k+(leftBefore?"before":"after"),ray+"L");
    edge("old"+k+(leftBefore?"after":"before"),ray+"R");
    allEdges.push([ray+"L",ray+"R"]);
   }
   for(const [i,u] of ["A","B"].entries()){
    const star=code[i]==="0"?["0i","1i","0o","1o"]:["0i","1o","0o","1i"];
    for(let j=0;j<4;j++)edge(u+star[j]+"L",u+star[(j+1)%4]+"R");
   }
   for(let j=0;j<4;j++){
    edge("old"+row[j]+"after","I"+j);edge("old"+row[(j+1)%4]+"before","I"+j);
   }
   assert(Object.values(adj).every(v=>v.length===2),"not a bank circuit");
   const comps=[],componentId={},seen=new Set();
   for(const node of Object.keys(adj)){
    if(seen.has(node))continue;
    const r=[],st=[node];
    while(st.length){const v=st.pop();if(seen.has(v))continue;seen.add(v);r.push(v);componentId[v]=comps.length;st.push(...adj[v]);}
    comps.push(r);
   }
   const old=comps.map(c=>c.some(x=>x[0]==="I")), graph=comps.map(()=>[]);
   for(const [a,b] of allEdges){const i=componentId[a],j=componentId[b];assert(i!==undefined&&j!==undefined,"missing bank");graph[i].push(j);graph[j].push(i);}
   const degS=graph.some((v,i)=>old[i]&&v.includes(i)), D=old.filter(Boolean).length,K=old.length-D;
   if(degS){outcomes+="S";totals.S++;continue;}
   if(!K){assert(D===3,"new all-visible roster");outcomes+="D";totals.D++;continue;}
   assert(K===1&&D>=2&&D<=4,"new hidden roster");
   const colors=Array(graph.length).fill(-1);
   for(let j=0;j<graph.length;j++)if(colors[j]<0){
    let q=[j];colors[j]=0;
    for(let l=0;l<q.length;l++){let i=q[l];for(const k of graph[i]){if(colors[k]<0){colors[k]=1-colors[i];q.push(k);}assert(colors[k]!==colors[i],"hidden graph not bipartite");}}
   }
   outcomes+=D;totals["H"+D]++;
  }
  result.push(outcomes);
 }
 assert(result.join(",")===expect[jR].join(","),"table row mismatch");
 if(typeof console!=="undefined") console.log(words.join("/"),result.join(" "));
}
assert(JSON.stringify(totals)==='{"S":180,"D":20,"H2":4,"H3":8,"H4":4}',"unexpected totals");
if(typeof console!=="undefined") console.log("PASS (216 slots)",totals);
return totals;
