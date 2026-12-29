// Independent cap-labelled register; enumerate one 945 matching universe, recover native cycles.
const sigma=[1,2,3,4,5,0,7,8,9,6],out={},allowed=new Set(["2,2,6","2,3,5","2,4,4","3,3,4"]);let visited=0;
function rec(left,pairs){if(left.length){const a=left[0];for(let k=1;k<left.length;k++)rec(left.slice(1,k).concat(left.slice(k+1)),pairs.concat([[a,left[k]]]));return}
visited++;let tau=Array(10);for(const [a,b] of pairs){tau[a]=b;tau[b]=a}let rho=tau.map(b=>sigma[b]),native=Array(10).fill(-1),cycles=[];
for(let i=0;i<10;i++)if(native[i]<0){let c=[],x=i;do{native[x]=cycles.length;c.push(x);x=rho[x]}while(x!==i);cycles.push(c)}
const list=cycles.map(c=>c.length).sort((a,b)=>a-b).join();if(!allowed.has(list))return;
const todo=[0],got=new Set([0]);while(todo.length){const q=todo.pop();for(const i of cycles[q])if(!got.has(native[tau[i]])){got.add(native[tau[i]]);todo.push(native[tau[i]])}}if(got.size!==3)return;
const order=cycles.map((c,i)=>i).sort((i,j)=>cycles[i].length-cycles[j].length||cycles[i][0]-cycles[j][0]);const ren=[];order.forEach((q,i)=>ren[q]=i);const v=native.map(q=>ren[q]),E=[0,1,2].map(i=>[v[i],v[i+3]].sort().join("")).sort(),CP=[0,1].map(i=>[v[6+i],v[8+i]].sort().join("")).sort(),key=E.join("/")+"|"+CP.join("/");
if(!out[list])out[list]={count:0,hist:{},raw:[],noSelf:[]};const R=out[list];R.count++;R.hist[key]=(R.hist[key]||0)+1;R.raw.push([tau.join(""),key]);if(E.every(e=>e[0]!==e[1]))R.noSelf.push([tau.join(""),key]);
}rec([...Array(10).keys()],[]);return {matchings:visited,lists:out};