// R653 pilot: genuine p=2 three-target restricted fragments (one interval).
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
const int V=17,E=24,D=48;
using U=uint64_t;
using A=array<int,D>;
const int aa[3]={0,0,1},bb[3]={1,2,2};
int sc(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
string jv(vector<int>v){string s="[";for(int i=0;i<(int)v.size();i++){if(i)s+=",";s+=to_string(v[i]);}return s+"]";}
vector<string>wds;
void gen(string s,array<int,3> c,int h){if(s.size()==9){wds.push_back(s);return;}for(int j=0;j<=min(2,h+1);j++)if(c[j]<3){auto a=c;a[j]++;gen(s+char('0'+j),a,max(h,j));}}
vector<vector<int>> cp(int n){if(!n)return {{}};vector<vector<int>> s;for(int v=2;v<=n;v+=2)for(auto a:cp(n-v)){a.insert(a.begin(),v);s.push_back(a);}return s;}
struct UF{int a[V];UF(){iota(a,a+V,0);}int f(int u){while(a[u]!=u){a[u]=a[a[u]];u=a[u];}return u;}};
bool valid(const string&w,const vector<int>&s){int pos=0,used=0;array<int,3> c={1,2,4};for(int k=0;k<(int)s.size();k++){int a=0,b=0;for(int j=0;j<s[k];j++){int x=1<<(w[pos+j]-'0');(j%2?b:a)|=x;}if(a&b)return false;if(k>0&&s[k]==2){if(used&(a|b))return false;used|=a|b;}int z=0;for(int j=0;j<3;j++)if((a|b)>>j&1)z|=c[j];for(int j=0;j<3;j++)if(z>>j&1)c[j]=z;pos+=s[k];}return c[0]==7;}
struct State{array<int,12>d,v;array<array<int,12>,2>f;};
struct Frag{
 int g;vector<int>lens;string w;A f0,dv0;int port[9][2][2],seg[24],co[9],end[8],bo[4],bi[4];vector<int> at[3];State state[3][8];int N=0,SN=0;
 Frag(int gg,vector<int>s,string ww):g(gg),lens(s),w(ww){
 f0.fill(-1);dv0.fill(-1);fill(end,end+8,-1);for(int i=0;i<9;i++)at[w[i]-'0'].push_back(i);
 auto edge=[&](int sn){assert(N<24);int d=2*N;seg[N++]=sn;return d;};
 int pos=0;for(int k=0;k<(int)s.size();k++){int l=s[k];bool cl=k>0;int start=SN;SN+=l+(cl?0:1);for(int j=0;j<l;j++)co[pos+j]=k;
 for(int r=0;r<2;r++){
 vector<int> vs;if(!cl)vs.push_back(-1-(g==0?(r==0?9:13):(r==0?10:14)));
 for(int j=0;j<l;j++)vs.push_back(pos+j);
 if(!cl)vs.push_back(-1-(g==0?(r==0?11:15):(r==0?16:12)));
 int m=vs.size();vector<int>o(m,-1),in(m,-1);
 for(int j=0;j<m-(cl?0:1);j++){int d=edge(start+j);o[j]=d;in[(j+1)%m]=d+1;}
 for(int j=0;j<m;j++)if(vs[j]>=0){port[vs[j]][r][0]=o[j];port[vs[j]][r][1]=in[j];}else{int v=-1-vs[j],d=o[j]>=0?o[j]:in[j];dv0[d]=v;end[v-9]=d;}
 }pos+=l;}
 for(int j=0;j<4;j++){int d=edge(-1);bo[j]=d;bi[(j+1)%4]=d+1;dv0[d]=9+j;dv0[d+1]=9+(j+1)%4;}
 assert(N==24&&pos==9);
 for(int j=0;j<4;j++){if(end[j]>=0){f0[bo[j]^1]=end[j];f0[end[j]^1]=bi[j];}else f0[bo[j]^1]=bi[j];f0[bi[j]^1]=bo[j];if(end[j+4]>=0)f0[end[j+4]^1]=end[j+4];}
 for(int t=0;t<3;t++)for(int m=0;m<8;m++){struct R{int o,i,d,s;};vector<R> arms[3];
  for(int j=0;j<3;j++){int q=at[t][j],a=aa[j],b=bb[j];if(m>>j&1)swap(a,b);int sg=sc(a,b)*(co[q]==0&&g==0?-1:1),di=3-a-b;arms[a].push_back({port[q][0][0],port[q][0][1],di,sg});arms[b].push_back({port[q][1][0],port[q][1][1],di,sg});}
  State &z=state[t][m];int off=0;
  for(int i=0;i<3;i++){assert(arms[i].size()==2);auto a=arms[i][0],b=arms[i][1];assert(a.d!=b.d);int d=sc(a.d,b.d)*a.s*b.s;array<int,4> q={a.o,b.o,a.i,b.i};for(int j=0;j<4;j++){z.d[off+j]=q[j];z.v[off+j]=3*t+i;}for(int k=0;k<2;k++)for(int j=0;j<4;j++)z.f[k][off+j]=q[(j+(d*(k?-1:1)>0?1:3))%4];off+=4;}
 }
 }
};
struct Count{long long word=0,masks=0,rots=0,planar=0,even=0,fold=0;map<int,long long> hist;map<int,long long> histN;};
void run(Frag&z,Count&c){
 for(int a=0;a<8;a++)for(int b=0;b<8;b++)for(int d=0;d<8;d++){
  int m[]={a,b,d};A dv=z.dv0,f=z.f0;for(int t=0;t<3;t++){auto&s=z.state[t][m[t]];for(int j=0;j<12;j++)dv[s.d[j]]=s.v[j];}
  UF u;for(int e=0;e<24;e++)u.a[u.f(dv[2*e])]=u.f(dv[2*e+1]);
  int root=u.f(9),special=-1;
  if(z.g==0&&u.f(13)!=root&&u.f(13)==u.f(15))special=u.f(13);
  bool ok=true;for(int v=0;v<17;v++)if(v<13||z.end[v-9]>=0){int p=u.f(v);if(p!=root&&p!=special){ok=false;break;}}if(!ok)continue;c.masks++;
  int chi[V]={};for(int v=0;v<17;v++)if(v<13||z.end[v-9]>=0)chi[u.f(v)]++;for(int e=0;e<24;e++)chi[u.f(dv[2*e])]--;
  for(int ds=0;ds<8;ds++){c.rots++;for(int t=0;t<3;t++){auto&s=z.state[t][m[t]];for(int j=0;j<12;j++)f[s.d[j]^1]=s.f[ds>>t&1][j];}
   U used=0;int ch[V];copy(chi,chi+V,ch);int n=0,spDig=0,spBad=0,rootDig=0,odd=0;vector<vector<int>>fs;
   while(used!=(U(1)<<D)-1){int i=__builtin_ctzll(((U(1)<<D)-1)^used),x=i,comp=u.f(dv[i]);vector<int> face;
    do{used|=U(1)<<x;face.push_back(x);x=f[x];}while(x!=i);ch[comp]++;n++;
    int m=0;bool outer=false;for(int a:face){m+=dv[a]<9||dv[a]>=13;outer|=(dv[a]>=9&&dv[a]<13);}
    if(comp==special){if(face.size()==2)spDig++;else if(face.size()!=4)spBad++;}
    else if(!outer){if(m%2)odd++;if(face.size()==2){int d0=face[0],d1=face[1];if(dv[d0]<9&&dv[d1]<9&&dv[d0]/3!=dv[d1]/3&&d0/2!=d1/2&&z.seg[d0/2]!=z.seg[d1/2])rootDig++;}}
    fs.push_back(face);
   }
   if(ch[root]!=2||(special>=0&&ch[special]!=2))continue;c.planar++;
   if(odd)continue;c.even++;
   if(special>=0&&(spDig!=1||spBad))continue;c.fold++;
   c.hist[rootDig]++;c.histN[10*(special>=0)+rootDig]++;
   if(rootDig<=1){
    cout<<"{\"g\":"<<z.g<<",\"lens\":"<<jv(z.lens)<<",\"word\":\""<<z.w<<"\",\"m\":"<<jv({a,b,d})<<",\"ds\":"<<ds<<",\"special\":"<<(special>=0?1:0)<<",\"digons\":"<<rootDig<<"}\n";
   }
  }
 }
}
string hm(const map<int,long long>&m){string s="{";bool f=true;for(auto[k,v]:m){if(!f)s+=",";f=false;s+="\""+to_string(k)+"\":"+to_string(v);}return s+"}";}
int main(){gen("",{},-1);assert(wds.size()==280);for(int g=0;g<2;g++)for(int l=1;l<=9;l+=2)for(auto cc:cp(9-l)){if(count(cc.begin(),cc.end(),2)>1)continue;vector<int>s={l};s.insert(s.end(),cc.begin(),cc.end());Count c;for(auto&w:wds)if(valid(w,s)){c.word++;Frag z(g,s,w);run(z,c);}cout<<"{\"kind\":\"summary\",\"g\":"<<g<<",\"lens\":"<<jv(s)<<",\"word\":"<<c.word<<",\"masks\":"<<c.masks<<",\"rots\":"<<c.rots<<",\"planar\":"<<c.planar<<",\"even\":"<<c.even<<",\"fold\":"<<c.fold<<",\"hist\":"<<hm(c.hist)<<",\"histN\":"<<hm(c.histN)<<"}\n";}
}
