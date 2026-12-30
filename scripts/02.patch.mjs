export default p=>{
p('fx.clearRect(0,0,w,h);','fx.clearRect(0,0,w,h);atmosphere15(t,w,h);')
p('const sheltered=combat','const sheltered=!prefs.rain||state==="studio"&&!viewerRain||combat')
p('Math.min(w*.23,255)','Math.min(w*.23,255)*prefs.rain')
p('shake*Math.sin(meters*17)','(prefs.shake?shake:0)*Math.sin(meters*17)')
p('const dt=Math.min(.08,(t-(prev??t))/1000);prev=t;','let dt=Math.min(.08,(t-(prev??t))/1000);prev=t;if(freeze15>0&&state==="fight"){freeze15-=dt;dt*=.13}')
p('impact9(u,u===hit);','freeze15=u.big?.034:.019;impact9(u,u===hit);')
}
