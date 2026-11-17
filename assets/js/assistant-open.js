(() => {
  'use strict';
  document.addEventListener('click', event => {
    const shell = document.querySelector('.assistant-shell');
    const panel = document.querySelector('.assistant-panel');
    const assistantTrigger = document.querySelector('.assistant-trigger');
    if (!shell || !panel) return;
    const trigger = event.target.closest('.assistant-trigger, .assistant-inline-open');
    const close = event.target.closest('.assistant-close');
    const outside = shell.classList.contains('open') && !event.target.closest('.assistant-panel') && !event.target.closest('.assistant-trigger');
    if (!trigger && !close && !outside) return;
      if (outside) {
        shell.classList.remove('open', 'is-closing');
        shell.setAttribute('aria-hidden', 'true');
        assistantTrigger?.setAttribute('aria-expanded', 'false');
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      const shouldOpen = Boolean(trigger) && (trigger.classList.contains('assistant-inline-open') || !shell.classList.contains('open'));
      shell.classList.toggle('open', shouldOpen);
      shell.classList.remove('is-closing');
      shell.setAttribute('aria-hidden', String(!shouldOpen));
      assistantTrigger?.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) document.querySelector('.assistant-form input')?.focus();
    }, true);
  })();
