from playwright.sync_api import sync_playwright
from pathlib import Path
import re, json
D=Path(__file__).resolve().parents[1]
OUT=D/'test-screenshots'
OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/photos/manifest.json',lambda route:route.fulfill(status=200,content_type='application/json',body='{}',headers={'Access-Control-Allow-Origin':'*'}))
 page.set_content('''<style>body{margin:0}iframe{width:390px;height:844px;border:0;display:none}</style><script>window.buses=[];window.TestBus=class{constructor(){buses.push(this)}postMessage(data){for(const b of buses)if(b!==this)setTimeout(()=>b.onmessage?.({data}),0)}close(){buses=buses.filter(x=>x!==this)}}</script><div id="frames"></div>''')
 html=(D/'index.html').read_text()
 html=re.sub(r'<script defer src="[^\"]+"></script>','',html)
 html=html.replace('<link rel="stylesheet" href="style.css?v=2.1">','<style>'+(D/'style.css').read_text()+'</style>')
 html=html.replace('</body>','<script>'+(D/'tests/mock-peer.js').read_text()+'</script>'+''.join('<script>'+(D/f).read_text()+'</script>' for f in ['data.js','engine.js','portraits.js','app.js'])+'</body>')
 frames=[]
 def new(name):
  idx=len(frames);page.evaluate('''({idx,html})=>{const e=document.createElement('iframe');e.id='f'+idx;e.srcdoc=html;document.getElementById('frames').append(e)}''',{'idx':idx,'html':html});f=page.frame_locator('#f'+str(idx));page.evaluate('i=>{for(const e of document.querySelectorAll("iframe"))e.style.display=e.id==="f"+i?"block":"none"}',idx);f.locator('#name').fill(name);frames.append(f);return f
 def show(f):
  i=frames.index(f);page.evaluate('i=>{for(const e of document.querySelectorAll("iframe"))e.style.display=e.id==="f"+i?"block":"none"}',i)
 def click(f,selector):show(f);f.locator(selector).click()
 def shot(f,path):
  show(f);page.evaluate('i=>{let e=document.querySelector("#f"+i);e.style.height=e.contentDocument.documentElement.scrollHeight+"px"}',frames.index(f));page.locator('#f'+str(frames.index(f))).screenshot(path=path)
 h=new('Gokul');click(h,'[data-action=create]');h.locator('.room-code').wait_for();code=h.locator('.room-code').inner_text();assert re.fullmatch(r'\d{6}',code)
 for name in ['Guna','Sathish','Vikram','Karthik']:
  f=new(name);click(f,'[data-action=joinScreen]');f.locator('#roomInput').fill(code);click(f,'[data-action=join]');f.locator('.room-code').wait_for()
 show(h);assert '5 / 16 ONLINE' in h.locator('#app').inner_text();shot(h,str(OUT/'lobby.png'));click(h,'[data-action=start]')
 for f in frames:
  show(f);f.get_by_text('Review your bracket',exact=True).wait_for();assert f.locator('.bracket-node').count()==7
 shot(h,str(OUT/'preview.png'))
 for f in frames[:-1]:click(f,'[data-action=tournamentReady]')
 show(h);h.get_by_text('4 / 5 ready',exact=True).wait_for();assert not h.locator('.digits').count()
 click(frames[-1],'[data-action=tournamentReady]')
 match_count=0
 for _ in range(4):
  if match_count:
   for f in frames:
    show(f);f.get_by_text('players ready.',exact=False).first.wait_for(timeout=7000)
   competitors=[f for f in frames if f.locator('[data-action=ready]').count()]
   for f in competitors:click(f,'[data-action=ready]')
  else:
   for f in frames:
    show(f);f.locator('.clockrow').wait_for(timeout=7000)
   competitors=[f for f in frames if f.locator('[data-action=guess]').count()]
  spectators=[f for f in frames if f not in competitors]
  assert len(competitors)==2 and len(spectators)==3
  for f in competitors:show(f);f.locator('[data-action=guess]').wait_for()
  active=next(f for f in competitors if f.locator('[data-action=pass]').is_enabled());other=next(f for f in competitors if f!=active)
  if match_count==0:
   shot(active,str(OUT/'match.png'));shot(spectators[0],str(OUT/'spectator.png'));click(active,'[data-action=pass]');show(other);other.locator('[data-action=pass]:not([disabled])').wait_for();active,other=other,active
  answer=other.locator('.secret-name').inner_text();show(active);active.locator('#search').fill(answer);active.locator('.option').filter(has_text=answer).first.click();active.locator('[data-action=guess]').click()
  for f in frames:show(f);f.get_by_text('Match winner',exact=True).wait_for()
  match_count+=1
  click(h,'[data-action=advance]')
 for f in frames:show(f);f.get_by_text('Crowned champion',exact=True).wait_for()
 shot(h,str(OUT/'champion.png'));assert match_count==4
 for i in range(len(frames)):
  show(frames[i]);assert page.evaluate('i=>{let w=document.querySelector("#f"+i).contentWindow;return w.document.documentElement.scrollWidth <= w.innerWidth+1}',i)
 assert not errors,errors
 print(json.dumps({'test':'5-player UI integration with mock network','matches':match_count,'champion':h.locator('.champ').inner_text(),'errors':errors,'passed':True}))
 b.close()
