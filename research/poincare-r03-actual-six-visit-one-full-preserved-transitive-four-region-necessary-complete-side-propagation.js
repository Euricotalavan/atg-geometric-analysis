// R670 P6 one-full transitive true four-region arithmetic, no realization claim.
const N=18, typ=(a,b)=>a<=b?4*a+b:4*b+a;
const tris=[];
for(let a=0;a<4;a++)for(let b=a;b<4;b++)for(let c=b;c<4;c++)tris.push([typ(a,b),typ(a,c),typ(b,c)].sort((x,y)=>x-y));
const tri=tris.filter((a,i)=>!tris.slice(0,i).some(b=>b.join()==a.join()));
const memo=new Map();
function part(list){
 list.sort((a,b)=>a-b); const k=list.join(",");if(memo.has(k))return memo.get(k);
 if(!list.length)return true;
 for(const t of tri)if(t[0]==list[0]){
   const l=list.slice();let good=true;for(const x of t){const i=l.indexOf(x);if(i<0){good=false;break;}l.splice(i,1)}
   if(good&&part(l)){memo.set(k,true);return true;}
 }
 memo.set(k,false);return false;
}
function permutations(a,k,cb,p=[]){if(!k)return cb(p);for(let j=0;j<a.length;j++)permutations(a.slice(0,j).concat(a.slice(j+1)),k-1,cb,p.concat(a[j]));}
const eq=(a,b,c,d)=>a==c&&b==d||a==d&&b==c;
for(let mode=0;mode<2;mode++)for(let parity=0;parity<2;parity++){
 const ix=Array.from({length:9},(_,j)=>2*j+parity);
 const count={all:0,cap:0,shared:0,pure:0,capByT:[0,0],shareByT:[0,0],pureByT:[0,0]};
 // 0 = other alpha cap D, 1 = lobe cap outside both O, 2 = radial L, 3 = singleton K.
 // short/short B=L/O, C=alpha/K, D=alpha/othercap.
 // long/short B=L/K, C=L/O, D=alpha/L.
 const row=[];
 permutations(ix,6,([b,bp,c,cp,d,dp])=>{
  for(let U=0;U<2;U++)for(let W=0;W<2;W++)for(let Z=0;Z<2;Z++){
   count.all++;
   // Short: U is L role, V=1-U K, W C-alpha, Z D-alpha.
   // Long: U common L role, V=Z K, W D-alpha.
   const V=mode?Z:1-U, K=mode?bp:cp;
   let J=mode?1-W:((W==0)+(Z==0))%2;
   let T=mode?(V==0?J:1-J):J;
   let a=[0,mode?1-J:J],reg=Array.from({length:N+1},()=>[-1,-1]),valid=true;
   for(let i=0;i<=N;i++){
    for(let r=0;r<2;r++){
      const insideL=mode?(r==U&&i>Math.min(b,c)&&i<=Math.max(b,c)):r==U&&(r==0?i>b:i<=b);
      const insideK=r==V&&(r==0?i>K:i<=K);
      if(insideL&&insideK||(insideL||insideK)&&a[r]!=T){valid=false;break}
      reg[i][r]=insideL?2:insideK?3:a[r]==T?1:0;
    }
    if(!valid)break;
    if(mode){if(i==d)a[W]^=1;}
    else {if(i==c)a[W]^=1;if(i==d)a[Z]^=1;}
   }
   if(!valid)continue; count.cap++; count.capByT[T]++;
   // Boundary slots receive the real designated role, other role remains ordinary.
   if(!mode){
    if(!eq(reg[bp][0],reg[bp][1],reg[b][1-U],1))continue;
    if(reg[c][1-W]!=reg[cp][1-V])continue;
    if(!eq(reg[dp][0],reg[dp][1],reg[d][1-Z],0))continue;
   } else {
    if(reg[b][1-U]!=reg[bp][1-V])continue;
    if(!eq(reg[cp][0],reg[cp][1],reg[c][1-U],1))continue;
    if(!eq(reg[dp][0],reg[dp][1],reg[d][1-W],2))continue;
   }
   count.shared++;count.shareByT[T]++;
   const mixed=new Set([b,bp,c,cp,d,dp]),res=[[],[]];
   for(let i=0;i<N;i++)if(!mixed.has(i))res[i%2].push(typ(...reg[i]));
   if(!part(res[0])||!part(res[1]))continue;
   count.pure++;count.pureByT[T]++;
   row.push([b,bp,c,cp,d,dp,U,W,Z,T]);
  }
 });
 console.log(JSON.stringify({mode,parity,...count}));
 // report complete necessary roster, one row each.
 for(const r of row)console.log(JSON.stringify({mode,parity,tuple:r}));
}
