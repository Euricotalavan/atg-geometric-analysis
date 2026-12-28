// R670 independent four-region arithmetic: choose six named slots by mask recursion,
// direct closed-form edge-side membership and raw same-parity true triangle partition.
const N=18, typ=(a,b)=> Math.min(a,b)*4+Math.max(a,b);
const triples=new Set();
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++)triples.add([typ(x,y),typ(x,z),typ(y,z)].sort((a,b)=>a-b).join());
function group(q){
 if(!q.length)return true;
 let x=q[0];for(let j=1;j<q.length;j++)for(let k=j+1;k<q.length;k++){
  if(triples.has([x,q[j],q[k]].sort((a,b)=>a-b).join())&&group(q.filter((v,i)=>i!=0&&i!=j&&i!=k)))return true;
 }return false;
}
function xor(a,b){return(Number(a)^Number(b));}
for(let mode=0;mode<2;mode++)for(let parity=0;parity<2;parity++){
 let count={all:0,cap:0,shared:0,pure:0,capByT:[0,0],shareByT:[0,0],pureByT:[0,0]},word=[];
 function check(){
  const [b,bp,c,cp,d,dp]=word;
  for(let mask=0;mask<8;mask++){
   const U=mask&1,W=mask>>1&1,Z=mask>>2&1,V=mode?Z:1-U,K=mode?bp:cp;
   const alpha=[[],[]];if(mode)alpha[W].push(d);else{alpha[W].push(c);alpha[Z].push(d);}
   const J=alpha[0].length%2,T=mode?(V==0?J:1-J):J;
   count.all++;
   const cap=(r,i)=>((r==0?0:mode?1-J:J)+alpha[r].filter(a=>a<i).length)%2;
   const onL=(r,i)=>r==U&&(mode?((b<i)!=(c<i)):(r==0?b<i:i<=b));
   const onK=(r,i)=>r==V&&(r==0?K<i:i<=K);
   let ok=true;
   for(let i=0;i<=N;i++)for(let r=0;r<2;r++)if((onL(r,i)&&onK(r,i))||((onL(r,i)||onK(r,i))&&cap(r,i)!=T))ok=false;
   if(!ok)continue;
   ++count.cap;++count.capByT[T];
   const reg=(r,i)=>onL(r,i)?2:onK(r,i)?3:cap(r,i)==T?1:0;
   const q=i=>typ(reg(0,i),reg(1,i));
   if(!mode){
    if(q(bp)!=typ(reg(1-U,b),1)||reg(1-W,c)!=reg(1-V,cp)||q(dp)!=typ(reg(1-Z,d),0))continue;
   }else{
    if(reg(1-U,b)!=reg(1-V,bp)||q(cp)!=typ(reg(1-U,c),1)||q(dp)!=typ(reg(1-W,d),2))continue;
   }
   ++count.shared;++count.shareByT[T];
   const e=[],o=[];for(let i=0;i<N;i++)if(!word.includes(i))(i%2?o:e).push(q(i));
   if(!group(e)||!group(o))continue;
   ++count.pure;++count.pureByT[T];
   console.log(JSON.stringify({mode,parity,tuple:[...word,U,W,Z,T]}));
  }
 }
 const rec=m=>{if(word.length==6)return check();for(let j=8;j>=0;j--)if(!(m>>j&1)){word.push(2*j+parity);rec(m|1<<j);word.pop();}};rec(0);
 console.log(JSON.stringify({mode,parity,...count}));
}
