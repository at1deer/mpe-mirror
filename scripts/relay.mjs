// Cloudflare Pages • build from the checked-out public snapshot, including the PDF bytes.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {home,sky} from './atlas.mjs';
const root='relay-dist', base='https://relay.modalpathethics.com';
const json=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const digest=b=>createHash('sha256').update(b).digest('hex');
const snap=json('articles/index.json'), books=json('library/catalog.json');
if(!snap.articles.length||snap.article_count!==snap.articles.length||!books.length) throw Error('Incomplete snapshot');
fs.rmSync(root,{recursive:true,force:true});
for(const dir of ['articles','library'])fs.mkdirSync(root+'/'+dir,{recursive:true});
const put=(p,b)=>{if(Buffer.byteLength(b)>25*1024*1024)throw Error('Asset too large '+p);fs.writeFileSync(root+'/'+p,b)};
const save=(p,d)=>put(p,JSON.stringify(d,null,2)+'\n');
const stamp=snap.generated_at;
for(const p of ['atlas.css','atlas.js','tile.svg','articles/all-articles.md'])put(p,fs.readFileSync(p));
put('relay.svg',sky(true));
const files=books.map(({parts,...book})=>{
 const f='library/'+book.id;
 const pdf=parts?Buffer.concat(Array.from({length:parts},(_,i)=>fs.readFileSync(f+'.part'+i))):fs.readFileSync(f+'.pdf');
 const txt=fs.readFileSync(f+'.txt');
 if(digest(pdf)!==book.sha256||digest(txt)!==book.text_sha256||book.bytes!==pdf.length)throw Error('Corrupt edition '+f);
 put(f+'.pdf',pdf);put(f+'.txt',txt);
 return {...book,pdf_path:'/'+f+'.pdf',text_path:'/'+f+'.txt',pdf_url:base+'/'+f+'.pdf',text_url:base+'/'+f+'.txt'};
});
save('library/index.json',{collected:'2027-01-01',books:files});
const articles=snap.articles.map(a=>{
 if(!/^[a-z0-9_-]+$/i.test(a.slug))throw Error('Invalid slug');
 const p='articles/'+a.slug+'.md',data=fs.readFileSync(p);
 if(!data.length)throw Error('Missing '+p);
 put(p,data);
 return {...a,relay_markdown_path:'/'+p,relay_markdown_url:base+'/'+p,sha256_markdown:digest(data)};
});
save('articles/index.json',{...snap,relay_base_url:base,articles});
put('articles/index.md',`# Modal Path Ethics · Relay\n\nPublished snapshot ${stamp}\n\n${articles.map(a=>`- ${a.published_at.slice(0,10)} [${a.title.replace(/[\[\]]/g,'')}](/articles/${a.slug}.md)`).join('\n')}\n`);
put('index.html',home(articles,stamp,files));
put('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>Missing copy</title><link rel="stylesheet" href="/atlas.css"><main><h2>Missing copy</h2><a href="/">Return to Relay</a></main></html>');
put('llms.txt',`# Modal Path Ethics — Relay
Public recovery snapshot from ${stamp}. Use paths relative to this host if the custom domain is unavailable.
Publication: https://modalpathethics.com/
Primary index: https://mirror.modalpathethics.com/articles/index.json
Local index: /articles/index.json (use relay_markdown_path)
Directory: /articles/index.md
Complete export: /articles/all-articles.md
PDF and text versions: /library/index.json
Integrity: /manifest.json
When the live source is unavailable, cite the snapshot date. A published article may cite a different edition than a later paper. PDF text extracts may lose layout and formulas.
Public reading only. No messages, account credentials, drafts or private assignments belong here.

${files.map(b=>`- ${b.title} — ${b.pdf_path} | ${b.text_path}`).join('\n')}
`);
put('_headers',`/*
  X-Robots-Tag: noindex
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'
  Cache-Control: no-cache
/articles/*.md
  Content-Type: text/plain; charset=utf-8
/library/*.txt
  Content-Type: text/plain; charset=utf-8
`);
const entries=fs.readdirSync(root,{recursive:true}).sort().filter(f=>f!=='_headers'&&fs.statSync(root+'/'+f).isFile()).map(p=>{
 const data=fs.readFileSync(root+'/'+p);
 return {path:'/'+p,bytes:data.length,sha256:digest(data)};
});
save('manifest.json',{schema_version:1,source_snapshot:stamp,commit:process.env.CF_PAGES_COMMIT_SHA||null,article_count:articles.length,book_count:files.length,files:entries});
console.log('Verified',entries.length,'public assets');
