// True northern fan labels 1,...,8 mean u_0,...,u_7.
function red(w,cyc=false){let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}if(cyc){let i=0,j=a.length;while(j-i>1&&a[i]===-a[j-1]){i++;j--}a=a.slice(i,j)}return a}
function inv(w){return w.slice().reverse().map(x=>-x)}
// The literal physical six-turn convention of the preceding exact rim/Fox replay.
function tr(w,i,s){let a=i+1,b=(i+1)%8+1,g=s>0?[a,b,-a]:[b],h=s>0?[a]:[-b,a,b];return red(w.flatMap(x=>Math.abs(x)===a?(x>0?g:inv(g)):Math.abs(x)===b?(x>0?h:inv(h)):[x]))}
function pair(w,s){let i=Math.abs(s)-1;return tr(tr(w,i,Math.sign(s)),i+4,-Math.sign(s))}
const turns=[1,1,-2,1,4,-3];
const beta=[7,8,1,2],other=[3,4,5,6],seeds=[[3,4,5],[7,8,1]];
// Collapse beta: the two capped four-punctured sphere factors have
// only their genuine cyclic product relation each.
const elim={2:[-1,-8,-7],6:[-5,-4,-3]};
const factor=x=>[1,7,8].includes(Math.abs(x))?"B":"A";
function proj(w,cyc=false){return red(w.flatMap(x=>elim[Math.abs(x)]?(x>0?elim[x]:inv(elim[-x])):[x]),cyc)}
function runs(v){let i=v.findIndex((x,i)=>factor(x)!==factor(v.at(i-1)));if(i<0)return [{factor:factor(v[0]),len:v.length}];const r=[...v.slice(i),...v.slice(0,i)],a=[];
 for(const x of r){if(a.at(-1)?.factor===factor(x))a.at(-1).len++;else a.push({factor:factor(x),len:1});}return a;
}
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function run(){
 if(proj(beta).length||proj(other).length)throw Error("incorrect capped factor relations");
 const rows=seeds.map(w=>{const transported=turns.reduce(pair,w),quotient=proj(transported,true);return {transportedLength:transported.length,quotientLength:quotient.length,syllables:runs(quotient),transported,quotient};});
 const summaries=rows.map(({transportedLength,quotientLength,syllables})=>[transportedLength,quotientLength,syllables.map(r=>r.factor+":"+r.len)]);
 if(!equal(summaries,[[35,49,["B:3","A:15","B:3","A:15","B:3","A:10"]],[27,31,["A:9","B:6","A:1","B:7","A:1","B:7"]]]))throw Error("actual rim count mismatch");
 return {beta,other,turns,rows,geometricContacts:rows.map(r=>r.syllables.length)};
}
module.exports={run};