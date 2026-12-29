
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],W=[[1,2,4],[0,5,3],[3,6,0],[2,1,7],[5,0,6],[4,7,1],[7,4,2],[6,3,5]],F=[[0,4,15,13],[1,6,10,3],[2,14,20,8],[5,11,23,17],[7,18,22,9],[12,16,21,19]],NF=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],mod=(x,n)=>(x%n+n)%n;
const rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),tau=[],pre=[],HF=[],HS=[];NF.forEach(q=>q.forEach((x,i)=>pre[x]=q[(i+3)%4]));for(let i=0;i<40;i++)tau[i]=pre[rho[i]];F.forEach((q,f)=>q.forEach((i,k)=>{HF[i]=f;HS[i]=k}));
const V=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)],neighbor=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(V(f,k)===V(g,j+1)&&V(f,k+1)===V(g,j))neighbor[4*f+k]=[g,j];const opp=(f,k)=>{let[g,t]=neighbor[4*(f%6)+k];return[6*(f/6|0)+g,t]};
const stat={total:0,proper:0,place:0,normal:0,upper:0,physical:0},out=[],placed=[];
function phase(order,free){let off=Array(8).fill(0);for(let ii=0;ii<3**free.length;ii++){let z=ii;for(let h of free){off[h]=z%3;z=z/3|0}test(order,off)}}
const V0=[0,1,2,3,4,5,6,7];function matchings(L){if(!L.length)return [[]];let a=L[0],out=[];for(let b of L.slice(1))for(let q of matchings(L.filter(x=>x!==a&&x!==b)))out.push([a,b,...q]);return out}
function test(order,off){stat.total++;let Q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),mate=Array(40);for(let i=0;i<40;i++)mate[Q[i]]=Q[tau[i]];
let E=[],used=new Set,A=Array.from({length:6},()=>[]);for(let i=0;i<24;i++)if(mate[i]<24&&mate[i]>i){let j=mate[i],f=HF[i],g=HF[j],key=Math.min(f,g)*6+Math.max(f,g);if(f===g||used.has(key))return;used.add(key);E.push([i,j,f,g]);A[f].push([g,HS[i],HS[j]]);A[g].push([f,HS[j],HS[i]])}if(E.length!==4)throw Error('high')
stat.proper++;
let P=Array(6).fill(null),faceUsed=new Set;
function valid(){for(let f=0;f<6;f++)if(P[f])for(let g=f+1;g<6;g++)if(P[g]){let [a,k]=P[f],[b,l]=P[g],adj=(a/6|0)===(b/6|0)&&(a%6>>1)!==(b%6>>1);let high=used.has(f*6+g);if(adj!==high)return false}return true}
function put(f,c,g,k){let q=[[f,6*c+g,k]],newly=[];for(let[x,a,b]of q){if(P[x]){if(P[x][0]!==a||P[x][1]!==b){undo(newly);return null}continue}if(faceUsed.has(a)){undo(newly);return null}P[x]=[a,b];faceUsed.add(a);newly.push(x);for(let[y,s,t]of A[x]){let[h,j]=opp(a,mod(b+s,4));q.push([y,h,mod(j-t,4)])}}if(!valid()){undo(newly);return null}return newly}
function undo(L){for(let f of L){faceUsed.delete(P[f][0]);P[f]=null}}
function rec(c){let f=P.findIndex(x=>!x);if(f<0){check(P.map(q=>q.slice()));return}for(let g=0;g<=c;g++)for(let h=0;h<(g===c?1:6);h++)for(let k=0;k<(g===c?1:4);k++){let q=put(f,g,h,k);if(q){rec(c+(g===c));undo(q)}}}rec(0);
function check(P){stat.place++;let record=[order.slice(),off.slice(),P.map(q=>q.slice()),false];placed.push(record);let S=HF.map((f,i)=>[P[f][0],mod(P[f][1]+HS[i],4)]),L=new Map(S.map((q,i)=>[q.join(),i])),normal=new Map,side=new Set;for(let i=24;i<40;i+=2){let a=mate[i],b=mate[i+1];if(a>=24||b>=24)throw Error('square mate');let[f,k]=opp(...S[a]),[g,l]=opp(...S[b]);if(f===g||P.some(p=>p[0]===f||p[0]===g)||side.has(f*4+k)||side.has(g*4+l))return;side.add(f*4+k);side.add(g*4+l);let p=Array.from({length:4},(_,j)=>V(g,k+l+1-j)),q=Array.from({length:4},(_,j)=>V(f,k+l+1-j));if(normal.has(f)&&normal.get(f).join()!==[g,...p].join()||normal.has(g)&&normal.get(g).join()!==[f,...q].join())return;normal.set(f,[g,...p]);normal.set(g,[f,...q])}
stat.normal++;record[3]=true;out.push(record);}

}
for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=a+1;c<8;c++)if(c!==b)for(let d=a+1;d<8;d++)if(d!==b&&d!==c){let x=[a,b,c,d],L=V0.filter(v=>!x.includes(v));for(let y of matchings(L))phase(x.concat(y),[0,1,2,3,5,7])}
placed.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));return{stat,placed};
