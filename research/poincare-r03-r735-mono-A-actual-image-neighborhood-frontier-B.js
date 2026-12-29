// Decoder B: explicit source-sector incidence, corner octants, chamber adjacency BFS.
const visible=[[0,1],[3,4],[6,7],[9,10],[2,8],[5,11]],typ=o=>o%3===2?'x':o<6?'y':'z';
const assert=x=>{if(!x)throw Error("sector check")};
function one(row){
 let star=[],D={},pm=[{},{}];
 for(let h=0;h<2;h++)for(let[a,b]of h?row.H.flat():visible){pm[h][a]=b;pm[h][b]=a}
 for(let v=0;v<4;v++)for(let j=0;j<3;j++){
 let q=3*v+j,a=q,b=3*v+(j+1)%3,ar=row.sg[a]>0?1:0,br=row.sg[b]>0?0:1;
 let nodes=[[a,ar,0],[b,br,0],[a,ar,1],[b,br,1]].map(([o,r,h])=>{
 let id=4*o+2*r+h,mate=4*pm[h][o]+2*r+h;
 let d={id,o,r,h,mate,q,v,j};D[id]=d;return d});
 star[q]=nodes;
 }
 let faces=[],face={},done=new Set;
 for(let d of Object.values(D))if(!done.has(d.id)){
 let ds=[],corners=[],x=d;
 do{done.add(x.id);face[x.id]=faces.length;ds.push(x.id);let y=D[x.mate],cy=star[y.q],z=cy[(cy.indexOf(y)+1)%4];
 let c=y.h+z.h,bits=(y.h<<((y.o%3+1)%3))|(z.h<<((z.o%3+1)%3));
 corners.push({v:y.v,bit:1<<y.j,bits,c});x=z;
 }while(x!==d);
 let c=corners[0].c;assert(corners.every(a=>a.c===c));
 let sectors=[...new Set(ds.map(id=>D[id].q))],comp=sectors.every(q=>q===0||q===3)?'Y':sectors.every(q=>q===6||q===9)?'Z':'C';
 assert(comp!=='C'||sectors.every(q=>q%3!==0));
 let mark=ds.length===1&&D[ds[0]].j===0&&D[ds[0]].h===0?1:0,tag=null;
 if(c===2&&comp==='C'){let ts=[...new Set(ds.map(id=>typ(D[id].o)).filter(t=>t!=='x'))];assert(ds.length===2&&ts.length===1);tag=ts[0]}
 faces.push({id:faces.length,c,ds,corners,comp,mark,tag});
 }
 assert(faces.length===18);
 let bad=comp=>faces.filter(f=>f.comp===comp&&f.c===2),Y=faces.filter(f=>f.comp==='C'&&f.tag==='y'),Z=faces.filter(f=>f.comp==='C'&&f.tag==='z');
 assert(bad('Y').length===1&&bad('Z').length===1&&Y.length===2&&Z.length===2);
 const yb=bad('Y')[0].id,zb=bad('Z')[0].id;
 let adjacency=[[],[],[],[]];
 for(let h=0;h<2;h++)for(let[a,b]of h?row.H.flat():visible){
 let F=(r,other)=>[face[4*a+2*r+h],face[4*b+2*r+h]].map(i=>faces[i]).find(f=>f.c===h+other).id;
 for(let sideA of[0,1])for(let sideB of[0,1])adjacency[h+sideA+sideB].push([F(0,sideB),F(1,sideA)]);
 }
 function build(k,merges){
 let fids=faces.filter(f=>f.c===k||f.c===k-1).map(f=>f.id),net=new Map(fids.map(id=>[id,[]])),ann=k>=2?merges:[];
 for(let[a,b]of adjacency[k].concat(ann)){assert(net.has(a)&&net.has(b));net.get(a).push(b);net.get(b).push(a)}
 let vis=new Set,out=[],oct=new Set;
 for(let id of fids)if(!vis.has(id)){
 let q=[id];vis.add(id);for(let x of q)for(let y of net.get(x))if(!vis.has(y)){vis.add(y);q.push(y)}
 let f=q.map(i=>faces[i]),cc={};for(let a of f)for(let p of a.corners){let key=p.v+":"+((a.c===k-1?p.bit:0)|p.bits);cc[key]=(cc[key]??0)+1}
 let keys=Object.keys(cc);assert(keys.every(key=>cc[key]===3&&!oct.has(key)));keys.forEach(key=>oct.add(key));
 let V=keys.length,E=f.reduce((s,a)=>s+a.ds.length,0)/2,F=f.length,n=ann.filter(([a])=>q.includes(a)).length;
 let chi=F-E+V-2*n,g=(2-chi)/2;assert(Number.isInteger(g)&&g>=0);
 out.push({g,chi,F,E,V,merges:n,marks:f.reduce((s,a)=>s+a.mark,0),faceRims:f.map(a=>a.ds.length).sort((a,b)=>a-b)});
 }
 assert(oct.size===4*[1,3,3,1][k]);return out.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
 }
 let base=[0,1,2,3].map(k=>build(k,[])),ans=[];
 assert(base.map(x=>x.length).join()==='2,3,3,2'&&base.flat().every(x=>x.g===0));
 for(let fy of Y)for(let fz of Z)for(let cross=0;cross<2;cross++){
 let m=cross?[[yb,fz.id],[zb,fy.id]]:[[yb,fy.id],[zb,fz.id]],surfaces=[0,1,2,3].map(k=>build(k,m));
 let g=surfaces.map(a=>a.map(x=>x.g).join());assert(g.join('|')===(cross?'0,0|0,0,0|0|1':'0,0|0,0,0|0|1,1'));
 ans.push({cross,longY:fy.ds.slice().sort((a,b)=>a-b),longZ:fz.ds.slice().sort((a,b)=>a-b),surfaces});
 }
 return{sg:row.sg,H:row.H,base,rows:ans.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))};
}
return rows.map(one).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));