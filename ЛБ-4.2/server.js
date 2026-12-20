const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const archive = read('fragments/pagination.html');
const messages = [...archive.matchAll(/<article>.*?<\/article>/g)].map(m=>m[0]);
messages.push('<article><b>Виктор</b><p>Сегодня проверяем чат на htmx.</p></article>');
const escapeHtml = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
http.createServer(async(req,res)=>{
  const {pathname,searchParams}=new URL(req.url,'http://localhost');
  const reply=(html,type='text/html',status=200)=>{
    res.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'});
    res.end(html);
  };
  if(pathname==='/'||pathname==='/index.html')return reply(read('index.html'));
  if(pathname==='/styles.css')return reply(read('styles.css'),'text/css');
  if(['/htmx.min.js','/chat.js'].includes(pathname))return reply(read(pathname.slice(1)),'text/javascript');
  if(pathname==='/history')return setTimeout(()=>reply(archive),350);
  if(pathname==='/send' && req.method==='POST'){
    let data='';
    req.setEncoding('utf8');
    for await(const part of req){
      data+=part;
      if(data.length>8000)return reply('Слишком длинная строка','text/plain',413);
    }
    const text=new URLSearchParams(data).get('text')?.trim();
    if(!text||text.length>500)return reply('Ошибка ввода','text/plain',400);
    const html=read('fragments/new-message.html').replace('{{text}}',()=>escapeHtml(text));
    messages.push(html);
    return setTimeout(()=>reply(html),350);
  }
  if(pathname==='/search'){
    const query=escapeHtml(searchParams.get('query')?.trim()||'').toLowerCase();
    if(!query)return reply('');
    const results=messages.filter(m=>m.replace(/<[^>]+>/g,' ').toLowerCase().includes(query));
    return reply(read('fragments/search-results.html').replace('{{results}}',()=>results.join('')||'Ничего не найдено'));
  }
  reply('Нет страницы','text/plain',404);
}).listen(4217,'127.0.0.1',()=>console.log('http://127.0.0.1:4217'));
