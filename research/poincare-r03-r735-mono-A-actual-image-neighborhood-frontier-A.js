const V=[[0,1],[3,4],[6,7],[9,10],[2,8],[5,11]],tok=(o,r,h)=>4*o+2*r+h,l=o=>o%3===2?'x':o<6?'y':'z';
function ck(x){if(!x)throw Error("assert")}
function one(row){
 let ep=Array.from({length:12},(_,o)=>{let v=o/3|0,j=o%3,z=[3*v+(j+2)%3,3*v+j];return row.sg[o]>0?z:z.reverse()});
 let rot=Array(48),mate=Array(48),own=Array(48),fo=Array(48);
 for(let o=0;o<12;o++)for(let r=0;r<2;r++)for(let h=0;h<2;h++)own[tok(o,r,h)]=ep[o][r];
 for(let v=0;v<4;v++)for(let j=0;j<3;j++){
 let z=3*v+j,a=z,b=3*v+(j+1)%3,r=ep[a].indexOf(z),s=ep[b].indexOf(z),cy=[tok(a,r,0),tok(b,s,0),tok(a,r,1),tok(b,s,1)];
 cy.forEach((t,i)=>rot[t]=cy[(i+1)%4])}
 for(let h of[0,1])for(let[a,b]of h?row.H.flat():V)for(let r=0;r<2;r++){let x=tok(a,r,h),y=tok(b,r,h);mate[x]=y;mate[y]=x}
 let seen=new Set,fs=[];
 for(let root=0;root<48;root++)if(!seen.has(root)){
 let q=[root];seen.add(root);for(let x of q)for(let y of[rot[x],mate[x]])if(!seen.has(y)){seen.add(y);q.push(y)}
 let vs=[...new Set(q.map(x=>own[x]))].sort((a,b)=>a-b),comp=vs.join()==='0,3'?'Y':vs.join()==='6,9'?'Z':'C',done=new Set;
 for(let x of q)if(!done.has(x)){
 let walk=[],cs=[],t=x;do{done.add(t);fo[t]=fs.length;walk.push(t);let u=mate[t],w=rot[u],v=own[u]/3|0,j=own[u]%3;
 let a=(u/4|0)%3===j?u:w,b=a===u?w:u;
 ck(own[w]===own[u]&&(a/4|0)%3===j&&(b/4|0)%3===(j+1)%3);
 cs.push({v,j,mask:((a%2)<<((j+1)%3))|((b%2)<<((j+2)%3)),c:a%2+b%2});t=w;
 }while(t!==x);let c=cs[0].c;ck(cs.every(a=>a.c===c));
 let mark=walk.length===1&&own[walk[0]]%3===0&&walk[0]%2===0?1:0,types=[...new Set(walk.map(t=>l(t/4|0)).filter(a=>a!=='x'))];
 let typ=c===2&&comp==='C'?(ck(walk.length===2&&types.length===1),types[0]):null;
 fs.push({comp,walk,c,mark,typ,cs})}}
 let by=(c,g)=>fs.map((f,i)=>[f,i]).filter(([f])=>f.c===c&&f.comp===g).map(([f,i])=>i);
 let badY=by(2,'Y'),badZ=by(2,'Z'),Y=by(2,'C').filter(i=>fs[i].typ==='y'),Z=by(2,'C').filter(i=>fs[i].typ==='z');
 ck(fs.length===18&&badY.length===1&&badZ.length===1&&Y.length===2&&Z.length===2);
 function compute(k,merges){
 let ids=fs.map((f,i)=>[f,i]).filter(([f])=>[0,1].includes(k-f.c)).map(([f,i])=>i);
 let p=Array.from({length:18},(_,i)=>i),F=i=>p[i]===i?i:p[i]=F(p[i]),J=(a,b)=>p[F(a)]=F(b),E=[];
 for(let h of[0,1])for(let[a,b]of h?row.H.flat():V){
 let role=[0,1].map(r=>[fo[tok(a,r,h)],fo[tok(b,r,h)]]),get=(r,c)=>role[r].find(i=>fs[i].c===c),e=[];
 if(k===h)e.push([get(0,h),get(1,h)]);
 if(k===h+1)e.push([get(0,h),get(1,h+1)],[get(0,h+1),get(1,h)]);
 if(k===h+2)e.push([get(0,h+1),get(1,h+1)]);
 for(let pair of e){ck(pair.every(i=>ids.includes(i)));J(...pair);E.push(pair)}}
 let m=k>=2?merges:[];for(let pair of m){ck(pair.every(i=>ids.includes(i)));J(...pair)}
 let parts={};for(let i of ids)(parts[F(i)]??=[]).push(i);let all=[],seenC=new Set;
 for(let z of Object.values(parts)){
 let es=E.filter(([a])=>z.includes(a)),mm=m.filter(([a])=>z.includes(a)),cc=new Map;
 ck(es.every(([a,b])=>z.includes(b))&&mm.every(([a,b])=>z.includes(b)));
 for(let i of z)for(let {v,j,mask}of fs[i].cs){let c=8*v+(mask|((k-fs[i].c)<<j));cc.set(c,(cc.get(c)??0)+1)}
 ck([...cc.values()].every(n=>n===3));
 for(let c of cc.keys()){ck(!seenC.has(c));seenC.add(c)}
 let chi=z.length-2*mm.length-es.length+cc.size,g=(2-chi)/2;ck(Number.isInteger(g)&&g>=0);
 all.push({g,chi,F:z.length,E:es.length,V:cc.size,merges:mm.length,marks:z.reduce((n,i)=>n+fs[i].mark,0),faceRims:z.map(i=>fs[i].walk.length).sort((a,b)=>a-b)})}
 ck(seenC.size===[1,3,3,1][k]*4);return all.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))}
 let base=[0,1,2,3].map(k=>compute(k,[]));ck(base.map(x=>x.length).join()==='2,3,3,2'&&base.flat().every(x=>x.g===0));
 let out=[];for(let longY of Y)for(let longZ of Z)for(let cross of[0,1]){
 let m=cross?[[badY[0],longZ],[badZ[0],longY]]:[[badY[0],longY],[badZ[0],longZ]],surfaces=[0,1,2,3].map(k=>compute(k,m));
 let g=surfaces.map(a=>a.map(x=>x.g).join());ck(g.join('|')===(cross?'0,0|0,0,0|0|1':'0,0|0,0,0|0|1,1'));
 out.push({cross,longY:fs[longY].walk.slice().sort((a,b)=>a-b),longZ:fs[longZ].walk.slice().sort((a,b)=>a-b),surfaces})}
 return{sg:row.sg,H:row.H,base,rows:out.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))}
}
return rows.map(one).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));