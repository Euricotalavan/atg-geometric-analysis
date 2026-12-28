// R675 P8 one-full transitive: exact necessary sorted boundary-role and pure-region multiset domain.
#include <bits/stdc++.h>
using namespace std; using U=uint64_t; using M=uint32_t;
const int N=16;int xi;
int typ(int a,int b){return 4*min(a,b)+max(a,b);}
int pc(M x){return __builtin_popcount(x);}
vector<array<int,3>> tri;
bool part(array<int,16>&v){
 int a=-1;for(int i=0;i<16;i++)if(v[i]){a=i;break;}if(a<0)return true;
 for(auto t:tri)if(t[0]==a){int n=0;for(int x:t){if(!v[x])break;v[x]--;n++;}bool ok=n==3&&part(v);for(int j=0;j<n;j++)v[t[j]]++;if(ok)return true;}
 return false;
}
struct Label{int i,p,rad,jcat,jreg;}; // rad 0 alpha,1 L; jcat 2 K, -1 off boundary
struct Count{U shapes=0,role=0,cap=0,match=0,pure=0,branches=0,leaves=0;};
struct Run{
 int c,mode,ar,br,aj,bj,mr,mj;
 vector<Label> labs;array<int,6>need={};
 M chosen[6]={};Count count;
 int offReg(int i){bool before=i<mj;bool kbefore=bj<mj;
 // actual singleton cap side or L bit of its K segment determines all other single visits.
 if(mode==0)return before==kbefore?1:0;
 return before==kbefore?1:2;
 }
 Run(int x,int y,int z,int shape,int orient){
  c=x%2;mode=shape;
  if(!mode){if(!orient){ar=x;br=y;mr=z;aj=y;bj=z;mj=x;}else{ar=y;br=z;mr=x;aj=x;bj=y;mj=z;}}
  else{ar=x;br=z;mr=y;if(!orient){aj=x;bj=y;mj=z;}else{aj=y;bj=z;mj=x;}}
  for(int i=0;i<8;i++)if(i!=x&&i!=y&&i!=z){int p=(i+xi)%2,r=i>ar&&i<br,k=i>aj&&i<bj?2:-1;
   labs.push_back({i,p,r,k,k<0?offReg(i):-1});need[2*r+p]++;if(k>=0)need[2*k+p]++;}
  // Most-constrained true labels first (K crossing supplies a second boundary slot).
  stable_sort(labs.begin(),labs.end(),[](auto a,auto b){return a.jcat>b.jcat;});
 }
 void rec(int d,M used[6],const int sh[N],array<int,16> v[2]){
  if(d==5){count.leaves++;count.match++;auto V=v[0],W=v[1];if(part(V)&&part(W))count.pure++;return;}
  auto L=labs[d];int ra=2*L.rad+L.p;M u=used[ra];
  for(M q=u;q;q&=q-1){int i=__builtin_ctz(q);used[ra]^=1u<<i;
   if(L.jcat<0){int t=typ(sh[i],L.jreg);if(v[L.p][t]){v[L.p][t]--;count.branches++;rec(d+1,used,sh,v);v[L.p][t]++;}}
   else{int ja=4+L.p;for(M p=used[ja];p;p&=p-1){int j=__builtin_ctz(p);if(sh[i]!=sh[j])continue;used[ja]^=1u<<j;count.branches++;rec(d+1,used,sh,v);used[ja]^=1u<<j;}}
   used[ra]^=1u<<i;
  }
 }
 void roles(M ca,M cl,M ck,M rad){
  count.shapes++;int n=pc(rad);
  vector<int>pos;for(M z=rad;z;z&=z-1)pos.push_back(__builtin_ctz(z));
  for(int s=0;s<(1<<n);s++){
   count.role++;M r0=0;for(int j=0;j<n;j++)if(s>>j&1)r0|=1u<<pos[j];
   int J=pc(r0&ca)%2,JL=pc(r0&cl)%2,JK=pc(r0&ck)%2;
   if(!mode&&JL==JK)continue;
   if(mode&&JL)continue; // both actual E role crossing counts with L even.
   int T=mode?(JK?J:1-J):J;
   int a[2]={0,mode?1-J:J},b[2]={0,mode?0:JL^1},k[2]={0,JK^1};
   int reg[N+1][2],sh[N]={};bool ok=true;array<int,16>v[2]={};
   for(int i=0;i<=N;i++){
    for(int r=0;r<2;r++){if((b[r]&&k[r])||((b[r]||k[r])&&a[r]!=T)){ok=false;break;}
     reg[i][r]=b[r]?2:k[r]?3:a[r]==T?1:0;}
    if(!ok)break;if(i==N)break;
    M q=1u<<i;
    if(rad&q){int r=(r0&q)?0:1;sh[i]=reg[i][1-r];if(ca&q)a[r]^=1;else if(cl&q)b[r]^=1;else k[r]^=1;}
    else v[i%2][typ(reg[i][0],reg[i][1])]++;
   }
   if(!ok)continue;
   assert(a[0]==J&&a[1]==0&&b[0]==(mode?0:JL)&&b[1]==0&&k[0]==JK&&k[1]==0);
   count.cap++;M us[6];copy(chosen,chosen+6,us);rec(0,us,sh,v);
  }
 }
 void enumGroup(int g,M occupied){
  if(g==6){M ca=chosen[0]|chosen[1],cl=chosen[2]|chosen[3],ck=chosen[4]|chosen[5];roles(ca,cl,ck,occupied);return;}
  int p=g%2,n=need[g];
  function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[g]=m;enumGroup(g+1,occupied|m);return;}
   for(int j=i;j<N;j+=2)if(!(occupied>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,n,0);
 }
 void run(){enumGroup(0,0);cout<<"ROW "<<xi<<" "<<ar<<" "<<br<<" "<<aj<<" "<<bj<<" "<<mr<<" "<<mj<<" mode "<<mode<<" shape "<<count.shapes<<" role "<<count.role<<" cap "<<count.cap<<" branches "<<count.branches<<" match "<<count.match<<" pure "<<count.pure<<"\n";}
};
int main(int argc,char**argv){
 for(int a=0;a<4;a++)for(int b=a;b<4;b++)for(int c=b;c<4;c++){array<int,3>t={typ(a,b),typ(a,c),typ(b,c)};sort(t.begin(),t.end());if(find(tri.begin(),tri.end(),t)==tri.end())tri.push_back(t);}
 if(argc==7){xi=atoi(argv[1]);Run r(atoi(argv[2]),atoi(argv[3]),atoi(argv[4]),atoi(argv[5]),atoi(argv[6]));r.run();return 0;}
 for(xi=0;xi<2;xi++)for(int c=0;c<2;c++)for(int a=c;a<8;a+=2)for(int b=a+2;b<8;b+=2)for(int d=b+2;d<8;d+=2)for(int mode=0;mode<2;mode++){Run r(a,b,d,mode,mode?c:1-c);r.run();}
}


