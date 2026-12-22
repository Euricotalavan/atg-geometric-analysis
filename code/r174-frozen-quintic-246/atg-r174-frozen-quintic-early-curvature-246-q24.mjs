// R174: exact fixed-point Q24 audit of the R169 frozen-endpoint moment obstruction.
// No optical cover, spectrum, or late phase computation. Run: node this-file.mjs.
const Q=10n**24n;
const q=s=>{s=String(s);if(s[0]==="-")return -q(s.slice(1));const [a,b=""]=s.split(".");if(b.length>24)throw Error("exact decimal too long");return BigInt(a||0)*Q+BigInt(b.padEnd(24,"0"));};
const I=x=>[q(x),q(x)],z=I(0),one=I(1),two=I(2);
const sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]];
function lo(n,d){if(d<=0n)throw Error("nonpositive divisor");return (n-(n<0n?d-1n:0n))/d;}
const hi=(n,d)=>-lo(-n,d);
function mul(a,b){const r=a.flatMap(x=>b.map(y=>x*y)).sort((x,y)=>x<y?-1:x>y?1:0);return [lo(r[0],Q),hi(r[3],Q)];}
function div(a,b){if(b[0]<=0n)throw Error("nonpositive interval divisor");return[lo(a[0]*Q,a[0]<0n?b[0]:b[1]),hi(a[1]*Q,a[1]<0n?b[1]:b[0])];}
const sq=a=>mul(a,a);
const pos=(x,tag)=>{if(x[0]<=0n)throw Error(tag+": "+x.map(String));return x;};
const below=(x,y,tag)=>pos(sub(I(y),x),tag);
const fac=n=>{let k=1n;for(let i=2n;i<=n;i++)k*=i;return k;};
if(!(2n*4n**61n*Q<fac(61n)))throw Error("exponential remainder not below one Q24 unit");
function epos(x){
 if(x[0]<0n||x[1]>4n*Q)throw Error("series domain");
 let t=one,s=one;
 for(let k=1;k<=60;k++){t=div(mul(t,x),I(k));s=add(s,t);}
 return [s[0],s[1]+1n];
}
const eminus=x=>div(one,epos(x));
const sh=x=>div(sub(epos(x),eminus(x)),two),ch=x=>div(add(epos(x),eminus(x)),two);
const tanh1=div(sh(one),ch(one));
pos(sub(tanh1,I(".75")),"tanh 1 > .75");
below(sh(I("1.32")),"1.74","sinh raised strip upper");
below(ch(I("1.32")),"2.006","cosh raised strip upper");
pos(sub(mul(ch(one),ch(I(".71"))),ch(I("1.28"))),"H(.71)>1.28");
pos(sub(ch(I("1.8")),mul(ch(one),ch(I("1.32")))),"H(1.32)<1.8");
const yy=I(".084"), ss=I(".16"), th=I(".75");
pos(sub(I(".21"),div(mul(yy,I("1.74")),th)),"phase residual at x+.21");
pos(sub(sub(one,div(mul(yy,I("2.006")),th)),I(".775")),"phase derivative/advancement>.775");
pos(sub(div(th,I("1.74")),ss),"positive inward first incidence");
pos(sub(sq(I(".213")),mul(sq(yy),add(one,sq(div(I("1.74"),th))))),"physical length <.213");
pos(sub(one,div(I(".213"),th)),"positive tangent angular split term");
let C0upper=0n, arg=null;
for(let j=1280;j<1800;j++){
 const left=[BigInt(j)*Q/1000n,BigInt(j)*Q/1000n],right=[BigInt(j+1)*Q/1000n,BigInt(j+1)*Q/1000n];
 // H*cosh H - sinh H is strictly increasing on positive H, and so is sinh^2 H.
 const upper=div(mul(sh(one),sub(mul(right,ch(right)),sh(right))),sq(sh(left)))[1];
 if(upper>C0upper){C0upper=upper;arg=j;}
}
below([0n,C0upper],".364888","directed C0 cap over 520 bins");
below(div(mul(I(".37"),add(one,sq(ss))),mul(mul(two,I("1.067")),I(".775"))),".23","physical a.e. curvature cap");
const a=I(".71"),beta=I("1.12"),h=I(".40"),m=I(".23");
const coeff=[".24","-.30182",".31750","-.53144","1.18513","-1.89660"].map(I);
function jet(j){
 let f=z;for(let k=coeff.length-1;k>=j;k--)f=add(mul(f,a),div(coeff[k],I(fac(BigInt(k-j)))));
 return f;
}
const y0=jet(0),p0=neg(jet(1));
pos(y0,"pinned positive value");below(y0,".084","pinned exact initial value");
pos(p0,"pinned negative slope");below(p0,".16","pinned exact initial slope");
const B=I("2.46"),v=mul(I(".24"),eminus(mul(beta,B))),MS=sub(p0,mul(beta,v)),
 MJ=sub(y0,mul(add(one,mul(beta,sub(B,a))),v)),
 gap=add(sub(MJ,mul(h,MS)),div(mul(m,sq(h)),two));
below(gap,"-.00010416","strict moment failure at B=2.46");
console.log(JSON.stringify({verified:true,q:24,capCells:520,C0upper:C0upper.toString(),capBinLeftThousandths:arg,
 y0:y0.map(String),p0:p0.map(String),momentGapAt246:gap.map(String),excludedB:["1.11","2.46"]}));
