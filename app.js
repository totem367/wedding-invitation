const address='河南省驻马店市正阳建国大酒店';
const eventDay=new Date('2027-01-02T00:00:00+08:00');
const days=Math.ceil((eventDay-Date.now())/86400000);
if (days>0) {document.querySelector('#countdown').hidden=false;document.querySelector('#days').textContent=days}
const notice=document.querySelector('#notice');
document.querySelector('#copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(address);notice.textContent='婚礼地址已复制。'}
 catch(e){const temp=document.createElement('textarea');temp.value=address;temp.style.position='fixed';temp.style.opacity='0';document.body.append(temp);temp.select();const ok=document.execCommand('copy');temp.remove();notice.textContent=ok?'婚礼地址已复制。':'请长按地址文字进行复制。'}
});
document.querySelector('#calendar').addEventListener('click',()=>{
const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//CN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:cui-xing-20270102@wedding','DTSTAMP:20261215T000000Z','DTSTART;VALUE=DATE:20270102','DTEND;VALUE=DATE:20270103','SUMMARY:崔同学 & 邢同学婚礼','LOCATION:'+address,'DESCRIPTION:具体婚宴时间请以新人通知为准。','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';const a=document.createElement('a');let url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.href=url;a.download='崔同学与邢同学婚礼.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);notice.textContent='日历文件已生成，请打开后添加。';
});
const dlg=document.querySelector('#lightbox');const large=document.querySelector('#large-photo');
document.querySelectorAll('.image-button').forEach(b=>b.addEventListener('click',()=>{large.src=b.dataset.src;large.alt=b.querySelector('img').alt;dlg.showModal()}));
document.querySelector('#close-photo').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
