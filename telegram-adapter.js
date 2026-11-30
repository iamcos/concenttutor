/* Consent Tutor — Telegram adapter (V36)
   Default: OFFLINE. No bot token, no server, no analytics, no network.
   To enable Telegram: change ONE line in index.html:
     window.TELEGRAM_ENABLED = false  ->  window.TELEGRAM_ENABLED = true
   Then upload this file next to index.html. Nothing else changes.
   If Telegram SDK fails to load, app keeps working as plain browser app.
*/
(function(){
  'use strict';
  var ENABLED = (typeof window.TELEGRAM_ENABLED !== 'undefined') ? window.TELEGRAM_ENABLED : false;
  if(!ENABLED) return; // offline mode — do nothing
  function applyTheme(tg){
    try{
      var root=document.documentElement;
      if(tg.viewportStableHeight) root.style.setProperty('--tg-viewport-height', tg.viewportStableHeight+'px');
      var tp=tg.themeParams||{};
      if(tp.bg_color) root.style.setProperty('--tg-bg', tp.bg_color);
      if(tp.text_color) root.style.setProperty('--tg-text', tp.text_color);
      if(tp.button_color) root.style.setProperty('--tg-button', tp.button_color);
      if(tg.setHeaderColor){ try{ tg.setHeaderColor('bg_color'); }catch(e){} }
    }catch(e){}
  }
  function init(){
    try{
      var tg=window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      if(!tg) return;
      try{ tg.ready(); }catch(e){}
      try{ tg.expand(); }catch(e){}
      applyTheme(tg);
      // Back button -> go Home, not close app unexpectedly
      try{
        if(tg.BackButton){
          tg.BackButton.onClick(function(){
            try{
              if(typeof window.showView==='function') window.showView('home');
            }catch(e){}
          });
        }
      }catch(e){}
      // Haptic helper for other code: window.CT_haptic('light')
      window.CT_haptic=function(type){
        try{ if(tg.HapticFeedback) tg.HapticFeedback.impactOccurred(type||'light'); }catch(e){}
      };
      document.documentElement.setAttribute('data-telegram','1');
    }catch(e){}
  }
  // Load Telegram SDK only when enabled
  var s=document.createElement('script');
  s.src='https://telegram.org/js/telegram-web-app.js';
  s.async=true;
  s.onload=init;
  s.onerror=function(){ /* offline fallback: stay in browser mode */ };
  document.head.appendChild(s);
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(init, 300); });
})();
