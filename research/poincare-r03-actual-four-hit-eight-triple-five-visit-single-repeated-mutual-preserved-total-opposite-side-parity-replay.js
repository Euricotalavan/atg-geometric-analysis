// Direct actual single-doubled mutual P5 radial side count; no rotations/cap faces.
const N=19,pc=n=>{let s=0;while(n){n&=n-1;s++;}return s};
function ways(a,b,o){for(let e=0;e<=a;e++)for(let f=0;f<=b;f++)if(2*(e+f)===o&&(a-e)%3===0&&(b-f)%3===0)return true;return false;}
for(let [A,B] of [[0,2],[0,4],[1,3],[2,4]])for(let mJ of [A,B]){
 let mR=A+B-mJ,pp=[A,...[0,1,2,3,4].filter(x=>x!==A&&x!==B)],r=[],res=Array.from({length:5},()=>({radial:0,side:0,full:0,oddRest:0}));
 function gen(y,U){if(y<4){for(let i=1-pp[y]%2;i<N;i+=2)if(!(U>>i&1)){r[y]=i;gen(y+1,U|1<<i);}return;}
  for(let role=0;role<16;role++){
   let k=4-pc(role),J=k%2,S=[0,1-J],sh=[],cnt=[[0,0,0],[0,0,0]],R=res[k];R.radial++;
   for(let i=0;i<N;i++){let z=r.indexOf(i);if(z>=0){let p=role>>z&1;sh[z]=S[1-p];S[p]^=1;}else cnt[i%2][S[0]===S[1]?S[0]:2]++;}
   if(S[0]!==J||S[1]!==1)throw Error("ends");
   let p0=mR<mJ?sh[0]:1-sh[0];
   for(let z=1;z<4;z++){let v=p0^(pp[z]>mJ),type=v===sh[z]?v:2;cnt[1-pp[z]%2][type]--;}
   if(cnt.flat().some(x=>x<0))continue;R.side++;
   if(cnt[0][2]%2||cnt[1][2]%2)R.oddRest++;
   if(cnt.every(c=>ways(...c)))R.full++;
  }
 }gen(0,0);console.log(JSON.stringify({A,B,mJ,res}));
}
