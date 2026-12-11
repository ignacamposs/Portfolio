function projectRow(project, index) {
  const number = String(index + 1).padStart(2, '0');
  const ext = project.imagenExt || 'webp';

  const visual = project.imagen
    ? `<img src="${project.imagen}-sm.${ext}" srcset="${project.imagen}-sm.${ext} 640w, ${project.imagen}-md.${ext} 900w, ${project.imagen}-lg.${ext} 1280w" sizes="(min-width: 768px) 640px, 100vw" width="640" height="400" alt="Captura de ${project.nombre}" class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" decoding="async">`
    : `<div class="w-full h-full flex items-center justify-center bg-ink transition-transform duration-700 group-hover:scale-[1.03]">
         <span class="font-display italic text-4xl md:text-5xl text-paper-100">${project.nombre}</span>
       </div>`;

  const meta = [project.rol, project.anio].filter(Boolean).join(' · ');
  const isExternal = Boolean(project.link && /^https?:\/\//.test(project.link));
  const linkAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
  const arrow = isExternal ? '&#8599;' : '&rarr;';
  const badgeText = isExternal ? 'Abrir sitio' : 'Probar demo';

  const linkButton = project.link
    ? `<a href="${project.link}"${linkAttrs}
         class="group/link inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-ink underline underline-offset-4 decoration-ink/40 transition-colors hover:text-accent hover:decoration-accent">
         Ver proyecto <span aria-hidden="true" class="inline-block transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">${arrow}</span>
       </a>`
    : `<span class="text-sm text-ink-500">Proyecto privado de cliente</span>`;

  const mediaFrame = project.link
    ? `<a href="${project.link}"${linkAttrs} tabindex="-1" aria-hidden="true" class="project-media block relative md:col-span-7 rounded-xl overflow-hidden aspect-[16/10] bg-paper-200 ring-1 ring-ink/10 shadow-sm transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-ink/10">
         ${visual}
         <span class="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-ink/90 text-paper-100 text-xs font-medium backdrop-blur-sm opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
           ${badgeText} <span aria-hidden="true">${arrow}</span>
         </span>
       </a>`
    : `<div class="project-media relative md:col-span-7 rounded-xl overflow-hidden aspect-[16/10] bg-paper-200 ring-1 ring-ink/10">
         ${visual}
       </div>`;

  return `
    <article class="project-row group relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-12 md:py-16" style="transition-delay: ${Math.min(index, 4) * 70}ms" data-reveal>
      <span aria-hidden="true" class="project-divider absolute top-0 left-0 right-0 h-px bg-ink/15"></span>
      <div class="md:col-span-1 font-mono text-xs text-ink-500 pt-1 tabular-nums">${number}</div>
      <div class="md:col-span-4 flex flex-col">
        <h3 class="font-display text-4xl md:text-5xl leading-none mb-3 transition-colors duration-300 group-hover:text-accent">${project.nombre}</h3>
        <p class="text-ink-700 mb-1">${project.tipo}</p>
        <p class="font-mono text-xs text-ink-500 mb-6">${meta}</p>
        <p class="text-ink-700 leading-relaxed mb-6">${project.descripcion}</p>
        <ul class="flex flex-wrap gap-2 mb-8" aria-label="Tecnologías">
          ${project.stack.map((t) => `<li class="font-mono text-[11px] px-2.5 py-1 rounded-full border border-ink/15 text-ink-700 transition-colors duration-300 group-hover:border-ink/30">${t}</li>`).join('')}
        </ul>
        <div class="mt-auto">${linkButton}</div>
      </div>
      ${mediaFrame}
    </article>
  `;
}

export function mountProjects(container, projects) {
  container.innerHTML = projects.map((p, i) => projectRow(p, i)).join('');
}
