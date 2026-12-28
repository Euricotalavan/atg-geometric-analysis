// R663 full-doubled signed-zero two-active necessary canonical M role/planarity sieve.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int K=8,T=16,D=34;int pc(int x){return __builtin_popcount((unsigned)x);}
struct Stats{array<array<int,2>,K>I;array<int,K>chg{};vector<array<int,3>>sh,bl;vector<array<int,4>>par,rev;vector<array<int,3>>tri;
 Stats(const string&w){array<int,K>n{};for(int i=0;i<T;i++)I[w[i]-'0'][n[w[i]-'0']++]=i;
 for(int i=0;i<T-2;i++)if(w[i]==w[i+2])sh.push_back({w[i]-'0',w[i+1]-'0',i});
 for(int i=0;i<T-3;i++)if(w[i]==w[i+2]&&w[i+1]==w[i+3])bl.push_back({w[i]-'0',w[i+1]-'0',i});
 for(int i=0;i<T-1;i++)for(int j=i+2;j<T-1;j++){
  if(w[i]==w[j]&&w[i+1]==w[j+1])par.push_back({w[i]-'0',w[i+1]-'0',i,j});
  if(w[i]==w[j+1]&&w[i+1]==w[j])rev.push_back({w[i]-'0',w[i+1]-'0',i,j});}
 for(int i=0;i<T-2;i++)if(w[i]!=w[i+1]&&w[i+1]!=w[i+2]&&w[i]!=w[i+2])for(int j=i+3;j<T-2;j++)
  if(w[i+1]==w[j+1]&&((w[i]==w[j]&&w[i+2]==w[j+2])||(w[i]==w[j+2]&&w[i+2]==w[j])))tri.push_back({w[i]-'0',w[i+1]-'0',w[i+2]-'0'});
 for(int y=0;y<K;y++)for(int z=0;z<K;z++)if(y!=z){auto in=[&](int x){return I[y][0]<x&&x<I[y][1];};if(in(I[z][0])!=in(I[z][1]))chg[y]|=1<<z;}
 }};
