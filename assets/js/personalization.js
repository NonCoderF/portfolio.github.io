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
    if (welcome) welcome.innerHTML = '<span class="ai-message-label">DIGITAL ME / READY</span>Hi, I\'m Nizamuddin. I build software across mobile, backend, web, infrastructure, observability, and AI-enabled applications. Ask me about my Android experience, React Native projects, architecture decisions, Microsoft-stack experience, or the systems I\'m building.';
    const dates = ['July 2020 – May 2026', 'June 2018 – June 2020', 'April 2018 – June 2018'];
    document.querySelectorAll('#experience .timeline-date').forEach((node, index) => { if (dates[index]) node.textContent = dates[index]; });
    const skills = document.querySelector('#skills .skills-grid');
    if (skills) skills.innerHTML = '<div class="skill-card"><i class="bi bi-phone"></i><h3>Mobile</h3><div class="tag-row"><span>Kotlin</span><span>Java</span><span>Android SDK</span><span>Jetpack Compose</span><span>Material 3</span><span>React Native</span><span>Expo</span></div></div><div class="skill-card"><i class="bi bi-diagram-3"></i><h3>Architecture</h3><div class="tag-row"><span>MVVM</span><span>Clean Architecture</span><span>Modularization</span><span>Coroutines</span><span>Flow</span><span>Hilt</span><span>Design Patterns</span><span>SOLID Principles</span></div></div><div class="skill-card"><i class="bi bi-cloud"></i><h3>Backend &amp; APIs</h3><div class="tag-row"><span>Node.js</span><span>TypeScript</span><span>Fastify</span><span>REST APIs</span><span>Web API</span><span>Supabase</span><span>GraphQL</span><span>WebSockets</span></div></div><div class="skill-card"><i class="bi bi-code-slash"></i><h3>Microsoft Stack</h3><div class="tag-row"><span>C#</span><span>.NET</span><span>.NET Core</span><span>ASP.NET Core</span><span>MVC</span><span>Blazor</span><span>SQL Server</span><span>T-SQL</span><span>Microservices</span></div></div><div class="skill-card"><i class="bi bi-window"></i><h3>Frontend &amp; Web</h3><div class="tag-row"><span>HTML5</span><span>CSS</span><span>JavaScript</span><span>React</span><span>Vite</span><span>Bootstrap</span><span>jQuery</span></div></div><div class="skill-card"><i class="bi bi-boxes"></i><h3>DevOps &amp; Observability</h3><div class="tag-row"><span>Docker</span><span>Kubernetes</span><span>Helm</span><span>Prometheus</span><span>PromQL</span><span>Grafana</span><span>GitHub Actions</span><span>CI/CD</span><span>Linux</span></div></div><div class="skill-card"><i class="bi bi-camera"></i><h3>AI &amp; Computer Vision</h3><div class="tag-row"><span>OpenAI API</span><span>LLM Integration</span><span>Computer Vision</span><span>ML Kit</span><span>TensorFlow Lite</span><span>CameraX</span></div></div><div class="skill-card"><i class="bi bi-database"></i><h3>Data</h3><div class="tag-row"><span>Room</span><span>SQLite</span><span>PostgreSQL</span><span>MySQL</span><span>SQL Server</span><span>Firebase</span></div></div>';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { updateIdentity(); render(); }, { once: true });
  else { updateIdentity(); render(); }
})();
