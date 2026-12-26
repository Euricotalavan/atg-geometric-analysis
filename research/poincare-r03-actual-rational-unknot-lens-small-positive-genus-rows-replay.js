// Exact integer replay: actual signed slope s*p/q, primitive core class k,
// Ni-Wu lower genus and rank-one sharp rational L-space upper genus.
function gcd(a,b){return b?gcd(b,a%b):a}
function run(){
 const rows=[];
 for(let p=2;p<=8;p++) for(let q=2;q<p;q++) if(gcd(p,q)===1)
 for(let k=1;k<p;k++) if(gcd(k,p)===1) for(const sign of [-1,1])
 if(((q*k*k-sign)%p+p)%p===0)
 for(let genus=1;q*(2*genus-1)<=p;genus++)
 if((k-1)*(p-k-1)<=2*genus)
 rows.push({p,q,sign,k,genus,strict:q*(2*genus-1)<p});
 const core=rows.filter(x=>x.k===1||x.k===x.p-1);
 const noncore=rows.filter(x=>x.k!==1&&x.k!==x.p-1);
 return {rows,counts:{all:rows.length,core:core.length,noncore:noncore.length,nonStrict:rows.filter(x=>!x.strict).length},noncore};
}
module.exports={run};
