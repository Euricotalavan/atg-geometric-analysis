// R660 independent long-cap replay: position-choice words, explicit spatial cross products,
// and each physical chord's own Boolean chamber separation. No closed-list dot/packing filter.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
const int V=24,E=36,D=72;
const int W[12]={0,1,2,3,0,3,4,5,4,1,2,5};
const int entries[3][2]={{0,5},{1,2},{3,4}};
using Word=array<int,9>;
using Vec=array<int,3>;
Vec X(Vec a,Vec b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}
int dp(Vec a,Vec b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
struct Join{int root[V];Join(){iota(root,root+V,0);}int r(int v){while(root[v]!=v)v=root[v];return v;}void mix(int u,int v){root[r(u)]=r(v);}};
vector<Word> enumerate(){
 vector<Word> all;
 for(int i=0;i<9;i++)for(int j=0;j<9;j++)if(j!=i)for(int k=0;k<9;k++)if(k!=i&&k!=j){
  vector<int> f;for(int q=0;q<9;q++)if(q!=i&&q!=j&&q!=k)f.push_back(q);
  for(int a=1;a<6;a++)for(int b=a+1;b<6;b++){
   Word w;w.fill(4);w[i]=0;w[j]=1;w[k]=2;w[f[0]]=w[f[a]]=w[f[b]]=3;all.push_back(w);
  }
 }
 sort(all.begin(),all.end());assert(all.size()==5040&&adjacent_find(all.begin(),all.end())==all.end());return all;
}
void parts(int remain,int low,vector<int>& now,vector<vector<int>>& ret){
 if(!remain){ret.push_back(now);return;}for(int size=low;size<=remain;size++){now.push_back(size);parts(remain-size,size,now,ret);now.pop_back();}
}
bool good(const Word& w,const vector<int>& l){
 int p=0;
 for(int n:l){
  vector<int> z;for(int i=0;i<n;i++){
   int s=w[p++];if(s<3){z.push_back(entries[s][0]);z.push_back(entries[s][1]);}else z.push_back(s+3);
  }
  if(z.size()&1)return false;
  for(int i=0;i<(int)z.size();i++)for(int j=i+1;j<(int)z.size();j++)if(z[i]==z[j]&&(j-i)%2)return false;
 }
 return p==9;
}
struct Option{int vertex[D],rot[2][D];};
struct Setup{
 int from[D],rot[D],norm[E],st[9][2],en[9][2],seen[2][3],N=0,ND=0,p;
 Option O[2][8];
 Setup(int p,const Word&w,const vector<int>&l,int dir,int lab):p(p){
  fill(from,from+D,-1);fill(rot,rot+D,-1);
  vector<int> rim=p==1?vector<int>{18,0,1,2,3,4,5,6,7,8,9,10,11,19,20,21}:vector<int>{18,19,20,21,11,10,9,8,7,6,5,4,3,2,1,0};
  int fw[V],bw[V];fill(fw,fw+V,-1);fill(bw,bw+V,-1);
  for(int i=0;i<16;i++){int a=rim[i],b=rim[(i+1)%16],d=link(-20-i);from[d]=a;from[d+1]=b;fw[a]=d;bw[b]=d+1;}
  int starts[2]={p==1?20:19,22},ends[2]={23,p==1?21:20},pos=0,nv[2]={};
  for(int i=0;i<9;i++)if(w[i]>=3){int x=w[i]-3;seen[x][nv[x]++]=i;}
  for(int k=0;k<(int)l.size();k++){
   const int n=l[k];const bool circular=k!=0;const int cnt=n+(circular?0:1);
   for(int r=0;r<2;r++)for(int i=0;i<cnt;i++){
    int a=link(ND+i);
    if(i==0&&!circular)from[a]=starts[r];else st[pos+i-(circular?0:1)][r]=a;
    if(i==n&&!circular)from[a+1]=ends[r];else en[pos+(circular?(i+1)%n:i)][r]=a+1;
   }
   pos+=n;ND+=cnt;
  }
  assert(pos==9&&ND==10&&N==E&&nv[0]==3&&nv[1]==3);
  for(int i=0;i<9;i++)if(w[i]<3){
   int j=w[i],a=entries[j][dir>>j&1],s[2]={-1,-1},k=0;for(int x=0;x<12;x++)if(W[x]==a)s[k++]=x;assert(k==2);
   for(int r=0;r<2;r++){int z=s[(lab>>j&1)^r];from[en[i][r]]=z;from[st[i][r]]=11-z;}
  }
  for(int i=0;i<V;i++)if(fw[i]>=0){
   int ex=-1;for(int d=32;d<D;d++)if(from[d]==i){assert(ex<0);ex=d;}
   if(ex<0)rot[fw[i]]=bw[i];else{rot[fw[i]]=ex;rot[ex]=bw[i];}rot[bw[i]]=fw[i];
  }
  for(int i=22;i<=23;i++)for(int d=32;d<D;d++)if(from[d]==i)rot[d]=d;
  for(int u=0;u<2;u++)for(int m=0;m<8;m++){
   int a[3]={0,0,1},b[3]={1,2,2};
   if(m&1){swap(a[1],a[2]);swap(b[1],b[2]);}if(m&2)swap(a[1],b[1]);if(m&4)swap(a[2],b[2]);
   auto& h=O[u][m];
   fill(h.vertex,h.vertex+D,-1);for(int k=0;k<2;k++)fill(h.rot[k],h.rot[k]+D,-1);
   for(int k=0;k<2;k++){
    Vec n[3]={{1,0,0},{0,1,0},{0,0,k?-1:1}};
    vector<pair<int,Vec>> ring[3];
    for(int q=0;q<3;q++){int i=seen[u][q];auto f=X(n[a[q]],n[b[q]]);
      for(int r=0;r<2;r++){int v=r?b[q]:a[q];auto g=f;for(int &z:g)z=-z;
        ring[v].push_back({st[i][r],f});ring[v].push_back({en[i][r],g});
        h.vertex[st[i][r]]=h.vertex[en[i][r]]=12+3*u+v;
      }
    }
    for(int v=0;v<3;v++){auto& t=ring[v];assert(t.size()==4);for(auto [j,z]:t){int m=-1;for(auto [k,q]:t)if(dp(X(z,q),n[v])>0){assert(m<0);m=k;}assert(m>=0);h.rot[k][j]=m;}}
   }
  }
 }
 int link(int name){assert(N<E);norm[N]=name;return 2*N++;}
};
struct Stats {U words=0,dir=0,shortOK=0,chambers=0,conn=0,rot=0,sphere=0,even=0;};
bool inter(int a,int b,int c,int d){return a<c&&c<b&&b<d||c<a&&a<d&&d<b;}
void check(Setup& x,Stats& ct){
 vector<pair<int,int>> ch;
 for(int i=32;i<D;i+=2){int a=x.from[i],b=x.from[i+1];if(a<0||b<0||a>=12||b>=12)continue;if(a>b)swap(a,b);if(b==a+1)return;for(auto [c,d]:ch)if(inter(a,b,c,d))return;ch.push_back({a,b});}
 ct.shortOK++;
 for(int ma=0;ma<8;ma++)for(int mb=0;mb<8;mb++){
  auto& A=x.O[0][ma];auto& B=x.O[1][mb];
  int K[D];for(int i=0;i<D;i++){K[i]=max({x.from[i],A.vertex[i],B.vertex[i]});assert(K[i]>=0);}
  Join comp;for(int d=32;d<D;d+=2)if(K[d]>=12||K[d+1]>=12)comp.mix(K[d],K[d+1]);
  bool ok=true;
  for(auto [a,b]:ch){int sel[V]={};for(int i=0;i<22;i++)if(i<12||i>=18){
     int r=comp.r(i);sel[r]|=(a<i&&i<b)?1:2;if(sel[r]==3){ok=false;break;}}
   if(!ok)break;
  }
  if(!ok)continue;ct.chambers++;
  for(int d=0;d<D;d+=2)comp.mix(K[d],K[d+1]);
  for(int i=0;i<V;i++)if(comp.r(i)!=comp.r(0)){ok=false;break;}
  if(!ok)continue;ct.conn++;
  for(int sa=0;sa<2;sa++)for(int sb=0;sb<2;sb++){
   ct.rot++;
   int S[D];for(int d=0;d<D;d++)S[d]=max({x.rot[d],A.rot[sa][d],B.rot[sb][d]});
   int visits[D]={};int cyc=0,odd=0;
   for(int j=0;j<D;j++)if(!visits[j]){
    int n=0,w=0,k=j;do{assert(k>=0&&!visits[k]);visits[k]=1;n++;w+=K[k]<18||K[k]>=22;k=S[k^1];}while(k!=j);
    cyc++;if(j==0)assert(n==16);else odd+=w%2;
   }
   if(cyc==14){ct.sphere++;if(!odd)ct.even++;}
  }
 }
}
int main(int argc,char**argv){
 auto words=enumerate();vector<vector<int>> profile;
 for(int n=0;n<=9;n++){vector<int> t={n};parts(9-n,1,t,profile);}
 assert(profile.size()==97);
 int which=argc>1?stoi(argv[1]):-1, side=argc>2?stoi(argv[2]):0;
 for(int id=0;id<97;id++)if(which<0||id==which)for(int p:{1,3})if(!side||p==side){
  const auto& l=profile[id];Stats s;
  for(const auto& w:words)if(good(w,l)){
   s.words++;for(int d=0;d<8;d++){s.dir++;for(int r=0;r<8;r++){Setup x(p,w,l,d,r);check(x,s);}}
  }
  cout<<"TOTAL "<<id<<" p "<<p<<" lens ";for(int v:l)cout<<v<<",";
  cout<<" words "<<s.words<<" oriented "<<s.dir<<" noncross "<<s.shortOK<<" domain "<<s.chambers<<" connect "<<s.conn<<" rotations "<<s.rot<<" sphere "<<s.sphere<<" even "<<s.even<<"\n";cout.flush();
 }
}
