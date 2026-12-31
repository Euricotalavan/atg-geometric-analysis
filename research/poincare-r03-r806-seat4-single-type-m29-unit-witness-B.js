
const m=29,N=2*m,Up=Array(N).fill(-1),Lo=Array(N).fill(-1);function pair(M,a,b){if(M[a]!==-1||M[b]!==-1)throw Error("reuse");M[a]=b;M[b]=a}
pair(Up,0,N-1);for(let j=0;j<5;j++){pair(Up,5+6*j,N-2-2*j);pair(Up,6+6*j,N-3-2*j);pair(Lo,6*j,N-15-2*j);pair(Lo,6*j+1,N-16-2*j)}for(let M of [Up,Lo])for(let i=0;i<N;i++)if(M[i]<0){pair(M,i,i+1);i++}
const sp=44,ep=Lo[sp],ar=[],br=[];let a=ep;do{ar.push(a>>1);let b=Up[a];br.push(b>>1);a=Lo[b]}while(a!==ep&&ar.length<=m);if(ar.length!==m||br.at(-1)!==(sp>>1))throw Error("component");
for(let M of [Up,Lo]){let stack=[];for(let i=0;i<N;i++){if(i<M[i])stack.push(M[i]);else if(stack.pop()!==i)throw Error("crossing")}}
if(Lo.some((v,i)=>i<sp&&v>ep))throw Error("not outer");
for(let j=0;j<N;j++)if(j!==sp&&j!==ep){let rot=i=>(i-j+N)%N;if(j%2?rot(Up[j])>=rot(Lo[j]):rot(Lo[j])>=rot(Up[j]))throw Error("turn")}
let K=0;for(let i=1;i<m-1;i++)for(let j=i;j<m-1;j++)K+=(-1)**(ar[i]+br[j]);
function graph(words,rim,starts,ends,bits){
 const V=new Map,D=new Map,rev=d=>d.slice(0,-1)+(d.endsWith("0")?"1":"0");
 function line(s,w){for(let k=0;k<w.length-1;k++)for(let t=0;t<2;t++){let d=s+":"+k+":"+t,v=w[k+t];D.set(d,v);if(!V.has(v))V.set(v,[]);V.get(v).push(d)}}
 words.forEach((w,s)=>line(s,[starts[s],...w,ends[s]]));line(-1,rim.concat([rim[0]]));
 let rot=new Map;for(let [v,R0] of V){let R=R0.slice();if(v.includes(":")){let f=R.filter(d=>d.endsWith("1")).sort((a,b)=>+a.split(":")[0]- +b.split(":")[0]),g=R.filter(d=>d.endsWith("0")).sort((a,b)=>+a.split(":")[0]- +b.split(":")[0]);R=[...f,...g];if(bits[v])R.reverse()}
 else if(rim.includes(v)){let j=rim.indexOf(v),inc="-1:"+((j+rim.length-1)%rim.length)+":1",out="-1:"+j+":0";R=[inc,...R.filter(d=>!d.startsWith("-1:")),out]}
 for(let j=0;j<R.length;j++)rot.set(R[j],R[(j+1)%R.length]);
 }
 let faces=[],which=new Map;for(let d of D.keys())if(!which.has(d)){let w=[],q=d;do{which.set(q,faces.length);w.push(q);q=rot.get(rev(q))}while(q!==d);faces.push(w)}
 let outer=which.get("-1:0:1");if(V.size-D.size/2+faces.length!==2||faces[outer].some(d=>!d.startsWith("-1:")))throw Error("not disc");
 function canon(w){let A=w.concat(w),s=w.map((_,i)=>A.slice(i,i+w.length).join(","));return s.sort()[0]}
 return {V,D,faces,which,outer,rev,canon,stats:[V.size,D.size/2,faces.length,faces[outer].length]}
}
let key=(a,b)=>[a,b].sort((a,b)=>a-b).join(":"),p=ar.map((_,i)=>ar.indexOf(i)),n=br.map((_,i)=>br.indexOf(i)),w=Array.from({length:N+6},()=>[]),st=w.map((_,i)=>i<N?"H"+i:"D"+((i-N)>>1)+(i%2?"b":"a")),en=w.map((_,i)=>i<N?"H"+(i+1):"D"+((i-N)>>1)+(i%2?"c":"b")),R={};
for(let i=0;i<m;i++){
 let v=2*i,q=v+1;
 w[v]=[...n.filter(j=>br[j]>ar[i]).map(j=>key(v,2*j+1)),...[5,3,1].map(j=>key(v,N+j)),...n.filter(j=>br[j]<=ar[i]).map(j=>key(v,2*j+1))];
 w[q]=[...p.filter(j=>ar[j]>=br[i]).map(j=>key(q,2*j)),...[4,2,0].map(j=>key(q,N+j)),...p.filter(j=>ar[j]<br[i]).map(j=>key(q,2*j))];
 for(let j=0;j<m;j++)R[key(v,2*j+1)]=+(i<=j);
 for(let j=0;j<6;j++)if(j%2)R[key(v,N+j)]=1;else R[key(q,N+j)]=0;
}
const dc=[[0,5,1],[1,4,0],[1,2,1],[2,5,1],[3,4,0]];
for(let [a,b,k] of dc)R[key(N+a,N+b)]=k;
w[N]=[...n.map(j=>key(2*j+1,N)),key(N,N+5)];
w[N+1]=[key(N+1,N+2),...p.map(j=>key(2*j,N+1)),key(N+1,N+4)];
w[N+2]=[...n.map(j=>key(2*j+1,N+2)),key(N+2,N+5),key(N+1,N+2)];
w[N+3]=[...p.map(j=>key(2*j,N+3)),key(N+3,N+4)];
w[N+4]=[key(N+3,N+4),key(N+1,N+4),...n.map(j=>key(2*j+1,N+4))];
w[N+5]=[key(N+2,N+5),key(N,N+5),...p.map(j=>key(2*j,N+5))];
let ext=graph(w,["H0","H"+N,"D0a","D1a","D0c","D1c","D2a","D2c"],st,en,R).stats;
const actualLower={"row":{"rim":[0,4,1,2,5,6,3,7],"gaps":[0,2,2,3],"S":[2,3,1,0],"masks":[15,13,9,7]},"D":[3,0,-1,2],"W":[["0:2:U","0:0:U"],["1:1:U","1:0:U","1:2:E","1:3:U"],["2:1:U","2:2:U"],["3:3:U","3:2:U"],["0:0:U","1:0:U"],["2:1:U","1:1:U"],["2:2:U","3:2:U","1:2:E","0:2:U"],["1:3:U","3:3:U"]],"R":[["0:0:U",1],["0:2:U",0],["1:0:U",0],["1:1:U",1],["1:2:E",1],["1:3:U",0],["2:1:U",1],["2:2:U",1],["3:2:U",0],["3:3:U",1]],"rare":["4_0","4_1","4_2","5_0","5_2","6_0","6_1","6_2","6_3","7_0","7_1","7_2"]};
let I=actualLower,D=graph(I.W,I.row.rim.map(i=>"R"+i),I.W.map((_,i)=>"R"+i),["T0","T1","T2","T3","T3","T0","N","T2"],Object.fromEntries(I.R));
function rare(s){let q=D.faces.map(()=>[]),ed=0;for(let [d,v] of D.D){if(!d.endsWith("0"))continue;let [a,b]=d.split(":").map(Number);if(a<0||(a>=4)!==!!s)continue;let u=D.which.get(d),w=D.which.get(D.rev(d));if(u!==w){q[u].push([w,a+"_"+b]);q[w].push([u,a+"_"+b]);ed++}}
 let start=D.which.get(D.V.get(s?"N":"T1")[0]),P=new Map([[start,[]]]),Q=[start];for(let i=0;i<Q.length;i++)for(let [v,f] of q[Q[i]])if(!P.has(v)){P.set(v,[...P.get(Q[i]),f]);Q.push(v)}if(Q.length!==D.faces.length-1||ed!==Q.length-1)throw Error("not tree");
 let out=[];for(let [f,A] of P){let mask=A.slice().sort(),ok=true;
 for(let j=s?4:0;j<(s?8:4);j++){let g="x";for(let k=0;k<=I.W[j].length;k++){
 if(mask.includes(j+"_"+k))g=({x:"z",y:"y",z:"x"})[g];if(k===I.W[j].length)break;
 if((g==="x")!==I.W[j][k].endsWith(":E"))ok=false;g=({x:"x",y:"z",z:"y"})[g]}
 if(g!==(j===(s?6:1)?"y":"x"))ok=false;
 }if(ok)out.push({face:D.canon(D.faces[f]),mask})}
 return out.sort((a,b)=>a.face.localeCompare(b.face))
}
let pp=rare(1),nn=rare(0),inn={stats:D.stats,p:pp,n:nn,joint:pp.filter(x=>nn.some(y=>x.face===y.face)).map(x=>({face:x.face,plus:x.mask,minus:nn.find(y=>y.face===x.face).mask}))};
let rows=[[2*(-1)**br.at(-1),1,1,0,-1],[-2,-1,-2,3,0],[2,1,0,-2,1],[2,0,-1,1,0],[1-2*K,-((-1)**ar[0]),1,-1,1]];
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
let det=0;for(let q of perms([0,1,2,3,4])){let u=1;for(let i=0;i<5;i++){u*=rows[i][q[i]];for(let j=0;j<i;j++)if(q[j]>q[i])u=-u;}det+=u}
return {m,ar,br,K,ext,inn,det:String(det),actualLower}
