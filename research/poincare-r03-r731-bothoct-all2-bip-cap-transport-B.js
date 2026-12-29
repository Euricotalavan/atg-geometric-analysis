// Independent fixed type220 expanded four-cycle constructor: each original contracted node has four ordered ends.
const v=x=>Math.floor(x/3), k=x=>x%3, lab=Array.from({length:16},(_,i)=>i%2?[0,2,1]:[0,1,2]);
const E=[[0,1],[2,3],[4,5],[6,7]];
const O=E.map((a,i)=>[...E[(i+3)%4]].reverse().concat(a));
const endpoint={};for(let i=0;i<4;i++)for(let j=0;j<4;j++){let e=O[i][j];(endpoint[e]??=[]).push(4*i+j)}
let h0=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 let x=i*4+j, y=i*4+(j+1)%4;h0[3*x+1]=3*y+2;h0[3*y+2]=3*x+1;
 h0[3*x]=3*endpoint[O[i][j]].find(z=>z!==x)
}
// independently transport the two oriented other-axis labels in opposite order at the next endpoint.
const other=(a,p,b)=>((p===((k(a)+1)%3))?((k(b)+2)%3):((k(b)+1)%3));
for(let a=0;a<48;a++){let b=h0[a];if(lab[v(a)][k(a)]!==lab[v(b)][k(b)])throw Error("lower fixed label");for(let p=0;p<3;p++)if(p!==k(a)&&lab[v(a)][p]!==lab[v(b)][other(a,p,b)])throw Error("lower transported label")}
let unseen=new Set(Array.from({length:48},(_,i)=>i)),F=[];
while(unseen.size){let a=unseen.values().next().value,x=a,slots=[];do{if(!unseen.delete(x))throw Error("bad face");slots.push(3*v(x)+(k(x)+2)%3);x=3*v(h0[x])+(k(h0[x])+2)%3}while(x!==a);F.push(slots)}
let cl=F.map(f=>[...new Set(f.map(x=>lab[v(x)][k(x)]))]);if(cl.some(x=>x.length!==1))throw Error("cap colors");
let out=[];for(let [i,r]of records.filter(r=>r[6]).entries()){
 if(i!==2&&i!==7)continue;let M=new Map;for(let [x,y]of r[1])M.set(x,y).set(y,x);
 let partner=[];for(let j=0;j<F.length;j++)if(F[j].length===4&&F[j].every(x=>M.has(x))){
 let T=F[j].map(x=>M.get(x)),b=F.findIndex(f=>T.every(y=>f.includes(y))),tr=[];
 if(b<0)throw Error("partner");for(let u=0;u<F[j].length;u++){let x=F[j][u],y=T[u];for(let p of [((k(x)+1)%3),((k(x)+2)%3)])tr.push(lab[v(x)][p]+"-"+lab[v(y)][other(x,p,y)])}
 partner.push({cap:j,partner:b,transport:[...new Set(tr)].sort()})
 }
 out.push({i:i+1,partner})
}
return {lab,cl,out};