// Confere as imagens de src/assets/personagens e registra onde está cada pose.
// Cada imagem: fundo transparente, 1 linha com 5 poses (sentado + 4 passos).
import {readFile,writeFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
const root=new URL('../src/',import.meta.url);
const team=JSON.parse(await readFile(new URL('equipe.json',root),'utf8'));
function alphaOf(b){
 if(b.toString('hex',0,8)!=='89504e470d0a1a0a')throw new Error('não é um arquivo PNG de verdade. Baixe de novo como PNG.');
 const width=b.readUInt32BE(16),height=b.readUInt32BE(20);
 if(b[25]!==6)throw new Error('não tem fundo transparente. Peça ao ChatGPT: "refaça com fundo transparente de verdade".');
 if(b[24]!==8||b[28]!==0)throw new Error('está em um formato de PNG que este script não lê. Abra e exporte como PNG comum.');
 const parts=[];for(let p=8;p<b.length;){const n=b.readUInt32BE(p);if(b.toString('ascii',p+4,p+8)==='IDAT')parts.push(b.subarray(p+8,p+8+n));p+=n+12;}
 const raw=inflateSync(Buffer.concat(parts)),stride=width*4,mask=new Uint8Array(width*height);let prev=Buffer.alloc(stride),o=0;
 for(let y=0;y<height;y++){
  const f=raw[o++],row=Buffer.from(raw.subarray(o,o+stride));o+=stride;
  for(let x=0;x<stride;x++){
   const a=x>=4?row[x-4]:0,u=prev[x],c=x>=4?prev[x-4]:0,p=a+u-c,da=Math.abs(p-a),du=Math.abs(p-u),dc=Math.abs(p-c);
   row[x]=(row[x]+(f===0?0:f===1?a:f===2?u:f===3?(a+u)>>1:da<=du&&da<=dc?a:du<=dc?u:c))&255;
  }
  for(let x=0;x<width;x++)if(row[x*4+3]>=128)mask[y*width+x]=1;
  prev=row;
 }
 return {width,height,mask};
}
function frames({width,height,mask}){
 const columns=new Uint32Array(width);let solid=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(mask[y*width+x]){columns[x]++;solid++;}
 if(solid>width*height*.85)throw new Error('não tem fundo transparente: quase tudo está pintado.');
 // Corta no ponto mais vazio perto de cada quinto da largura.
 const step=width/5,cuts=[0];
 for(let i=1;i<5;i++){let best=Math.round(i*step),score=Infinity;for(let x=Math.ceil((i-.3)*step);x<=(i+.3)*step;x++){const s=columns[x]*1000+Math.abs(x-i*step);if(s<score){score=s;best=x;}}if(columns[best]>height*.02)throw new Error('tem poses encostadas. Peça mais espaço vazio entre as 5 poses.');cuts.push(best);}
 cuts.push(width);
 return cuts.slice(0,5).map((from,i)=>{
  let x0=width,x1=-1,y0=height,y1=-1;
  for(let y=0;y<height;y++)for(let x=from;x<cuts[i+1];x++)if(mask[y*width+x]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
  if(x1-x0<10||y1-y0<10)throw new Error(`não tem a pose ${i+1}. A imagem precisa de 5 poses em uma linha.`);
  return {x:x0,y:y0,width:x1-x0+1,height:y1-y0+1};
 });
}
const output={},problems=[];
for(const {imagem,nome} of team){
 const file=`assets/personagens/${imagem}.png`;
 try{const png=alphaOf(await readFile(new URL(file,root)));output[imagem]={width:png.width,height:png.height,frames:frames(png)};console.log(`✓ ${nome} (${imagem}.png)`);}
 catch(e){problems.push(`✗ ${nome}: src/${file} ${e.code==='ENOENT'?'não foi encontrada.':e.message}`);}
}
if(problems.length){console.error('\n'+problems.join('\n')+'\n\nNada foi alterado. Corrija e rode de novo.');process.exit(1);}
await writeFile(new URL('sprites.json',root),JSON.stringify(output,null,1)+'\n');
console.log('\nTudo certo. Agora rode: npm run build');
