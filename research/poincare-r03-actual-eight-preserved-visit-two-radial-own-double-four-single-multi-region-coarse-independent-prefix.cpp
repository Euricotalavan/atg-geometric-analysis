// Independent direct-prefix R675 P8 RR two-double actual loop/cap side domain.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int L=8,N=16;int xi;
int pc(M m){return __builtin_popcount(m);}
int typ(int a,int b){return 8*min(a,b)+max(a,b);}
vector<array<int,3>>tri;
bool part(array<int,64>&v){
 int a=-1;for(int i=63;i>=0;i--)if(v[i]){a=i;break;}if(a<0)return true;
 for(auto t:tri)if(t[2]==a){int n=0;for(int x:t){if(!v[x])break;v[x]--;n++;}bool ok=n==3&&part(v);for(int j=0;j<n;j++)v[t[j]]++;if(ok)return true;}return false;
}
struct Count{U shape=0,roles=0,geom=0,regions=0,type=0,pure=0;};
struct Run{
 int a,b,c,d,inner,valid=1,lab[4],need[6]={};M chosen[6]={};Count n;
 Run(int a_,int b_,int c_,int d_):a(a_),b(b_),c(c_),d(d_){
  assert(a<b&&c<d&&a%2==b%2&&c%2==d%2&&a!=c&&a!=d&&b!=c&&b!=d);
  if(a>c){swap(a,c);swap(b,d);}if(a<c&&c<b&&b<d){valid=0;return;}inner=c<b;
  int q=0;for(int i=0;i<L;i++)if(i!=a&&i!=b&&i!=c&&i!=d){
   int r=(c<i&&i<d)?2:(a<i&&i<b)?1:0;need[2*r+(i+xi)%2]++;lab[q++]=i;
  }assert(q==4);
 }
 bool okReg(int r,int T1,int T2,int nesting){
  int q=r&1,x=r>>1&1,y=r>>2&1;if((x&&q!=T1)||(y&&q!=T2))return false;
  return nesting?(!y||x):!(x&&y);
 }
 void masks(M selected){
  n.shape++;
  M v[3]={chosen[0]|chosen[1],chosen[2]|chosen[3],chosen[4]|chosen[5]};
  assert(pc(selected)==4);
  for(M r0=selected;;r0=(r0-1)&selected){
   n.roles++;M r1=selected^r0;
   int e1=0;for(int k=0;k<3;k++)e1|=(pc(r1&v[k])%2)<<k;
   for(int T1=0;T1<2;T1++)for(int T2=0;T2<2;T2++){
    if(inner&&T1!=T2)continue;
    for(int nest=0;nest<=inner;nest++){
     array<int,64>avail[2]={};int s[16]={},nb=0;bool ok=true;
     for(int i=0;i<=N;i++){
      M pre=(1u<<i)-1;int bits[2]={0,e1};for(int k=0;k<3;k++){bits[0]^=(pc(r0&v[k]&pre)%2)<<k;bits[1]^=(pc(r1&v[k]&pre)%2)<<k;}
      if(!okReg(bits[0],T1,T2,nest)||!okReg(bits[1],T1,T2,nest)){ok=false;break;}if(i==N){assert(bits[1]==0);break;}
      M q=1u<<i;if(selected&q){int r=(r0&q)?0:1;s[i]=bits[1-r];nb++;}
      else avail[i%2][typ(bits[0],bits[1])]++;
     }
     if(!ok)continue;assert(nb==4);n.geom++;
     for(int P=0;P<8;P++)if(okReg(P,T1,T2,nest)){
      n.regions++;auto A=avail[0],B=avail[1];array<int,64> vv[2]={A,B};
      vv[(a+xi)%2][typ(P,P)]--;vv[(c+xi)%2][typ(P,P)]--;
      for(M m=selected;m;m&=m-1){int i=__builtin_ctz(m);vv[i%2][typ(P,s[i])]--;}
      bool good=true;for(auto z:vv)for(int x:z)if(x<0)good=false;if(!good)continue;n.type++;
      if(part(vv[0])&&part(vv[1]))n.pure++;
     }
    }
   }
   if(!r0)break;
  }
 }
 void rec(int g,M used){
  if(g==6){masks(used);return;}
  int h=5-g,p=h%2,k=need[h];function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[h]=m;rec(g+1,used|m);return;}for(int j=i;j<N;j+=2)if(!(used>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,k,0);
 }
 void run(){if(valid)rec(0,0);cout<<"ROW "<<xi<<" "<<a<<" "<<b<<" "<<c<<" "<<d<<" valid "<<valid<<" shape "<<n.shape<<" roles "<<n.roles<<" geom "<<n.geom<<" regions "<<n.regions<<" type "<<n.type<<" pure "<<n.pure<<"\n";}
};
int main(){
 for(int a=0;a<8;a++)for(int b=a;b<8;b++)for(int c=b;c<8;c++){array<int,3>t={typ(a,b),typ(a,c),typ(b,c)};sort(t.begin(),t.end());if(find(tri.begin(),tri.end(),t)==tri.end())tri.push_back(t);}
 vector<array<int,2>> p[2];for(int c=0;c<2;c++)for(int a=c;a<L;a+=2)for(int b=a+2;b<L;b+=2)p[c].push_back({a,b});
 vector<array<int,4>> jobs;for(auto a:p[0])for(auto b:p[1])jobs.push_back({a[0],a[1],b[0],b[1]});
 for(int c=0;c<2;c++)for(int i=0;i<(int)p[c].size();i++)for(int j=i+1;j<(int)p[c].size();j++){
  auto a=p[c][i],b=p[c][j];if(a[0]!=b[0]&&a[0]!=b[1]&&a[1]!=b[0]&&a[1]!=b[1])jobs.push_back({a[0],a[1],b[0],b[1]});}
 assert(jobs.size()==42);for(xi=0;xi<2;xi++)for(auto z:jobs)Run(z[0],z[1],z[2],z[3]).run();
}

