let x=I.find(v=>v.n===14).rows[4],E=I.find(v=>v.n===14).E,parts=[],cursor=0;
for(let i=0;i<14;i++){let d=i===0||i===13?6:7;parts.push(x.word.slice(cursor,cursor+d));cursor+=d}
function pair(j){let [a,b]=E[j].split(":").map(Number);return E.indexOf((13-b)+":"+(13-a))}
let crossing=E.map((_,j)=>pair(j)),mirror=parts.slice().reverse().map(w=>w.slice().reverse().map(pair)),ok=JSON.stringify(parts)===JSON.stringify(mirror)&&crossing.every((j,i)=>x.rotation[j]===x.rotation[i]);if(!ok)throw Error("reversal");
let o=O.rows[4],F=o.faceWords;function stem(e){let a=Math.abs(e),i=Math.floor((a-1)/7),p=(a-1)%7;return Math.sign(e)*(7*(11-i)+(6-p)+1)}
let map=F.map(f=>{let z=f.word.filter(e=>Math.abs(e)<=84).map(stem),k=F.flatMap((g,j)=>z.every(e=>g.word.includes(e))?[j]:[]);if(k.length!==1)throw Error("face");return F[k[0]].labels[0]});return {crossing,parts,mirror,rotation:x.rotation,map,outer:o.outer,hole:o.hole,fixedTip:6}