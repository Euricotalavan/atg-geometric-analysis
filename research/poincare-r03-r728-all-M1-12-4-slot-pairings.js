(() => {
const all=[];
function pair(rest,pairs){if(!rest.length){all.push(pairs);return;}const a=rest[0];for(let j=1;j<rest.length;j++)pair(rest.slice(1,j).concat(rest.slice(j+1)),pairs.concat([[a,rest[j]]]));}
pair([0,1,2,3,4,5,6,7],[]);
const names=['U','X','Y','V','Y','X','S','S'],next=[1,2,3,4,5,0,7,6],rows=[];
for(const pairs of all){
 if(pairs.some(([a,b])=>(a>=6&&b>=6)||(a<6&&b<6&&names[a]===names[b])))continue;
 const mate={}; for(const [a,b] of pairs){mate[a]=b;mate[b]=a;}
 const cycles=[],seen=new Set();
 for(let j=0;j<8;j++){if(seen.has(j))continue;let i=j,cy=[];while(!seen.has(i)){seen.add(i);cy.push(i);i=next[mate[i]];}cycles.push(cy);}
 if(cycles.length===2&&cycles.every(c=>c.length===4))rows.push({pairs,cycles,allSpanning:pairs.every(([a,b])=>cycles[0].includes(a)!==cycles[0].includes(b))});
}
return {domain:all.length,accepted:rows.length,allSpanning:rows.every(x=>x.allSpanning),rows};
})()