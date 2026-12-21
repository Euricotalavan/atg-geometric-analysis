// R138: exact three-page triangle with all H² angle and side data.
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

const sh=x=>mul(x,sinhc(x)),ch=x=>add(one,mul(two,sq(sh(div(x,two)))));
const f=x=>Number(x)/1e54,meta=x=>x.map(f);
function data(x){
 const y=mul(two,x),S=sh(y),C=ch(y),R=sub(one,div(y,S));
 const Rp=div(mul(two,sub(mul(y,C),S)),sq(S));
 const g=mul(two,sub(div(ch(x),sh(x)),div(one,x)));
 const gp=mul(two,sub(div(one,sq(x)),div(one,sq(sh(x)))));
 const h=mul(x,g),hp=add(g,mul(x,gp));
 const J=sub(add(mul(two,R),div(sq(R),h)),two);
 const Jp=add(mul(two,Rp),div(sub(mul(mul(two,R),mul(Rp,h)),mul(sq(R),hp)),sq(h)));
 return {J,Jp};
}
const low=data(I("1.878")),high=data(I("1.880")),whole=data([q("1.878"),q("1.880")]);
pos(sub(z,low.J),'low negative');
pos(high.J,'high positive');
pos(sub(whole.Jp,I(".400")),'rigorous positive derivative');
console.log(JSON.stringify({low:meta(low.J),high:meta(high.J),slope:meta(whole.Jp)}));