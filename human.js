// 真人驗證（Cloudflare Turnstile）。member-config.js 沒填 TURNSTILE_SITE_KEY 時完全不啟用。
(function () {
  const key = (window.HCD_MEMBER || {}).TURNSTILE_SITE_KEY;
  const widgets = new Map();
  window.HCHuman = {
    on: !!key,
    token: (form) => { const id = widgets.get(form); return id === undefined ? '' : (window.turnstile.getResponse(id) || ''); },
    reset: (form) => { const id = widgets.get(form); if (id !== undefined) window.turnstile.reset(id); }
  };
  if (!key) return;
  window.hcHumanReady = () => {
    ['member-form', 'contact-form'].forEach((fid) => {
      const form = document.getElementById(fid);
      if (!form) return;
      const box = document.createElement('div');
      box.style.cssText = 'display:flex;justify-content:center;margin:0 0 14px';
      const btn = form.querySelector('button[type=submit]');
      btn.parentNode.insertBefore(box, btn);
      widgets.set(form, window.turnstile.render(box, { sitekey: key, language: 'zh-tw' }));
    });
  };
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=hcHumanReady&render=explicit';
  s.async = true;
  document.head.appendChild(s);
})();
