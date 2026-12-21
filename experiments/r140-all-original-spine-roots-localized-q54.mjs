// R140: all roots of the original R138b/R139 spine closure belong to the narrow checker bracket.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];

const sinhc=x=>{
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function target(t) {
 const X=['2.5','1.5','.5'].map(x=>mul(I(x),t)),
   sides=[two,three,I(4)].map(x=>mul(x,t));
 const qR=X.map((x,i)=>{
   const y=X[(i+1)%3],z=X[(i+2)%3];
   return sub(one,div(mul(sinhc(y),sinhc(z)),mul(sinhc(add(x,y)),sinhc(add(x,z)))));
 });
 qR.forEach(r=>pos(r,'positive angle excess'));
 const H=X.map((x,i)=>mul(x,sqrt(div(mul(qR[(i+1)%3],qR[(i+2)%3]),qR[i]))));
 const sqg=sides.map((u,i)=>sub(sq(u),sq(add(H[(i+1)%3],H[(i+2)%3]))));
 sqg.forEach(g=>pos(g,'positive horizontal radicand'));
 const gx=sqg.map(sqrt),Y=sub(add(gx[0],gx[1]),gx[2]);
 return {H,sqg,gx,Y};
}

const lower=q('1.08510262535'),upper=q('1.08510262536');
pos(target([lower,lower]).Y,'strict narrow left');
pos(sub(z,target([upper,upper]).Y),'strict narrow right');
const fmt=v=>Number(v)/1e54;
const init=128n, span=S/4n;
let work=[];
for(let i=0n;i<init;i++)work.push([S+lo(i*span,init),S+hi((i+1n)*span,init)]);
let total=0,accepted=0,rejected=0,depth=7,pieces=[];
while(work.length){
 if(depth>100)throw Error('excessive bisection');
 const next=[];
 for(const [a,b] of work){
  if(++total>30000)throw Error('bisection budget');
  if(a>=lower&&b<=upper){accepted++;pieces.push([a,b]);continue;}
  const {Y}=target([a,b]);
  if(Y[0]>0n||Y[1]<0n){rejected++;continue;}
  const m=(a+b)/2n;
  if(m<=a||m>=b)throw Error('unresolved stationary interval');
  next.push([a,m],[m,b]);
 }
 work=next;depth++;
}
if(accepted===0)throw Error('lost root');
const hull=[pieces.reduce((a,p)=>a<p[0]?a:p[0],upper),pieces.reduce((a,p)=>a>p[1]?a:p[1],lower)];
console.log(JSON.stringify({tBoxes:total,accepted,rejected,depth,hull:hull.map(fmt)}));