const english15=['Abir','Nila','Kabir Bhai','Ador','Aduri','Custom woman','Custom man','Rickshaw puller','Night guard','Deckhand','Farmer','Smoke wraith','Poly Nishi','Sludge brute','Office worker M','Office worker F','Gen Z','Young man','Young woman','Politician',...enBoss15]
const pairs15=[
 ...[...names,...enemyNames,...chapters.map(c=>c[1])].map((n,i)=>[n,english15[i]]),
 ...chapters.flatMap((c,i)=>[[c[0],enPlaces15[i]],[c[3],lore15[i][3]]]),
 ...guns.slice(1).map((g,i)=>[g[0],['Pistol','Shotgun','AK-47','Tank','Axe','Crowbar'][i]]),
 ...Object.entries({
 'চার ধাপ। প্রতি ধাপে তিন দল। সব পেরোলেই বস। শত্রুতে ট্যাপ করো বা Space চাপো। R দিয়ে রিলোড।':'Four stages, three waves each, then the boss. Tap or press Space. R reloads.',
 '← → পথ বদলাও　 ↑ লাফ　 ↓ নিচু হও':'← → Step　 ↑ Jump　 ↓ Duck','দৌড় শুরু হবে নিজে থেকেই। তিনবার ধাক্কা খেলে শেষ।':'Run automatically. Three collisions end the chase.',
 'দৌড় শুরু':'Run','লড়াই শুরু':'Fight','এগিয়ে যাও':'Proceed','সব অধ্যায়':'All chapters','অধ্যায় বেছে নাও':'Select chapter','অধ্যায়':'Chapter','যেকোনো অধ্যায় খেলতে পারো। ✓ মানে জিতেছ।':'All chapters open. ✓ Cleared.',
 'মেনু':'Menu','বিরতি':'Paused','চালিয়ে যাও':'Continue','রাত এখনো বাকি':'The night continues','আবার খেলো':'Retry','শত্রু ঠেকিয়েছ':'Stopped ','টি। Space দিয়ে কাছের শত্রুকে আগে মারো।':' enemies. Space targets the nearest threat.',
 'সেলফি বদলাও':'Change selfie','সেলফি দিয়ে মুখ বসাও':'Use selfie','ছবি মুছো':'Remove','নিজের মুখ বসাও':'Use your face','মুখ বসাও':'Apply','ছবির মাপ':'Scale','সামনে তাকানো ছবি বেছে নাও। ছবি টেনে চোখ দুটো দাগের সঙ্গে মেলাও।':'Choose a portrait and align your eyes with the guides.','ছবি এই ব্রাউজারেই থাকবে। সার্ভারে পাঠানো হবে না।':'Your photo stays in this browser.','শুধু কাটা অংশটুকু এই ব্রাউজারে সেভ হবে।':'Only the crop is saved locally.','ফিরে যাও':'Back','৩ডিতে দেখো':'View 3D','দলের সদস্য':'Survivor','সাধারণ শত্রু':'Enemy','চরিত্রের শিট':'Character sheet','কাস্টম চরিত্র ও সেলফি':'Customize and add selfie','কাছ থেকে':'Close-up','পুরো শরীর':'Full body','হাঁটা':'Walk','আক্রমণ':'Attack','উল্লাস':'Celebrate','চরিত্র':'Character','৩ডি মডেল':'3D model','আগের':'Previous',
 'পরের অধ্যায়':'Next chapter','পরের গন্তব্য':'Next destination','পরের':'Next','ভোর হয়েছে!':'Dawn breaks!','বেঁচে ফিরেছ!':'You survived!','স্কোর':'Score','সেরা':'Best','অনুদান':'Support',
 'গেমের পাশে থাকুন':'Support Nishi','নিশি বিনা মূল্যে খেলা যায়। ভালো লাগলে গেমের উন্নয়নে ইচ্ছেমতো অনুদান দিতে পারেন।':'Nishi is free. You can support its development.','বিকাশ':'bKash','নগদ':'Nagad','নম্বর কপি করুন':'Copy number','কপি হয়েছে':'Copied','নিজের বিকাশ বা নগদ অ্যাপে নম্বর ও প্রাপকের নাম মিলিয়ে নিন। গেম থেকে সরাসরি টাকা কাটা হয় না।':'Verify the number and recipient in your own payment app. This game cannot charge you.','ফিরে যান':'Back',
 'বাংলাদেশ':'Bangladesh','বিভাগ':'divisions','পুরান ঢাকা':'Old Dhaka','বস পরাজিত':'Boss defeated','বস':'Boss','সামনে এগোচ্ছি':'Advancing','ধাপ':'Stage','দল':'Wave','আসছে!':' approaches!','রিলোড হচ্ছে…':'Reloading…','ফটক বন্ধ করো':'Seal the gate','ঘাটের দিকে দৌড়াও':'Run to the pier','বাঁয়ে যাও':'Move left','ডানে যাও':'Move right','পাশে সরছ…':'Moving…','পথ খালি':'Clear','বাঁয়ে':'Left','ডানে':'Right','কদম':'steps','লাফ দাও':'Jump','নিচু হও':'Duck','নিচু':'Duck','লাফ':'Jump','প্রস্তুত':'Ready','এখন!':'Now!','আরও':'More','বার চাপো':'presses','সে.':'s','মি.':'m','ধরে ফেলেছে':' caught you','মিটার':'metres','কমলা বাধা এড়িয়ে সবুজ পথ ধরে এগোও।':'Avoid orange barriers and take the green path.',
 'ফটকের ওপারে ট্রেনের হুইসেল। বেতারে কেউ বলল, “শেষ ট্রেনটা ধরুন।”':'A whistle sounds. Catch the last train.',
 'প্রথম আলোয় বেতার বেজে উঠল। আট বিভাগ থেকেই মানুষ সাড়া দিচ্ছে। মহানিশি থেমেছে। এখন নদী পরিষ্কার রাখার পালা আমাদের।':'At dawn, all eight divisions answer the radio. Maha Nishi is gone. Keeping the rivers clean is up to us.'
 })].sort((a,b)=>b[0].length-a[0].length)
