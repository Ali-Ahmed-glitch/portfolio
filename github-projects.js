// Verified public repository metadata. Existing project cards remain intact.
(()=>{
 const base='https://github.com/Ali-Ahmed-glitch/';
 const repos=[
  {slug:'mechanical-angel-city',title:'Mechanical Angel City',category:'3D ART / CINEMATIC REMASTER',copy:'A Blender cinematic remaster featuring a 3D city scene, cinematic and grayscale renders, and a recorded animation.',tags:['Blender','3D Art','Cinematic Animation','Rendering'],mark:'MECHANICAL',accent:' ANGEL CITY',visual:'angel-art'},
  {slug:'LyricPulse',title:'LyricPulse Studio',category:'DESKTOP APPLICATION',copy:'A Windows music visualizer that turns synchronized lyrics into readable kinetic typography, with animated backgrounds and expressive motion graphics.',tags:['Python','Windows','Motion graphics','Lyrics visualization'],mark:'LYRIC',accent:'PULSE',visual:'lyrics-art'},
  {slug:'BrightSmile',title:'BrightSmile',category:'WEB DEVELOPMENT',copy:'Responsive dental clinic website with appointment booking interface, service showcases and mobile-first animations.',tags:['React','TypeScript','Tailwind CSS'],mark:'BRIGHT',accent:'SMILE',visual:'bright-art'},
  {slug:'active-directory-home-lab',title:'Active Directory Home Lab',category:'SYSTEM ADMINISTRATION',copy:'A personal lab repository exploring Active Directory and Windows domain administration.',tags:['Active Directory','Windows','Home lab'],mark:'ACTIVE',accent:' DIRECTORY',visual:'directory-art'},
  {slug:'cisco-packet-tracer-labs',title:'Cisco Packet Tracer Labs',category:'NETWORKING',copy:'Progressive networking labs covering routing, VLANs, WANs and enterprise firewall configuration.',tags:['Cisco Packet Tracer','Routing','VLANs'],mark:'PACKET',accent:' TRACER',visual:'network-art'},
  {slug:'deloitte-cyber-job-simulation',title:'Deloitte Cyber Job Simulation',category:'CYBERSECURITY EXPERIENCE',copy:'Repository documenting my Deloitte Australia cybersecurity virtual job simulation experience.',tags:['Forage','Cybersecurity','Log analysis'],mark:'CYBER',accent:' SIMULATION',visual:'simulation-art'}
 ];
 function link(text,url,classes='btn ghost'){const a=document.createElement('a');a.className=classes;a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
 function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el}
 const grid=document.querySelector('#projects .project-grid');
 for(const repo of repos){
  const card=node('article','project compact');const visual=node('div','project-visual '+repo.visual);visual.append(node('div','art-grid'));
  const title=node('div','art-title',repo.mark);title.append(node('span','',repo.accent));visual.append(title,node('div','visual-label',repo.category+' // GITHUB'));
  const info=node('div','project-info');const tags=node('div','chips');repo.tags.forEach(t=>tags.append(node('span','',t)));
  info.append(node('span','tag',repo.category),node('h3','',repo.title),node('p','',repo.copy),tags,link('View repository',base+repo.slug,'details repository-link'));
  if(repo.slug==='LyricPulse'){const waveform=node('div','lyrics-wave');waveform.setAttribute('aria-hidden','true');for(let i=0;i<19;i++){const bar=node('i');bar.style.setProperty('--height',String(10+Math.round(42*Math.abs(Math.sin(i*1.6))))+'px');bar.style.setProperty('--delay',String(i*.06)+'s');waveform.append(bar)}visual.prepend(waveform);grid.prepend(card);card.append(visual,info)}else{card.append(visual,info);grid.append(card)}
 }
 const cyber=document.querySelector('[data-project="cyberlock"]');cyber.after(link('View GitHub repository',base+'CYBERLOCK','details repository-link'));
 const archive=document.querySelector('#projects');
 const cards=[...archive.querySelectorAll('article.project')];
 const groups=[
  ['Game & 3D Development','Game design, cinematic art and animation.',['CYBERLOCK','Mechanical Angel City']],
  ['Software & Web Development','Desktop apps, web interfaces and database systems.',['LyricPulse Studio','BrightSmile','Student Management']],
  ['Cybersecurity & Networking','Security education, administration, networking and virtual experience.',['Decode Arena','Active Directory Home Lab','Cisco Packet Tracer Labs','Deloitte Cyber Job Simulation']]
 ];
 const collections=node('div','portfolio-collections');
 for(const [name,description,titles] of groups){
  const group=node('details','portfolio-collection'),summary=node('summary','collection-summary'),left=node('div','collection-heading'),right=node('div','collection-action'),body=node('div','collection-body project-grid');
  const selected=titles.map(title=>cards.find(card=>card.querySelector('h3')?.textContent.trim()===title)).filter(Boolean);
  left.append(node('h3','',name),node('p','',description));right.append(node('span','collection-count',selected.length+' PROJECTS'),node('span','collection-toggle','Explore +'));summary.append(left,right);selected.forEach(card=>{card.classList.remove('featured');card.classList.add('compact');body.append(card)});group.append(summary,body);collections.append(group);
  group.addEventListener('toggle',()=>{right.querySelector('.collection-toggle').textContent=group.open?'Collapse −':'Explore +'});
 }
 grid.replaceWith(collections);
 const projects=document.querySelector('#projects');projects.append(link('View all GitHub repositories',base+'?tab=repositories','btn ghost all-repos'));
 const contact=document.querySelector('#contact');const placeholder=contact.querySelector('small');placeholder.remove();
 const links=node('div','profile-links');links.append(link('GitHub',base,'btn ghost profile-link'),link('LinkedIn','https://www.linkedin.com/in/ali-ahmed-5097b1419/','btn primary profile-link'));contact.append(links);
})();
