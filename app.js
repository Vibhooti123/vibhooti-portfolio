(function(){
 const p=window.PORTFOLIO;
 const $=id=>document.getElementById(id);
 const set=(id,value)=>{if($(id))$(id).textContent=value||''};
 set('brandName',p.name);set('heroName',p.name+'.');set('heroHeadline',p.headline);set('heroTagline',p.tagline);set('heroIntro',p.intro);set('heroLocation',p.location);set('summary',p.summary);set('footerName',p.name);set('year',new Date().getFullYear());set('degree',p.education);set('university',p.university);set('eduPeriod',p.educationPeriod);set('disclosure',p.disclosure);
 const email='mailto:'+p.email;['heroEmail','contactEmail'].forEach(id=>{if($(id))$(id).href=email});set('heroEmail','Email me');set('contactEmail','Get in touch ↗');['heroLinkedin','contactLinkedin'].forEach(id=>{if($(id))$(id).href=p.linkedin});
 $('metrics').innerHTML=p.metrics.map(m=>`<div class="metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('');
 $('skillsGrid').innerHTML=p.skills.map(s=>`<article class="skill-card"><h3>${s.group}</h3><p>${s.items}</p></article>`).join('');
 $('experienceList').innerHTML=p.experience.map(j=>`<article class="job"><div class="job-head"><div><h3>${j.role}</h3><div class="company">${j.company}</div></div><span class="period">${j.period}</span></div><div class="job-meta">${j.location} &nbsp;·&nbsp; ${j.product}</div><ul>${j.bullets.map(b=>`<li>${b}</li>`).join('')}</ul><div class="stack"><b>Tech stack:</b> ${j.stack}</div></article>`).join('');
 $('projectsGrid').innerHTML=p.projects.map((x,i)=>`<article class="project-card"><span class="project-number">0${i+1} / CONTRIBUTION</span><h3>${x.title}</h3><div class="subtitle">${x.subtitle}</div><p>${x.description}</p><a class="project-link" href="case-studies.html">Explore project notes →</a></article>`).join('');
 $('certifications').innerHTML=p.certifications.map(x=>`<li>${x}</li>`).join('');$('recognition').innerHTML=p.recognition.map(x=>`<li>${x}</li>`).join('');
})();