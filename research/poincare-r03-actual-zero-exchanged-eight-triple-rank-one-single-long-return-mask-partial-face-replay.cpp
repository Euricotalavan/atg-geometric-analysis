// R660 scout: actual E-zero t8 single-long rank-one even-C rows.
// Words and determinant-independent return masks, then actual oriented partial-face paths.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int T=8,Q=24,V=32,E=56,D=112;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}int pc(unsigned x){return __builtin_popcount(x);}
using Ch=pair<int,int>;
bool inside(Ch a,int x){return a.first<x&&x<a.second;}
bool inter(Ch a,Ch b){return inside(a,b.first)!=inside(a,b.second);}
struct PLoc{Ch ch[2]={{-1,-1},{-1,-1}};vector<pair<int,int>> mutual;};
PLoc loc(const vector<int>&pos,int m){
 vector<pair<int,int>>V[3];for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);V[a].push_back({0,pos[j]});V[b].push_back({1,pos[j]});}
 PLoc p;for(auto&v:V){auto [a,x]=v[0];auto[b,y]=v[1];if(a==b)p.ch[a]={min(x,y),max(x,y)};else p.mutual.push_back(a==0?make_pair(x,y):make_pair(y,x));}return p;
}
vector<string> perms(string s){vector<string>o;sort(s.begin(),s.end());do{o.push_back(s);}while(next_permutation(s.begin(),s.end()));return o;}
vector<string> psub(vector<int>F,vector<int>C){
 string s;for(int y:F)s+=string(3,'0'+y);for(int y:C)s+='0'+y;vector<string>o;
 for(auto&w:perms(s)){bool ok=true;int nf=0,nc=0;unsigned seen=0;for(char q:w){int y=q-'0';if(seen>>y&1)continue;
  if(find(F.begin(),F.end(),y)!=F.end()){if(F[nf++]!=y){ok=false;break;}}
  else if(C[nc++]!=y){ok=false;break;}seen|=1<<y;
 }if(ok)o.push_back(w);}return o;
}
string zip(const string&a,const string&b){assert(a.size()==b.size());string w;for(int j=0;j<(int)a.size();j++){w+=a[j];w+=b[j];}return w;}
bool canCircle(const string&w){int n=w.size();for(int a=0;a<n;a++)for(int d:{1,-1})for(int j=0;j<n;j++){char x=w[(a+d*j+n)%n];if(x<w[j])return false;if(x>w[j])break;}return true;}
vector<string> cwords(int k){
 vector<string>o;for(int mask=0;mask<(1<<k);mask++)if(pc(mask)==k/2){string a,b;for(int y=0;y<k;y++)(mask>>y&1?a:b)+=string(2,'0'+y);
 auto A=perms(a),B=perms(b);for(auto&u:A)for(auto&v:B){string w=zip(u,v);if(canCircle(w))o.push_back(w);}}
 assert((k==4&&o.size()==21)||(k==6&&o.size()==6960));return o;
}
struct PM{array<uint8_t,4> masks{};vector<unsigned>in[2];U roleOptions=0;};
struct CM{unsigned roles,jfirst;vector<unsigned>in[2];};
struct CWord{string w;vector<CM> mode;};
vector<PM> pmodes(const string&w,int k){
 int f=8-k,P=w.size();vector<int>pos[T];for(int j=0;j<P;j++)pos[w[j]-'0'].push_back(j);
 PLoc L[4][8];for(int y=0;y<f;y++)for(int m=0;m<8;m++)L[y][m]=loc(pos[k+y],m);
 vector<PM> out;array<uint8_t,4> M{};int lim=1<<(3*f);
 for(int code=0;code<lim;code++){
  vector<Ch>ch[2];vector<pair<int,int>> mu;int tr=0;
  for(int y=0;y<f;y++){int m=(code>>(3*y))&7;M[y]=m;auto&v=L[y][m];if(v.ch[0].first>=0){assert(v.ch[1].first>=0);tr++;for(int r=0;r<2;r++)ch[r].push_back(v.ch[r]);}mu.insert(mu.end(),v.mutual.begin(),v.mutual.end());}
  if(tr<=0||tr%2||mu.empty()||mu.size()%2)continue;
  bool ok=true;
  for(int r=0;r<2&&ok;r++)for(int i=0;i<(int)ch[r].size()&&ok;i++){auto a=ch[r][i];int g=0,h=0;for(int j=0;j<(int)ch[r].size();j++)if(i!=j)g^=inter(a,ch[r][j]);for(auto[x,y]:mu)h^=inside(a,r?y:x);
   if(g!=r||h!=(r^1))ok=false;}
  if(!ok)continue;
  for(auto a:ch[0])for(auto b:ch[1]){int q=0;for(auto[x,y]:mu)q^=inside(a,x)&&inside(b,y);if(q)ok=false;}
  if(!ok)continue;
  PM v;v.masks=M;for(int r=0;r<2;r++)for(auto a:ch[r]){unsigned s=0;for(int y=0;y<k;y++)if(inside(a,pos[y][0]))s|=1<<y;v.in[r].push_back(s);}
  for(unsigned role=0;role<(1u<<k);role++)if(pc(role)>=2&&k-pc(role)>=2&&pc(role)%2==0){bool a=true;for(int r=0;r<2;r++)for(unsigned t:v.in[r])if(pc(t&role)%2||pc(t&~role)%2)a=false;if(a)v.roleOptions|=U(1)<<role;}
  if(v.roleOptions)out.push_back(move(v));
 }
 return out;
}
vector<CM> cmodes(const string&w,int k,int zmask){vector<CM>out;Ch pos[6];for(int y=0;y<k;y++){vector<int>p;for(int j=0;j<2*k;j++)if(w[j]-'0'==y)p.push_back(j);assert(p.size()==2);pos[y]={p[0],p[1]};}
 unsigned parity=0;for(int y=0;y<k;y++)if(pos[y].first%2)parity|=1<<y;
 // Homogeneous coloring demands constant C first bit; mixed demands constant
 // x_C = base(y)+Cpar(y)+(1-selfRole(y)).
 bool homo=(parity^zmask)==0||(parity^zmask)==((1u<<k)-1);
 for(unsigned role=0;role<(1u<<k);role++){
  if(pc(role)<2||k-pc(role)<2||pc(role)%2)continue;
  unsigned z=parity^zmask^role;
  bool mixed=z==0||z==((1u<<k)-1);
  if(!homo&&!mixed)continue;
  bool ok=true;for(int y=0;y<k;y++){int g=0;for(int b=0;b<k;b++)if(y!=b&&((role>>y)&1)==((role>>b)&1))g^=inter(pos[y],pos[b]);if(g)ok=false;}
  if(!ok)continue;
  for(unsigned jfirst=0;jfirst<(1u<<k);jfirst++){CM m;m.roles=role;m.jfirst=jfirst;bool pass=true;
   for(int y=0;y<k;y++){unsigned ri=0,ji=0;for(int b=0;b<k;b++)if(((role>>y)&1)!=((role>>b)&1)){int j=(jfirst>>b&1)?pos[b].first:pos[b].second,r=(jfirst>>b&1)?pos[b].second:pos[b].first;if(inside(pos[y],r))ri|=1<<b;if(inside(pos[y],j))ji|=1<<b;}
    if(pc(ri)%2||pc(ji)%2!=1){pass=false;break;}m.in[0].push_back(ri);m.in[1].push_back(ji);
   }if(pass)out.push_back(move(m));
  }
 }
 return out;
}
bool crossOK(const PM&a,const CM&b){if(!(a.roleOptions>>b.roles&1))return false;for(int r=0;r<2;r++)for(unsigned x:a.in[r])for(unsigned y:b.in[r])if(pc(x&y)%2)return false;return true;}
struct Count{U P=0,C=0,Pm=0,Cm=0,words=0,wordJoin=0,join=0,local=0,full=0,connected=0,sphere=0,pass[9]={};};
struct G{
 int k,p,L;string word;int which[D],baseV[D],base[D],wt[D],ri[D],outMark[D],end[8],ins[Q][2],outs[Q][2],bo[4],bi[4],en=0;vector<int> vis[T],dd[T];int adj[T][T]={};
 struct Path{uint8_t h[D],t[D],weight[D],len[D],rim[D],outer[D];int faces=0,n2=0,n6=0;};Path init;
 struct Local{int8_t f[D],v[D];};Local S[T][16];int order[T];
 G(const string&P,const string&C,int p):k(C.size()/2),p(p),L(P.size()),word(P+C){
  fill(which,which+D,-2);fill(baseV,baseV+D,-1);fill(base,base+D,-1);fill(end,end+8,-1);fill(ri,ri+D,0);fill(outMark,outMark+D,0);
  for(int j=0;j<Q;j++)vis[word[j]-'0'].push_back(j);
  auto fix=[&](int d,int v){which[d]=-1;baseV[d]=v;wt[d]=v>=28;};auto add=[&](){assert(en<E);return 2*en++;};
  auto mark=[&](int d,int q){which[d]=word[q]-'0';wt[d]=1;};
  for(int r=0;r<2;r++){int a=r?28:24,b=r?28+p:24+p;
   for(int j=0;j<=L;j++){int d=add();if(!j){fix(d,a);end[a-24]=d;}else{outs[j-1][r]=d;mark(d,j-1);}
    if(j==L){fix(d+1,b);end[b-24]=d+1;}else{ins[j][r]=d+1;mark(d+1,j);}}
  }
  vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);for(int r=0;r<2;r++){int a=r?28+rem[0]:24+rem[0],b=r?24+rem[1]:28+rem[1],d=add();fix(d,a);fix(d+1,b);end[a-24]=d;end[b-24]=d+1;}
  for(int r=0;r<2;r++)for(int j=0;j<2*k;j++){int a=L+j,b=L+(j+1)%(2*k),d=add();outs[a][r]=d;ins[b][r]=d+1;mark(d,a);mark(d+1,b);}
  for(int j=0;j<4;j++){int d=add();bo[j]=d;bi[(j+1)%4]=d+1;fix(d,24+j);fix(d+1,24+(j+1)%4);outMark[d]=1;ri[d+1]=(j==(p==1?0:3));}
  assert(en==E&&word.size()==Q);
  for(int j=0;j<4;j++){base[bo[j]^1]=end[j];base[end[j]^1]=bi[j];base[bi[j]^1]=bo[j];base[end[j+4]^1]=end[j+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);if(which[d]>=0&&which[d^1]>=0){assert(which[d]!=which[d^1]);adj[which[d]][which[d^1]]++;}}
  for(int y=0;y<T;y++){assert(vis[y].size()==3);for(int m=0;m<8;m++){
   struct Ray{int o,i,n,s;};vector<Ray>R[3];for(int j=0;j<3;j++){int q=vis[y][j],a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int n=3-a-b,s=sg(a,b)*(q<L?-1:1);
    R[a].push_back({outs[q][0],ins[q][0],n,s});R[b].push_back({outs[q][1],ins[q][1],n,s});}
   for(int det=0;det<2;det++){auto&H=S[y][m+8*det];for(int v=0;v<3;v++){auto a=R[v][0],b=R[v][1];assert(R[v].size()==2&&a.n!=b.n);int s=sg(a.n,b.n)*a.s*b.s*(det?-1:1),r[4]={a.o,b.o,a.i,b.i};if(s<0)swap(r[1],r[3]);for(int j=0;j<4;j++){H.v[r[j]]=3*y+v;H.f[r[j]^1]=r[(j+1)%4];}}}
  }}
  for(int d=0;d<D;d++){init.h[d]=init.t[d]=d;init.weight[d]=wt[d];init.len[d]=1;init.rim[d]=ri[d];init.outer[d]=outMark[d];}
  for(int d=0;d<D;d++)if(base[d]>=0){bool ok=link(init,d,base[d]);assert(ok);}
  unsigned used=0;for(int i=0;i<T;i++){int best=-1,sc=-1;for(int y=0;y<T;y++)if(!(used>>y&1)){int a=0,b=0;for(int z=0;z<T;z++){b+=adj[y][z];if(used>>z&1)a+=adj[y][z];}if(10*a+b>sc){sc=10*a+b;best=y;}}order[i]=best;used|=1<<best;}
 }
 bool link(Path&P,int d,int e)const{
  int a=P.h[d],b=P.t[e];assert(P.t[a]==d&&P.h[b]==e);
  if(a==e){assert(b==d);int m=P.weight[a],l=P.len[a],r=P.rim[a],o=P.outer[a];P.faces++;
   if(o){if(m||l!=4||r)return false;}else{if(m!=2&&m!=4&&m!=6)return false;if(m==2&&(!r||l!=4||++P.n2>1))return false;if(m==6&&++P.n6>1)return false;}return P.faces<=26;
  }
  P.weight[a]+=P.weight[e];if(P.weight[a]>6)return false;P.len[a]+=P.len[e];P.rim[a]|=P.rim[e];P.outer[a]|=P.outer[e];P.t[a]=b;P.h[b]=a;return true;
 }
 void rec(const array<int,T>&m,int i,const Path&P,int*rot,Count&n){
  if(i==T){n.full++;if(P.faces!=26||P.n2!=P.n6)return;n.sphere++;cout<<"SURVIVE "<<p<<" "<<word<<" "<<P.faces<<","<<P.n2<<" ";for(int y=0;y<T;y++)cout<<m[y]+8*rot[y]<<",";cout<<"\n";return;}
  int y=order[i];for(int d=0;d<2;d++){n.local++;Path Q=P;auto&H=S[y][m[y]+8*d];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}if(!ok)continue;n.pass[i+1]++;rot[y]=d;rec(m,i+1,Q,rot,n);}
 }
 void run(const PM&A,const CM&B,Count&n){array<int,T>m{};for(int y=0;y<k;y++)m[y]=((B.roles>>y&1)?0:6)+((B.jfirst>>y)&1);for(int y=k;y<T;y++)m[y]=A.masks[y-k];
  int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return which[d]<0?baseV[d]:(int)S[which[d]][m[which[d]]].v[d];};for(int i=0;i<E;i++)uf[find(v(2*i))]=find(v(2*i+1));for(int i=1;i<V;i++)if(find(i)!=find(0))return;n.connected++;int r[T];rec(m,0,init,r,n);
 }
};
int main(int argc,char**argv){
 int k=atoi(argv[1]),f0=atoi(argv[2]),p=atoi(argv[3]),f=8-k,k0=(24-2*k)/2-3*f0;assert((k==4||k==6)&&(p==1||p==3)&&f0>=0&&f0<=f&&k0>=0&&k0<=k);
 vector<int>D0,D1,F0,F1;for(int y=0;y<k;y++)(y<k0?D0:D1).push_back(y);for(int y=k;y<T;y++)(y<k+f0?F0:F1).push_back(y);auto X=psub(F0,D0),Y=psub(F1,D1);
 Count n;vector<CWord> C;auto CW=cwords(k);for(auto&w:CW){auto M=cmodes(w,k,((1u<<k)-1)^((1u<<k0)-1));n.C++;n.Cm+=M.size();if(!M.empty())C.push_back({w,move(M)});}
 int lo=argc>4?atoi(argv[4]):0,hi=argc>5?atoi(argv[5]):X.size()*Y.size();int id=0;
 for(auto&x:X)for(auto&y:Y){int i=id++;if(i<lo||i>=hi)continue;string a=zip(x,y);n.P++;auto M=pmodes(a,k);n.Pm+=M.size();n.words+=CW.size();if(M.empty())continue;
  for(auto&c:C){bool has=false;unique_ptr<G>g;for(auto&A:M)for(auto&B:c.mode)if(crossOK(A,B)){if(!has){has=true;n.wordJoin++;g=make_unique<G>(a,c.w,p);}n.join++;g->run(A,B,n);}}
 }
 cout<<"TOTAL "<<k<<" "<<f0<<" "<<p<<" "<<lo<<" "<<hi<<" P "<<n.P<<" C "<<n.C<<" Pm "<<n.Pm<<" Cm "<<n.Cm<<" words "<<n.words<<" wordJoin "<<n.wordJoin<<" join "<<n.join<<" physicalconn "<<n.connected<<" local "<<n.local<<" full "<<n.full<<" sphere "<<n.sphere<<" pass ";for(int j=1;j<=8;j++)cout<<n.pass[j]<<",";cout<<"\n";
}

