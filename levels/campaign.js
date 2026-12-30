const places15=['পুরান ঢাকা • বুড়িগঙ্গা','ময়মনসিংহ • ইটভাটা','চট্টগ্রাম • জাহাজভাঙা ইয়ার্ড','সিলেট • হাকালুকি হাওর','খুলনা • সুন্দরবন','রাজশাহী • বরেন্দ্র','বরিশাল • লঞ্চের কবরস্থান','রংপুর • বিষাক্ত খেত','নারায়ণগঞ্জ • প্লাস্টিক কারখানা','ঢাকা • সদরঘাট']
const enPlaces15=['Old Dhaka · Buriganga','Mymensingh · Brick kilns','Chattogram · Shipyard','Sylhet · Haor','Khulna · Sundarbans','Rajshahi · Barind','Barishal · Launch grave','Rangpur · Toxic fields','Narayanganj · Plastic dump','Dhaka · Sadarghat']
const enBoss15=['Buri Pishach','Bhata Rakshas','Blackwater Leviathan','Haor Shakchunni','Nil Bagh','Drought Giant','River Gorgon','Mist Wraith','Factory Ogre','Maha Nishi']
const lore15=[
['ঘাটের খাতা','সব লঞ্চ থেমে গেছে। তবু রাত বারোটায় এন–০১ নামের একটা চালান নামিয়েছেন প্রহরী। গন্তব্য ময়মনসিংহ।','Dock ledger','The guard signed for N–01 at midnight. No launch had docked. Destination, Mymensingh.'],
['ভাটার ছাই','ফিল্টারটা খুলে নিতে বললেন প্রকৌশলী। কালো ছাইয়ের বস্তায় লেখা ছিল প্রজেক্ট নিশি।','Kiln ash','The engineer ordered the filter removed. The soot sacks bore the name PROJECT NISHI.'],
['ক্যাপ্টেনের রেকর্ড','জাহাজের খোল থেকে তেল ছড়িয়েছে। ইলিশের আঁশে সেই একই ছাই। একটা মাছ লোহার শিকল ছিঁড়ে ফেলল।','Captain’s recording','Oil leaked from the hull. Kiln dust coated the hilsa scales. One fish broke an iron chain.'],
['হাওরের বেতার','জাল তুলতেই রেডিওতে মায়ের ডাক। মা মারা গেছেন সাত বছর আগে। পানির নমুনাটা নিয়ে দক্ষিণে যাচ্ছি।','Marsh radio','When the net surfaced I heard Mother on the radio. She died seven years ago. Taking the sample south.'],
['বনরক্ষীর চিঠি','পশুর নদের নীল রং বাঘের গায়ে লেগেছে। রঙের ড্রামে বরেন্দ্রের পাম্পের সিল।','Forest letter','The tiger wears the blue of the Pashur. The dye drum bears a Barind pump station seal.'],
['পাম্পঘরের হিসাব','খেতে পানি যায়নি। রাতভর পাম্প থেকে কালো জল গেছে বরিশালের পুরোনো লঞ্চে।','Pump record','The fields received nothing. The pumps sent dark water to a retired launch in Barishal.'],
['মাঝির জবানবন্দি','বোতলে ভরা বিষ নামাতে বলেছিল। রাজি হইনি। পরদিন দেখি সবগুলো লঞ্চের তলা ফুটো।','Boatman’s testimony','They wanted me to unload bottles of poison. I refused. By morning every hull had been pierced.'],
['মাঠের নমুনা','কীটনাশকের কুয়াশা ছিন্ন প্যাকেটের গায়ে জমছে। প্যাকেটের কারখানা শীতলক্ষ্যার ধারে।','Field sample','Pesticide mist clings to torn sachets from a factory on the Shitalakshya.'],
['রাতের শিফট','ছাই, বিষাক্ত পানি আর প্লাস্টিক মিশিয়ে তিন নম্বর পাইপ খুলেছে ওরা। সদরঘাটে আজ শেষ পরীক্ষা।','Night shift','They mixed soot, toxic water and plastic. Pipe three is open. Final trial at Sadarghat tonight.'],
['শেষ নির্দেশ','প্রজেক্ট নিশির নথি মুছে ফেলতে বলেছে। আমি সব কপি আট বিভাগে পাঠিয়ে দিলাম। এবার ওরা জানবে।','Final order','They ordered the archive erased. I sent copies to all eight divisions. Now everyone will know.']]
chapters.forEach((c,i)=>c[0]=places15[i])
Object.assign(chapters[0],{2:1,4:[1,2,3,7],5:'#2b3238'})
chapters[6][3]='পাম্পের স্রোতে ভেসে এল ছেঁড়া জাল। বরিশালের পরিত্যক্ত লঞ্চের ফাঁকে শত শত চোখ। পথ খালি করো।'
chapters[4][1]='নীল বাঘ'
chapters[2][3]='ভাটার ছাইয়ের বস্তা ধরে পৌঁছেছ ভাঙা জাহাজে। শিকল ছিঁড়ে উঠে আসছে প্রকাণ্ড এক ইলিশ।'
chapters[7][3]='খেতের ওপর জমে আছে কীটনাশকের কুয়াশা। ফ্লেয়ার জ্বালিয়ে ছায়াটাকে খুঁজে বের করো।'
const previous15=home
home=function(){
 previous15();renderer.domElement.style.rotate=''
 el('panel').insertAdjacentHTML('beforeend',menuButton('archive15()','নথি','Archive')+' '+prefs.logs.length+'/10 '+(prefs.checkpoint?menuButton('continue15()',tr('চেকপয়েন্ট','Checkpoint')+' '+bn(prefs.checkpoint.level+1),'Checkpoint '+(prefs.checkpoint.level+1)):''))
}
function archive15(){
 panel('archive','<small>PROJECT NISHI　 /　 '+prefs.logs.length+' • 10</small><h2>'+tr('গোপন নথি','Field archive')+'</h2>'+lore15.map((l,i)=>'<details><summary>'+bn(i+1)+'　'+(prefs.logs.includes(i)?tr(l[0],l[2]):tr(places15[i],enPlaces15[i]))+'</summary><p>'+(prefs.logs.includes(i)?tr(l[1],l[3]):tr('লড়াইয়ের সময় বাক্স ভাঙো।','Break a supply case in combat.'))+'</p></details>').join('')+menuButton('home()','মেনু','Menu'),bosses[9])
}
let checkpoint15=null
function continue15(){
 const c=prefs.checkpoint
 hero=c.hero;level=c.level;checkpoint15=c;fight()
}
function savePoint15(){
 prefs.checkpoint={level,hero,sector,clock};storeGame();kit15.crate=2
}
function loadPoint15(){
 if(checkpoint15){
 sector=checkpoint15.sector;clock=checkpoint15.clock;wave=sector*3;kills=wave*pack;advanced12=sector*6;checkpoint15=null;place12()
 }
 savePoint15()
}
function clear15(score){
 const id=hero+'-'+level,old=prefs.record[id]
 prefs.record[id]={score:Math.max(old?.score||0,score),seconds:Math.min(old?.seconds||Infinity,Math.ceil(clock))}
 prefs.checkpoint=null;storeGame()
}
function loot15(x,y){
 if(!kit15.crate||x==null||Math.abs(x-.114*W)>44||Math.abs(y-602)>40)return false
 kit15.crate-=hero===3?2:1;tone(140,45,.18)
 if(kit15.crate<=0){
 kit15.crate=0;ammo=gun[1];reloading=0;kit15.kits++
 if(!prefs.logs.includes(level)){prefs.logs.push(level);storeGame()}
 say15('PROJECT NISHI · '+tr(lore15[level][0],lore15[level][2])+' ✓',3)
 }
 return true
}
function drawCrate15(){
 if(!kit15.crate||travel12)return
 ctx.save();ctx.translate(.114*W,602);ctx.fillStyle='#1e2220';ctx.fillRect(-37,-26,74,52)
 ctx.strokeStyle='#dab486';ctx.lineWidth=3;ctx.strokeRect(-36,-24,72,48)
 ctx.fillStyle='#e85d1a';ctx.fillRect(-36,-19,72,4)
 ctx.fillStyle='#fff0cf';ctx.textAlign='center';ctx.font='bold 18px monospace';ctx.fillText('N + '+kit15.crate,0,10);ctx.restore()
}
