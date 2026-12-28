// R668 actual P24 overinclusive occurrence-level quadrilateral packing filter.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;using B128=__uint128_t;
constexpr int N=24,L=12,C=96,R=48,T=8,NEED=20,DEF=8;
struct Word{array<int,L>w;array<unsigned,4>p;unsigned trans;};
int pc(unsigned x){return __builtin_popcount(x);}
int first(unsigned x){return __builtin_ctz(x);}
int first128(B128 x){U a=(U)x;return a?__builtin_ctzll(a):64+__builtin_ctzll((U)(x>>64));}
int bin(int a,int b){if(a>b)swap(a,b);return a*4-a*(a-1)/2+b-a;}
Word makeW(array<int,L>w){Word z{};z.w=w;for(int i=0;i<L;i++)z.p[w[i]]|=1u<<i;for(int i=0;i+1<L;i++)z.trans^=1u<<bin(w[i],w[i+1]);return z;}
vector<Word> words(){vector<Word>W;array<int,L>a;function<void(int,unsigned)>rec=[&](int y,unsigned left){if(y==4){assert(!left);W.push_back(makeW(a));return;}int x=first(left);a[x]=y;unsigned rest=left^(1u<<x);for(unsigned p=rest;p;p&=p-1){int i=first(p);for(unsigned q=p&(p-1);q;q&=q-1){int j=first(q);a[i]=a[j]=y;rec(y+1,rest^(1u<<i)^(1u<<j));}}};rec(0,(1u<<L)-1);sort(W.begin(),W.end(),[](auto&a,auto&b){return a.w<b.w;});return W;}
array<int,L> crev(array<int,L>a){reverse(a.begin(),a.end());int d[4];fill(d,d+4,-1);int k=0;for(auto&x:a){if(d[x]<0)d[x]=k++;x=d[x];}return a;}
bool bincap(const Word&a,const Word&b){
 int n[4][4];for(int i=0;i<4;i++)for(int j=0;j<4;j++)n[i][j]=pc(a.p[i]&b.p[j])+pc((a.p[i]>>1)&b.p[j]);
 unsigned x=a.trans,y=b.trans;
 for(int i=0;i<4;i++)for(int j=i;j<4;j++){
  int s=0,t=0;for(int k=0;k<4;k++){int u=n[i][k],v=n[k][i];s^=(i==j?(u>>1)&1:(u&n[j][k])&1);t^=(i==j?(v>>1)&1:(v&n[k][j])&1);}
  x^=unsigned(s)<<bin(i,j);y^=unsigned(t)<<bin(i,j);
 }
 return pc(x)<=4&&pc(y)<=4;
}
struct Quad{array<int,4>x;U lo,hi;};
struct QSet{
 array<int,N>w;
 int id[R][R],rev[R],ca[C][2],label[R];
 vector<array<int,4>>Q;
 vector<int> contain[C],adj[C];
 QSet(const Word&a,const Word&b){
   for(int i=0;i<L;i++){w[2*i]=a.w[i];w[2*i+1]=b.w[i]+4;}
   fill(&id[0][0],&id[0][0]+R*R,-1);
   for(int i=0;i<N;i++)for(int d=0;d<2;d++){int q=i+(d?1:-1);label[2*i+d]=w[i];rev[2*i+d]=(q<0||q>=N)?-1:2*q+(1-d);}
   vector<int>v[T];for(int i=0;i<N;i++)v[w[i]].push_back(i);
   for(int y=0;y<T;y++){assert(v[y].size()==3);int k=0;for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)for(int a=0;a<2;a++)for(int b=0;b<2;b++){int x=2*v[y][i]+a,z=2*v[y][j]+b,c=12*y+k++;id[x][z]=id[z][x]=c;ca[c][0]=x;ca[c][1]=z;}assert(k==12);}
 }
 void add(int a,int b,int c,int d){array<int,4>v={a,b,c,d};sort(v.begin(),v.end());if(adjacent_find(v.begin(),v.end())!=v.end())return;Q.push_back(v);}
 void quads(){
 // Independent opposite-corner pairing at common neighbor labels.
 vector<int> bins[10];
 for(int c=0;c<48;c++){int x=rev[ca[c][0]],y=rev[ca[c][1]];if(x<0||y<0)continue;bins[bin(label[x]-4,label[y]-4)].push_back(c);}
 for(auto&v:bins)for(int i=0;i<(int)v.size();i++)for(int j=i+1;j<(int)v.size();j++){
  int c=v[i],d=v[j],a=rev[ca[c][0]],b=rev[ca[c][1]];
  for(int k=0;k<2;k++){int x=rev[ca[d][k]],y=rev[ca[d][1-k]],e=id[a][x],f=id[b][y];if(e>=0&&f>=0&&e!=f)add(c,d,e,f);}
 }
 }
 void build(){
  quads();sort(Q.begin(),Q.end());Q.erase(unique(Q.begin(),Q.end()),Q.end());
  vector<array<int,2>> opp;
  for(int i=0;i<(int)Q.size();i++){
   auto q=Q[i];assert(q[1]<48&&q[2]>=48);for(int x:q)contain[x].push_back(i);
   for(auto p:{array<int,2>{q[0],q[1]},array<int,2>{q[2],q[3]}}){adj[p[0]].push_back(p[1]);adj[p[1]].push_back(p[0]);}
  }
  for(int i=0;i<C;i++){sort(adj[i].begin(),adj[i].end());adj[i].erase(unique(adj[i].begin(),adj[i].end()),adj[i].end());}
 }
 bool support(){int d[2]={};for(int c=0;c<C;c++)if(contain[c].empty())d[c/48]++;return d[0]<=DEF&&d[1]<=DEF;}
 bool components(vector<vector<int>>&Z){bool seen[C]={};int d[2]={};for(int i=0;i<C;i++)if(!seen[i]){vector<int>q{ i };seen[i]=true;for(int j=0;j<(int)q.size();j++)for(int k:adj[q[j]])if(!seen[k]){seen[k]=true;q.push_back(k);}assert(q.size()<=18);d[i/48]+=q.size()%2;Z.push_back(move(q));}return d[0]<=DEF&&d[1]<=DEF;}
 bool matching(const vector<vector<int>>&Z){
  int d[2]={};
  for(auto &q:Z){int n=q.size();if(n==1){d[q[0]/48]++;}else{
    unsigned g[18]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(binary_search(adj[q[i]].begin(),adj[q[i]].end(),q[j]))g[i]|=1u<<j;
    map<unsigned,int>memo{{0,0}};function<int(unsigned)>match=[&](unsigned s){auto it=memo.find(s);if(it!=memo.end())return it->second;int a=-1,md=INT_MAX;for(unsigned x=s;x;x&=x-1){int z=first(x),d=pc(g[z]&s);if(d<md){md=d;a=z;}}unsigned r=s^(1u<<a);int k=0;for(unsigned v=g[a]&r;v;v&=v-1){int b=first(v);k=max(k,1+match(r^(1u<<b)));if(2*k==pc(s))return memo[s]=k;}k=max(k,match(r));return memo[s]=k;};
    d[q[0]/48]+=n-2*match((1u<<n)-1);
  }if(d[0]>DEF||d[1]>DEF)return false;}
  return true;
 }
 bool packing(U&steps){
  array<bool,C>available;available.fill(true);
  function<bool(int,int,int)>go=[&](int d0,int d1,int n){steps++;if(d0>DEF||d1>DEF)return false;if(n==NEED)return true;int a=-1,best=INT_MAX;vector<int>cand;
   for(int v=C-1;v>=0;v--)if(available[v]){vector<int>r;for(int j:contain[v]){bool ok=true;for(int k:Q[j])ok&=available[k];if(ok)r.push_back(j);}if((int)r.size()<best){a=v;best=r.size();cand=move(r);if(!best)break;}}
   if(a<0)return false;available[a]=false;
   if(go(d0+(a<48),d1+(a>=48),n))return true;
   available[a]=true;for(int j:cand){for(int k:Q[j])available[k]=false;if(go(d0,d1,n+1))return true;for(int k:Q[j])available[k]=true;}
   return false;
  };return go(0,0,0);
 }
};
int main(int argc,char**argv){
 auto W=words();assert(W.size()==15400);vector<int>rv;map<array<int,L>,int>iMap;for(int i=0;i<(int)W.size();i++)iMap[W[i].w]=i;for(auto&w:W)rv.push_back(iMap.at(crev(w.w)));for(int i=0;i<(int)W.size();i++)assert(rv[rv[i]]==i);
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):W.size();assert(0<=lo&&lo<=hi&&hi<=W.size());U words=0,mass=0,bc=0,sc=0,oc=0,mc=0,pack=0,pmass=0,steps=0;
 for(int i=lo;i<hi;i++)for(int j=0;j<(int)W.size();j++)if(i<=rv[j]){
   int m=i==rv[j]?1:2;words++;mass+=m;if(!bincap(W[i],W[j]))continue;bc++;QSet q(W[i],W[j]);q.build();if(!q.support())continue;sc++;vector<vector<int>>Z;if(!q.components(Z))continue;oc++;if(!q.matching(Z))continue;mc++;if(!q.packing(steps))continue;pack++;pmass+=m;
   cout<<"WORD "<<i<<" "<<j<<" "<<m<<" ";for(int a:q.w)cout<<a;cout<<" "<<q.Q.size()<<"\n";
 }
 cout<<"TOTAL "<<lo<<" "<<hi<<" reps "<<words<<" mass "<<mass<<" bin "<<bc<<" support "<<sc<<" odd "<<oc<<" match "<<mc<<" pack "<<pack<<" packmass "<<pmass<<" steps "<<steps<<"\n";
}