function convert15(node){
 if(!prefs.en||node.parentElement?.closest('script,style,h1'))return
 if(node.nodeType===3){
 let t=node.data
 if(!/[ঀ-৿]/.test(t))return
 for(const [a,b] of pairs15)if(t.includes(a))t=t.replaceAll(a,b)
 t=t.replace(/[০-৯]/g,d=>d.charCodeAt(0)-2534)
 if(t!==node.data)node.data=t
 }else for(const c of node.childNodes)convert15(c)
}
new MutationObserver(rows=>{if(prefs.en)for(const row of rows)for(const n of row.addedNodes)convert15(n)}).observe(document.body,{childList:true,subtree:true})
const routeBase15=route
route=function(){
 routeBase15()
 Array.from(el('routes').children).forEach((b,j)=>{
 b.onpointerenter=b.onfocus=()=>{el('art').style.backgroundImage='url('+bosses[j]+')'}
 const r=prefs.record[hero+'-'+j]
 b.insertAdjacentHTML('beforeend','<br><small>'+tr(chapters[j][1],enBoss15[j])+(prefs.logs.includes(j)?' · ✓ N':'')+(r?' · '+r.seconds+'s':'')+'</small>')
 })
}
function credits15(){panel('credits','<small>NISHI THE LAST SURVIVOR</small><h2>'+tr('নির্মাণ','Credits')+'</h2><p>Md. Al-Amin Tusher<br>Three.js · MIT<br>PROJECT NISHI · '+tr('কাল্পনিক কাহিনি','Fiction')+'</p>'+menuButton('archive15()','নথি','Archive')+menuButton('home()','মেনু','Menu'),portraits[hero])}
const clearedBase15=cleared
cleared=function(score){
 clearedBase15(score)
 el('panel').insertAdjacentHTML('beforeend','<p>'+tr('সময়','Time')+' '+Math.ceil(clock)+'s · '+tr('সেরা','Best')+' '+prefs.record[hero+'-'+level].seconds+'s</p>'+menuButton('credits15()','নির্মাণ','Credits'))
}
