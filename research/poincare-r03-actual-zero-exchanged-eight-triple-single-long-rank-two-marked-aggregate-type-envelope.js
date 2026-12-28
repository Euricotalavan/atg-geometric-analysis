// R660 independent finite actual aggregate row envelope, no word/rotation assertion.
const pairs=[];for(let a=0;a<4;a++)for(let b=a;b<4;b++)pairs.push(a+":"+b);
const pa=[0,0,1],pb=[1,2,2],sg=(a,b)=>(a+1)%3===b?1:-1;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
function allTypes(){let T=new Map;for(let i=0;i<=3;i++)for(let m=0;m<8;m++){let V=[[],[],[]],B=[0,0];for(let j=0;j<3;j++){let a=pa[j],b=pb[j],d=j<3-i?0:1;if(m>>j&1)[a,b]=[b,a];B[d]+=sg(a,b);V[a].push(2*d);V[b].push(2*d+1);}let n=Array(10).fill(0);for(let [a,b] of V){if(a>b)[a,b]=[b,a];n[pairs.indexOf(a+":"+b)]++;}if(B.find(x=>x)<0)B=B.map(x=>-x);let key=[i,...n].join(",");let old=T.get(key);if(old&&old.B.join(",")!==B.join(","))throw Error("sign not fixed up to overall sign");T.set(key,{i,n,B});}
 return [...T.values()].sort((a,b)=>[a.i,...a.n].join(",").localeCompare([b.i,...b.n].join(",")));
}
const T=allTypes();
function choose4(n,lo=0){if(!n)return [[]];let r=[];for(let i=lo;i<T.length;i++)for(let a of choose4(n-1,i))r.push([i,...a]);return r;}
const R=choose4(4);
const nC=q=>[0,1,2,3].map(i=>q.filter(j=>T[j].i===i).length).join("");
console.log(JSON.stringify({pairs,types:T}));
for(let L of [8,10,12,14,16]){
 let X=R.filter(q=>q.reduce((s,j)=>s+T[j].i,0)===L/2);
 let rank=0,contact=0,primitive=0;let split=new Set,mult=new Set,local=new Map;
 for(let a of X)for(let b of X){let q=a.concat(b);if(!q.some(j=>T[j].i%2)||!q.some(j=>!(T[j].i%2)))continue;rank++;
  let n=pairs.map((_,k)=>q.reduce((s,j)=>s+T[j].n[k],0));
  if(n[0]<1||n[4]%2||n[1]<2||n[1]%2||n[7]<1||n[9]<1||n[8]%2||[2,3,5,6].some(i=>n[i]<2||n[i]%2))continue;
  contact++;let g=0;for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){let [a,b]=T[q[i]].B,[c,d]=T[q[j]].B;g=gcd(g,a*d-b*c);}if(g!==1)continue;primitive++;
  let s=nC(a)+"|"+nC(b),m=nC(q);split.add(s);mult.add(m);
  if(L===16){let k=q.slice().sort((a,b)=>a-b),key=k.join(",");if(!local.has(key))local.set(key,{types:k,cnt:n,count:0});local.get(key).count++;}
 }
 console.log(JSON.stringify({L,colorClasses:X.length,raw:X.length**2,rank,contact,primitive,split:[...split].sort(),mult:[...mult].sort(),local:[...local.values()].sort((a,b)=>a.types.join(",").localeCompare(b.types.join(",")))}));
}
