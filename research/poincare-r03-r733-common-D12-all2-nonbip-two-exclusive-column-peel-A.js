// R733 input exact previous 1872-row cap-compatible register. Two actual exclusive W cap co-core rows.
let stat={nonbip:0,choices:0,peelChoices:0,pass:0},raw=[];
const name=[0,1,2,3,4,5,0,5,4,3,2,1];
for(let r of R)if(r.pairOK&&!r.bip){stat.nonbip++;let choices=[];
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){stat.choices++;let ch=[a,b],M=Array.from({length:6},()=>[0,0]);for(let [i,j,u,v] of r.pairs)for(let s of [i,j])if(s<12)for(let k=0;k<2;k++)M[name[s]][k]+=(u===ch[k])+(v===ch[k]);
 let seq=[];function rec(active,cols,path){if(!active.length){seq.push(path);return}for(let c of cols){let t=active.reduce((s,k)=>s+M[c][k],0);if(t!==1)continue;let i=active.find(k=>M[c][k]===1);rec(active.filter(k=>k!==i),cols.filter(k=>k!==c),[...path,[i,c]])}}rec([0,1],[0,1,2,3,4,5],[]);seq.sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y)));if(seq.length)stat.peelChoices++;choices.push({ch,M,seq});
 }if(choices.some(c=>c.seq.length))stat.pass++;raw.push({m:r.m,choices});
}return {stat,raw};