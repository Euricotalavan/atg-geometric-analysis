// Exact L8/L10 actual canonical word register and signed whole-row type envelope.
const profiles={8:["0400|2020","1210|1210","1210|2020","1210|2101"],10:["0310|0310","0310|1120","0310|1201","0310|2011","1120|1120","1120|1201","1120|2011","1201|1201"]};
function perms(a){let c={};for(let x of a)c[x]=(c[x]??0)+1;let keys=Object.keys(c),R=[];function go(w){if(w.length===a.length){R.push(w);return;}for(let x of keys)if(c[x]){c[x]--;go(w+x);c[x]++;}}go("");return R;}
const pair=[[0,1],[0,2],[1,2]],sg=(a,b)=>(a+1)%3===b?1:-1,pp=["0:0","0:1","0:2","0:3","1:1","1:2","1:3","2:2","2:3","3:3"],types=new Map();
for(let i=0;i<4;i++)for(let m=0;m<8;m++){let R=[[],[],[]],B=[0,0];for(let j=0;j<3;j++){let [a,b]=pair[j];if(m>>j&1)[a,b]=[b,a];let c=+(j>=3-i),h=3-a-b,s=sg(a,b)*(c?1:-1);B[c]+=sg(a,b);R[a].push([2*c,h,s]);R[b].push([2*c+1,h,s]);}
 let n=Array(10).fill(0),v=[0,0,0,0];for(let x of R){let [[u,h,s],[r,k,t]]=x.sort((a,b)=>a[0]-b[0]);let z=sg(h,k)*s*t;n[pp.indexOf(u+":"+r)]++;if(u===0&&r===2)v[0]+=z;if(u===0&&r===3)v[1]+=z;if(u===2&&r===3)v[2]+=z;if(u===1&&r>=2)v[3]+=(r===2?1:-1)*z;}
 if((B[0]||B[1])<0)B=B.map(x=>-x);if(v.find(x=>x)!==undefined&&v.find(x=>x)<0)v=v.map(x=>-x);if(v[3]!==v[0]-v[1])throw Error("local identity");let key=JSON.stringify({i,n,B});let rec={i,n,B,v};if(types.has(key)&&JSON.stringify(rec)!==JSON.stringify(types.get(key)))throw Error("signed type");types.set(key,rec);}
const lex=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0};let T=[...types.values()].sort((a,b)=>a.i-b.i||lex(a.n,b.n));console.log(JSON.stringify({types:T}));
let Q=[];for(let a=0;a<12;a++)for(let b=a;b<12;b++)for(let c=b;c<12;c++)for(let d=c;d<12;d++)Q.push([a,b,c,d]);const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let L of [8,10,12,14,16]){let W=Q.filter(a=>a.reduce((z,i)=>z+T[i].i,0)*2===L),old=0,keep=0,S=new Map;
 for(let a of W)for(let b of W){let q=a.concat(b),n=Array(10).fill(0);for(let i of q)T[i].n.forEach((v,j)=>n[j]+=v);if(!n[0]||!n[1]||n[4]%2||n[1]%2||!n[7]||!n[9]||n[8]%2||[2,3,5,6].some(j=>n[j]<2||n[j]%2))continue;let g=0;for(let i of q)for(let j of q)g=gcd(g,Math.abs(T[i].B[0]*T[j].B[1]-T[i].B[1]*T[j].B[0]));if(g!==1)continue;old++;
  let good=false;for(let m=0;m<256;m++){let v=[0,0,0,0];q.forEach((i,j)=>T[i].v.forEach((x,k)=>v[k]+=(m>>j&1?-1:1)*x));if(v.every(x=>!x)){good=true;break;}}if(!good)continue;keep++;
  let key=[a,b].map(x=>[0,1,2,3].map(i=>x.filter(k=>T[k].i===i).length).join("")).sort().join("|");let o=S.get(key)||{count:0,modes:new Set};o.count++;o.modes.add([n[0],n[4],n[1]].join(","));S.set(key,o);
 }
 console.log(JSON.stringify({L,old,keep,split:[...S].sort().map(([key,o])=>({key,count:o.count,modes:[...o.modes].sort()}))}));
 if(!profiles[L])continue;
 for(let key of profiles[L]){let A=key.split("|").map(s=>[...s].map(Number)),P=[],C=[],classes=[],y=0;
  for(let k=0;k<2;k++){let p=[],c=[],g=[];for(let i=0;i<4;i++){let h=[];for(let j=0;j<A[k][i];j++){let z=String(y++);h.push(z);for(let l=0;l<3-i;l++)p.push(z);for(let l=0;l<i;l++)c.push(z);}if(i<3)g.push(h);}P.push(p);C.push(c);classes.push(g);}
  let pp=P.map((a,k)=>perms(a).filter(w=>classes[k].every(g=>g.every((x,j)=>!j||w.indexOf(g[j-1])<w.indexOf(x)))).length),cp=C.map(perms),cc=0,fix=Array(L).fill(0);for(let a of cp[0])for(let b of cp[1]){let w=[...a].map((x,j)=>x+b[j]).join(""),can=true;for(let o=0;o<L;o+=2)for(let d of [1,-1]){let v=[...w].map((_,j)=>w[(o+d*j+L)%L]).join("");if(v<w)can=false;if(v===w)fix[o+(d<0)]++;}if(can)cc++;}
  console.log(JSON.stringify({L,key,pp,P:pp[0]*pp[1],C:cc,Craw:cp[0].length*cp[1].length,fix,prod:pp[0]*pp[1]*cc}));
 }
}
