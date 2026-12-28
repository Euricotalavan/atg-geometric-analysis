// R660 independent complete real-root gauge for t8 v18 (g=2), and v16 pilot (g=4).
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=uint64_t;
int g,T,Q,O,V,E,D;
using W=array<int,12>;
using Vec=array<int,3>;
Vec X(Vec a,Vec b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}
int dot(Vec a,Vec b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
vector<W> words;
void positions(W& w,int n,unsigned left,int prev){
 if(n==T){assert(!left);words.push_back(w);return;}
 for(unsigned a=left;a;a&=a-1){
  int i=__builtin_ctz(a);if(g!=2&&n>=3&&i<=prev)continue;
  for(unsigned b=a&(a-1);b;b&=b-1){
   int j=__builtin_ctz(b);w[i]=w[j]=n;positions(w,n+1,left^(1<<i)^(1<<j),i);
  }
 }
}
vector<vector<int>> part(int n,int lo=2){if(!n)return{{}};vector<vector<int>>s;for(int q=lo;q<=n;q+=2)for(auto l:part(n-q,q)){l.insert(l.begin(),q);s.push_back(move(l));}return s;}
bool valid(const W&w,const vector<int>& L){
 int begin=0,covered=0;vector<int>closed;
 for(int l=0;l<(int)L.size();l++){
  int par[6];fill(par,par+6,-1);int support=0,mod=0;
  for(int j=0;j<L[l];j++){
   int y=w[begin+j];if(par[y]>=0&&par[y]!=(j&1))return false;par[y]=j&1;support|=1<<y;mod^=1<<y;
  }
  if(l){if(L[l]==2){if(covered&support)return false;covered|=support;}for(int r:closed)if(__builtin_popcount(r&mod)&1)return false;closed.push_back(mod);}
  begin+=L[l];
 }
 return begin==Q;
}
const int MX=48,MAXV=14;
struct Chart{int dv[MX],f[MX];Chart(){fill(dv,dv+MX,-1);fill(f,f+MX,-1);}void rot(int v,initializer_list<int> z){int r[4],n=0;
 for(int d:z){assert(d>=0&&dv[d]==-1);dv[d]=v;r[n++]=d;}for(int j=0;j<n;j++)f[r[j]^1]=r[(j+1)%n];
}};
struct Arms{int a[12],b[12];};
struct Setup{
 Chart base,C[6][4];int sn[24],inc[12],out[12],at[6][2],k[12],N=0,seg=0;
 Arms s[2];
 Setup(const W&w,const vector<int>&L,int p){
  int fw[4],bw[4],end[MAXV],nv[6]={};fill(end,end+MAXV,-1);
  for(int i=0;i<4;i++){int d=edge(-1-i);fw[i]=d;bw[(i+1)%4]=d^1;}
  auto path=[&](int size,bool cl,int a,int b,int id){
   Arms r;for(int i=0;i<size+!cl;i++){int d=edge(id+i);
    if(i==0&&!cl)end[a]=d;else r.a[i-!cl]=d;
    if(i==size&&!cl)end[b]=d^1;else r.b[cl?(i+1)%size:i]=d^1;
   }
   return r;
  };
  int pos=0;
  for(int j=0;j<(int)L.size();j++){
    auto L0=path(L[j],j>0,O,O+p,seg);seg+=L[j]+(j==0);
    for(int i=0;i<L[j];i++,pos++){inc[pos]=L0.b[i];out[pos]=L0.a[i];k[pos]=j;int t=w[pos];at[t][nv[t]++]=pos;}
  }
  assert(pos==Q);
  s[0]=path(2,false,O+(p==1?2:1),O+5,seg);
  s[1]=path(2,false,O+4,O+(p==1?3:2),seg);
  assert(N==E);
  for(int i=0;i<4;i++)base.rot(O+i,{fw[i],end[O+i],bw[i]});
  base.rot(O+4,{end[O+4]});base.rot(O+5,{end[O+5]});
  for(int y=0;y<T;y++){
    assert(nv[y]==2);
    if(y>=2){
      int a=at[y][0],b=at[y][1];C[y][0].rot(y+2,{out[a],out[b],inc[a],inc[b]});C[y][1].rot(y+2,{out[a],inc[b],inc[a],out[b]});
      continue;
    }
    for(int h=0;h<4;h++){
     Vec n[3]={{1,0,0},{0,1,0},{0,0,(h&2)?-1:1}};
     Vec e=X(n[0],n[1]);
     for(int r=0;r<2;r++){
      int i=at[y][r^(h&1)],eo=s[r].a[y],ei=s[r].b[y],a=out[i],b=inc[i];
      Vec m=X(n[r],n[2]);if(k[i]==0)for(int&z:m)z=-z;
      int t=dot(X(e,m),n[r]);assert(t);
      if(t>0)C[y][h].rot(2*y+r,{eo,a,ei,b});else C[y][h].rot(2*y+r,{eo,b,ei,a});
     }
    }
  }
 }
 int edge(int z){sn[N]=z;return 2*N++;}
};
struct Count{U words=0,lab=0,conn=0,sphere=0,even=0,budget=0,guard=0,art=0;};
int target(int x){return x<4?x/2:x-2;}
struct IJ{int p[MAXV];IJ(){iota(p,p+V,0);}int f(int v){while(p[v]!=v)v=p[v];return v;}void join(int a,int b){p[f(a)]=f(b);}};
bool art(const int*dv){
 for(int v=0;v<O;v++){
  IJ u;for(int j=0;j<D;j+=2)if(dv[j]!=v&&dv[j+1]!=v)u.join(dv[j],dv[j+1]);
  for(int i=0;i<O;i++)if(i!=v&&u.f(i)!=u.f(O)&&u.f(i)!=u.f(O+4)&&u.f(i)!=u.f(O+5))return false;
 }
 return true;
}
void replay(Setup&z,const W&w,const vector<int>&L,int p,Count&c){
 for(int code=0;code<(1<<(g+4));code++){
  c.lab++;int dv[MX],f[MX];copy(z.base.dv,z.base.dv+D,dv);copy(z.base.f,z.base.f+D,f);
  for(int y=0;y<T;y++){
   int m=y<2?(code>>(2*y)&3):(code>>(y+2)&1);const Chart&k=z.C[y][m];
   for(int j=0;j<D;j++){dv[j]=max(dv[j],k.dv[j]);f[j]=max(f[j],k.f[j]);}
  }
  IJ u;for(int j=0;j<D;j+=2)u.join(dv[j],dv[j+1]);bool ok=true;for(int i=0;i<V;i++)if(u.f(i)!=u.f(O)){ok=false;break;}
  if(!ok)continue;c.conn++;
  int weights[MX],face=0,wc=0,even=0,budget=0,dig=0;U seen=0;
  for(int i=0;i<D;i++)if(!(seen>>i&1)){
   int j=i,n=0,d0=-1,d1=-1,w=0;bool rad=false;
   do{assert(j>=0&&!(seen>>j&1));seen|=U(1)<<j;n++;if(d0<0)d0=j;d1=j;int t=dv[j];rad|=(t>=O&&t<O+4);w+=(t<O||t>=O+4);j=f[j];}while(j!=i);
   face++;if(i==0){assert(n==4);continue;}
   weights[wc++]=w;even+=w&1;budget+=max(0,w-4);
   if(n==2&&!rad&&dv[d0]<O&&dv[d1]<O&&target(dv[d0])!=target(dv[d1])&&d0/2!=d1/2&&z.sn[d0/2]!=z.sn[d1/2])dig++;
  }
  if(face!=E-V+2)continue;c.sphere++;
  if(even)continue;c.even++;
  if(budget>4)continue;c.budget++;
  if(dig>1)continue;c.guard++;
  if(art(dv))c.art++;
  cout<<"SURVIVE p "<<p<<" L ";for(int x:L)cout<<x<<",";cout<<" w ";for(int j=0;j<Q;j++)cout<<w[j];
  cout<<" m "<<code<<" des ";for(int j=0;j<wc;j++)cout<<weights[j]<<",";cout<<" dig "<<dig<<"\n";
 }
}
int main(int argc,char**argv){
 g=argc>1?stoi(argv[1]):2;assert(g==2||g==4);T=2+g;Q=2*T;O=4+g;V=O+6;E=2*O+7;D=2*E;
 W n{};positions(n,0,(1<<Q)-1,-1);sort(words.begin(),words.end());assert(words.size()==(g==2?2520:311850));
 int which=argc>2?stoi(argv[2]):-1, select=argc>3?stoi(argv[3]):0,idx=0;
 for(int l=2;l<=Q;l+=2)for(auto L:part(Q-l)){
  L.insert(L.begin(),l);int id=idx++;if(which>=0&&which!=id)continue;
  for(int p:{1,3})if(!select||p==select){
   Count c;for(const W&w:words)if(valid(w,L)){c.words++;Setup z(w,L,p);replay(z,w,L,p,c);}
   cout<<"TOTAL "<<id<<" p "<<p<<" L ";for(int q:L)cout<<q<<",";
   cout<<" words "<<c.words<<" lab "<<c.lab<<" conn "<<c.conn<<" sphere "<<c.sphere<<" even "<<c.even<<" budget "<<c.budget<<" guard "<<c.guard<<" art "<<c.art<<"\n";cout.flush();
  }
 }
}
