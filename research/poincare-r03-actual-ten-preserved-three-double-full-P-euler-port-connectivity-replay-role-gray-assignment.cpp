#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int pa[15],pb[15],vec[15];
int eid(int c){int a=c/8,b=c%8;assert(a<=b&&b<5);return b*(b+1)/2+a;}
bool conn(int M,int s,int t){int used=(1<<s)|(1<<t),adj[5]={};for(int i=0;i<15;i++)if(M>>i&1){int a=pa[i],b=pb[i];used|=(1<<a)|(1<<b);adj[a]|=1<<b;adj[b]|=1<<a;}int r=1<<s;while(true){int q=r;for(int a=0;a<5;a++)if(r>>a&1)q|=adj[a];if(q==r)break;r=q;}return r==used;}
pair<int,int> calc(const string& x){int s=x[0],u=x[1],t=x[2],v=x[3],B0=(1<<s)^(1<<t),B1=(1<<u)^(1<<v),all=0,p=0;
 int a[11],b[11],c[2][15]={},mask[2]={};auto add=[&](int r,int e,int n){assert(e>=0&&e<15);if(n>0){if(!c[r][e]++)mask[r]|=1<<e;}else{assert(c[r][e]>0);if(!--c[r][e])mask[r]&=~(1<<e);}};
 for(int i=0;i<3;i++){a[i]=eid(x[4+2*i]);b[i]=eid(x[5+2*i]);all^=vec[a[i]]^vec[b[i]];p^=vec[a[i]];add(0,a[i],1);add(1,b[i],1);}
 for(int i=3;i<11;i++){a[i]=eid(x[10+i-3]);b[i]=-1;all^=vec[a[i]];add(1,a[i],1);}
 if(all!=(B0^B1))return {0,0};int par=0,good=0,prev=0;
 for(int j=0;j<(1<<11);j++){int G=j^(j>>1);if(j){int i=__builtin_ctz(G^prev),z=G>>i&1;if(i<3){p^=vec[a[i]]^vec[b[i]];int z0=z?a[i]:b[i],z1=z?b[i]:a[i];add(0,z0,-1);add(0,z1,1);add(1,z1,-1);add(1,z0,1);}else{p^=vec[a[i]];add(z?1:0,a[i],-1);add(z?0:1,a[i],1);}}prev=G;
  if(p==B0){par++;if(conn(mask[0],s,t)&&conn(mask[1],u,v))good++;}}
 return {par,good};}
int main(int argc,char**argv){assert(argc==3);for(int b=0;b<5;b++)for(int a=0;a<=b;a++){int i=b*(b+1)/2+a;pa[i]=a;pb[i]=b;vec[i]=(1<<a)^(1<<b);}ifstream f(argv[1],ios::binary),k(argv[2]);unordered_map<string,pair<int,int>> mem;string key;
 while(getline(k,key)){int m=f.get();assert(m>=0);int pm=0,cm=0;U pr=0,cr=0;for(int i=0;i<m;i++){string d(18,'\0');f.read(d.data(),18);assert(f.gcount()==18);auto it=mem.find(d);if(it==mem.end())it=mem.emplace(d,calc(d)).first;auto [p,c]=it->second;pm+=p>0;cm+=c>0;pr+=p;cr+=c;}cout<<"{\"key\":\""<<key<<"\",\"pressure\":"<<m<<",\"parityModes\":"<<pm<<",\"connectedModes\":"<<cm<<",\"parityRoles\":"<<pr<<",\"connectedRoles\":"<<cr<<"}\n";}
 assert(f.get()==EOF);cerr<<"distinct descriptors "<<mem.size()<<"\n";}
