const turn16=()=>prefs.mode==='turn'?tr('ঘোরো','Turn'):tr('পাশে সরো','Strafe')
const hint16=()=>tr('↑↓ / W S সামনে-পেছনে','↑↓ / W S Forward/back')+'　←→ / A D '+turn16()+'　Shift · '+tr('দৌড়','Sprint')+'　Space / C · '+tr('ডজ','Dodge')
function manualControls16(){
 return '<section class="controls16"><label>'+tr("গ্রাফিকস","Graphics")+' <select id="detail17" onchange="prefs.detail17=this.value;storeGame();resize()">'+[["auto","স্বয়ংক্রিয়","Auto"],["fine","উচ্চ","High"],["lite","সাশ্রয়ী","Lite"]].map(([v,b,e])=>'<option value="'+v+'" '+((prefs.detail17||"auto")===v?"selected":"")+">"+tr(b,e)+"</option>").join("")+'</select></label><label>'+tr('চলাচল','Movement')+' <select id="mode16" onchange="prefs.mode=this.value;storeGame();el(\'explain16\').textContent=hint16()"><option value="turn">'+tr('ঘোরো','Turn (Rotate)')+'</option><option value="strafe" '+(prefs.mode==='strafe'?'selected':'')+'>'+tr('পাশে সরো','Strafe')+'</option></select></label><label>'+tr('মাউসের গতি','Mouse sensitivity')+' <input type=range min=".3" max="2.5" step=".1" value="'+prefs.sensitivity+'" oninput="prefs.sensitivity=+this.value;storeGame()"></label><label><input type=checkbox '+(prefs.follow?'checked':'')+' onchange="prefs.follow=this.checked;storeGame()"> '+tr('ক্যামেরা ধীরে ঘুরবে','Smooth camera follow')+'</label><p id="explain16">'+hint16()+'</p><p>'+tr('ক্লিক / F / Enter আঘাত · Q/G ফ্লেয়ার · R লোড · H ওষুধ · 1/2 অস্ত্র · X শক্তি · E বাক্স বা ফটক · J লাফ · Ctrl নিচু · P বিরতি','Click / F / Enter attack · Q/G flare · R reload · H medkit · 1/2 weapon · X special · E case or gate · J jump · Ctrl duck · P pause')+'</p></section>'
}
const prevOptions16=options15,prevPause16=pauseGame
options15=function(){prevOptions16();el('panel').insertAdjacentHTML('beforeend',manualControls16())}
pauseGame=function(){
 if(!active16()&&state!=='paused')return
 const back=state==='paused'
 prevPause16()
 if(!back&&state==='paused')el('panel').insertAdjacentHTML('beforeend',manualControls16())
}
el('pause').onclick=pauseGame
function combatKeys15(){
 const key=([c,b,e,k])=>'<button data-key="'+c+'">'+tr(b,e)+(k?'<span>'+k+'</span>':'')+'</button>'
 let moves=[['up','↑','↑'],['left','↶','↶'],['down','↓','↓'],['right','↷','↷']]
 if(prefs.mode==='strafe')moves=[moves[0],['left','←','←'],moves[2],['right','→','→']]
 const actions=[['speed','দৌড়','Run','Shift'],['dodge','ডজ','Dodge','C'],['use','খোলো','Use','E']]
 if(state==='fight')actions.push(['flare','আলো','Flare','Q'],['kit','ওষুধ','Kit','H'],['skill','শক্তি','Skill','X'],['swap','বদল','Swap','1/2'],['reload','লোড','Load','R'],['fire','আঘাত','Attack','F'])
 else actions.push(['jump','লাফ','Jump','J'],['duck','নিচু','Duck','Ctrl'])
 el('keys').innerHTML='<div class="pad16">'+moves.map(key).join('')+'</div><div class="act16">'+actions.map(key).join('')+'</div>'
 if(!el('hint16'))el('hud').insertAdjacentHTML('beforeend','<div id="hint16"></div>')
 el('hint16').textContent=hint16()+(state==='fight'?tr('　F / Enter আঘাত','　F / Enter attack'):'')
}
