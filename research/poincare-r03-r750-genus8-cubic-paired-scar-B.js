const R=[[5,6,7],[3,4,7],[2,4,6],[1,4,5],[1,2,3],[0,3,6],[0,2,5],[0,1,7]],C=Array.from({length:8},(_,j)=>R.flatMap((a,i)=>a.includes(j)?[i]:[]));
let P=[];function paths(i,used,row){if(i===8){let inv=row.reduce((s,x,i)=>s+row.slice(i+1).filter(y=>y<x).length,0);P.push([row,inv%2?-1:1]);return}for(let j of R[i])if(!(used>>j&1))paths(i+1,used|1<<j,[...row,j])}paths(0,0,[]);
let masks=P.map(([r,s])=>[r.reduce((m,j,i)=>{let q=R[i].indexOf(j);return q?m|(1<<(2*i+q-1)):m},0),s]);
let sign=(b,i,j)=>{let q=R[i].indexOf(j);return q&&(b>>(2*i+q-1)&1)?-1:1},dot=x=>{let s=0;while(x){s^=1;x&=x-1}return s};
let nexts=[];for(let v=0;v<256;v++){let T=[];for(let i=0;i<8;i++)for(let s=0;s<2;s++){let list=[0,1,2];if(!((v>>i&1)^s))list.reverse();for(let q=0;q<3;q++)T[6*i+3*s+list[q]]=6*i+3*s+list[(q+1)%3]}nexts.push(T)}
let hist={},unimod=0,raw=[];
function span(D){let seen=new Set,cc=0;for(let u=0;u<16;u++){if(seen.has(u))continue;cc++;let Q=[u];seen.add(u);while(Q.length){let z=Q.pop();for(let h=3*z;h<3*z+3;h++){let w=Math.floor(D[h]/3);if(!seen.has(w)){seen.add(w);Q.push(w)}}}}return cc}
const rid=h=>Math.floor(h/6)*8+R[Math.floor(h/6)][h%3];
for(let b=0;b<65536;b++){let det=masks.reduce((s,[p,v])=>s+v*(dot(b&p)?-1:1),0);if(det!==1&&det!==-1)continue;unimod++;
let D=[],slot=(i,j,dir)=>6*i+R[i].indexOf(j)+(sign(b,i,j)*dir>0?0:3);for(let j=0;j<8;j++){let col=C[j];col.forEach((i,t)=>{let n=col[(t+1)%3],x=slot(i,j,1),y=slot(n,j,-1);D[x]=y;D[y]=x})}let c=span(D),nh=0;
for(let v=0;v<256;v++){let T=nexts[v],P=D.map(x=>T[x]),used=new Uint8Array(48),cycles=[];for(let h=0;h<48;h++)if(!used[h]){let p=h,a=[];while(!used[p]){used[p]=1;a.push(p);p=P[p]}cycles.push(a)}if(16-24+cycles.length!==2*c)continue;nh++;let F=cycles.map(a=>[a.length,[...new Set(a.flatMap(h=>[rid(h),rid(D[h])]))].sort((a,b)=>a-b)]).sort((a,b)=>a[0]-b[0]||a[1].join(',').localeCompare(b[1].join(',')));raw.push({b,v,c,F})}hist[nh]=(hist[nh]||0)+1}
return {unimod,hist,raw};