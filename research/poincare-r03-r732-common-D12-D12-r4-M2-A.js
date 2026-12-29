// R732 D12+D12+S+S actual r4 W intrinsic register A, canonical 16 slots.
let deg=[6,6,2,2],rho=[],nd=[],p=0;deg.forEach((d,i)=>{for(let j=0;j<d;j++){rho[p+j]=p+(j+1)%d;nd[p+j]=i}p+=d});
const n=16,names=[0,1,2,3,4,5,0,5,4,3,2,1],m=Array(n).fill(-1),stat={total:0,conn:0,cap:0,pair:0,bip:0,bad:0,badMinOne:0},raw=[];
function test(){stat.total++;let c=1;for(let j=0;j<4;j++)for(let i=0;i<n;i++)if(c>>nd[i]&1)c|=1<<nd[m[i]];if(c!==15)return;stat.conn++;
 let cap=[],cl=Array(n).fill(-1);for(let i=0;i<n;i++)if(cl[i]<0){let f=[],x=i;do{cl[x]=cap.length;f.push(x);x=rho[m[x]]}while(x!==i);if(f.length!==4)return;cap.push(f)}stat.cap++;
 let pairs=[],lower=[],pairOK=true,used=new Set;for(let i=0;i<n;i++)if(i<m[i]){let j=m[i];pairs.push([i,j,cl[i],cl[j]]);if(j<12){let a=Math.min(names[i],names[j]),b=Math.max(names[i],names[j]),key=6*a+b;if(a===b||used.has(key))pairOK=false;used.add(key);lower.push([i,j,a,b])}}
 let bip=false,alpha=0;for(let k=0;k<16;k++){let independent=pairs.every(x=>!((k>>x[2]&1)&&(k>>x[3]&1)));if(independent)alpha=Math.max(alpha,k.toString(2).split("1").length-1);if(pairs.every(x=>((k>>x[2]&1)!==(k>>x[3]&1))))bip=true}
 let choices=[];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let inside=x=>x===a||x===b,hi=pairs.filter(x=>inside(x[2])&&inside(x[3])),lo=pairs.filter(x=>!inside(x[2])&&!inside(x[3]));if(hi.length===1&&lo.length===1)choices.push({ch:[a,b],hi:hi[0].slice(0,2),lo:lo[0].slice(0,2),cross:hi[0][0]<6&&hi[0][1]>=6&&hi[0][1]<12})}
 if(pairOK){stat.pair++;if(bip)stat.bip++;else{stat.bad++;if(choices.some(x=>x.cross))stat.badMinOne++}}
 raw.push({m:m.slice(),cap,pairs,lower,pairOK,bip,alpha,choices});
}
function rec(){let i=m.indexOf(-1);if(i<0){test();return}for(let j=i+1;j<n;j++)if(m[j]<0){m[i]=j;m[j]=i;rec();m[i]=m[j]=-1}}rec();
raw.sort((a,b)=>a.m.join(",").localeCompare(b.m.join(",")));return {stat,raw};