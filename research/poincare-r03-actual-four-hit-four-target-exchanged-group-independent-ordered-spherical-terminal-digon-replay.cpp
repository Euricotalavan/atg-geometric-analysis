// R659 independent actual four-target EXCHANGED-group position choices, full transforms, first ordered sheet gauge.
// No color, face-parity, folded-nonroot, or signed-cap pruning.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <functional>
#include <cstdlib>
#include <map>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
const int T=4,Q=12,V=20,E=30,D=60;
using U=uint64_t;
using A=array<int,D>;
const int aa[3]={0,0,1},bb[3]={1,2,2};
int sc(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
string jv(vector<int>v){string s="[";for(int i=0;i<(int)v.size();i++){if(i)s+=",";s+=to_string(v[i]);}return s+"]";}
vector<string>wds;
void gen(string s,array<int,T>,int){
 s.assign(Q,'?');function<void(int,unsigned)> walk=[&](int y,unsigned left){if(y==T){assert(!left);wds.push_back(s);return;}int first=__builtin_ctz(left);for(unsigned a=left^(1<<first);a;a&=a-1){int j=__builtin_ctz(a);for(unsigned b=a&(a-1);b;b&=b-1){int k=__builtin_ctz(b);s[first]=s[j]=s[k]=char('0'+y);walk(y+1,left^(1<<first)^(1<<j)^(1<<k));}}};walk(0,(1<<Q)-1);
}
vector<vector<int>> cp(int n,int lo=2){if(!n)return {{}};vector<vector<int>> s;for(int v=lo;v<=n;v+=2)for(auto a:cp(n-v,v)){a.insert(a.begin(),v);s.push_back(a);}return s;}
struct UF{int a[V];UF(){iota(a,a+V,0);}int f(int u){while(a[u]!=u){a[u]=a[a[u]];u=a[u];}return u;}};

bool valid(const string&w,const vector<int>&s){
 int pos=0,used=0;vector<int>sup,rows;for(int k=0;k<(int)s.size();k++){int a=0,b=0,z=0;for(int j=0;j<s[k];j++){int x=1<<(w[pos+j]-'0');(j%2?b:a)|=x;z^=x;}if(a&b)return false;if(k>0&&s[k]==2){if(used&(a|b))return false;used|=a|b;}if(k>0){for(int t:rows)if(__builtin_popcount(t&z)%2)return false;rows.push_back(z);}sup.push_back(a|b);pos+=s[k];}
 int reach=1;for(int j=0;j<T;j++)for(int x:sup)if(x&reach)reach|=x;if(reach!=15)return false;
 // Build every full transform and then rename via the true first-occurrence order.
 int k=s[0];vector<vector<string>> opt;for(int i=1;i<(int)s.size();i++){string a=w.substr(k,s[i]);vector<string> o;for(string b:{a,string(a.rbegin(),a.rend())})for(int j=0;j<s[i];j++){o.push_back(b);rotate(b.begin(),b.begin()+1,b.end());}sort(o.begin(),o.end());o.erase(unique(o.begin(),o.end()),o.end());opt.push_back(move(o));k+=s[i];}
 vector<int> ix(opt.size());iota(ix.begin(),ix.end(),0);
 auto rename=[](string x){int map[T];fill(map,map+T,-1);int next=0;for(char&v:x){int q=v-'0';if(map[q]<0)map[q]=next++;v='0'+map[q];}return x;};
 do{
  bool fits=true;for(int i=0;i<(int)ix.size();i++)if(opt[ix[i]][0].size()!=s[i+1])fits=false;if(!fits)continue;
  vector<string> all={w.substr(0,s[0])};for(int j:ix){vector<string> next;for(auto&a:all)for(auto&b:opt[j])next.push_back(a+b);all=move(next);}for(auto&x:all)if(rename(x)<w)return false;
 }while(next_permutation(ix.begin(),ix.end()));
 return true;

}
struct State{array<int,12>d,v;array<array<int,12>,2>f;};
struct Frag{
 int g,p;vector<int>lens;string w;A f0,dv0;int port[Q][2][2],seg[E],co[Q],end[8],bo[4],bi[4];vector<int> at[T];State state[T][8];int N=0,SN=0;
 Frag(int gg,int pp,vector<int>s,string ww):g(gg),p(pp),lens(s),w(ww){
 f0.fill(-1);dv0.fill(-1);fill(end,end+8,-1);for(int i=0;i<Q;i++)at[w[i]-'0'].push_back(i);vector<int>rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
 auto edge=[&](int sn){assert(N<E);int d=2*N;seg[N++]=sn;return d;};
 int pos=0;for(int k=0;k<(int)s.size();k++){int l=s[k];bool cl=k>0;int start=SN;SN+=l+(cl?0:1);for(int j=0;j<l;j++)co[pos+j]=k;
 for(int r=0;r<2;r++){
 vector<int> vs;if(!cl)vs.push_back(-1-(g==0?(r==0?Q:Q+4):(r==0?Q+rem[0]:Q+4+rem[0])));
 for(int j=0;j<l;j++)vs.push_back(pos+j);
 if(!cl)vs.push_back(-1-(g==0?(r==0?Q+p:Q+4+p):(r==0?Q+4+rem[1]:Q+rem[1])));
 int m=vs.size();vector<int>o(m,-1),in(m,-1);
 for(int j=0;j<m-(cl?0:1);j++){int d=edge(start+j);o[j]=d;in[(j+1)%m]=d+1;}
 for(int j=0;j<m;j++)if(vs[j]>=0){port[vs[j]][r][0]=o[j];port[vs[j]][r][1]=in[j];}else{int v=-1-vs[j],d=o[j]>=0?o[j]:in[j];dv0[d]=v;end[v-Q]=d;}
 }pos+=l;}
 for(int j=0;j<4;j++){int d=edge(-1);bo[j]=d;bi[(j+1)%4]=d+1;dv0[d]=Q+j;dv0[d+1]=Q+(j+1)%4;}
 assert(N==E&&pos==Q);
 for(int j=0;j<4;j++){if(end[j]>=0){f0[bo[j]^1]=end[j];f0[end[j]^1]=bi[j];}else f0[bo[j]^1]=bi[j];f0[bi[j]^1]=bo[j];if(end[j+4]>=0)f0[end[j+4]^1]=end[j+4];}
 for(int t=0;t<T;t++)for(int m=0;m<8;m++){struct R{int o,i,d,s;};vector<R> arms[3];
  int ar[3]={0,0,1},br[3]={1,2,2};if(m&1){swap(ar[1],ar[2]);swap(br[1],br[2]);}if(m&2)swap(ar[1],br[1]);if(m&4)swap(ar[2],br[2]);for(int j=0;j<3;j++){int q=at[t][j],a=ar[j],b=br[j];int sg=sc(a,b)*(co[q]==0&&g==0?-1:1),di=3-a-b;arms[a].push_back({port[q][0][0],port[q][0][1],di,sg});arms[b].push_back({port[q][1][0],port[q][1][1],di,sg});}
  State &z=state[t][m];int off=0;
  for(int i=0;i<3;i++){assert(arms[i].size()==2);auto a=arms[i][0],b=arms[i][1];assert(a.d!=b.d);int d=sc(a.d,b.d)*a.s*b.s;array<int,4> q={a.o,b.o,a.i,b.i};for(int j=0;j<4;j++){z.d[off+j]=q[j];z.v[off+j]=3*t+i;}for(int k=0;k<2;k++)for(int j=0;j<4;j++)z.f[k][off+j]=q[(j+(d*(k?-1:1)>0?1:3))%4];off+=4;}
 }
 }
};
struct Count{long long word=0,masks=0,rots=0,planar=0,even=0,fold=0;map<int,long long> hist;map<int,long long> histN;};

void run(Frag&z,Count&c){
 for(int k=0;k<4096;k++){
  int m[T]={k&7,(k>>3)&7,(k>>6)&7,(k>>9)&7};A dv=z.dv0,f=z.f0;for(int t=0;t<T;t++){auto&s=z.state[t][m[t]];for(int j=0;j<12;j++)dv[s.d[j]]=s.v[j];}
  UF u;for(int e=0;e<E;e++)u.a[u.f(dv[2*e])]=u.f(dv[2*e+1]);
  int root=u.f(Q),special=-1;
  if(z.g==0&&u.f(Q+4)!=root&&u.f(Q+4)==u.f(Q+4+z.p))special=u.f(Q+4);
  bool ok=true;for(int v=0;v<V;v++)if(v<Q+4||z.end[v-Q]>=0){int p=u.f(v);if(p!=root&&p!=special){ok=false;break;}}if(!ok)continue;c.masks++;
  int chi[V]={};for(int v=0;v<V;v++)if(v<Q+4||z.end[v-Q]>=0)chi[u.f(v)]++;for(int e=0;e<E;e++)chi[u.f(dv[2*e])]--;
  for(int ds=0;ds<(1<<T);ds++){c.rots++;for(int t=0;t<T;t++){auto&s=z.state[t][m[t]];for(int j=0;j<12;j++)f[s.d[j]^1]=s.f[ds>>t&1][j];}
   U used=0;int ch[V];copy(chi,chi+V,ch);int n=0,spDig=0,spBad=0,rootDig=0,odd=0;
   while(used!=(U(1)<<D)-1){int i=__builtin_ctzll(((U(1)<<D)-1)^used),x=i,comp=u.f(dv[i]);int len=0,m=0,first=-1,last=-1;bool outer=false;
    do{used|=U(1)<<x;len++;if(first<0)first=x;last=x;m+=dv[x]<Q||dv[x]>=Q+4;outer|=dv[x]>=Q&&dv[x]<Q+4;x=f[x];}while(x!=i);ch[comp]++;n++;
    if(comp==special){if(len==2)spDig++;else if(len!=4)spBad++;}
    else if(!outer){if(m%2)odd++;if(len==2){int a=first,b=last;if(dv[a]<Q&&dv[b]<Q&&dv[a]/3!=dv[b]/3&&a/2!=b/2&&z.seg[a/2]!=z.seg[b/2])rootDig++;}}
   }
   if(ch[root]!=2||(special>=0&&ch[special]!=2))continue;c.planar++;
   if(!odd)c.even++;
   c.fold++;
   c.hist[rootDig]++;c.histN[10*(special>=0)+rootDig]++;
   if(rootDig<=1){
    cout<<"{\"g\":"<<z.g<<",\"p\":"<<z.p<<",\"lens\":"<<jv(z.lens)<<",\"word\":\""<<z.w<<"\",\"m\":"<<jv({m[0],m[1],m[2],m[3]})<<",\"ds\":"<<ds<<",\"special\":"<<(special>=0?1:0)<<",\"digons\":"<<rootDig<<"}\n";
   }
  }
 }
}
string hm(const map<int,long long>&m){string s="{";bool f=true;for(auto[k,v]:m){if(!f)s+=",";f=false;s+="\""+to_string(k)+"\":"+to_string(v);}return s+"}";}
int main(int argc,char**argv){gen("",{},-1);assert(wds.size()==15400);int gg=argc>1?atoi(argv[1]):-1,pp=argc>2?atoi(argv[2]):0,ii=argc>3?atoi(argv[3]):-1;for(int g=1;g<=1;g++)if(gg<0||g==gg)for(int p:{1,3})if(!pp||p==pp){int id=0;for(int l=2;l<=Q;l+=2)for(auto cc:cp(Q-l)){if(count(cc.begin(),cc.end(),2)>2)continue;vector<int>s={l};s.insert(s.end(),cc.begin(),cc.end());int f=id++;if(ii>=0&&ii!=f)continue;Count c;for(auto&w:wds)if(valid(w,s)){c.word++;Frag z(g,p,s,w);run(z,c);}cout<<"{\"kind\":\"summary\",\"g\":"<<g<<",\"p\":"<<p<<",\"id\":"<<f<<",\"lens\":"<<jv(s)<<",\"word\":"<<c.word<<",\"masks\":"<<c.masks<<",\"rots\":"<<c.rots<<",\"planar\":"<<c.planar<<",\"even\":"<<c.even<<",\"fold\":"<<c.fold<<",\"hist\":"<<hm(c.hist)<<",\"histN\":"<<hm(c.histN)<<"}\n";}}}

