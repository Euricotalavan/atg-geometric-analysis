// Independently enumerate sorted nonzero row words and evaluate via column-centric geometry.
function rank(m){let S=new Set([0]);for(let x of m)for(let y of [...S])S.add(x^y);return Math.log2(S.size)}
function bit(a){let r=0;for(let i=0;i<a.length;i++)if(a[i]&1)r+=2**i;return r}
function cols(rows){return rows[0].map((_,j)=>rows.map(r=>r[j]))}
function sum(a){return a.reduce((s,v)=>s+v,0)}
function skip(C){for(let b=0;b<4;b++)for(let a=0;a<5;a++)if(C[b][a]===1){let T=C.flatMap((c,j)=>j===b?[]:[sum(c)+(sum(C[b])-2)*c[a]]).sort((x,y)=>x-y);if(T[1]<4||(T[1]<5&&T[2]<6))return true}return false}
function recogn(C,unknown){let g=C.length;if(g<3)return true;
if(g===3){for(let j=0;j<g;j++)if(j!==unknown&&(sum(C[j])<7||C[j].some(x=>x<2)))return true}
function sub(a,b,piv){let D=[];for(let j=0;j<g;j++){if(j===b)continue;let v=[];for(let i=0;i<g;i++)if(i!==a){if(!piv)v.push(C[j][i]);else if(j===unknown)v.push(C[j][i]||C[b][i]&&C[j][a]?2:0);else v.push(C[j][i]+C[b][i]*C[j][a])}D.push(v)}return recogn(D,unknown===b?-1:unknown>b?unknown-1:unknown)}
for(let a=0;a<g;a++){let J=[];for(let b=0;b<g;b++)if(C[b][a])J.push(b);if(J.length===1&&sub(a,J[0],false))return true}
for(let b=0;b<g;b++){let I=[];for(let a=0;a<g;a++)if(C[b][a])I.push(a);if(I.length===1&&sub(I[0],b,false))return true}
for(let b=0;b<g;b++)if(b!==unknown)for(let a=0;a<g;a++)if(C[b][a]===1&&sub(a,b,true))return true;return false}
let out=[];
for(let bound of[[3,3,4,5],[3,3,3,6]]){let W=[],rows=[],rem=bound.slice(),bad=[];
function words(a){if(a.length===4){if(a.some(Boolean))W.push(a);return}for(let i=0;i<=bound[a.length];i++)words([...a,i])}words([]);
function gen(start){if(rows.length===5){let C=cols(rows);if(C.some(c=>c.filter(Boolean).length<=1))return;if(rank(C.map(bit))!==4)return;if(skip(C))return;bad.push(rows.map(r=>r.join("")).join(""));return}
for(let q=start;q<W.length;q++){let w=W[q];if(w.some((v,j)=>v>rem[j]))continue;let left=5-rows.length;if(sum(rem)<left)continue;rows.push(w);for(let j=0;j<4;j++)rem[j]-=w[j];gen(q);for(let j=0;j<4;j++)rem[j]+=w[j];rows.pop()}}
gen(0);let list=[];for(let k of bad.sort()){let C=cols(k.match(/.{4}/g).map(x=>[...x].map(Number))),p=C.map(bit),statuses=[],bad=[];
function modes(h){if(h.length===5){if(rank(p.concat(bit(h)))<5)return;let code=h.join("");statuses.push(code);if(!recogn(C.concat([h]),4))bad.push(code);return}for(let v of[0,2,3])modes([...h,v])}modes([]);statuses.sort((a,b)=>{let x=[...a].reverse().join(""),y=[...b].reverse().join("");return x<y?-1:x>y?1:0});bad.sort((a,b)=>{let x=[...a].reverse().join(""),y=[...b].reverse().join("");return x<y?-1:x>y?1:0});list.push({k,statusCount:statuses.length,bad})}out.push({bound,list})}return out;