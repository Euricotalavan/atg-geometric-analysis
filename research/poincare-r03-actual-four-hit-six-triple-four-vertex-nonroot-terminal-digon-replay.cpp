// R654 v4 nonroot, t=6, exact physical necessary ribbon.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;const int V=26,D=88,E=44,T=6;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sc(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
struct UF{int a[V];UF(){iota(a,a+V,0);}int f(int x){while(a[x]!=x)x=a[x];return x;}void join(int x,int y){a[f(x)]=f(y);}};
vector<string> words;
void gen(string s,array<int,6> c){if(s.size()==10){words.push_back(s);return;}for(int x=0;x<6;x++)if(c[x]&&(x!=5||c[4]<3)){auto d=c;d[x]--;gen(s+char('0'+x),d);}}
vector<vector<int>> cp(int n){if(!n)return {{}};vector<vector<int>> r;for(int l=2;l<=n;l+=2)for(auto a:cp(n-l))if(a.empty()||a[0]>=l){a.insert(a.begin(),l);r.push_back(a);}return r;}
struct Shape{int p;vector<int> l;}; vector<Shape> shapes(){vector<Shape> s;for(int p:{1,3})for(int e=0;e<=10;e+=2)for(auto c:cp(10-e))if(count(c.begin(),c.end(),2)<=3){vector<int> l={e};l.insert(l.end(),c.begin(),c.end());s.push_back({p,l});}return s;}
string norm(string s){bool seen4=false,seen5=false;int map4=4,map5=5;for(char c:s)if(c=='4'||c=='5'){if(c=='5'){map4=5;map5=4;}break;}for(char&c:s){if(c=='4')c='0'+map4;else if(c=='5')c='0'+map5;}return s;}
vector<string> cyc(string s){set<string> R;for(int j=0;j<2;j++){for(int i=0;i<(int)s.size();i++)R.insert(s.substr(i)+s.substr(0,i));reverse(s.begin(),s.end());}return {R.begin(),R.end()};}
bool canonical(const string&s,const vector<int>&l){vector<vector<string>> vs;int at=l[0];for(int i=1;i<(int)l.size();i++){vs.push_back(cyc(s.substr(at,l[i])));at+=l[i];}function<bool(string,int)> rec=[&](string w,int m){if(m==(1<<(int)vs.size())-1)return norm(s.substr(0,l[0])+w)>=s;int j=0;while(m>>j&1)j++;for(int k=j;k<(int)vs.size()&&l[k+1]==l[j+1];k++)if(!(m>>k&1))for(auto&t:vs[k])if(!rec(w+t,m|1<<k))return false;return true;};return rec("",0);}
bool valid(const string&s,const vector<int>&l){int at=0,used=0;array<int,6> p={0,0,0,0,4,5};for(int k=0;k<(int)l.size();k++){array<int,6> par;par.fill(-1);int m=0;for(int j=0;j<l[k];j++){int x=s[at+j]-'0';if(par[x]>=0&&par[x]!=j%2)return false;par[x]=j%2;m|=1<<x;int a=p[x],b=p[s[at]-'0'];for(int y=0;y<6;y++)if(p[y]==a)p[y]=b;}if(k&&l[k]==2){if(m&used)return false;used|=m;}at+=l[k];}return *min_element(p.begin(),p.end())==*max_element(p.begin(),p.end());}
struct Trace{int ci,role;bool cl;vector<int> q,o,i;};
struct State{int ds[12],vs[12],f[2][12];U parity=0;};
struct G{
 Shape sh;string w;vector<int> seq,lens;vector<Trace> tr;
 int ci[18],port[18][2][2],fixedV[D],fixedF[D],seg[E],bo[4],bi[4],ends[8],pc[16][16];State st[6][8];vector<int> local[2];
 G(Shape S,string W):sh(S),w(W){
  vector<int> r;int q4=12,q5=15;for(char c:w){int y=c-'0';r.push_back(y<4?3*y+2:y==4?q4++:q5++);}assert(q4==15&&q5==18);
  lens={2,sh.l[0],6};lens.insert(lens.end(),sh.l.begin()+1,sh.l.end());
  seq={0,9};seq.insert(seq.end(),r.begin(),r.begin()+sh.l[0]);for(int q:{1,3,6,10,7,4})seq.push_back(q);seq.insert(seq.end(),r.begin()+sh.l[0],r.end());
  assert(seq.size()==18);fill(fixedV,fixedV+D,-1);fill(fixedF,fixedF+D,-1);fill(ends,ends+8,-1);
  int en=0,at=0,nseg=0;auto edge=[&](int s){seg[en]=s;return 2*en++;};
  vector<int> rem;for(int j=1;j<4;j++)if(j!=sh.p)rem.push_back(j);
  for(int k=0;k<(int)lens.size();k++){
   int l=lens[k],start=nseg;bool cl=k>=2;nseg+=l+(cl?0:1);for(int j=0;j<l;j++)ci[seq[at+j]]=k;
   for(int role=0;role<2;role++){
    Trace t{k,role,cl};if(!cl)t.q.push_back(-1-(k==0?(role==0?18:22):(role==0?18+rem[0]:22+rem[0])));
    for(int j=0;j<l;j++)t.q.push_back(seq[at+j]);
    if(!cl)t.q.push_back(-1-(k==0?(role==0?18+sh.p:22+sh.p):(role==0?22+rem[1]:18+rem[1])));
    int n=t.q.size();t.o.assign(n,-1);t.i.assign(n,-1);
    for(int j=0;j<n-(cl?0:1);j++){int d=edge(start+j);t.o[j]=d;t.i[(j+1)%n]=d+1;}
    for(int j=0;j<n;j++){int q=t.q[j];if(q>=0){port[q][role][0]=t.o[j];port[q][role][1]=t.i[j];}else{int v=-1-q,d=t.o[j]>=0?t.o[j]:t.i[j];fixedV[d]=v;ends[v-18]=d;}}
    tr.push_back(t);
   }at+=l;
  }
  assert(at==18);
  for(int j=0;j<4;j++){int d=edge(-1);bo[j]=d;bi[(j+1)%4]=d+1;fixedV[d]=18+j;fixedV[d+1]=18+(j+1)%4;}assert(en==E);
  for(int j=0;j<4;j++){int a=bo[j],b=ends[j],c=bi[j];fixedF[a^1]=b;fixedF[b^1]=c;fixedF[c^1]=a;fixedF[ends[j+4]^1]=ends[j+4];}
  memset(pc,-1,sizeof(pc));int t=0;for(int i=0;i<(int)tr.size();i++)for(int j=i+1;j<(int)tr.size();j++)if((tr[i].cl&&tr[j].cl)||(i==0&&tr[j].cl))pc[i][j]=pc[j][i]=t++;assert(t<64);
  for(int y=0;y<T;y++)for(int m=0;m<8;m++){
   struct P{int o,i,di,sg,ti;};vector<P> vv[3];
   // Incidence order follows actual component/visit order as in literal tracks.
   for(int q:seq)if(q/3==y){int z=q%3,a=pa[z],b=pb[z];if(m>>z&1)swap(a,b);int di=3-a-b,sg=sc(a,b)*(ci[q]==0?-1:1);
    vv[a].push_back({port[q][0][0],port[q][0][1],di,sg,2*ci[q]});vv[b].push_back({port[q][1][0],port[q][1][1],di,sg,2*ci[q]+1});}
   State&s=st[y][m];int u=0;
   for(int j=0;j<3;j++){assert(vv[j].size()==2);auto a=vv[j][0],b=vv[j][1];if(a.ti!=b.ti&&pc[a.ti][b.ti]>=0)s.parity^=U(1)<<pc[a.ti][b.ti];
    int sign=sc(a.di,b.di)*a.sg*b.sg;assert(a.di!=j&&b.di!=j&&a.di!=b.di);
    int dd[]={a.o,b.o,a.i,b.i};for(int h=0;h<4;h++){s.ds[u+h]=dd[h];s.vs[u+h]=3*y+j;for(int z=0;z<2;z++)s.f[z][u+h]=dd[(h+(sign*(z?-1:1)>0?1:3))%4];}u+=4;
   }
  }
 }
 bool special(int v){return (v<12&&v%3==0)||v==22||v==22+sh.p;}
 int maskbase(int y,int cr){return (y==0||y==3?1:0)|(cr?(y==0||y==3?2:3):0);}
 void localMasks(int cr){
  int dv[D],f[D];copy(fixedV,fixedV+D,dv);copy(fixedF,fixedF+D,f);
  for(int y=0;y<4;y++){auto &s=st[y][maskbase(y,cr)];for(int k=0;k<12;k++)dv[s.ds[k]]=s.vs[k];} // only special component queried
  for(int ds=0;ds<16;ds++){
   for(int y=0;y<4;y++){auto&s=st[y][maskbase(y,cr)];for(int k=0;k<4;k++)f[s.ds[k]^1]=s.f[ds>>y&1][k];}
   bool okay=true;int F=0,dig=0;bool see[D]={};
   for(int d=0;d<D;d++)if(dv[d]>=0&&special(dv[d])&&!see[d]){
    int j=d,n=0;do{if(j<0||j>=D||see[j]||!special(dv[j])){okay=false;break;}see[j]=1;n++;j=f[j];}while(j!=d);
    if(!okay)break;F++;if(n==2){dig++;if(!((dv[d]==3&&dv[f[d]]==6)||(dv[d]==6&&dv[f[d]]==3)))okay=false;}else if(n!=4)okay=false;
   }
   if(okay&&F==5&&dig==1)local[cr].push_back(ds);
  }
  assert(local[cr].size()==2);
 }
};
struct Count{long long valid=0,canon=0,par=0,components=0,rot=0,purePass=0,sphere=0,weight=0,survive=0;};
void examine(G&g,Count&c){
 int dv[D],f[D];
 for(int cr=0;cr<2;cr++){
  g.localMasks(cr);unordered_map<U,vector<array<int,3>>> B;
  for(int b=0;b<2;b++)for(int u=0;u<8;u++)for(int v=0;v<8;v++){int m=g.maskbase(3,cr)|4*b;B[g.st[3][m].parity^g.st[4][u].parity^g.st[5][v].parity].push_back({m,u,v});}
  for(int a=0;a<8;a++){int m[6];for(int y=0;y<3;y++)m[y]=g.maskbase(y,cr)|(4*(a>>y&1));auto it=B.find(g.st[0][m[0]].parity^g.st[1][m[1]].parity^g.st[2][m[2]].parity);if(it==B.end())continue;
   for(auto b:it->second){m[3]=b[0];m[4]=b[1];m[5]=b[2];c.par++;copy(g.fixedV,g.fixedV+D,dv);
    for(int y=0;y<6;y++){auto&s=g.st[y][m[y]];for(int k=0;k<12;k++)dv[s.ds[k]]=s.vs[k];}
    UF uf;for(int e=0;e<E;e++)uf.join(dv[2*e],dv[2*e+1]);bool ok=true;
    for(int v=0;v<V;v++)if(uf.f(v)!=uf.f(g.special(v)?22:18)){ok=false;break;}
    if(!ok||uf.f(18)==uf.f(22))continue;c.components++;
    copy(g.fixedF,g.fixedF+D,f);
    for(int old:g.local[cr])for(int tail=0;tail<4;tail++){int ds=old|tail<<4;c.rot++;for(int y=0;y<6;y++){auto&s=g.st[y][m[y]];for(int k=0;k<12;k++)f[s.ds[k]^1]=s.f[ds>>y&1][k];}
     int nd=0;for(int d=0;d<D;d++){int e=f[d];if(d<e&&f[e]==d&&dv[d]<18&&dv[e]<18&&!g.special(dv[d])&&!g.special(dv[e])&&dv[d]/3!=dv[e]/3&&(d>>1)!=(e>>1)&&g.seg[d>>1]!=g.seg[e>>1])if(++nd>=2)break;}
     if(nd>=2)continue;c.purePass++;
     bool see[D]={};int F=0;bool parity=true;int childNeed=nd;
     for(int d=0;d<D;d++)if(!see[d]){int j=d,w=0,n=0;bool root=!g.special(dv[d]);do{assert(!see[j]);see[j]=1;n++;if(dv[j]<18||dv[j]>=22)w++;j=f[j];}while(j!=d);F++;if(root&&w%2)parity=false;}
     if(F!=22)continue;c.sphere++;if(!parity)continue;c.weight++;c.survive++;
     if(c.survive<20){cout<<"SURVIVE "<<g.sh.p<<" "<<g.w<<" "<<cr<<" "<<ds<<" "<<nd<<" M";for(int y:m)cout<<" "<<y;cout<<"\n";}
    }
   }
  }
 }
}
int main(int argc,char**argv){int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):100;gen("",{1,1,1,1,3,3});assert(words.size()==50400);auto sh=shapes();hi=min(hi,(int)sh.size());for(int i=lo;i<hi;i++){Count c;for(auto&w:words){if(!valid(w,sh[i].l))continue;c.valid++;if(!canonical(w,sh[i].l))continue;c.canon++;G g(sh[i],w);examine(g,c);}cout<<"ROW "<<i<<" "<<sh[i].p<<" L";for(int l:sh[i].l)cout<<","<<l;cout<<" valid "<<c.valid<<" canon "<<c.canon<<" parity "<<c.par<<" comp "<<c.components<<" rot "<<c.rot<<" purePass "<<c.purePass<<" sphere "<<c.sphere<<" weight "<<c.weight<<" survive "<<c.survive<<"\n";cout.flush();}}
