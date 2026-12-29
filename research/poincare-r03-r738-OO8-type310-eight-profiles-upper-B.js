let profiles=[
 {name:"E1",odd:false,C:[[0,4],[1,7],[2,6],[3,5],[8,10,12],[9,11,13],[14],[15]],mono:[],opp:[[0,4],[1,7],[2,6],[3,5],[8,12],[9,13]],shared:[[8,11],[10,13]]},
 {name:"E2",odd:false,C:[[0,4],[1,7],[2,6],[3,5],[8,10],[9,11],[12,14],[13,15]],mono:[],opp:[[0,4],[1,7],[2,6],[3,5]],shared:[[8,11],[12,15]]},
 {name:"E3",odd:false,C:[[0,4],[1,7],[2,6],[3,5],[8],[9],[10,12],[11,13],[14],[15]],mono:[4,5],opp:[[0,4],[1,7],[2,6],[3,5]],shared:[[8,9],[10,13]]},
 {name:"E4",odd:false,C:[[0,4],[1,7],[2,6],[3,5],[8],[9],[10],[11],[12,14],[13,15]],mono:[4,5,6,7],opp:[[0,4],[1,7],[2,6],[3,5],[12,14],[13,15]],shared:[[8,9],[10,11]]},
 {name:"E5",odd:false,C:[[0,4],[1,7],[2,6],[3,5],[8],[9],[10],[11],[12],[13],[14],[15]],mono:[4,5,6,7],opp:[[0,4],[1,7],[2,6],[3,5]],shared:[[8,9],[10,11]]},
 {name:"O1",odd:true,C:[[0,4],[1,7],[2,6],[3,5],[8,10],[9,11],[12,14],[13,15]],mono:[],opp:[[8,10],[9,11],[12,14],[13,15]],shared:[[0,7],[2,5]]},
 {name:"O2",odd:true,C:[[0,4],[1,7],[2,6],[3,5],[8,10],[9,11],[12],[13],[14],[15]],mono:[],opp:[[8,10],[9,11]],shared:[[0,7],[2,5]]},
 {name:"O3",odd:true,C:[[0,4],[1,7],[2,6],[3,5],[8],[9],[10],[11],[12],[13],[14],[15]],mono:[],opp:[],shared:[[0,7],[2,5]]}
];
let rho=[1,2,3,0,5,6,7,4,9,8,11,10,13,12,15,14],nd=[0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,5],all=0,conn=0,rim=0;
for(let p of profiles){p.cap=Array(16);p.C.forEach((a,i)=>a.forEach(x=>p.cap[x]=i));p.O=new Set(p.opp.map(([x,y])=>16*Math.min(x,y)+Math.max(x,y)));p.out=[];p.sc=0;p.uc=0}
let r=Array(16).fill(-1);
function upper(p){let C=p.C,cap=p.cap,mono=new Set(p.mono),e=new Set;for(let i=0;i<16;i++)if(i<r[i]){let a=cap[i],b=cap[r[i]],k=16*Math.min(a,b)+Math.max(a,b);if(e.has(k))return false;e.add(k)}
let vis=new Set,mk=0;for(let i=0;i<C.length;i++)if(!vis.has(i)){let q=[i];vis.add(i);for(let k=0;k<q.length;k++)for(let x of C[q[k]]){let j=cap[r[x]];if(!vis.has(j)){vis.add(j);q.push(j)}}
let marked=q.some(i=>mono.has(i)||C[i].some(x=>cap[r[x]]===i));if(marked){mk++;if(mk>4)return false;let sq=q.filter(i=>!mono.has(i)),mo=q.filter(i=>mono.has(i));if(sq.length!==1||mo.length>2)return false;let j=sq[0],a=C[j];if(a.length===2){let opp=p.O.has(16*Math.min(...a)+Math.max(...a));if(!opp)return false;if(mo.length===0){if(r[a[0]]!==a[1])return false}else if(mo.length!==2||a.some(x=>!mono.has(cap[r[x]])))return false}else if(a.length===1){if(mo.length!==1||!mono.has(cap[r[a[0]]]))return false}else return false;continue}
if(q.length>6)return false;
let M=Array(C.length).fill(-1);
function fit(i,mask){if(i===q.length){let deg=Array(8).fill(0);for(let x=0;x<16;x++)if(x<r[x]&&M[cap[x]]>=0){let a=M[cap[x]],b=M[cap[r[x]]];for(let v=0;v<8;v++)if((v>>(a>>1)&1)===(a&1)&&(v>>(b>>1)&1)===(b&1))deg[v]++}return deg.every(x=>x<=2)}let c=q[i];for(let f=0;f<6;f++)if(!(mask>>f&1)){M[c]=f;let ok=true;for(let x of C[c]){let d=cap[r[x]];if(M[d]>=0&&(M[d]>>1)===(f>>1)){ok=false;break}}if(ok)for(let d of q){let a=C[d];if(M[d]<0)continue;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let x=M[cap[r[a[i]]]],y=M[cap[r[a[j]]]];if(x>=0&&y>=0&&(((x^1)===y)!==p.O.has(16*Math.min(a[i],a[j])+Math.max(a[i],a[j]))))ok=false}}if(ok&&fit(i+1,mask|1<<f))return true;M[c]=-1}return false}
if(!fit(0,0))return false}
return true}
function test(){all++;let n=1;for(let j=0;j<6;j++)for(let i=0;i<16;i++)if(n>>nd[i]&1)n|=1<<nd[r[i]];if(n!==63)return;conn++;let cs=[],p=Array(16),q=Array(16);for(let i=0;i<16;i++)if(p[i]===undefined){let c=[],j=i;while(p[j]===undefined){p[j]=cs.length;q[j]=c.length;c.push(j);j=rho[r[j]]}cs.push(c)}if(cs.length!==2||cs.some(c=>c.length!==8))return;rim++;
for(let P of profiles){let g=P.shared.map(([a,b])=>[r[a],r[b]]);if(!g.every(([a,b])=>p[a]!==p[b])||!cs.every(c=>{let a=g.flat().filter(x=>p[x]===p[c[0]]);return a.length===2&&Math.abs(q[a[0]]-q[a[1]])===4}))continue;P.sc++;if(!upper(P))continue;P.uc++;P.out.push({r:r.slice(),cs,g})}}
function rec(){let i=r.indexOf(-1);if(i<0){test();return}for(let j=i+1;j<16;j++)if(r[j]<0){r[i]=j;r[j]=i;rec();r[i]=r[j]=-1}}rec();for(let p of profiles)p.out.sort((a,b)=>JSON.stringify(a.r).localeCompare(JSON.stringify(b.r)));return{all,conn,rim,P:profiles.map(({name,odd,C,mono,opp,shared,out,sc,uc})=>({name,odd,C,mono,opp,shared,sc,uc,out}))}