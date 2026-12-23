const must=(x,m)=>{if(!x)throw Error(m);};
const square=n=>{if(n<0n)return false;for(let j=0n;j*j<=n;j++)if(j*j===n)return true;return false;};
const neg=[],pos=[];
for(let L=-7n;L<=7n;L+=2n){
 if((L>=-1n&&L<=1n)||48n%(L*L-1n))continue;
 const X=2n*L-36n-48n/(L*L-1n),disc=X*X-4n*(L*L-1n);
 must(!square(disc),"unexpected eps=-1");
 neg.push([L,X,disc].join(":"));
}
for(let L=-15n;L<=15n;L+=2n)if(L< -1n||L>1n)for(const s of [-1n,1n]){
 const k=L*L-3n,R=4n*L-120n-6n*s;
 if(R%k)continue;
 const X=2n*L-36n+R/k,disc=X*X-4n*(L*L+1n);
 must(!square(disc),"unexpected eps=+1");
 pos.push([L,s,X,disc].join(":"));
}
must(neg.join(",")==="-7:-51:2409,-5:-48:2208,-3:-48:2272,3:-36:1264,5:-28:688,7:-23:337","eps=-1 candidate list");
must(pos.join(",")==="-13:-1:-63:3289,-3:-1:-63:3929,-3:1:-65:4185,3:-1:-47:2169,3:1:-49:2361,9:-1:-19:33","eps=+1 candidate list");
const out=neg.join(",")+"\n"+pos.join(",");
if(typeof console!=="undefined")console.log(out);else text(out);