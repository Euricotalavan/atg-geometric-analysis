// R657/R658 scout: exact full-active-rank E-positive C-positive t6 word prefilter only.
// No physical rotation or source realization test. All genuine closed-list
// cyclic origins/directions/ordering equivalences are parameter names only.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
struct Shape{int p,P,E,off;vector<int>C;};
vector<string> seq;
void gen(string s,array<int,3> n,int top){if(s.size()==9){seq.push_back(s);return;}for(int x=0;x<=min(2,top+1);x++)if(n[x]<3){auto a=n;a[x]++;gen(s+char('0'+x),a,max(top,x));}}
void parts(int n,int lo,vector<int>&v,vector<vector<int>>&r){if(!n){r.push_back(v);return;}for(int x=lo;x<=n;x++){v.push_back(x);parts(n-x,x,v,r);v.pop_back();}}
vector<Shape> shapes(){vector<Shape>R;for(int p:{1,2,3})for(int P=p==2?1:2;P<=16;P+=2)for(int E=p==2?1:2;P+E<=16;E+=2){int n=(18-P-E)/2;vector<int>v;vector<vector<int>>C;parts(n,1,v,C);for(auto c:C){if(count(c.begin(),c.end(),1)>3||c.size()+2>6)continue;for(int&x:c)x*=2;for(int o:{0,1})if(p!=2||o==1)R.push_back({p,P,E,o,c});}}return R;}
struct Counts{U raw=0,pack=0,par=0,conn=0,rank=0,canon=0;};
int binaryRank(int*col,int D){int basis[7]={},r=0;for(int y=0;y<6;y++){int x=col[y];for(int i=D-1;i>=0;i--)if(x>>i&1){if(basis[i])x^=basis[i];else{basis[i]=x;r++;break;}}}return r;}
bool connected(const vector<int>&support){int reached=1;for(int i=0;i<6;i++)for(int x:support)if(x&reached)reached|=x;return reached==63;}
// Test actual canonical renaming among every even-origin rotation/reverse of
// the true closed lists, and permutations of lists with equal lengths.
// First P,E segments fixed. Label renaming independently in each color class.
bool canon(const string&w,const Shape&s,const vector<int>&st,const vector<int>&len){
 int c=s.C.size(),map[6],next[2]={0,3};fill(map,map+6,-1);
 for(int j=0;j<s.P+s.E;j++){int x=w[j]-'0';if(map[x]<0)map[x]=next[x/3]++;assert(map[x]==x);}
 function<bool(int,int,const int*,const int*)> smaller=[&](int k,int used,const int*mp,const int*nx){
  if(k==c)return false;int n=len[k+2],dest=st[k+2];
  // At the first different closed-list segment, a smaller lex string
  // has a genuine full extension by arbitrarily naming the remaining lists.
  for(int j=0;j<c;j++)if(!(used>>j&1)&&len[j+2]==n){int src=st[j+2];
   vector<string> transforms;for(int shift=0;shift<n;shift+=2)for(int dir:{1,-1}){string q;for(int i=0;i<n;i++)q+=w[src+(shift+dir*i+n)%n];transforms.push_back(q);}
   sort(transforms.begin(),transforms.end());transforms.erase(unique(transforms.begin(),transforms.end()),transforms.end());
   for(auto&q:transforms){int nm[6],nn[2];copy(mp,mp+6,nm);copy(nx,nx+2,nn);int cmp=0;for(int i=0;i<n;i++){int x=q[i]-'0';if(nm[x]<0)nm[x]=nn[x/3]++;int a=nm[x],b=w[dest+i]-'0';if(!cmp&&a!=b)cmp=a<b?-1:1;}if(cmp<0)return true;
    if(!cmp&&smaller(k+1,used|(1<<j),nm,nn))return true;
   }
  }return false;
 };
 return !smaller(0,0,map,next);
}
void run(const Shape&s,Counts&n){vector<int>len={s.P,s.E},st={0,s.P};int tot=s.P+s.E;for(int c:s.C){len.push_back(c);st.push_back(tot);tot+=c;}assert(tot==18);
 int D=len.size();for(auto&a:seq)for(auto&b:seq){n.raw++;int u=0,v=0;string w;w.reserve(18);for(int d=0;d<D;d++)for(int j=0;j<len[d];j++){int off=d==1?s.off:0;w+=(j+off)%2?char(b[v++]+3):a[u++];}assert(u==9&&v==9);
  int L2=0;bool ok=true;vector<int>supp(D);int cnt[6][6]={},col[6]={};
  for(int d=0;d<D;d++){for(int j=st[d];j<st[d]+len[d];j++){int x=w[j]-'0';cnt[d][x]++;supp[d]|=1<<x;col[x]^=1<<d;}if(d>=2&&len[d]==2){if(supp[d]&L2)ok=false;L2|=supp[d];}}
  if(!ok)continue;n.pack++;
  for(int a=2;a<D;a++)for(int b=a+1;b<D;b++){int t=0;for(int y=0;y<6;y++)t+=cnt[a][y]*cnt[b][y];if(t%2)ok=false;}if(!ok)continue;n.par++;
  if(!connected(supp))continue;n.conn++;
  if(binaryRank(col,D)!=D)continue;n.rank++;
  if(!canon(w,s,st,len))continue;n.canon++;
 }
}
int main(int argc,char**argv){gen("",{},-1);assert(seq.size()==280);auto S=shapes();assert(S.size()==536);int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):S.size();hi=min(hi,(int)S.size());for(int i=lo;i<hi;i++){auto&s=S[i];Counts n;run(s,n);cout<<"PROFILE "<<i<<" p "<<s.p<<" P "<<s.P<<" E "<<s.E<<" off "<<s.off<<" C ";for(int x:s.C)cout<<x<<",";cout<<" raw "<<n.raw<<" pack "<<n.pack<<" closedParity "<<n.par<<" connected "<<n.conn<<" fullrank "<<n.rank<<" canonical "<<n.canon<<"\n";cout.flush();}}
