import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig, motion } from 'framer-motion';
import siteMarkup from './site.html?raw';
import './styles.css';

function PortfolioApp() {
  React.useEffect(() => {
    const root = document.documentElement;
    const queryAll = <T extends Element>(selector: string, scope: ParentNode = document) =>
      Array.from(scope.querySelectorAll<T>(selector));

    const setTheme = (requested: string | null) => {
      const theme = requested === 'light' ? 'light' : 'dark';
      root.dataset.mode = theme;
      const button = document.querySelector<HTMLButtonElement>('#theme-toggle');
      const next = theme === 'dark' ? 'light' : 'dark';
      button?.setAttribute('aria-label', `Switch to ${next} theme`);
      button?.setAttribute('title', `Switch to ${next} theme`);
    };
    try { setTheme(localStorage.getItem('mode')); } catch { setTheme('dark'); }

    const themeButton = document.querySelector<HTMLButtonElement>('#theme-toggle');
    const onTheme = () => {
      const next = root.dataset.mode === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('mode', next); } catch { /* Storage can be disabled. */ }
    };
    themeButton?.addEventListener('click', onTheme);

    const menu = document.querySelector<HTMLElement>('.menu');
    const burger = document.querySelector<HTMLButtonElement>('#burger');
    const closeMenu = () => {
      menu?.classList.remove('open');
      burger?.setAttribute('aria-expanded', 'false');
    };
    const onBurger = () => {
      const open = !menu?.classList.contains('open');
      menu?.classList.toggle('open', open);
      burger?.setAttribute('aria-expanded', String(open));
    };
    burger?.addEventListener('click', onBurger);
    queryAll<HTMLAnchorElement>('.menu > a').forEach((link) => link.addEventListener('click', closeMenu));
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(); };
    window.addEventListener('keydown', onKey);

    const updateNavigation = () => {
      let activeId = '';
      queryAll<HTMLElement>('section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) activeId = section.id;
      });
      queryAll<HTMLAnchorElement>('.menu > a').forEach((link) => {
        const active = link.hash === `#${activeId}`;
        link.classList.toggle('on', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', updateNavigation, { passive: true });
    updateNavigation();

    let revealObserver: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      root.classList.add('js');
      revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver?.unobserve(entry.target);
        }
      }));
      queryAll<HTMLElement>('.rv').forEach((element) => revealObserver?.observe(element));
    }

    const dialog = document.querySelector<HTMLDialogElement>('#big');
    const dialogImage = dialog?.querySelector<HTMLImageElement>('img');
    const closeDialog = dialog?.querySelector<HTMLButtonElement>('button');
    const zoomHandlers = queryAll<HTMLButtonElement>('.zoom').map((button) => {
      const handler = () => {
        const image = button.querySelector<HTMLImageElement>('img');
        if (!dialog || !dialogImage || !image) return;
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        dialog.showModal();
      };
      button.addEventListener('click', handler);
      return [button, handler] as const;
    });
    const closeCertificate = () => dialog?.close();
    closeDialog?.addEventListener('click', closeCertificate);

    const form = document.querySelector<HTMLFormElement>('#contact-form');
    const status = document.querySelector<HTMLElement>('#form-status');
    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      if (!form?.reportValidity()) return;
      const data = new FormData(form);
      const subject = `Portfolio message from ${String(data.get('name'))}`;
      const body = `Name: ${String(data.get('name'))}\nEmail: ${String(data.get('email'))}\n\n${String(data.get('message'))}`;
      if (status) status.textContent = 'Opening your email app with the message…';
      window.location.href = `mailto:fatehabintasharraftamanna@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };
    form?.addEventListener('submit', onSubmit);

    return () => {
      themeButton?.removeEventListener('click', onTheme);
      burger?.removeEventListener('click', onBurger);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', updateNavigation);
      revealObserver?.disconnect();
      zoomHandlers.forEach(([button, handler]) => button.removeEventListener('click', handler));
      closeDialog?.removeEventListener('click', closeCertificate);
      form?.removeEventListener('submit', onSubmit);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="portfolio-root" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}
        dangerouslySetInnerHTML={{ __html: siteMarkup }} />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><PortfolioApp /></React.StrictMode>,
);
