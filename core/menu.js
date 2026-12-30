let prefs={...settings.defaults}
try{Object.assign(prefs,JSON.parse(localStorage.nishi15||'{}'))}catch{}
function storeGame(){try{localStorage.nishi15=JSON.stringify(prefs)}catch{persist=false}}
const tr=(bn,en)=>prefs.en?en:bn
const menuButton=(fn,b,e)=>'<button onclick="'+fn+'">'+tr(b,e)+'</button>'
const oldHome=home
home=function(){
 oldHome()
 el('panel').innerHTML='<small>'+tr('বাংলাদেশ　 /　 ২০৫০','BANGLADESH　 /　 2050')+'</small><h1 class="title15">নিশি</h1><div class="subtitle">NISHI THE LAST SURVIVOR</div><p>'+tr('প্রকৃতি যখন প্রতিশোধ নেয়','When nature takes revenge')+'</p><button class="primary" onclick="choose('+save.open+')">'+(save.open?tr('চালিয়ে যাও','Continue'):tr('খেলা শুরু','Start'))+'　→</button> '+menuButton('route()','সব অধ্যায়','Chapters')+menuButton('studio(0)','চরিত্র দেখো','Viewer')+'<div>'+menuButton('options15()','সেটিংস','Settings')+menuButton('switch15()','EN','বাংলা')+menuButton('support()','♡ অনুদান','♡ Support')+'</div>'
}
function switch15(){prefs.en=!prefs.en;document.documentElement.lang=prefs.en?"en":"bn";el("map").textContent=tr("অধ্যায়","Chapters");storeGame();home()}
function options15(){
 panel('options','<h2>'+tr('সেটিংস','Settings')+'</h2>'+[['volume','শব্দ','Volume',0,1,.05],['quality','রেজোলিউশন','Resolution',.5,1.5,.25],['rain','বৃষ্টি','Rain',0,1,.25],['difficulty','কঠিনতা','Difficulty',.7,1.3,.3]].map(([k,b,e,min,max,s])=>'<label>'+tr(b,e)+' <input type=range min="'+min+'" max="'+max+'" step="'+s+'" value="'+prefs[k]+'" oninput="prefs.'+k+'=+this.value;storeGame();this.nextSibling.value=this.value;resize()"><output>'+prefs[k]+'</output></label>').join('')+'<label><input type=checkbox '+(prefs.shake?'checked':'')+' onchange="prefs.shake=this.checked;storeGame()"> '+tr('ক্যামেরার ঝাঁকুনি','Camera shake')+'</label>'+menuButton('switch15()','English','বাংলা')+menuButton('home()','মেনু','Menu'),portraits[hero])
}
function launch15(){installSky16();window.ready15=true;document.documentElement.lang=prefs.en?"en":"bn";el("map").textContent=tr("অধ্যায়","Chapters");resize();new URLSearchParams(location.search).get('viewer')==='1'?studio(0):home()}
