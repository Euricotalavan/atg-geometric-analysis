// Exploratory R654 marked nonroot simple quadrangulations.
#include <bits/stdc++.h>
using namespace std;
struct Pilot{
 int k,v,X,Y,nE;vector<int> rd,cd,rm,remcol; vector<vector<int>> adj;
 vector<vector<vector<int>>> options;vector<int> chosen,order; vector<vector<int>> succ;
 vector<pair<int,int>> edges;vector<vector<int>> rot;int eid[14][14];
 long long matrices=0,connected=0,localpass=0,rotations=0,cores=0,evenTracks=0,pairings=0,mateClique=0,parityPass=0,survivors=0;
 map<string,long long> shapeHist,liveHist;set<string> samples;
 Pilot(int K,int x,int y):k(K),v(2*K),X(x),Y(y),rd(k,4),cd(k,4),rm(k),remcol(k){
  rd[0]=cd[0]=2;rd[1]=cd[1]=3;rd[X]--;cd[Y]--;remcol=cd;
 }
 void matrix(int i){
  if(i==k){for(int c:remcol)if(c)return;matrices++;process();return;}
  int req=(i==0?1<<1:0)|(i==1?1:0)|(i==X?1<<Y:0),first=X==1?2:3;
  for(int m=0;m<(1<<k);m++)if(__builtin_popcount((unsigned)m)==rd[i]&&(m&req)==req&&!(i>first&&m<rm[i-1])){
    bool ok=true;for(int j=0;j<k;j++){remcol[j]-=m>>j&1;if(remcol[j]<0||remcol[j]>k-i-1)ok=false;}
    if(ok){rm[i]=m;matrix(i+1);}for(int j=0;j<k;j++)remcol[j]+=m>>j&1;
  }
 }
 void process(){
  adj.assign(v,{});memset(eid,-1,sizeof(eid));edges.clear();
  for(int i=0;i<k;i++)for(int j=0;j<k;j++)if(rm[i]>>j&1){int w=k+j;adj[i].push_back(w);adj[w].push_back(i);eid[i][w]=eid[w][i]=edges.size();edges.push_back({i,w});}
  nE=edges.size();if(nE!=2*v-4)throw 1;
  vector<int> q={0};int seen=1;for(int z=0;z<(int)q.size();z++)for(int w:adj[q[z]])if(!(seen>>w&1)){seen|=1<<w;q.push_back(w);}
  if((int)q.size()!=v)return;connected++;
  options.assign(v,{});
  for(int a=0;a<v;a++){
   auto w=adj[a];
   do{
    bool ok=true;for(int j=0;j<(int)w.size();j++){
     int b=w[j],c=w[(j+1)%w.size()];bool exists=false;
     for(int d:adj[b])if(d!=a&&eid[d][c]>=0)exists=true;
     if(!exists){ok=false;break;}
    }
    if(ok)options[a].push_back(w);
   }while(next_permutation(w.begin()+1,w.end()));
   if(options[a].empty())return;
  }
  localpass++;
  chosen.assign(v,-1);order.resize(v);iota(order.begin(),order.end(),0);
  sort(order.begin(),order.end(),[&](int a,int b){if(options[a].size()!=options[b].size())return options[a].size()<options[b].size();return a<b;});
  succ.assign(v,vector<int>(v,-1));rotateSearch(0);
 }
 bool partial(){
  for(auto [a,b]:edges)for(int z=0;z<2;z++){
   int u=z?b:a,w=z?a:b,old=u,cur=w,nn=1;
   int vis=(1<<u)|(1<<w);
   while(chosen[cur]>=0){
    int x=succ[cur][old];if(x<0)throw 2;
    if(x==u){if(nn!=3)return false;break;}
    if(nn>=3||vis>>x&1)return false;
    nn++;vis|=1<<x;old=cur;cur=x;
   }
   if(nn==3&&eid[cur][u]<0)return false;
  }
  return true;
 }
 void rotateSearch(int i){
  if(i==v){rotations++;restore();return;}
  int a=order[i];
  for(int o=0;o<(int)options[a].size();o++){
   chosen[a]=o;auto &w=options[a][o];for(int j=0;j<(int)w.size();j++)succ[a][w[j]]=w[(j+1)%w.size()];
   if(partial())rotateSearch(i+1);chosen[a]=-1;
  }
 }
 int dart(int a,int b){auto [u,w]=edges[eid[a][b]];if(u==a&&w==b)return 2*eid[a][b];if(u==b&&w==a)return 2*eid[a][b]+1;throw 3;}
 void restore(){
  // Each true marked simple edge is duplicated into either side.
  vector<vector<int>> base(v+2);
  for(int a=0;a<v;a++)for(int b:options[a][chosen[a]])base[a].push_back(dart(a,b));
  vector<pair<int,int>> marked={{0,k+1},{1,k},{X,k+Y}};
  for(int mask=0;mask<8;mask++){
   auto r=base;auto ee=edges;
   auto put=[&](int a,int old,int d,bool after){auto it=find(r[a].begin(),r[a].end(),old);if(it==r[a].end())throw 4;r[a].insert(it+(after?1:0),d);};
   vector<pair<int,int>> fold;
   for(int j=0;j<3;j++){
    auto [a,b]=marked[j];int d=2*ee.size();ee.push_back({a,b});int old=dart(a,b);bool af=mask>>j&1;
    put(a,old,d,af);put(b,old^1,d^1,!af);
    if(j==0)fold.push_back({old,d});if(j==1)fold.push_back({old^1,d^1});
   }
   for(int j=0;j<2;j++){
    int a=j==0?0:k,z=v+j;auto [d,e]=fold[j];int leaf=2*ee.size();ee.push_back({a,z});
    auto &w=r[a];int i=find(w.begin(),w.end(),d)-w.begin();if(i==(int)w.size())throw 5;
    if(w[(i+1)%w.size()]!=e){i=find(w.begin(),w.end(),e)-w.begin();if(w[(i+1)%w.size()]!=d)throw 6;}
    w.insert(w.begin()+i+1,leaf);r[z]={leaf^1};
   }
   for(int i=0;i<v;i++)if(r[i].size()!=4)throw 7;
   vector<int> dv(2*ee.size()),nxt(2*ee.size()),opp(2*ee.size(),-1);for(int d=0;d<(int)dv.size();d++)dv[d]=(d&1)?ee[d/2].second:ee[d/2].first;
   for(int i=0;i<v+2;i++)for(int j=0;j<(int)r[i].size();j++){nxt[r[i][j]]=r[i][(j+1)%r[i].size()];if(i<v)opp[r[i][j]]=r[i][(j+2)%4];}
   int F=0,dig=0;bool okay=true;vector<char> used(dv.size());
   for(int d=0;d<(int)dv.size();d++)if(!used[d]){
    int j=d,len=0;vector<int> face;do{if(used[j])throw 8;used[j]=1;len++;face.push_back(j);j=nxt[j^1];}while(j!=d);F++;
    if(len==2){dig++;int old=eid[X][k+Y],added=nE+2;int a=face[0]/2,b=face[1]/2;if(min(a,b)!=old||max(a,b)!=added)okay=false;}
    if(len!=2&&len!=4)okay=false;
   }
   if(!okay||dig!=1||v+2-(int)ee.size()+F!=2)continue;cores++;
   trace(ee,dv,opp,r);
  }
 }
 void trace(const vector<pair<int,int>>& ee,const vector<int>&dv,const vector<int>&opp,const vector<vector<int>>& r){
  vector<vector<int>> T;vector<char> used(ee.size());int d=r[v][0],j=d;vector<int> p;
  while(true){if(used[j/2])throw 9;used[j/2]=1;int w=dv[j^1];if(w>=v){if(w!=v+1)throw 10;break;}p.push_back(w);j=opp[j^1];}
  T.push_back(p);
  for(int e=0;e<(int)ee.size();e++)if(!used[e]){
   vector<int> c;int d=2*e,j=d;do{if(used[j/2])throw 11;used[j/2]=1;int w=dv[j];if(w>=v)throw 12;c.push_back(w);j=opp[j^1];}while(j!=d);
   T.push_back(c);
  }
  vector<int> visit(v);for(auto&t:T)for(int a:t)visit[a]++;for(int a:visit)if(a!=2)throw 13;
  vector<int> lengths;for(int i=1;i<(int)T.size();i++)lengths.push_back(T[i].size());sort(lengths.begin(),lengths.end());
  string shape=to_string(T[0].size());for(int x:lengths)shape+=","+to_string(x);shapeHist[shape]++;
  for(int i=1;i<(int)T.size();i++)if(T[i].size()%2)return;evenTracks++;
  vector<int> mate(v,0);vector<char> decided(T.size());decided[0]=1;
  pairSearch(T,decided,mate,T[0].size(),shape);
 }
 void pairSearch(const vector<vector<int>>&T,vector<char>&decided,vector<int>&M,int usedVisits,const string& shape){
  if(usedVisits>18)return;
  int i=1;while(i<(int)T.size()&&decided[i])i++;
  if(i==(int)T.size()){
   pairings++;vector<int> mark(v,-1);int g=0,s1=0;
   for(int a=0;a<v;a++)if(mark[a]<0){vector<int> q={a};mark[a]=g;for(int j=0;j<(int)q.size();j++)for(int b=0;b<v;b++)if((M[q[j]]>>b&1)&&mark[b]<0){mark[b]=g;q.push_back(b);}
    if(q.size()>3)return;for(int u:q)if(__builtin_popcount((unsigned)M[u])!=(int)q.size()-1)return;
    if(q.size()==1)s1++;g++;
   }
   if(g>6)return;mateClique++;
   if(g<6&&!s1)return;
   if(usedVisits+s1+3*(6-g)!=18)throw 14;
   // Each actual physical-edge endpoint pair has different true lower target
   // initials; all repeated actual target positions of each member have one parity.
   for(auto&t:T){
    int n=t.size(),closed=&t!=&T[0];vector<int> parity(g,-1);
    for(int j=0;j<n;j++){
     int a=mark[t[j]];if(parity[a]>=0&&parity[a]!=j%2)return;parity[a]=j%2;
     if((closed||j+1<n)&&a==mark[t[(j+1)%n]])return;
    }
   }
   parityPass++;survivors++;liveHist[shape]++;
   if(samples.size()<50){string ss=shape+"|";for(auto&t:T){for(int a:t)ss+=to_string(mark[a])+" ";ss+=";";}ss+="|";for(auto&t:T){for(int a:t)ss+=to_string(a)+" ";ss+=";";}samples.insert(ss);}
   return;
  }
  decided[i]=1;pairSearch(T,decided,M,usedVisits+T[i].size(),shape);
  for(int j=i+1;j<(int)T.size();j++)if(!decided[j]&&T[i].size()==T[j].size()){
   int n=T[i].size();decided[j]=1;
   for(int s=0;s<n;s++)for(int sign:{1,-1}){
    auto old=M;bool ok=true;
    for(int a=0;a<n;a++){int x=T[i][a],y=T[j][(s+sign*a+n)%n];if(x==y||(M[x]>>y&1)||__builtin_popcount((unsigned)M[x])>=2||__builtin_popcount((unsigned)M[y])>=2){ok=false;break;}M[x]|=1<<y;M[y]|=1<<x;}
    if(ok)pairSearch(T,decided,M,usedVisits+n,shape);M=old;
   }
   decided[j]=0;
  }
  decided[i]=0;
 }
 void report(){
  cout<<"k="<<k<<" X="<<X<<" Y="<<Y<<" matrices="<<matrices<<" connected="<<connected<<" localpass="<<localpass<<" rotations="<<rotations<<" cores="<<cores<<" evenTracks="<<evenTracks<<" pairings="<<pairings<<" mateClique="<<mateClique<<" parityPass="<<parityPass<<" survivors="<<survivors<<"\n";
  for(auto [s,n]:shapeHist)cout<<"SHAPE "<<s<<" "<<n<<"\n";
  for(auto [s,n]:liveHist)cout<<"LIVE "<<s<<" "<<n<<"\n";
  for(auto &s:samples)cout<<"SAMPLE "<<s<<"\n";
 }
};
int main(int argc,char**argv){int k=argc>1?stoi(argv[1]):5,xx=argc>2?stoi(argv[2]):0,yy=argc>3?stoi(argv[3]):0;for(int x:{1,2})for(int y:{1,2})if((!xx||xx==x)&&(!yy||yy==y)){Pilot p(k,x,y);p.matrix(0);p.report();}}
