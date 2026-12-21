// Exact combinatorial screen for 26 of 28 wires in a four-page book.
const expected=[[0,"2222 3221 3311 3320 4211 4220 5111"],[1,"2221 3211 4111"],[2,"2211 3111"],[3,"2111"],[4,"1111"]];
function* partitions(r,k,c=r){if(!k){if(!r)yield [];return}for(let x=Math.min(r,c);x>=0;x--)for(const y of partitions(r-x,k-1,x))yield [x,...y]}
const E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push((1<<i)|(1<<j));
const table=[];let tried=0,count=0;
for(let s=0;s<=8;s++){const row=[];for(const q of partitions(8-s,4)){tried++;let used=s;const pages=q.map(n=>{const b=((1<<n)-1)<<used;used+=n;return b});
const u=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)u.push([(1<<s)-1|pages[i]|pages[j],s+q[i]+q[j]]);
if(u.some(([,n])=>n>6))continue;let good=0;
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(u.every(([U,n])=>n<5||(n===5?((U&a)===a||(U&b)===b):((a&b)===0&&((U&(a|b))===(a|b))))))good++;}
if(good){row.push(q.join(""));count+=good;}
}if(row.length)table.push([s,row.sort().join(" ")]);}
if(tried!==53||count!==771||JSON.stringify(table)!==JSON.stringify(expected))throw Error("Unexpected occupancy screen");
console.log(JSON.stringify({tried,count,table}));
