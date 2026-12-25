'use strict';
document.title=[author.name,author.alias].filter(Boolean).join(' · ');
const heading=$('#fullName'),fullName=author.name||author.alias;
const space=fullName.lastIndexOf(' ');
heading.replaceChildren();
if(space>0){
 const surname=document.createElement('em');surname.textContent=fullName.substring(space+1);
 heading.append(fullName.substring(0,space+1),surname)
}else heading.textContent=fullName;
const period=document.createElement('span');period.textContent='.';heading.append(period);
for(const line of author.bio.split('\n').filter(Boolean)){
 const p=document.createElement('p');p.textContent=line;$('#bio').append(p)
}
const links=$('.author-links');
if(author.email){
 const mail=document.createElement('a');mail.href='mailto:'+author.email;mail.textContent=author.email;links.append(mail)
}
for(const contact of author.links||[]){
 if(!/^https:\/\//i.test(contact.url))continue;
 const link=document.createElement('a');
 link.href=contact.url;link.textContent=contact.label+' ↗';link.target='_blank';link.rel='noopener noreferrer';links.append(link)
}
