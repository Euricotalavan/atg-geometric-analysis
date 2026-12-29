#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;using Count=pair<int,int>;
struct Edge{int a,b;M edge,par;};Edge E(int c){int a=c/8,b=c%8;assert(a<=b&&b<5);return {a,b,1u<<(5*a+b),(1u<<a)^(1u<<b)};}
bool connected(M mask,int s,int t){array<M,5>adj{};M used=(1u<<s)|(1u<<t);for(int a=0;a<5;a++)for(int b=a;b<5;b++)if(mask>>(5*a+b)&1){used|=(1u<<a)|(1u<<b);adj[a]|=1u<<b;adj[b]|=1u<<a;}queue<int>Q;Q.push(s);M seen=1u<<s;while(!Q.empty()){int a=Q.front();Q.pop();for(M r=adj[a]&~seen;r;r&=r-1){int b=__builtin_ctz(r);seen|=1u<<b;Q.push(b);}}return seen==used;}
struct Solver{int s,t,u,v;M target;vector<array<Edge,2>>events;vector<bool>dbl;unordered_map<U,Count>cache;
 Count go(int i,M p,M a,M b){U k=U(a)|(U(b)<<25)|(U(p)<<50)|(U(i)<<55);if(auto w=cache.find(k);w!=cache.end())return w->second;
  Count r={0,0};if(i==(int)events.size()){if(p==target)r={1,connected(a,s,t)&&connected(b,u,v)};}
  else{auto x=events[i][0],y=events[i][1];for(int z=0;z<2;z++){Count n;if(dbl[i])n=z?go(i+1,p^y.par,a|y.edge,b|x.edge):go(i+1,p^x.par,a|x.edge,b|y.edge);else n=z?go(i+1,p^x.par,a|x.edge,b):go(i+1,p,a,b|x.edge);r.first+=n.first;r.second+=n.second;}}
  cache.emplace(k,r);return r;}
 Count calc(const string&k){s=k[0];u=k[1];t=k[2];v=k[3];target=(1u<<s)^(1u<<t);M all=0;for(int j=0;j<14;j++)all^=E(k[4+j]).par;if(all!=(target^(1u<<u)^(1u<<v)))return {0,0};
  for(int i=7;i>=0;i--){events.push_back({E(k[10+i]),Edge{}});dbl.push_back(false);}for(int i=2;i>=0;i--){events.push_back({E(k[4+2*i]),E(k[5+2*i])});dbl.push_back(true);}return go(0,0,0,0);}};
int main(int argc,char**argv){assert(argc==3);ifstream f(argv[1],ios::binary),k(argv[2]);unordered_map<string,Count>mem;string key;while(getline(k,key)){int m=f.get();assert(m>=0);int pm=0,cm=0;U pr=0,cr=0;
 for(int j=0;j<m;j++){string d(18,'\0');f.read(d.data(),18);assert(f.gcount()==18);auto it=mem.find(d);if(it==mem.end()){Solver S;it=mem.emplace(d,S.calc(d)).first;}auto[p,c]=it->second;pm+=p>0;cm+=c>0;pr+=p;cr+=c;}
 cout<<"{\"key\":\""<<key<<"\",\"pressure\":"<<m<<",\"parityModes\":"<<pm<<",\"connectedModes\":"<<cm<<",\"parityRoles\":"<<pr<<",\"connectedRoles\":"<<cr<<"}\n";}
 assert(f.get()==EOF);cerr<<"distinct descriptors "<<mem.size()<<"\n";}
