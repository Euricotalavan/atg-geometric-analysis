// Integer certificate for r=a=1 and .06333<b<.06335.
const Q=10n**24n;
const rat=s=>{let [a,b=""]=s.split(".");return BigInt(a+b)*Q/10n**BigInt(b.length)};
function cosh(s) {
 const u=rat(s); if(u>2n*Q) throw Error("tail bound requires x≤2");
 let a=0n,p=1n,q=1n,f=1n;
 for(let k=0;k<=18;k++){
  if(k){p*=u*u;q*=Q*Q;f*=BigInt(2*k)*BigInt(2*k-1);}
  a+=Q*p/(q*f);
 }
 // 19 floors contribute <19/Q. Tail after degree 36 < 1/Q.
 if(2n*2n**38n*Q>=f*37n*38n) throw Error("tail");
 return [a,a+20n];
}
const prod=([l,u],[j,k])=>[l*j/Q,(u*k+Q-1n)/Q];
const rows=[
 ["1","1.51337400659","1.51337400661","1.1359141181","1.1359141183"],
 [".06333","1.00262942606","1.00262942607",".0725655978",".0725655982"],
 [".06335","1.00263108479","1.00263108480",".0725885127",".0725885131"]
];
for (const [s,h0,h1,e0,e1] of rows){
 const [l,u]=prod(cosh("1"),cosh(s));
 if(!(cosh(h0)[1]<l&&u<cosh(h1)[0]))throw Error("acosh "+s);
 const [a,b,c,d]=[h0,h1,e0,e1].map(rat);
 if(!(c*c<a*a-Q*Q&&b*b-Q*Q<d*d))throw Error("sqrt "+s);
}
if(!(rat(rows[1][0])+rat(rows[1][4])<rat(rows[0][3])-Q))throw Error("low");
if(!(rat(rows[2][0])+rat(rows[2][3])>rat(rows[0][4])-Q))throw Error("high");
console.log("PASS exact .06333<b<.06335");
