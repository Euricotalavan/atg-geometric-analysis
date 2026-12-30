return (()=>{const orders=[[6,7,8,9],[6,7,9,8],[6,8,7,9],[6,8,9,7],[6,9,7,8],[6,9,8,7]],out=[];
const flip=(x)=>x===0?-1:1;
for(let len=0;len<7;len++){let stat={k:len,all:0,conn:0,plane:0,big:0,ribbon:0,pureFree:0,signed:0,rows:[]};let other=6-len;
for(let first=0;first<4;first++){let sr=first>>1,sc=first&1;if((len>0?sr:sc)!==0)continue;
let lower=[];for(let i=0;i<len;i++)lower.push(sr^(i&1));for(let i=0;i<other;i++)lower.push(sc^(i&1));if(lower.reduce((a,b)=>a+b,0)!==3)continue;
let colors=[len?1-sr:sr,len?sr^(len&1):1-sr,other?1-sc:sc,other?sc^(other&1):1-sc];
let visits=[0,0],choices=lower.map(z=>{let m=visits[z]++;return [m===2?1:0,m===0?1:2].map(x=>x+3*z)});
for(let bits=0;bits<64;bits++){let tr=[[6],[10],[8],[13]];for(let i=0;i<6;i++)for(let j=0;j<2;j++)tr[(i<len?0:2)+j].push(choices[i][j^((bits>>i)&1)]);[7,11,12,9].forEach((x,i)=>tr[i].push(x));
for(let order of orders){if(order.some((x,i)=>colors[x-6]===colors[order[(i+1)%4]-6]))continue;stat.all+=64;
let n=0,dst=[],src=[],line=Array.from({length:6},()=>[]),leg=Array(14).fill(-1),join=Array.from({length:14},()=>new Set());const edge=(a,b)=>{let x=n;n+=2;src[x]=a;dst[x]=b;src[x+1]=b;dst[x+1]=a;join[a].add(b);join[b].add(a);return x};
for(let j=0;j<4;j++){let a=tr[j],ds=[];for(let i=1;i<a.length;i++)ds.push(edge(a[i-1],a[i]));leg[a[0]]=ds[0];leg[a.at(-1)]=ds.at(-1)^1;for(let i=1;i<a.length-1;i++)line[a[i]].push([ds[i-1]^1,ds[i],j,tr[j^1][i]])}
let rim=order.map((a,i)=>edge(a,order[(i+1)%4]));if(n!==40)throw Error();let reached=new Set([6]);for(let j=0;j<14;j++)for(let v of reached)for(let w of join[v])reached.add(w);if(reached.size!==14)continue;stat.conn+=64;
for(let mask=0;mask<64;mask++){let next=Array(40);const cyc=a=>a.forEach((x,i)=>next[x]=a[(i+1)%a.length]);for(let i=0;i<6;i++){let [a,b]=line[i];cyc(mask&(1<<i)?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]])}for(let i=0;i<4;i++)cyc([rim[(i+3)%4]^1,rim[i],leg[order[i]]]);for(let i=10;i<14;i++)cyc([leg[i]]);
let mark=new Uint8Array(40),raw=[];for(let start=0;start<40;start++){if(mark[start])continue;let f=[],x=start;do{if(mark[x])throw Error();mark[x]=1;f.push(x);x=next[x^1]}while(x!==start);raw.push(f)}if(raw.length!==8)continue;let exterior=raw.findIndex(f=>f.includes(rim[0]));if(raw[exterior].length!==4||rim.some(x=>!raw[exterior].includes(x)))throw Error();stat.plane++;
let fs=raw.filter((_,i)=>i!==exterior).map(f=>f.map(d=>src[d])),B=fs.some(f=>f.length===2&&f.every(v=>v<6)),R=fs.some(f=>f.length===2&&f.every(v=>v>=6&&v<=9));if(B)stat.big++;if(R)stat.ribbon++;if(B||R)continue;stat.pureFree++;
let normal=[];for(let r of [-1,1]){let local=[];for(let i=0;i<6;i++){let [a,b]=line[i],u=a[3],v=b[3],perm=(u-i)*(v-i)*(v-u)>0?1:-1; // Vandermonde sign of (i,u,v)
let firstDir=a[2]%2?-1:1,secondDir=b[2]%2?-1:1,sa=a[2]<2?r:1,sb=b[2]<2?r:1; // compare actual cyclic outgoing half-ray order
let pos=0,x=a[1];while(x!==b[1]){x=next[x];pos++;if(pos>3)throw Error()}let obs=pos===1?1:pos===3?-1:0;if(!obs)throw Error();
local.push(obs*firstDir*secondDir*sa*sb*perm)}
normal.push(local);if(local[0]===local[1]&&local[1]===local[2]&&local[3]===local[4]&&local[4]===local[5])stat.signed++}
stat.rows.push({sr,sc,bits,order,rot:mask,tracks:tr,fs,normal})
}
}
}
}out.push(stat)}return out})()