// R661 exact archived A coverage and completed independent subset comparison.
// Inputs are literal stdout strings passed to verify(A,B,C).
function verify(A,B,C){
 const R=A.trim().split("\n"), names=["words","cpat","Cmode","joins","wordJoin","physicalconn","local","full","sphere"], Z=Object.fromEntries(names.map(k=>[k,0]));Z.pass=Array(8).fill(0);let j=0;
 for(let color of [0,1])for(let p of [1,3])for(let lo of [0,9800,19600,29400,39200,49000]){
  const a=R[j++].split(" ");if(a.slice(0,5).join(" ")!==["TOTAL",color,p,lo,lo+9800].join(" "))throw Error("range");
  for(const [k,v] of Object.entries({P:18,C:58800,patterns:144,Plow:5888,words:176400,full:0,sphere:0}))if(+a[a.indexOf(k)+1]!==v)throw Error("fixed "+k);
  for(let k of names){let v=+a[a.indexOf(k)+1];if(!Number.isSafeInteger(v)||v<0)throw Error("count "+k);Z[k]+=v;}
  let pass=a[a.indexOf("pass")+1].split(",").filter(Boolean).map(Number);if(pass.length!==8||pass.some(x=>!Number.isSafeInteger(x)||x<0)||pass[6]||pass[7])throw Error("pass");for(let k=0;k<8;k++)Z.pass[k]+=pass[k];
 }
 if(j!==R.length||Z.words!==4233600||Z.joins!==Z.physicalconn)throw Error("total");
 const set=new Set(R);for(let X of [B,C]){let l=X.trim().split("\n");if(new Set(l).size!==l.length||l.some(s=>!set.has(s)))throw Error("independent subset");}
 return JSON.stringify({A:R.length,B:B.trim().split("\n").length,C:C.trim().split("\n").length,...Z});
}
