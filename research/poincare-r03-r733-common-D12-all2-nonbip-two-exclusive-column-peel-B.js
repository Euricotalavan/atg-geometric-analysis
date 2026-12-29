// Independent actual cap walk and direct ordered two-column test. Input mates + pairOK and nonbip flags.
let stats={nonbip:0,choices:0,peelChoices:0,pass:0},records=[];
function rho(i){if(i<6)return (i+1)%6;if(i<12)return 6+(i-5)%6;return i^1}
for(const row of R){if(!row.pairOK||row.bip)continue;stats.nonbip++;
 let lab=Array(16).fill(-1),count=0;for(let i=0;i<16;i++)if(lab[i]<0){let k=i;do{lab[k]=count;k=rho(row.m[k])}while(k!==i);count++}if(count!==4)throw "cap count";
 let choices=[];for(let mask=1;mask<16;mask++){let ch=[0,1,2,3].filter(i=>mask>>i&1);if(ch.length!==2)continue;stats.choices++;
 let M=[];for(let g=0;g<6;g++){let gs=[g,6+(6-g)%6],v=[];for(let c of ch){let w=0;for(let p of gs){w+=+(lab[p]===c);w+=+(lab[row.m[p]]===c)}v.push(w)}M.push(v)}
 let seq=[];for(let i of [0,1])for(let c=0;c<6;c++)if(M[c][i]===1&&M[c][1-i]===0)for(let d=0;d<6;d++)if(d!==c&&M[d][1-i]===1)seq.push([[i,c],[1-i,d]]);
 seq.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));if(seq.length)stats.peelChoices++;choices.push({ch,M,seq})
 }choices.sort((a,b)=>a.ch[0]-b.ch[0]||a.ch[1]-b.ch[1]);if(choices.some(c=>c.seq.length))stats.pass++;records.push({m:row.m,choices})
}return {stat:stats,raw:records};