vector<string> subs(){vector<string>out;array<int,4>used{};string s;auto gen=[&](auto&&self,int next)->void{if(s.size()==8){out.push_back(s);return;}for(int z=0;z<=min(next,3);z++)if(used[z]<2){used[z]++;s+=char('0'+z);self(self,next+(z==next));s.pop_back();used[z]--;}};gen(gen,0);assert(out.size()==105);return out;}
struct Face{int len=0,wt=0,nray=0,coeff=0,late=0;};
struct Plan{vector<pair<int,int>>eq;int odd=0;};
vector<Plan> plans(const string&w,const Stats&S,int M,int r,int roles){
 int F0[D],weight[D],cx[D],in[T],out[T];fill(F0,F0+D,-1);fill(weight,weight+D,1);fill(cx,cx+D,-1);
 vector<int> own;for(int y=0;y<K;y++)if(((roles>>y)&1)==r)own.push_back(y);
 F0[1]=0;F0[D-2]=D-1;if(M==0&&r==0)weight[0]=weight[D-1]=0;if(M==1)weight[r?D-1:0]=0;
 for(int j=0;j<T;j++){in[j]=2*j+1;out[j]=2*(j+1);int y=w[j]-'0';if(((roles>>y)&1)!=r){F0[in[j]^1]=out[j];F0[out[j]^1]=in[j];cx[in[j]]=cx[out[j]]=j;}}
 vector<Plan>P;
 for(int mask=0;mask<(1<<(int)own.size());mask++){int F[D];copy(F0,F0+D,F);
  for(int a=0;a<(int)own.size();a++){int y=own[a],j=S.I[y][0],k=S.I[y][1];int R[4]={out[j],out[k],in[j],in[k]};if(mask>>a&1)swap(R[1],R[3]);for(int t=0;t<4;t++)F[R[t]^1]=R[(t+1)%4];}
  int id[D];fill(id,id+D,-1);vector<Face>face;for(int d=0;d<D;d++)if(id[d]<0){Face f;int x=d;do{assert(x>=0&&x<D&&id[x]<0);id[x]=face.size();f.len++;f.wt+=weight[x];if(cx[x]>=0){int j=cx[x],y=w[j]-'0';f.nray++;f.coeff^=1<<y;f.late^=(j==S.I[y][1]);}x=F[x];}while(x!=d);face.push_back(f);}
  if(face.size()!=own.size()+1)continue;
  vector<int> ext;
  if(M==0){if(r==0){if(id[0]==id[D-1])ext.push_back(id[0]);}else for(int z=0;z<(int)face.size();z++)ext.push_back(z);}
  else ext.push_back(id[r?D-1:0]);
  for(int e:ext){bool ok=true;Plan p;for(int z=0;z<(int)face.size();z++)if(z!=e){auto f=face[z];if(f.nray==0&&(f.wt<4||f.wt%2)){ok=false;break;}p.eq.push_back({f.coeff,(f.nray%2)^f.late});p.odd+=f.nray%2;}if(ok)P.push_back(move(p));}
 }
 return P;
}
bool side(const string&w,const Stats&S,int roles,int radial){
 int start[2],end[2];for(int r=0;r<2;r++){
  int par=0,st=-1;array<int,K>prev;prev.fill(-1);
  for(int j=0;j<T;j++){int y=w[j]-'0';
   if(((roles>>y)&1)==r){if(prev[y]<0)prev[y]=par;else if(prev[y]!=par)return false;}
   else{bool israd=(((radial>>y)&1)==(j==S.I[y][1]));if(israd)par^=1;else{int a=1^par;if(st<0)st=a;else if(st!=a)return false;}}
  }assert(st>=0);start[r]=st;end[r]=st^par;
 }
 return start[0]==end[1];
}
int minodd(const vector<Plan>&P,int mask){int v=99;for(auto&p:P){if(p.odd>=v)continue;bool ok=true;for(auto [a,b]:p.eq)if((pc(a&mask)&1)!=b){ok=false;break;}if(ok)v=min(v,p.odd);}return v;}
struct Count{U raw=0,constant=0,dbl=0,twosh=0,block=0,parallel=0,reversed=0,triple=0,short0=0,terminal=0,gauss=0,mode=0,planar=0,radial=0,side=0,survive=0,radialm=0;U terms[3]={};};
int main(int argc,char**argv){int M=argc>1?atoi(argv[1]):0,lo=argc>2?atoi(argv[2]):0,hi=argc>3?atoi(argv[3]):11025;assert((M==0||M==1)&&lo>=0&&lo<hi&&hi<=11025);
 auto sub=subs();Count c[2];int wi=-1;
 for(auto&a:sub)for(auto&b:sub){wi++;if(wi<lo||wi>=hi)continue;string w;for(int i=0;i<8;i++){w+=a[i];w+=char(b[i]+4);}Stats S(w);
 for(int roles=0;roles<256;roles++){
  auto r=[&](int y){return (roles>>y)&1;};bool ok[2]={true,true};for(auto&n:c)n.raw++;
  if(roles==0||roles==255){for(auto&n:c)n.constant++;continue;}
  if(S.bl.size()>1){for(auto&n:c)n.dbl++;continue;}
  bool bad=false;for(int i=0;i<(int)S.sh.size();i++)for(int j=i+1;j<(int)S.sh.size();j++)if(S.sh[i][1]==S.sh[j][1]&&S.sh[i][0]!=S.sh[j][0])bad=true;
  if(bad){for(auto&n:c)n.twosh++;continue;}
  if(!S.bl.empty()){c[1].block++;ok[1]=false;if(r(S.bl[0][0])==r(S.bl[0][1])){c[0].block++;continue;}}
  #define FAIL(field) {for(int k=0;k<2;k++)if(ok[k])c[k].field++;continue;}
  bad=false;for(auto[x,y,i,j]:S.par)if(r(x)==r(y))bad=true;if(bad)FAIL(parallel);
  bad=false;for(auto[x,y,i,j]:S.rev)if(r(x)==r(y)){
   if(M==1||r(x)==0){bad=true;break;}
   auto outer=[&](int q){return q<i||q>j+1;};auto mid=[&](int q){return q>i+1&&q<j;};
   for(int q=0;q<T;q++)if(outer(q)&&r(w[q]-'0')!=r(x))bad=true;
   for(int z=0;z<K;z++)if(r(z)==r(x)&&((outer(S.I[z][0])&&mid(S.I[z][1]))||(outer(S.I[z][1])&&mid(S.I[z][0]))))bad=true;
   if(bad)break;
  }if(bad)FAIL(reversed);
  bad=false;for(auto[x,y,z]:S.tri)if(r(x)==r(z)&&r(x)!=r(y))bad=true;if(bad)FAIL(triple);
  bad=false;if(M==0)for(auto[x,y,i]:S.sh)if(!r(x)&&!r(y))bad=true;if(bad)FAIL(short0);
  int term=0;for(auto[x,y,i]:S.bl)term|=(1<<x)|(1<<y);for(auto[x,y,i]:S.sh)if(r(x)!=r(y))term|=1<<y;
  if(pc(term)>2)FAIL(terminal);
  bad=false;if(M==0)for(int y=0;y<K;y++)if(!r(y)&&(pc(S.chg[y]&(~roles)&255)&1))bad=true;if(bad)FAIL(gauss);
  int AP[2]={240,roles^240};for(int k=0;k<2;k++)if(ok[k]&&((k&&pc(AP[k])!=4)||(pc(term)==2&&pc(term&AP[k])!=1))){c[k].mode++;ok[k]=false;}
  if(!ok[0]&&!ok[1])continue;
  auto P0=plans(w,S,M,0,roles),P1=plans(w,S,M,1,roles);if(P0.empty()||P1.empty())FAIL(planar);
  string masks;int rp=0,sp=0;if(M==1){
   for(int j=0;j<256;j++)if(minodd(P0,j)+minodd(P1,j)<=2){rp++;if(side(w,S,roles,j)){sp++;if(!masks.empty())masks+=",";masks+=to_string(j);}}
   if(!rp)FAIL(radial);if(!sp)FAIL(side);
  }
  for(int k=0;k<2;k++)if(ok[k]){auto&n=c[k];n.survive++;n.terms[pc(term)]++;n.radialm+=sp;cout<<"ROW "<<M<<" "<<k<<" "<<wi<<" "<<w<<" "<<roles<<" "<<term<<" "<<P0.size()<<" "<<P1.size()<<" "<<rp<<" "<<sp<<" "<<masks<<"\n";}
 }
 }
 for(int k=0;k<2;k++){auto&n=c[k];cout<<"TOTAL "<<M<<" "<<k<<" "<<lo<<" "<<hi<<" raw "<<n.raw<<" constant "<<n.constant<<" doubleblock "<<n.dbl<<" twoshort "<<n.twosh<<" block "<<n.block<<" parallel "<<n.parallel<<" reversed "<<n.reversed<<" triple "<<n.triple<<" short "<<n.short0<<" terminal "<<n.terminal<<" gauss "<<n.gauss<<" mode "<<n.mode<<" planar "<<n.planar<<" radial "<<n.radial<<" side "<<n.side<<" survive "<<n.survive<<" terms "<<n.terms[0]<<","<<n.terms[1]<<","<<n.terms[2]<<" radialm "<<n.radialm<<"\n";}
}

