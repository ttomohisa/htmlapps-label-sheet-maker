const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../src/index.template.html'),'utf8');
test('About this app ends Help with the full repository license', () => {
  const help = html.match(/<dialog id="helpDialog"[^>]*>([\s\S]*?)<\/dialog>/)[1];
  const about = help.slice(help.indexOf('<details data-bk-about class="build-details">'));
  assert.match(about, /data-i18n="buildInfo">アプリ情報</);
  assert.match(about, /<\/pre>\s*<\/details>[\s\S]*?data-bk-copy[\s\S]*?<\/details>\s*<!-- APP:HELP:END -->\s*<\/div>\s*$/);
  const license = fs.readFileSync(path.join(__dirname, '../LICENSE'), 'utf8').replace(/\r\n/g, '\n').trim();
  assert.equal(about.match(/id="appLicenseText">([\s\S]*?)<\/pre>/)[1].replace(/\r\n/g, '\n'), license);
  for (const id of ['buildVersion', 'builtAt', 'appLicenseText']) {
    assert.equal(html.split('id="' + id + '"').length - 1, 1);
    assert.ok(about.includes('id="' + id + '"'));
  }
});
test('only the informational footer is hidden at the existing phone breakpoint',()=>{
 const css=html.match(/<style>([\s\S]*?)<\/style>/)[1];
 const start=css.search(/@media\s*\(max-width:\s*600px\)\s*\{/);assert.ok(start>=0);
 const open=css.indexOf('{',start);let depth=1,end=open+1;for(;end<css.length&&depth;end++){if(css[end]==='{')depth++;if(css[end]==='}')depth--;}
 assert.match(css.slice(open+1,end-1),/(?:^|})\s*footer\s*\{\s*display:\s*none\s*;?\s*\}/);
});
test('keyboard disclosure clicks do not close Help; genuine backdrop clicks still do',()=>{
 const handler=html.match(/helpDialog\.addEventListener\('click',\s*event\s*=>\s*\{(.*?)\}\);/)[1];
 const dialog={closed:0,getBoundingClientRect(){return{left:20,right:300,top:20,bottom:400}},close(){this.closed++}};
 const run=new Function('helpDialog','event','closeHelp',handler);
 run(dialog,{target:{},clientX:0,clientY:0},()=>dialog.close());assert.equal(dialog.closed,0);
 run(dialog,{target:dialog,clientX:0,clientY:0},()=>dialog.close());assert.equal(dialog.closed,1);
});
