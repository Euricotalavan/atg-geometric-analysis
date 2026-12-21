// R153: exact six with two mirror orbits and stations on different pages.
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
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}

const negv=a=>sub(z,a),twod=I(2),Clet=[I(1),I(2)];
function G(a,b){return sub(sub(sq(acosh(mul(cosh(a),cosh(b)))),sq(a)),sq(b));}
function KV(s){const g=Clet.map(r=>G(r,s));return [sub(g[1],g[0]),sub(mul(two,g[0]),g[1])];}
function geo(s){
 const u=mul(two,s), [K0,V0]=KV(s),[K1,V1]=KV(u), w=div(add(K0,K1),mul(two,s)),
  c2=sub(one,sq(w)),c=sqrt(c2),b=add(s,div(K0,mul(two,w))),
  slope=div(sub(V1,V0),s),x=div(add(b,div(slope,two)),c),t0=sub(b,s),t1=sub(b,u),
  F=sub(sub(sub(sq(x),sq(b)),V0),mul(slope,t0));
 return {F,w,c,b,x,t0,t1};
}
const Qlo=q('.40429'),Qhi=q('.40430'),br=[Qlo,Qhi],low=geo([Qlo,Qlo]),high=geo([Qhi,Qhi]),Z=geo(br);
pos(sub(negv(low.F),I('.000001')),'opposite station defect negative');
pos(sub(high.F,I('.000004')),'opposite station defect positive');
pos(sub(Z.w,I('.723')),'strict book normal speed');
pos(sub(I('.725'),Z.w),'strict book speed upper');
pos(sub(Z.t0,I('.084')),'first station positive page');
pos(sub(negv(Z.t1),I('.319')),'second station negative page');
function midCmp(s){
 const KG=Clet.map(r=>add(G(r,s),sq(s))),Y=div(sub(KG[1],KG[0]),two),
  A=sub(mul(two,KG[0]),KG[1]),w=div(Y,sqrt(A)),x=sqrt(sub(A,sq(Y)));
 return {Y,A,w,x};
}
const L=midCmp(br),R=midCmp(mul(two,br)),dl=sqrt(add(sq(sub(R.x,L.x)),sq(sub(R.Y,L.Y)))),
 dh=sqrt(add(sq(add(R.x,L.x)),sq(sub(R.Y,L.Y))));
pos(sub(R.w,L.w),'stations require distinct common w for nonzero spine tangent');
pos(sub(br,dl),'pure vertical spine same chart sign under target');
pos(sub(dh,br),'pure vertical spine opposite chart signs over target');
console.log(JSON.stringify({
 bracket:out(br),endpoints:[out(low.F),out(high.F)],w:out(Z.w),b:out(Z.b),x:out(Z.x),
 t:[out(Z.t1),out(Z.t0)],requiredSpeed:[out(L.w),out(R.w)],
 verticalDistances:[out(dl),out(dh)]
}));
