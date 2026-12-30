function solve(n){let states=Array(n+1).fill(0),solutions=[];
function graph(P,orient){let m=P.length,half={},at={},next={},occ={};
function reg(v,h){(at[v]??=[]).push(h)}
for(let i=0;i<m;i++){let v=["t"+i,...P[i],"t"+(i+1)];for(let j=0;j+1<v.length;j++){let key=i+"."+j,plus=key+"+",minus=key+"-";half[plus]={pair:minus,s:i,p:j,b:0};half[minus]={pair:plus,s:i,p:j,b:1};reg(v[j],plus);reg(v[j+1],minus);
if(v[j][0]!=="t")(occ[v[j]]??={})[i+"o"]=plus;if(v[j+1][0]!=="t")(occ[v[j+1]]??={})[i+"i"]=minus}}
for(let [v,L] of Object.entries(at)){if(v[0]!=="t"){let [i,j]=v.split(":").map(Number),o=occ[v];L=[o[i+"i"],o[j+"i"],o[i+"o"],o[j+"o"]];if(orient[v])L.reverse()}for(let j=0;j<L.length;j++)next[L[j]]=L[(j+1)%L.length]}
let fs=[],loc={};for(let h in half)if(loc[h]===undefined){let f=[],d=h;while(loc[d]===undefined){loc[d]=[fs.length,f.length];f.push(d);d=next[half[d].pair]}if(d!==h)throw Error("cycle");fs.push(f)}
if(fs.length!==Object.keys(half).length/2-Object.keys(at).length+2)throw Error("not sphere");return {half,at,fs,loc}}
function noncross(a,b,c,d,len){const inside=(u,v,x)=>{let q=(x-u+len)%len;return q>0&&q<(v-u+len)%len};return inside(a,b,c)===inside(a,b,d)}
function extend(P,O){let i=P.length;states[i]++;let G=graph(P,O);if(i===n){if(G.loc[G.at["t0"][0]][0]===G.loc[G.at["t"+i][0]][0])solutions.push({words:P,rot:O});return}
let allowed=Array.from({length:i},(_,j)=>j).filter(j=>(j+i)%2&&!(i===n-1&&j===0));let choices={};for(let j of allowed){choices[j]=[];for(let p=0;p<=P[j].length;p++){if(j===i-1&&i>1&&p>P[j].indexOf((i-2)+":"+(i-1)))continue;for(let b of [0,1]){if(i===1&&b)continue;let h=j+"."+p+(b?"-":"+");let [f,q]=G.loc[h],rev=G.half[h].pair,[f2,q2]=G.loc[rev];choices[j].push({j,p,b,f,p1:2*q+1,f2,p2:2*q2+1})}}}
let ends=G.loc[G.at["t"+i][0]],len=G.fs.map(x=>2*x.length),rings=G.fs.map(()=>[]);
function walk(L,f,p,take){if(!L.length){let A=P.map(w=>w.slice()),R={...O},w=[];for(let z of take){let x=z.j+":"+i;A[z.j].splice(z.p,0,x);R[x]=z.b;w.push(x)}A.push(w);extend(A,R);return}
for(let j of L)for(let z of choices[j])if(z.f===f&&rings[f].every(([a,b])=>noncross(a,b,p,z.p1,len[f]))){rings[f].push([p,z.p1]);walk(L.filter(x=>x!==j),z.f2,z.p2,take.concat(z));rings[f].pop()}}
walk(allowed,ends[0],2*ends[1],[])
}
extend([[]],{});return{n,states,count:solutions.length,solutions}}
function canonical(r){let E=[];for(let a=0;a<r.n;a++)for(let b=a+1;b<r.n;b++)if((a+b)%2&&!(a===0&&b===r.n-1))E.push(a+":"+b);
let rows=r.solutions.map(x=>({word:x.words.flat().map(y=>E.indexOf(y)),rotation:E.map(y=>x.rot[y]).join("")}));rows.sort((a,b)=>{for(let i=0;i<a.word.length;i++)if(a.word[i]!==b.word[i])return a.word[i]-b.word[i];return a.rotation.localeCompare(b.rotation)});return{n:r.n,states:r.states,E,rows}}
return [7,8,9,10,11,12,13,14,15,16].map(n=>canonical(solve(n)))