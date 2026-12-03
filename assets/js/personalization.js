(() => {
  'use strict';

  const order = ['ai-vision-ocr', 'findmyrecipe', 'formfit', 'digital-me', 'taporiai', 'archguard', 'sonicbridge', 'biometric-sdk'];
  const esc = value => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

  const digitalMe = {
    id: 'digital-me', name: 'Digital Me', status: 'INTERACTIVE PROFILE', version: 'Supabase Edge Function',
    description: 'A conversational representation of Nizamuddin\'s engineering journey, covering Android, React Native, architecture and the systems behind his projects.',
    technologies: ['Supabase', 'Edge Functions', 'OpenAI / LLM', 'Professional context'], href: '#digital-nizam',
    links: [{ label: 'Chat with Digital Me', href: '#digital-nizam', primary: true }],
    role: 'Connects the portfolio interface to the existing Supabase nizam Edge Function.'
  };

  const render = async () => {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    try {
      const source = await fetch('data/projects.json').then(response => response.json());
      const projects = [...source, digitalMe];
      const selected = order.map(id => projects.find(project => project.id === id)).filter(Boolean);
      grid.innerHTML = selected.map((project, index) => {
        const links = Array.isArray(project.links) && project.links.length ? project.links : [{ label: 'Open project', href: project.href, primary: true }];
        const details = [project.role, project.challenge].filter(Boolean).join(' ');
        const image = project.image ? `<img src="${esc(project.image)}" alt="${esc(project.imageAlt || `${project.name} project visual`)}" loading="lazy">` : '';
        return `<article class="project-card ${index === 0 ? 'project-featured flagship-project' : ''}" data-aos="fade-up"><div class="project-art art-${esc(project.id)}" role="img" aria-label="${esc(project.imageAlt || `${project.name} project visual`)}">${image}<span class="art-label">${esc(project.type || 'Engineering project').toUpperCase()}</span><div class="shield-icon"><i class="bi bi-${project.id === 'digital-me' ? 'stars' : project.id === 'sonicbridge' ? 'headphones' : project.id === 'biometric-sdk' ? 'fingerprint' : 'code-slash'}"></i></div></div><div class="project-content"><div class="project-meta"><span>${esc(project.status || 'PROJECT')} / ${esc(project.version || '')}</span><i class="bi bi-arrow-up-right"></i></div><h3>${esc(project.name)}</h3><p>${esc(project.description)}</p><div class="tag-row">${(project.technologies || []).map(tag => `<span>${esc(tag)}</span>`).join('')}</div><div class="project-actions">${links.map(link => `<a class="${link.primary ? 'btn-primary' : 'btn-quiet'}" href="${esc(link.href)}" ${String(link.href).startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${esc(link.label)} <i class="bi bi-arrow-up-right"></i></a>`).join('')}</div>${details ? `<details class="project-details"><summary>Technical details</summary><p>${esc(details)}</p></details>` : ''}</div></article>`;
      }).join('');
      if (window.AOS) window.AOS.refresh();
    } catch (error) {
      document.documentElement.dataset.personalization = 'fallback';
    }
  };

  const updateIdentity = () => {
    document.title = 'Nizamuddin Ali Ahmed | Senior Mobile Engineer | Android, React Native & Computer Vision';
    document.querySelectorAll('.brand-name').forEach(node => { node.innerHTML = 'Nizamuddin<span> / Senior Mobile <br>Engineer</span>'; });
    const nav = document.querySelector('.desktop-nav');
    if (nav) nav.innerHTML = '<a href="#hero">Home</a><a href="#about">About Me</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#digital-nizam">Chat with Digital Me</a><a href="https://github.com/NonCoderF" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/nizamuddin-ahmed-827024428/" target="_blank" rel="noopener noreferrer">LinkedIn</a>';
    const welcome = document.querySelector('.ai-welcome-message');
    if (welcome) welcome.innerHTML = '<span class="ai-message-label">DIGITAL ME / READY</span>Hey! I\'m Digital Me — a conversational representation of Nizamuddin\'s engineering journey. Ask me about his Android experience, React Native projects, architecture decisions, or the things he\'s building.';
    const dates = ['July 2020 – May 2026', 'June 2018 – June 2020', 'April 2018 – June 2018'];
    document.querySelectorAll('#experience .timeline-date').forEach((node, index) => { if (dates[index]) node.textContent = dates[index]; });
    const skills = document.querySelector('#skills .skills-grid');
    if (skills) skills.innerHTML = '<div class="skill-card"><i class="bi bi-phone"></i><h3>Mobile</h3><div class="tag-row"><span>Kotlin</span><span>Java</span><span>Android SDK</span><span>Jetpack Compose</span><span>React Native</span><span>Expo</span></div></div><div class="skill-card"><i class="bi bi-diagram-3"></i><h3>Architecture</h3><div class="tag-row"><span>MVVM</span><span>Clean Architecture</span><span>Coroutines</span><span>Flow</span><span>Hilt</span></div></div><div class="skill-card"><i class="bi bi-cloud"></i><h3>Backend</h3><div class="tag-row"><span>Supabase</span><span>Firebase</span><span>Retrofit</span><span>GraphQL</span><span>REST APIs</span></div></div><div class="skill-card"><i class="bi bi-camera"></i><h3>ML</h3><div class="tag-row"><span>CameraX</span><span>ML Kit</span><span>TensorFlow Lite</span><span>Computer Vision</span></div></div><div class="skill-card"><i class="bi bi-arrow-repeat"></i><h3>Delivery</h3><div class="tag-row"><span>Git</span><span>GitHub Actions</span><span>CI/CD</span><span>Jira</span><span>Agile</span><span>Confluence</span></div></div>';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { updateIdentity(); render(); }, { once: true });
  else { updateIdentity(); render(); }
})();
