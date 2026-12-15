(function() {
    'use strict';

    if (!document.getElementById('renamer-generic-viewer-styles')) {
        var sk = document.createElement('style');
        sk.id = 'renamer-generic-viewer-styles';
        sk.textContent = [
            '@keyframes renamer-spin{to{transform:rotate(360deg)}}',
            'body,html{user-select:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;-webkit-user-drag:none}',
            ':root{--reader-overlay-filter:blur(.625rem);--nc-blue:var(--reader-accent);--nc-bg:var(--color-main-background,#fff);--nc-text:var(--color-main-text,#000);--nc-border:var(--color-border,#ccc);--nc-red:#e02020;--nc-radius:var(--border-radius-large,8px);--reader-accent:rgb(124 58 237);--reader-accent-light:#a855f7;--reader-accent-lighter:#c4b5ff;--reader-accent-bg:rgb(124 58 237/0.15);--reader-accent-bg-hover:rgb(124 58 237/0.25);--lib-settings-btn-bg:#F0E9FE;--reader-star-color:#a855f7;--reader-star-color-filled:#a855f7;--reader-page-grid-gap:16px;--nc-transition:all 300ms ease-in-out; --color-background-reader-button: #120923}',
            '@media (prefers-color-scheme: dark){:root{--lib-settings-btn-bg:rgb(44,34,59);--reader-accent:rgb(139,92,246);--reader-accent-hover:rgb(124,58,237);--reader-accent-light:#a78bfa;--reader-accent-lighter:#c4b5ff;--reader-accent-bg:rgb(139 92 246/0.20);--reader-accent-bg-hover:rgb(139 92 246/0.30);--reader-star-color:#a78bfa;--reader-star-color-filled:#a78bfa;--color-background-reader-button:#120923}}',
            '.reader-container{position:relative;-webkit-touch-callout:none}',
            '.reader-container-inner{flex:1;overflow:visible;display:flex;align-items:center;justify-content:center;background:#000;height:100%;width:100%}',
            '.reader-container-layout{overflow:visible;display:flex;flex-direction:column;align-items:stretch;height:100%;box-sizing:border-box;width:100%;background:#000}',
            '.reader-container-epub{overflow:hidden;display:block;align-items:stretch;position:relative;height:100%;box-sizing:border-box;width:100%;background:#000}',
            '.reader-pages.reader-pages-slider{flex:1;display:flex;flex-direction:row;overflow:visible;transition:transform 0.3s cubic-bezier(0.4,0,0.2,1);will-change:transform;box-sizing:border-box;scroll-snap-type:x mandatory}',
            '.reader-slide{position:relative;flex:0 0 100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;scroll-snap-align:center}',
            '.reader-page-img,.reader-page-canvas{max-width:100%;max-height:100dvh;min-height:200px;width:auto;height:auto;object-fit:contain;background:#000;-webkit-touch-callout:none;-webkit-user-drag:none;user-drag:none;transition:transform 0.2s ease-out}',
            '.reader-page-spinner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}',
            '.reader-page-spinner > div{width:32px;height:32px;border:3px solid rgba(124,58,237,0.2);border-top-color:var(--nc-blue,#7c3aed);border-radius:50%;animation:renamer-spin 0.8s linear infinite}',
            '.reader-loading-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);z-index:1;pointer-events:none}',
            '.reader-loading-spinner{width:48px;height:48px;border:4px solid rgba(124,58,237,0.2);border-top-color:var(--nc-blue,#7c3aed);border-radius:50%;animation:renamer-spin 0.8s linear infinite}',
            '.reader-spinner-hidden{display:none}',
            '.reader-header-nav{width:calc(100% - 32px);padding-top:30px;}',
            '.reader-nav-bar{position:fixed;bottom:0;left:0;right:0;padding:28px 16px;display:flex;align-items:center;justify-content:center;gap:12px;z-index:10;flex-shrink:0;opacity:1;transform:translateY(0);transition:opacity 0.2s,transform 0.3s ease;backdrop-filter:var(--reader-overlay-filter);}',
            '@media (pointer:coarse){.reader-nav-bar{padding:30px 16px calc(30px + env(safe-area-inset-bottom,0px));gap:24px}}',
            'body.reader-navs-viewport{transform:none!important;-webkit-transform:none!important}',
            'body.reader-navs-viewport .reader-reading-wrapper,body.reader-navs-viewport .reader-container-inner,body.reader-navs-viewport .reader-container,body.reader-navs-viewport .reader-container-layout,body.reader-navs-viewport .renamer-main,body.reader-navs-viewport .renamer-panel,body.reader-navs-viewport #app-content,body.reader-navs-viewport .app-content,body.reader-navs-viewport .app-content-wrapper,body.reader-navs-viewport #content.app-renamer,body.reader-navs-viewport .lib-page-app,body.reader-navs-viewport #lib-reader-overlay,body.reader-navs-viewport .renamer-content,body.reader-navs-viewport #reader-content,body.reader-navs-viewport .scroll,body.reader-navs-viewport #app,body.reader-navs-viewport #content{transform:none!important;-webkit-transform:none!important}',
            '.reader-header-nav{position:fixed;top:0;left:0;z-index:100;padding:12px 16px;display:flex;flex-direction:column;background:rgba(0,0,0,0.5);backdrop-filter:var(--reader-overlay-filter);box-shadow:0 2px 8px rgba(0,0,0,0.4);transition:opacity 0.2s,transform 0.3s ease}',
            '.reader-header-nav-row{display:flex;align-items:center;gap:8px;}',
            '.reader-header-nav-back{background:transparent;border:none;border-radius:50%;width:28px;height:28px;font-size:20px;cursor:pointer;color:#fff;opacity:0.8;display:flex;align-items:center;justify-content:center}',
            '.reader-header-nav-back:hover{opacity:1}',
            '.reader-header-nav-collection{font-size:14px;font-weight:700;color:var(--reader-accent-lighter);cursor:pointer}',
            '.reader-header-nav-collection-link{cursor:pointer}',
            '.reader-header-nav-collection-link *{cursor:pointer}',
            '.reader-header-nav-tome{font-size:12px;color:var(--reader-accent-lighter)}',
            '.reader-cursor-hidden .reader-header-nav{opacity:0;transform:translateY(-100%)}',
            '.reader-nav-bar-epub{position:absolute}',
            '.reader-nav-group{display:flex;align-items:center;gap:8px}',
            '.reader-settings-btn[data-state="open"]{background:rgba(124,58,237,0.15)}',
            '.reader-settings-panel{overflow:hidden;transition:height .25s ease;display:none}',
            '.reader-settings-panel.reader-settings-open{display:flex;flex-basis:100%;width:100%;box-sizing:border-box;padding:8px 16px;gap:8px;align-items:center;justify-content:center}',
            '.reader-nav-bar.reader-nav-settings-open{flex-wrap:wrap}',
            '.reader-settings-placeholder{opacity:0.6;font-size:13px;white-space:nowrap;color:var(--nc-text)}',
            '.reader-fullscreen-btn{position:absolute;right:8px;bottom:28px;width:28px;height:28px;padding:6px;box-sizing:border-box}',
            '.reader-settings-btn{position:absolute;right:54px;bottom:28px;width:28px;height:28px;padding:6px;box-sizing:border-box}',
            '.reader-page-label{font-size:14px;min-width:80px;text-align:center;color:var(--nc-text);cursor:pointer}',
            '.reader-zoom-slider{width:80px;accent-color:var(--reader-accent);cursor:pointer}',
            '.reader-zoom-label{font-size:13px;min-width:50px;text-align:center;color:var(--nc-text)}',
            '.reader-zoom-btn{padding:4px 8px;min-width:28px;height:28px;font-size:14px;line-height:1}',
            '.reader-cursor-hidden{cursor:none}',
            '.reader-cursor-hidden *{cursor:none!important}',
            '.reader-cursor-hidden .reader-nav-bar{opacity:0;transform:translateY(100%)}',
            '.reader-zoomed{overflow:hidden}',
            '.reader-pseudo-fullscreen{z-index:99999!important}',
            '.reader-true-fullscreen{position:fixed!important;inset:0!important;width:100dvw!important;height:calc(var(--renamer-app-height,100vh) + env(safe-area-inset-top,0px))!important;margin:0!important;padding:0!important;border-radius:0!important;z-index:99999!important;transform:none!important;background:#000!important;overflow:visible!important;box-shadow:none!important}',
            'body.reader-ios-fullscreen{overflow:hidden!important;height:calc(var(--renamer-app-height,100vh) + env(safe-area-inset-top,0px))!important;width:100dvw!important;margin:0!important;padding:0!important;background:#000!important}',
            'body.reader-ios-fullscreen #header,body.reader-ios-fullscreen #header-wrapper,body.reader-ios-fullscreen #app-sidebar,body.reader-ios-fullscreen #app-navigation,body.reader-ios-fullscreen #app-sidebar-wrapper,body.reader-ios-fullscreen #reader-header,body.reader-ios-fullscreen .renamer-header,body.reader-ios-fullscreen #flash-message-container,body.reader-ios-fullscreen #file-row-actions,body.reader-ios-fullscreen .app-sidebar,body.reader-ios-fullscreen .app-sidebar-wrapper{display:none!important}',
            'body.reader-ios-fullscreen .reader-reading-wrapper,body.reader-ios-fullscreen .reader-container-inner{height:calc(var(--renamer-app-height,100vh) + env(safe-area-inset-top,0px))!important}',
            'body.reader-ios-fullscreen .reader-container-layout,body.reader-ios-fullscreen .renamer-main,body.reader-ios-fullscreen .renamer-panel,body.reader-ios-fullscreen #app-content,body.reader-ios-fullscreen .app-content,body.reader-ios-fullscreen .app-content-wrapper,body.reader-ios-fullscreen .lib-page-app,body.reader-ios-fullscreen #lib-reader-overlay,body.reader-ios-fullscreen .renamer-content,body.reader-ios-fullscreen #reader-content,body.reader-ios-fullscreen .scroll{overflow:visible!important;transform:none!important;-webkit-transform:none!important;height:auto!important;min-height:0!important;max-height:none!important;max-width:none!important}',
            'body.reader-ios-fullscreen #content.app-renamer{overflow:visible!important;transform:none!important;-webkit-transform:none!important;/*height:auto!important;min-height:0!important;max-height:none!important;max-width:none!important*/; height:calc(100dvh + 60px)}',
            '.reader-ios-fullscreen .reader-header-nav{top:env(safe-area-inset-top,0px);padding-top:calc(12px + env(safe-area-inset-top,0px));padding-left:calc(12px + env(safe-area-inset-left,0px));padding-right:calc(12px + env(safe-area-inset-right,0px))}',
            '.reader-ios-fullscreen .reader-nav-bar{padding-top:calc(28px + env(safe-area-inset-top,0px));padding-right:calc(16px + env(safe-area-inset-right,0px));padding-bottom:calc(28px + env(safe-area-inset-bottom,0px));padding-left:calc(16px + env(safe-area-inset-left,0px))}',
            'body.reader-ios-fullscreen .reader-header-nav{position:fixed!important}',
            'body.reader-ios-fullscreen .reader-nav-bar{position:fixed!important}',
            '.reader-zoomed .reader-pages{overflow:visible}',
            '.reader-zoomed::-webkit-scrollbar{width:12px;height:12px}',
            '.reader-zoomed::-webkit-scrollbar-track{background:var(--nc-bg)}',
            '.reader-zoomed::-webkit-scrollbar-thumb{background:var(--nc-border);border-radius:6px}',
            '.reader-zoomed::-webkit-scrollbar-thumb:hover{background:var(--reader-accent)}',
            '.reader-fit-cover .reader-page-img,.reader-fit-cover .reader-page-canvas{object-fit:cover}',
'.reader-fit-crop .reader-page-img,.reader-fit-crop .reader-page-canvas{object-fit:cover}',
'.reader-slide-zoomed{overflow:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
'.reader-slide-zoomed::-webkit-scrollbar{display:none}',
            '#reader-page-selector-overlay{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:none;background:rgba(0,0,0,0.5);z-index:100000;display:flex;align-items:center;justify-content:center}',
            '#reader-page-selector-overlay > .renamer-modal{box-shadow:rgba(0.6,0.6,0.6,0.6) 10px 18px 24px;-webkit-backdrop-filter:var(--reader-overlay-filter);backdrop-filter:var(--reader-overlay-filter)}',
            '.reader-page-selector-sheet{position:relative;border:1px solid var(--nc-border);border-radius:var(--nc-radius);padding: 20px 0px;max-width:800px;width:90%;max-height:80dvh;display:flex;flex-direction:column;gap:12px;color:var(--nc-text)}',
            '.reader-modal-header{display:flex;align-items:center;justify-content:space-between;padding: 0px 20px;}',
            '.reader-modal-title{font-size:14px;font-weight:500;color:var(--color-primary-element-light-text)}',
            '.reader-close-btn{background:transparent;border:none;border-radius:50%;width:28px;height:28px;font-size:20px;cursor:pointer;color:var(--nc-text);opacity:0.6;display:flex;align-items:center;justify-content:center}',
            '#reader-page-search{position:absolute;top:10px;left:50%;transform:translateX(-50%);max-width:140px;width:100%;padding:4px 8px;border:1px solid var(--reader-accent-lighter);border-radius:var(--nc-radius);background:var(--color-background-assistant,#221D2B);color:var(--reader-accent-lighter);font-size:13px;z-index:100}',
            '#reader-page-search::placeholder{color:var(--reader-accent-lighter);}',
            '.reader-tome-search-wrap{position:absolute;top:10px;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;z-index:100}',
            '.reader-tome-search-wrap #reader-page-search{position:static;top:0;left:0;transform:none}',
            '.reader-tome-label{margin:0;font-size:13px;white-space:nowrap}',
            '.reader-tome-prev:disabled,.reader-tome-next:disabled{opacity:0.5;cursor:not-allowed}',
            '.reader-page-selector-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:var(--reader-page-grid-gap,16px);overflow-y:auto;overflow-x: hidden;padding: 0px 20px;scrollbar-color:var(--lib-nav-accent,#a855f7) transparent;position:relative;flex:1 1 auto;min-height:0;width:100%;box-sizing:border-box}',
            '.reader-page-selector-grid::-webkit-scrollbar{width:6px}',
            '.reader-page-selector-grid::-webkit-scrollbar-track{background:var(--nc-bg)}',
            '.reader-page-selector-grid::-webkit-scrollbar-thumb{background:var(--lib-nav-accent,#a855f7);border-radius:3px}',
            '.reader-page-selector-grid::-webkit-scrollbar-thumb:hover{background:var(--lib-nav-accent,#a855f7)}',
            '.reader-page-selector-btn{margin:0;padding:0;border-radius:5px}',
            'button.reader-page-selector-btn{position:relative;width:100%;height:250px;margin:0;padding:0;border-radius:5px;border:1px solid var(--nc-border);background:transparent;color:var(--nc-text);cursor:pointer;display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box}',
            '#reader-page-selector-overlay .select, #reader-page-selector-overlay button:not(.button-vue,[class^=vs__]), #reader-page-selector-overlay .button, #reader-page-selector-overlay input[type=button], #reader-page-selector-overlay input[type=submit], #reader-page-selector-overlay input[type=reset], .reader-container-layout.reader-container .select, .reader-container-layout.reader-container button:not(.button-vue,[class^=vs__]), .reader-container-layout.reader-container .button, .reader-container-layout.reader-container input[type=button], .reader-container-layout.reader-container input[type=submit], .reader-container-layout.reader-container input[type=reset], .reader-container-epub button:not(.button-vue,[class^=vs__]), .reader-container-epub .button, .reader-container-epub input[type=button], .reader-container-epub input[type=submit], .reader-container-epub input[type=reset]{background-color:var(--color-background-reader-button); opacity: 1;}',
            '.reader-page-selector-btn > span{position:absolute;bottom:2px;right:2px;font-size:14px;background:var(--color-background-reader-button);color:var(--reader-accent-lighter,#c4b5ff);border-radius:3px;padding: 2px 7px;z-index:2;}',
            '.reader-page-selector-btn img{max-width:100%;object-fit:contain;background:#000}',
            'button.reader-page-selector-btn.selected{box-shadow:var(--reader-accent,rgb(124 58 237)) 4px 4px 4px}',
            'button.reader-page-selector-btn.selected .reader-page-center-star{display:flex}',
            '.reader-page-center-star{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:80px;height:80px;border-radius:50%;background:var(--reader-accent);display:none;align-items:center;justify-content:center;z-index:3;pointer-events:none;color:#fff}',
            '.reader-page-center-star svg{width:60px;height:60px}',
            '.reader-page-star{position:absolute;top:2px;left:2px;z-index:2;width:20px;height:20px;display:flex;align-items:center;justify-content:center;border:none;border-radius:4px;background:var(--reader-accent-bg,rgba(124,58,237,0.15));color:var(--reader-star-color,#a855f7);opacity:0.6;cursor:pointer;transition:var(--nc-transition)}',
            '.reader-page-star:hover{opacity:1;background:var(--reader-accent-bg-hover,rgba(124,58,237,0.25));color:var(--reader-accent-light,#a855f7)}',
            '.reader-page-star[data-favorite="true"]{opacity:0.9;color:var(--reader-star-color-filled,#a855f7)}',
            '.reader-page-selector-btn:hover .reader-page-star{opacity:0.8}',
            '.reader-page-star-btn{width:24px;height:24px;margin-left:4px;display:inline-flex;align-items:center;justify-content:center;border:none;border-radius:4px;background:var(--reader-accent-bg,rgba(124,58,237,0.15));color:var(--reader-star-color,#a855f7);opacity:0.9;cursor:pointer;transition:var(--nc-transition)}',
            '.reader-page-star-btn:hover{opacity:0.9;background:var(--reader-accent-bg-hover,rgba(124,58,237,0.25))}',
            '.reader-page-star-btn[data-favorite="true"]{opacity:1;color:var(--reader-star-color-filled,#a855f7)}',
            '.reader-container-layout.reader-container .reader-favorites-only-btn{opacity:0.9;width:32px;height:32px;font-size:14px;padding:4px;transition:var(--nc-transition)}',
            '.reader-favorites-only-btn[data-on="true"]{opacity:1;background:rgba(124,58,237,0.15)!important;color:var(--reader-star-color-filled,#a855f7)!important}',
            '.reader-favorites-only-btn:hover{opacity:1}',
            '.reader-explore-btn{position:relative;transition:background 0.2s}',
            '.reader-explore-btn.reader-explore-active{background:rgba(124,58,237,0.15)!important;border-color:var(--reader-accent,rgb(124 58 237))!important}',
            '.reader-explore-btn.reader-explore-active::after{content:"\\2022";position:absolute;right:4px;top:4px;font-size:12px;color:var(--reader-accent,rgb(124 58 237))}',
            '#reader-ctx-menu{position:absolute;background:var(--color-background-assistant);border:none;border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;z-index:999999;min-width:160px;touch-action:none;opacity:0;transition:opacity .12s ease;pointer-events:none}',
            '#reader-ctx-menu.reader-ctx-menu-visible{opacity:1;pointer-events:auto}',
            '#reader-ctx-menu *{color:var(--reader-accent-lighter)}',
            '#reader-ctx-menu button{color:var(--reader-accent-lighter);border:none;border-radius:4px;padding:8px 12px;font-size:13px;cursor:pointer;text-align:left;display:flex;align-items:center;justify-content:space-between}',
            '#reader-ctx-menu button.reader-ctx-active{background:rgba(124,58,237,0.3)}',
            '#reader-ctx-menu button .reader-ctx-check{opacity:0.6}',
            '#reader-ctx-menu .reader-ctx-star{width:16px;height:16px;margin-right:8px;display:inline-flex;align-items:center}',
                '#reader-ctx-menu .reader-ctx-icon{width:16px;height:16px;margin-right:8px;display:inline-flex;align-items:center;flex-shrink:0}',
            '#reader-ctx-menu .reader-ctx-separator{height:4px;border-top:1px solid rgba(255,255,255,0.15);margin:4px 0}',
            '#reader-ctx-menu button.reader-fullscreen-btn{position:static!important;width:auto!important;height:auto!important;padding:8px 12px!important;font-size:13px}',
            '.reader-navs-hidden .reader-header-nav{opacity:0!important;transform:translateY(-100%)!important}',
            '.reader-navs-hidden .reader-nav-bar{opacity:0!important;transform:translateY(100%)!important}',
            '.reader-error{text-align:center;padding:20px;color:var(--nc-red)}',
            '.renamer-reader-loading-spinner{display:inline-block;width:16px;height:16px;border:2px solid rgba(124,58,237,0.2);border-top-color:var(--nc-blue,#7c3aed);border-radius:50%;animation:renamer-spin 0.8s linear infinite;margin-right:8px;vertical-align:middle}',
            '.reader-no-favorites-overlay{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:16px;z-index:10;color:var(--nc-text);font-size:16px;text-align:center;padding:24px;background:rgba(0,0,0,0.85)}',
            '.reader-no-favorites-overlay.reader-no-favorites-visible{display:flex}',
            '.reader-no-favorites-icon{width:48px;height:48px;font-size:32px;display:flex;align-items:center;justify-content:center;border:2px solid var(--reader-accent-lighter,#a855f7);border-radius:50%;opacity:0.4;color:var(--reader-accent-lighter,#a855f7)}',
            '.reader-no-favorites-text{margin:0;line-height:1.4}',
            '.reader-favorites-only-empty{opacity:0.5}',
            '.reader-context-favorites-only-active{color:var(--reader-accent,rgb(124 58 237));font-weight:600}',
'.reader-grid-no-favorites{overflow:hidden}',
            '.reader-complete-overlay{display:flex;align-items:center;justify-content:center}',
            '.reader-complete-dialog{background:var(--color-background-assistant,#fff);border-radius:var(--nc-radius);padding:44px 20px 20px 20px;max-width:420px;width:90%;box-shadow:0 8px 24px rgba(0,0,0,0.3);color:var(--nc-text);position:relative}',
            '.reader-complete-head{display:flex;align-items:center;gap:16px}',
            '.reader-complete-actions{display:flex;flex-direction:column;gap:12px;margin-top:16px}',
            '.reader-complete-action{flex:1 1 auto;width:100%;min-width:0;white-space:nowrap}',
            '.reader-complete-fav{white-space:normal;text-align:center}',
            '.reader-complete-title{display:flex;flex-direction:column;gap:5px;color:var(--reader-accent-lighter);font-size:14px;letter-spacing:0}',
            '.reader-complete-title span{color:var(--reader-accent-lighter);letter-spacing:2px;font-style:italic;font-size:19px}',
            '.reader-complete-icon{width:18px;height:18px;margin-right:8px;flex-shrink:0}',
            '.reader-complete-label{white-space:nowrap}',
            '.reader-complete-fav .reader-complete-label{white-space:normal}',
            '.reader-complete-cover{max-width:100%;max-height:190px;width:auto;height:auto;object-fit:contain;border-radius:var(--nc-radius);box-shadow:0 4px 12px rgba(0,0,0,0.3)}',
            'button.renamer-btn.reader-complete-action{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 16px;border-radius:var(--nc-radius);border:1px solid var(--nc-border);background:var(--nc-bg);color:var(--nc-text);font-size:13px;font-weight:500;cursor:pointer;transition:background 0.2s,color 0.2s,border-color 0.2s;white-space:nowrap}',
            'button.renamer-btn.reader-complete-action:hover{background:var(--nc-bg-hover);border-color:var(--nc-border-hover)}',
            'button.renamer-btn.reader-complete-action:disabled{opacity:0.5;cursor:not-allowed}',
            'button.renamer-btn-primary.reader-complete-action{background:var(--reader-accent,#7c3aed);border-color:var(--reader-accent);color:#fff}',
            'button.renamer-btn-primary.reader-complete-action:hover{background:var(--reader-accent-hover,#6d28d9);border-color:var(--reader-accent-hover)}'
         ].join('');
        document.head.appendChild(sk);

        if (isIOSDevice()) {
            document.body.classList.add('reader-ios');
        }

        (function() {
            var PWA_HEIGHT_OFFSET = 30;
            if (typeof window !== 'undefined' && window.innerHeight) {
                var isPwa = isPWAStandalone();
                var h = (window.innerHeight + (isPwa ? PWA_HEIGHT_OFFSET : 0)) + 'px';
                var w = window.innerWidth + 'px';
                document.documentElement.style.setProperty('--renamer-app-height', h);
                document.documentElement.style.setProperty('--renamer-app-width', w);
                if (isPwa) {
                    document.body.style.height = h;
                    document.documentElement.style.height = h;
                }
            } else if (typeof screen !== 'undefined' && screen.height) {
                var h = screen.height + 'px';
                var w = screen.width + 'px';
                document.documentElement.style.setProperty('--renamer-app-height', h);
                document.documentElement.style.setProperty('--renamer-app-width', w);
                if (isPWAStandalone()) {
                    document.body.style.height = h;
                    document.documentElement.style.height = h;
                }
            }
            var vp = document.querySelector('meta[name="viewport"]');
            if (vp && vp.content && vp.content.indexOf('viewport-fit') === -1) {
                vp.content = vp.content.replace(/;\s*$/, '') + ', viewport-fit=cover';
            }
            var existing = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
            if (existing) {
                if (existing.content !== 'black-translucent') {
                    existing.setAttribute('content', 'black-translucent');
                }
            } else {
                var mt = document.createElement('meta');
                mt.name = 'apple-mobile-web-app-status-bar-style';
                mt.content = 'black-translucent';
                document.head.appendChild(mt);
            }
            var tc = document.querySelector('meta[name="theme-color"]');
            if (tc) {
                tc.setAttribute('content', '#000');
            }
        })();
     }

     var savedAncestorTransforms = [];

     function neutralizeAncestorTransforms(rootEl) {
         savedAncestorTransforms = [];
         if (!rootEl) return;
         var el = rootEl.parentElement;
         while (el && el.nodeType === 1 && el !== document.body) {
             var cs = window.getComputedStyle(el);
             var hasTransform = false;
             var props = ['transform', 'webkitTransform', 'mozTransform', 'msTransform'];
             var saved = {};
             props.forEach(function(p) {
                 var val = cs[p] || '';
                 if (val && val !== 'none') {
                     hasTransform = true;
                 }
                 saved[p] = el.style[p];
             });
             if (hasTransform) {
                 savedAncestorTransforms.push({ element: el, styles: saved });
                 el.style.transform = 'none';
                 el.style.webkitTransform = 'none';
                 el.style.mozTransform = 'none';
                 el.style.msTransform = 'none';
             }
             el = el.parentElement;
         }
     }

      function restoreAncestorTransforms() {
          savedAncestorTransforms.forEach(function(item) {
              var el = item.element;
              var styles = item.styles;
              Object.keys(styles).forEach(function(p) {
                  el.style[p] = styles[p];
              });
          });
          savedAncestorTransforms = [];
      }

      function setupIOSNavSync(container) {
          if (!isIOSDevice()) return { sync: function() {}, cleanup: function() {} };
          var headerNav = container.querySelector('.reader-header-nav');
          var navBar = container.querySelector('.reader-nav-bar');
          if (!headerNav || !navBar) return { sync: function() {}, cleanup: function() {} };

          var cleanupCalled = false;
          var intervalId = null;

          function syncNavs() {
              if (cleanupCalled || !container) return;
              if (!headerNav.parentNode || !navBar.parentNode) return;
              if (container.classList.contains('reader-navs-hidden')) return;

              var isFullscreen = document.body.classList.contains('reader-ios-fullscreen');

              if (!isFullscreen) {
                  if (headerNav.style.top) headerNav.style.top = '';
                  if (navBar.style.bottom) navBar.style.bottom = '';
                  return;
              }

              var vp = window.visualViewport;
              if (vp) {
                  var layoutH = window.innerHeight || document.documentElement.clientHeight;
                  var offsetTop = vp.offsetTop || 0;
                  var vpH = vp.height || layoutH;
                  var vpBottom = offsetTop + vpH;

                  // Compute target directly from viewport geometry without
                  // factoring in the current inline style (computedTop), which
                  // caused a feedback loop: setting top changed the element's
                  // rendered position, which changed the next calculation,
                  // producing oscillation between set/clear on every tick.
                  // offsetTop is the visual-viewport scroll offset; for a
                  // position:fixed element that tracks the layout viewport
                  // instead of the visual viewport, top must equal offsetTop
                  // to keep the header pinned to the visual viewport top.
                  if (Math.abs(offsetTop) > 1) {
                      headerNav.style.top = Math.round(offsetTop) + 'px';
                  } else {
                      headerNav.style.top = '';
                  }

                  // The nav bar sits at bottom:0. If the visual viewport has
                  // shrunk from the bottom (e.g. on-screen keyboard), push the
                  // nav bar up by the same amount. Idempotent: the target is
                  // derived purely from viewport geometry, not from the current
                  // bottom style or element rect.
                  var navTarget = layoutH - vpBottom;
                  if (Math.abs(navTarget) > 1) {
                      navBar.style.bottom = Math.round(navTarget) + 'px';
                  } else {
                      navBar.style.bottom = '';
                  }
              }
          }

          function handler() {
              if (cleanupCalled) return;
              syncNavs();
          }

          if (window.visualViewport) {
              window.visualViewport.addEventListener('resize', handler);
              window.visualViewport.addEventListener('scroll', handler);
          }
          window.addEventListener('scroll', handler, { passive: true });
          window.addEventListener('resize', handler);
          window.addEventListener('orientationchange', handler);
          container.addEventListener('touchmove', handler, { passive: true });
          container.addEventListener('touchend', handler);
          container.addEventListener('touchstart', handler, { passive: true });

          // Continuous sync — setInterval fires during iOS scroll/zoom (rAF is throttled)
          intervalId = setInterval(function() {
              if (cleanupCalled) return;
              syncNavs();
          }, 50);

          syncNavs();

          function cleanup() {
              cleanupCalled = true;
              if (intervalId) {
                  clearInterval(intervalId);
                  intervalId = null;
              }
              if (window.visualViewport) {
                  window.visualViewport.removeEventListener('resize', handler);
                  window.visualViewport.removeEventListener('scroll', handler);
              }
              window.removeEventListener('scroll', handler);
              window.removeEventListener('resize', handler);
              window.removeEventListener('orientationchange', handler);
              if (container) {
                  container.removeEventListener('touchmove', handler);
                  container.removeEventListener('touchend', handler);
                  container.removeEventListener('touchstart', handler);
              }
              if (headerNav) headerNav.style.top = '';
              if (navBar) navBar.style.bottom = '';
          }

          return { sync: syncNavs, cleanup: cleanup };
      }

      function getOwnerUid(ctx) {
        if (!ctx || !ctx.state) return null;
        return (ctx.state.ownerUid && ctx.state.ownerUid !== '') ? ctx.state.ownerUid : null;
    }

    function isIOSDevice() {
        // Dev toolbar override: force iPad/iOS detection for testing the
        // iOS-specific layout (reader-ios class, CSS fullscreen path, …).
        var dm = window.RenamerDevRefresh && window.RenamerDevRefresh.deviceMode;
        if (dm === 'ipad') return true;
        var ua = navigator.userAgent || navigator.vendor || window.opera || '';
        if (/iPad|iPhone|iPod/.test(ua)) return true;
        if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true;
        return false;
    }

    function isChromeIOS() {
        var ua = navigator.userAgent || navigator.vendor || window.opera || '';
        return /CriOS/.test(ua);
    }

    function isPWAStandalone() {
        // Dev toolbar override: force PWA/standalone detection for testing the
        // auto-fullscreen behaviour, app-height vars and hidden-overflow layout.
        var dm = window.RenamerDevRefresh && window.RenamerDevRefresh.deviceMode;
        if (dm === 'pwa') return true;
        try {
            if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
            if (window.navigator && window.navigator.standalone === true) return true;
        } catch (e) {}
        return false;
    }

    function needsCSSFullscreen() {
        if (isIOSDevice() && !isChromeIOS()) return true;
        var doc = window.document;
        return !(doc.fullscreenEnabled || doc.webkitFullscreenEnabled || doc.mozFullScreenEnabled || doc.msFullscreenEnabled);
    }

    function getFullscreenHeight() {
        if (typeof window !== 'undefined' && window.innerHeight) {
            var offset = isPWAStandalone() ? 30 : 0;
            return (window.innerHeight + offset) + 'px';
        }
        if (typeof screen !== 'undefined' && screen.height) {
            return screen.height + 'px';
        }
        return '100vh';
    }

    var savedViewportContent = null;
    var savedThemeColor = null;

    function enableReaderZoom() {
        var meta = document.querySelector('meta[name="viewport"]');
        if (meta && !savedViewportContent) {
            savedViewportContent = meta.content;
            meta.content = 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=10.0, user-scalable=yes, viewport-fit=cover';
        }
    }

    function setFullscreenTheme() {
        if (!savedThemeColor) {
            var tc = document.querySelector('meta[name="theme-color"]');
            if (tc) {
                savedThemeColor = tc.content;
                tc.setAttribute('content', '#000');
            }
        }
    }

    function restoreTheme() {
        if (savedThemeColor !== null) {
            var tc = document.querySelector('meta[name="theme-color"]');
            if (tc) {
                tc.setAttribute('content', savedThemeColor);
            }
            savedThemeColor = null;
        }
    }

    function restoreViewport() {
        if (savedViewportContent !== null) {
            var meta = document.querySelector('meta[name="viewport"]');
            if (meta) {
                meta.content = savedViewportContent;
            }
            savedViewportContent = null;
        }
        restoreTheme();
    }

    function appendOwnerParam(url, ctx) {
        var ownerUid = getOwnerUid(ctx);
        if (ownerUid) {
            var sep = (url.indexOf('?') !== -1) ? '&' : '?';
            url = url + sep + 'ownerUid=' + encodeURIComponent(ownerUid);
        }
        return url;
    }

    function getReaderStar(filled) {
        if (typeof window !== 'undefined' && window.RenamerIcons) {
            return filled ? window.RenamerIcons.STAR_FILLED : window.RenamerIcons.STAR_OUTLINE;
        }
        return '';
    }

    function getFullscreenLabel(ctx, isFs) {
        var fallback = isFs ? 'Quitter plein écran / Exit fullscreen' : 'Plein écran / Fullscreen';
        if (ctx && ctx.t) {
            return ctx.t(isFs ? 'readerExitFullscreen' : 'readerFullscreen') || fallback;
        }
        return fallback;
    }

    function getFullscreenIcon(isFs) {
        return isFs
            ? (window.RenamerIcons ? window.RenamerIcons.EXPAND : '⛶')
            : (window.RenamerIcons ? window.RenamerIcons.COLLAPSE : '⛷');
    }

    function loadReaderPageFavorites(ctx, filePath) {
        if (!ctx || !filePath) return Promise.resolve([]);
        if (typeof window !== 'undefined' && window.RenamerNavigation) {
            return window.RenamerNavigation.loadPageFavorites(ctx, filePath);
        }
        return ctx.apiRequest(ctx.getBaseUrl() + '/api/reader/favorites?path=' + encodeURIComponent(filePath), {
            method: 'GET'
        }).then(function(body) {
            return (body && body.success && Array.isArray(body.pages)) ? body.pages : [];
        }).catch(function() {
            return [];
        });
    }

    function saveReaderPageFavorites(ctx, filePath, pages) {
        if (!ctx || !filePath) return Promise.resolve(false);
        if (typeof window !== 'undefined' && window.RenamerNavigation) {
            return window.RenamerNavigation.savePageFavorites(ctx, filePath, pages);
        }
        return ctx.apiRequest(ctx.getBaseUrl() + '/api/reader/favorites', {
            method: 'POST',
            body: JSON.stringify({ path: filePath, pages: pages })
        }).then(function(body) {
            return !!(body && body.success);
        }).catch(function() {
            return false;
        });
    }

    function toggleReaderPageFavorite(ctx, filePath, pageNum, makeFavorite) {
         var useNav = (typeof window !== 'undefined' && window.RenamerNavigation);
         var loader = useNav ? window.RenamerNavigation.loadPageFavorites.bind(window.RenamerNavigation) : loadReaderPageFavorites;
         var saver = useNav ? window.RenamerNavigation.savePageFavorites.bind(window.RenamerNavigation) : saveReaderPageFavorites;
         return loader(ctx, filePath).then(function(pages) {
             var newPages = (pages || []).slice();
             var idx = newPages.indexOf(pageNum);
             if (makeFavorite) {
                 if (idx === -1) newPages.push(pageNum);
             } else {
                 if (idx !== -1) newPages.splice(idx, 1);
             }
             newPages.sort(function(a, b) { return a - b; });
             return saver(ctx, filePath, newPages).then(function(result) {
                 if (useNav && result) {
                     window.RenamerNavigation.invalidatePageFavoritesCache(ctx, filePath);
                 }
                 return { success: result, pages: newPages };
             });
         });
     }

     function closestFavoritePage(favorites, target) {
         if (!favorites || !favorites.length) return null;
         var closest = favorites[0];
         var minDiff = Math.abs(favorites[0] - target);
         for (var i = 1; i < favorites.length; i++) {
             var diff = Math.abs(favorites[i] - target);
             if (diff < minDiff) {
                 minDiff = diff;
                 closest = favorites[i];
             }
         }
         return closest;
     }

    function formatElapsedTime(ms) {
        var total = Math.floor(ms / 1000);
        var h = Math.floor(total / 3600);
        var m = Math.floor((total % 3600) / 60);
        var s = total % 60;
        var mm = (m < 10 ? '0' : '') + m;
        var ss = (s < 10 ? '0' : '') + s;
        if (h > 0) {
            var hh = (h < 10 ? '0' : '') + h;
            return hh + ':' + mm + ':' + ss;
        }
        return mm + ':' + ss;
    }

    function pathExt(filePath) {
        var base = String(filePath).replace(/^.*\//, '');
        var idx = base.lastIndexOf('.');
        return idx >= 0 ? base.substring(idx).toLowerCase() : '';
    }

    function getMimeType(ext) {
        var map = {
            '.pdf': 'application/pdf',
            '.cbz': 'application/zip',
            '.cbr': 'application/x-rar-compressed',
            '.epub': 'application/epub+zip',
            '.azw': 'application/vnd.amazon.ebook',
            '.azw3': 'application/vnd.amazon.ebook',
            '.mobi': 'application/x-mobipocket-ebook',
            '.prc': 'application/x-mobipocket-ebook',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.gif': 'image/gif',
            '.webp': 'image/webp',
        };
        return map[ext] || 'application/octet-stream';
    }

    function waitForImageLoad(element, src, pageNum) {
        if (element.complete && element.naturalWidth > 0 && element.src === src) {
            element.loading = 'eager';
            return Promise.resolve();
        }
        element.loading = 'eager';
        return new Promise(function(resolve, reject) {
            var done = false;
            function onLoad() {
                if (done) return;
                done = true;
                cleanup();
                resolve();
            }
            function onError() {
                if (done) return;
                done = true;
                cleanup();
                reject(new Error('Erreur chargement page ' + pageNum));
            }
            function cleanup() {
                element.removeEventListener('load', onLoad);
                element.removeEventListener('error', onError);
            }
            element.addEventListener('load', onLoad, { once: false });
            element.addEventListener('error', onError, { once: false });
            element.src = src;
            setTimeout(function() {
                if (!done) {
                    done = true;
                    cleanup();
                    resolve();
                }
            }, 3000);
        });
    }

    function PdfSource(blob, ctx, filePath) {
        this.type = 'pdf';
        this.blob = blob;
        this.ctx = ctx;
        this.filePath = filePath;
        this.totalPages = 0;
        this._loadPromise = null;
        this._inflight = {};
        this._pdfJsDoc = null;
        this._pdfJsRenderCache = {};
    }

    var PDF_CACHE_MAX = 60;
    var PDF_RENDER_WIDTH = 1920;

    function pdfPageCache(ctx) {
        if (!ctx.state) ctx.state = {};
        if (!ctx.state.pdfPageCache) ctx.state.pdfPageCache = {};
        if (!ctx.state.pdfPageCacheOrder) ctx.state.pdfPageCacheOrder = [];
        return ctx.state.pdfPageCache;
    }

    function pdfPageCacheOrder(ctx) {
        if (!ctx.state) ctx.state = {};
        if (!ctx.state.pdfPageCacheOrder) ctx.state.pdfPageCacheOrder = [];
        return ctx.state.pdfPageCacheOrder;
    }

    function pdfCacheTouch(ctx, key) {
        var order = pdfPageCacheOrder(ctx);
        var idx = order.indexOf(key);
        if (idx !== -1) order.splice(idx, 1);
        order.push(key);
    }

    function pdfCacheEvict(ctx) {
        var cache = pdfPageCache(ctx);
        var order = pdfPageCacheOrder(ctx);
        while (order.length > PDF_CACHE_MAX) {
            var oldKey = order.shift();
            delete cache[oldKey];
        }
    }

    PdfSource.prototype._fetchPage = function(pageNum) {
        var self = this;
        if (self._pdfJsDoc) {
            return Promise.resolve({ success: true, pageCount: self.totalPages, pdfJs: true });
        }
        var cache = pdfPageCache(self.ctx);
        var key = self.filePath + '#' + pageNum;
        if (cache[key]) {
            pdfCacheTouch(self.ctx, key);
            return Promise.resolve({ success: true, dataUrl: cache[key], pageCount: self.totalPages });
        }
        if (self._inflight[key]) return self._inflight[key];
        var promise = self.ctx.apiRequest(appendOwnerParam(self.ctx.getBaseUrl() + '/api/pdf/page?path=' + encodeURIComponent(self.filePath) + '&page=' + pageNum + '&width=' + PDF_RENDER_WIDTH, self.ctx), { method: 'GET' }).then(function(data) {
             if (data && data.success && data.dataUrl) {
                cache[key] = data.dataUrl;
                pdfCacheTouch(self.ctx, key);
                pdfCacheEvict(self.ctx);
            }
            if (data && typeof data.pageCount === 'number') self.totalPages = data.pageCount;
            delete self._inflight[key];
            return data;
        }).catch(function(err) {
            delete self._inflight[key];
            throw err;
        });
        self._inflight[key] = promise;
        return promise;
    };

    PdfSource.prototype.load = function() {
        var self = this;
        if (self._loadPromise) return self._loadPromise;
        self._loadPromise = self._fetchPage(1).then(function(data) {
            if (!data || !data.success) {
                if (data && data.error === 'pdftoppm not found') {
                    return self._initPdfJsFallback();
                }
                if (data && data.error) {
                    return self._initPdfJsFallback().catch(function() {
                        throw new Error(data.error);
                    });
                }
                throw new Error((data && data.error) || 'Erreur chargement PDF');
            }
            self.totalPages = typeof data.pageCount === 'number' && data.pageCount > 0 ? data.pageCount : 0;
            if (self.totalPages === 0) {
                return self._initPdfJsFallback();
            }
            var target = restorePage(self.ctx, self.filePath, self.totalPages);
            if (target > 1) {
                self._fetchPage(target);
            }
        });
        return self._loadPromise;
    };

    PdfSource.prototype._initPdfJsFallback = function() {
        var self = this;
        var blobP;
        if (self.blob) {
            blobP = Promise.resolve(self.blob);
        } else if (typeof window !== 'undefined' && window.RenamerReader && typeof window.RenamerReader.fetchFileBlob === 'function') {
            blobP = window.RenamerReader.fetchFileBlob(self.ctx, self.filePath);
        } else {
            return Promise.reject(new Error('No blob available for PDF.js fallback'));
        }
        return blobP.then(function(blob) {
            if (!blob) {
                console.error('[GenericViewer] EpubSource.load: no blob available for epub fallback');
                throw new Error('No blob for PDF.js fallback');
            }
            return blob.arrayBuffer();
        }).then(function(arrayBuffer) {
            if (!window.pdfjsLib) {
                console.error('[GenericViewer] EpubSource.load: pdf.js library not loaded');
                throw new Error('pdf.js library not loaded');
            }
            var pdfjsLib = window.pdfjsLib;
            console.log('[GenericViewer] EpubSource.load: initializing PDF.js fallback, blob size=' + arrayBuffer.byteLength);
            if (typeof OC !== 'undefined' && OC.generateUrl && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
                pdfjsLib.GlobalWorkerOptions.workerSrc = OC.generateUrl('/apps/renamer/js/pdf.worker.min.js');
            }
            return pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        }).then(function(pdfDoc) {
            self._pdfJsDoc = pdfDoc;
            self.totalPages = pdfDoc.numPages || 0;
            var target = restorePage(self.ctx, self.filePath, self.totalPages);
            if (target > 1) {
                self._fetchPage(target);
            }
            return Promise.resolve();
        });
    };

    PdfSource.prototype.renderPage = function(pageNum, element) {
        var self = this;
        if (self._pdfJsDoc) {
            return self._renderPagePdfJs(pageNum, element);
        }
        return self._fetchPage(pageNum).then(function(data) {
            if (data && data.success && data.dataUrl) {
                return waitForImageLoad(element, data.dataUrl, pageNum);
            }
            return Promise.reject(new Error('No dataUrl for page ' + pageNum));
        });
    };

    PdfSource.prototype._renderPagePdfJs = function(pageNum, canvas) {
        var self = this;
        if (canvas.dataset.loaded === 'true') return Promise.resolve();
        if (self._pdfJsRenderCache[pageNum]) {
            var cached = self._pdfJsRenderCache[pageNum];
            canvas.width = cached.width;
            canvas.height = cached.height;
            var ctx2d = canvas.getContext('2d');
            ctx2d.clearRect(0, 0, canvas.width, canvas.height);
            ctx2d.drawImage(cached.img, 0, 0);
            canvas.dataset.loaded = 'true';
            return Promise.resolve();
        }
        return self._pdfJsDoc.getPage(pageNum).then(function(page) {
            var viewport = page.getViewport({ scale: 1.5 });
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            var ctx2d = canvas.getContext('2d');
            var renderContext = {
                canvasContext: ctx2d,
                viewport: viewport
            };
            return page.render(renderContext).promise;
        }).then(function() {
            canvas.dataset.loaded = 'true';
            self._pdfJsRenderCache[pageNum] = {
                width: canvas.width,
                height: canvas.height,
                img: canvas.cloneNode(true)
            };
        });
    };

    PdfSource.prototype.createPageElement = function() {
        if (this._pdfJsDoc) {
            var canvas = document.createElement('canvas');
            canvas.className = 'reader-page-canvas';
            return canvas;
        }
        var img = document.createElement('img');
        img.className = 'reader-page-img';
        img.alt = 'Page';
        return img;
    };

    PdfSource.prototype.getPageStyle = function() {
        return '';
    };

    PdfSource.prototype.destroy = function() {
        this._inflight = {};
        this._pdfJsRenderCache = {};
        this._loadPromise = null;
    };

    var CBZ_CACHE_MAX = 5;
    var PRELOAD_MARGIN = 5;

    function pathsMatch(a, b) {
        if (!a || !b) return false;
        if (a === b) return true;
        var aNorm = String(a).replace(/^\/+/, '');
        var bNorm = String(b).replace(/^\/+/, '');
        if (aNorm === bNorm) return true;
        var aDec, bDec;
        try { aDec = decodeURIComponent(aNorm); } catch (e) {}
        try { bDec = decodeURIComponent(bNorm); } catch (e) {}
        return (aDec && aDec === bNorm) ||
               (bDec && aNorm === bDec) ||
               (aDec && bDec && aDec === bDec);
    }

    function collectAllFilesFromNode(node) {
        var files = [];
        if (!node || typeof node !== 'object') return files;
        if (Array.isArray(node.files)) files = files.concat(node.files);
        if (Array.isArray(node.children)) {
            node.children.forEach(function(child) {
                files = files.concat(collectAllFilesFromNode(child));
            });
        }
        return files;
    }

    function findContainingNode(node, filePath) {
        if (!node || typeof node !== 'object') return null;
        if (Array.isArray(node.files)) {
            for (var i = 0; i < node.files.length; i++) {
                if (pathsMatch(node.files[i].path, filePath)) {
                    return node;
                }
            }
        }
        if (Array.isArray(node.children)) {
            for (var i = 0; i < node.children.length; i++) {
                var found = findContainingNode(node.children[i], filePath);
                if (found) return found;
            }
        }
        return null;
    }

    function getFilesInCurrentCollection(ctx, filePath) {
        var curCol = ctx.state.currentCollection || ctx.state.readerCurrentCollection;
        if (!curCol || !curCol.rules) return null;
        var containingNode = findContainingNode(curCol.rules, filePath);
        if (containingNode && Array.isArray(containingNode.files)) {
            return sortFilesByName(containingNode.files);
        }
        return sortFilesByName(collectAllFilesFromNode(curCol.rules));
    }

    function sortFilesByName(files) {
        var sorted = files.slice();
        sorted.sort(function(a, b) {
            return (a.name || '').localeCompare(b.name || '', undefined, { numeric: true });
        });
        return sorted;
    }

    function findNextTome(ctx, filePath) {
        if (!ctx || !ctx.state || !filePath) return null;
        var curCol = ctx.state.currentCollection || ctx.state.readerCurrentCollection;
        if (curCol && curCol.rules) {
            var cf = getFilesInCurrentCollection(ctx, filePath);
            if (cf) {
                for (var cj = 0; cj < cf.length; cj++) {
                    if (pathsMatch(cf[cj].path, filePath)) {
                        return cj < cf.length - 1 ? cf[cj + 1] : null;
                    }
                }
            }
        }
        var colList = ctx.state.collections || ctx.state.readerCollections;
        if (Array.isArray(colList)) {
            for (var i = 0; i < colList.length; i++) {
                var col = colList[i];
                if (!col || !col.rules) continue;
                var files = sortFilesByName(collectAllFilesFromNode(col.rules));
                for (var j = 0; j < files.length; j++) {
                    if (pathsMatch(files[j].path, filePath)) {
                        return j < files.length - 1 ? files[j + 1] : null;
                    }
                }
            }
        }
        var scanned = ctx.state.readerScannedFiles;
        if (Array.isArray(scanned) && scanned.length) {
            var s = sortFilesByName(scanned);
            for (var k = 0; k < s.length; k++) {
                if (pathsMatch(s[k].path, filePath)) {
                    return k < s.length - 1 ? s[k + 1] : null;
                }
            }
        }
        return null;
    }

    function findPrevTome(ctx, filePath) {
        if (!ctx || !ctx.state || !filePath) return null;
        var curCol = ctx.state.currentCollection || ctx.state.readerCurrentCollection;
        if (curCol && curCol.rules) {
            var cf = getFilesInCurrentCollection(ctx, filePath);
            if (cf) {
                for (var cj = 0; cj < cf.length; cj++) {
                    if (pathsMatch(cf[cj].path, filePath)) {
                        return cj > 0 ? cf[cj - 1] : null;
                    }
                }
            }
        }
        var colList = ctx.state.collections || ctx.state.readerCollections;
        if (Array.isArray(colList)) {
            for (var i = 0; i < colList.length; i++) {
                var col = colList[i];
                if (!col || !col.rules) continue;
                var files = sortFilesByName(collectAllFilesFromNode(col.rules));
                for (var j = 0; j < files.length; j++) {
                    if (pathsMatch(files[j].path, filePath)) {
                        return j > 0 ? files[j - 1] : null;
                    }
                }
            }
        }
        var scanned = ctx.state.readerScannedFiles;
        if (Array.isArray(scanned) && scanned.length) {
            var s = sortFilesByName(scanned);
            for (var k = 0; k < s.length; k++) {
                if (pathsMatch(s[k].path, filePath)) {
                    return k > 0 ? s[k - 1] : null;
                }
            }
        }
        return null;
    }

    function getTomeInfo(ctx, filePath) {
        var info = { collectionName: '', currentTome: 0, totalTomes: 0 };
        var col = ctx.state.currentCollection || ctx.state.readerCurrentCollection;
        if (col) {
            info.collectionName = col.name || '';
            var sorted = getFilesInCurrentCollection(ctx, filePath) || [];
            info.totalTomes = sorted.length;
            for (var i = 0; i < sorted.length; i++) {
                if (pathsMatch(sorted[i].path, filePath)) {
                    info.currentTome = sorted[i].tome || (i + 1);
                    break;
                }
            }
        }
        if (!info.currentTome && ctx.state.currentTome && ctx.state.currentTome.tome) {
            info.currentTome = ctx.state.currentTome.tome;
        }
        return info;
    }

    function buildHeaderNav(ctx, container, filePath) {
        var tomeInfo = getTomeInfo(ctx, filePath);

        var headerNav = document.createElement('div');
        headerNav.className = 'reader-header-nav';

        var topRow = document.createElement('div');
        topRow.className = 'reader-header-nav-row';

        var backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'reader-header-nav-back';
        backBtn.innerHTML = window.RenamerIcons ? window.RenamerIcons.BACK : '&#8592;';
        backBtn.title = (ctx.t ? ctx.t('readerClose') : '') || 'Fermer';
        backBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerClose') : '') || 'Fermer');
        backBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            if (typeof ctx.closeReader === 'function') {
                ctx.closeReader();
            }
        });
        topRow.appendChild(backBtn);

        var collectionLink = document.createElement('div');
        collectionLink.className = 'reader-header-nav-collection-link';
        collectionLink.style.cssText = 'display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px;border-radius:6px;transition:background 0.2s;';
        collectionLink.onmouseover = function() { this.style.background = 'rgba(168,85,247,0.15)'; };
        collectionLink.onmouseout = function() { this.style.background = 'transparent'; };
        collectionLink.title = (ctx.t ? ctx.t('goToCollection') : '') || 'Aller à la collection';
        collectionLink.setAttribute('aria-label', (ctx.t ? ctx.t('goToCollection') : '') || 'Aller à la collection');
        collectionLink.onclick = function(e) {
            e.stopPropagation();
            e.preventDefault();
            if (ctx.state && ctx.state.currentCollection) {
                var col = ctx.state.currentCollection;
                var lib = ctx.state.currentLibrary;
                if (ctx.state) ctx.state.readerReturnView = null;
                if (typeof ctx.closeReader === 'function') {
                    ctx.closeReader();
                }
                if (window.RenamerLibrary && typeof window.RenamerLibrary.navigateToCollection === 'function') {
                    window.RenamerLibrary.navigateToCollection(col, lib);
                }
            }
        };

        var collectionSpan = document.createElement('span');
        collectionSpan.className = 'reader-header-nav-collection';
        collectionSpan.textContent = tomeInfo.collectionName || '';
        collectionSpan.style.cursor = 'pointer';
        collectionLink.appendChild(collectionSpan);

        var linkIcon = document.createElement('span');
        linkIcon.innerHTML = (window.RenamerLibrary && window.RenamerLibrary.NAVIGATE_SVG) || '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 19 19 12 12 5"></polyline></svg>';
        linkIcon.style.cssText = 'width:14px;height:14px;display:flex;align-items:center;justify-content:center;color:var(--reader-accent-lighter);opacity:0.7;cursor:pointer;';
        collectionLink.appendChild(linkIcon);

        topRow.appendChild(collectionLink);

        var favOnlyBtn = document.createElement('button');
        favOnlyBtn.type = 'button';
        favOnlyBtn.className = 'renamer-btn renamer-btn-secondary reader-favorites-only-btn';
        favOnlyBtn.dataset.action = 'favorites-only';
        favOnlyBtn.dataset.on = 'false';
        favOnlyBtn.title = (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages';
        favOnlyBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages');
        favOnlyBtn.innerHTML = getReaderStar(false);
        favOnlyBtn.style.cssText = 'width:32px;height:32px;font-size:14px;padding:6px;margin-left:auto;';
        topRow.appendChild(favOnlyBtn);

        headerNav.appendChild(topRow);

        var tomeLabel = document.createElement('span');
        tomeLabel.className = 'reader-header-nav-tome';
        if (tomeInfo.totalTomes > 0) {
            var tomeWord = (ctx.t ? ctx.t('tome') : '') || 'Tome';
            tomeLabel.textContent = tomeWord + ' ' + tomeInfo.currentTome + ' / ' + tomeInfo.totalTomes;
        }
        headerNav.appendChild(tomeLabel);

        container.appendChild(headerNav);
        return headerNav;
    }

    function CbzSource(blob, ctx, filePath) {
        this.type = 'cbz';
        this.blob = blob;
        this.ctx = ctx;
        this.filePath = filePath;
        this.zip = null;
        this.imageNames = [];
        this.imageUrls = null;
        this.totalPages = 0;
        this._loadPromise = null;
        this._inflight = {};
        this._lruOrder = [];
    }

    CbzSource.prototype.load = function() {
        var self = this;
        if (self._loadPromise) return self._loadPromise;
        if (typeof JSZip === 'undefined') {
            return Promise.reject(new Error('JSZip non chargé'));
        }
        self._loadPromise = JSZip.loadAsync(self.blob).then(function(zip) {
            self.zip = zip;
            var entries = [];
            for (var name in zip.files) {
                var entry = zip.files[name];
                if (!entry.dir && /\.(jpg|jpeg|png|gif|webp)$/i.test(name)) {
                    entries.push(name);
                }
            }
            entries.sort(function(a, b) { return a.localeCompare(b); });
            if (entries.length === 0) {
                return Promise.reject(new Error('Aucune image trouvée dans le fichier'));
            }
            self.imageNames = entries;
            self.totalPages = entries.length;
            self.imageUrls = new Array(entries.length);
        });
        return self._loadPromise;
    };

    CbzSource.prototype.renderPage = function(pageNum, element) {
        var self = this;
        var cached = self.imageUrls[pageNum - 1];
        if (cached) {
            var idx = self._lruOrder.indexOf(pageNum);
            if (idx !== -1) self._lruOrder.splice(idx, 1);
            self._lruOrder.push(pageNum);
            self._evictLru();
            element.alt = 'Page ' + pageNum;
            element.loading = 'eager';
            return waitForImageLoad(element, cached, pageNum);
        }
        var name = self.imageNames[pageNum - 1];
        if (!name) return Promise.reject(new Error('page inconnue'));
        if (self._inflight[pageNum]) return self._inflight[pageNum];
        var promise = self.zip.file(name).async('blob').then(function(imgBlob) {
            var url = URL.createObjectURL(imgBlob);
            self.imageUrls[pageNum - 1] = url;
            self._lruOrder.push(pageNum);
            element.alt = 'Page ' + pageNum;
            element.loading = 'eager';
            delete self._inflight[pageNum];
            return waitForImageLoad(element, url, pageNum).then(function() {
                self._evictLru();
                return element;
            });
        }).catch(function(err) {
            delete self._inflight[pageNum];
            throw err;
        });
        self._inflight[pageNum] = promise;
        return promise;
    };

    CbzSource.prototype._evictLru = function() {
        var self = this;
        while (self._lruOrder.length > CBZ_CACHE_MAX) {
            var oldPage = self._lruOrder.shift();
            var oldUrl = self.imageUrls[oldPage - 1];
            if (oldUrl) {
                URL.revokeObjectURL(oldUrl);
                self.imageUrls[oldPage - 1] = null;
            }
        }
    };

    CbzSource.prototype.createPageElement = function() {
        var img = document.createElement('img');
        img.className = 'reader-page-img';
        return img;
    };

    CbzSource.prototype.getPageStyle = function() {
        return '';
    };

    CbzSource.prototype.destroy = function() {
        if (this.imageUrls) {
            this.imageUrls.forEach(function(url) { if (url) URL.revokeObjectURL(url); });
            this.imageUrls = [];
        }
        this.imageNames = [];
        this._lruOrder = [];
        this.zip = null;
        this._loadPromise = null;
        this._inflight = {};
    };

    function CbrSource(blob, ctx, filePath) {
        this.type = 'cbr';
        this.blob = blob;
        this.ctx = ctx;
        this.filePath = filePath;
        this.imageNames = [];
        this.imageUrls = null;
        this.totalPages = 0;
        this._loadPromise = null;
        this._inflight = {};
        this._lruOrder = [];
        this.zip = null;
    }

    CbrSource.prototype.load = function() {
        var self = this;
        if (self._loadPromise) return self._loadPromise;
        var headers = {};
        if (typeof OC !== 'undefined' && OC.requestToken) {
            headers['requesttoken'] = OC.requestToken;
        }
        self._loadPromise = fetch(self.ctx.getBaseUrl() + '/api/reader/convert-cbr', {
            method: 'POST',
            credentials: 'same-origin',
            headers: headers,
            body: JSON.stringify({ path: self.filePath, ownerUid: getOwnerUid(self.ctx) || '' })
        }).then(function(r) {
            var contentType = r.headers.get('Content-Type') || '';
            if (!r.ok) {
                return r.json().then(function(data) {
                    var errMsg = data && data.error ? data.error : ('HTTP ' + r.status);
                    throw new Error(errMsg);
                });
            }
            if (contentType.indexOf('application/json') === 0) {
                return r.json().then(function(data) {
                    if (data && data.unavailable) {
                        throw new Error('UNAVAILABLE');
                    }
                    if (!data || !data.success) {
                        throw new Error(data && data.error ? data.error : 'Conversion échouée');
                    }
                    return null;
                });
            }
            return r.blob();
        }).then(function(cbzBlob) {
            if (!cbzBlob) {
                throw new Error('Conversion CBR -> CBZ indisponible : le serveur ne possède pas unrar. Convertissez votre CBR en CBZ manuellement.');
            }
            if (typeof JSZip === 'undefined') {
                throw new Error('JSZip non chargé');
            }
            return JSZip.loadAsync(cbzBlob).then(function(zip) {
                self.zip = zip;
                var entries = [];
                for (var name in zip.files) {
                    var entry = zip.files[name];
                    if (!entry.dir && /\.(jpg|jpeg|png|gif|webp)$/i.test(name)) {
                        entries.push(name);
                    }
                }
                entries.sort(function(a, b) { return a.localeCompare(b); });
                if (entries.length === 0) {
                    throw new Error('Aucune image trouvée dans le fichier CBR');
                }
                self.imageNames = entries;
                self.totalPages = entries.length;
                self.imageUrls = new Array(entries.length);
            });
        });
        return self._loadPromise;
    };

    CbrSource.prototype.renderPage = function(pageNum, element) {
        var self = this;
        var cached = self.imageUrls[pageNum - 1];
        if (cached) {
            var idx = self._lruOrder.indexOf(pageNum);
            if (idx !== -1) self._lruOrder.splice(idx, 1);
            self._lruOrder.push(pageNum);
            self._evictLru();
            element.alt = 'Page ' + pageNum;
            element.loading = 'eager';
            return waitForImageLoad(element, cached, pageNum);
        }
        var name = self.imageNames[pageNum - 1];
        if (!name) return Promise.reject(new Error('page inconnue'));
        if (self._inflight[pageNum]) return self._inflight[pageNum];
        var promise = self.zip.file(name).async('blob').then(function(imgBlob) {
            var url = URL.createObjectURL(imgBlob);
            self.imageUrls[pageNum - 1] = url;
            self._lruOrder.push(pageNum);
            element.alt = 'Page ' + pageNum;
            element.loading = 'eager';
            delete self._inflight[pageNum];
            return waitForImageLoad(element, url, pageNum).then(function() {
                self._evictLru();
                return element;
            });
        }).catch(function(err) {
            delete self._inflight[pageNum];
            throw err;
        });
        self._inflight[pageNum] = promise;
        return promise;
    };

    CbrSource.prototype._evictLru = function() {
        var self = this;
        while (self._lruOrder.length > CBZ_CACHE_MAX) {
            var oldPage = self._lruOrder.shift();
            var oldUrl = self.imageUrls[oldPage - 1];
            if (oldUrl) {
                URL.revokeObjectURL(oldUrl);
                self.imageUrls[oldPage - 1] = null;
            }
        }
    };

    CbrSource.prototype.createPageElement = function() {
        var img = document.createElement('img');
        img.className = 'reader-page-img';
        img.alt = 'Page';
        return img;
    };

    CbrSource.prototype.getPageStyle = function() {
        return '';
    };

    CbrSource.prototype.destroy = function() {
        if (this.imageUrls) {
            this.imageUrls.forEach(function(url) { if (url) URL.revokeObjectURL(url); });
            this.imageUrls = [];
        }
        this.imageNames = [];
        this._lruOrder = [];
        this.zip = null;
        this._loadPromise = null;
        this._inflight = {};
    };

    function ImageSource(blob, ctx, filePath) {
        this.type = 'image';
        this.blob = blob;
        this.ctx = ctx;
        this.filePath = filePath;
        this.imageUrl = null;
        this.totalPages = 1;
    }

    ImageSource.prototype.load = function() {
        var self = this;
        self.imageUrl = URL.createObjectURL(self.blob);
        return Promise.resolve();
    };

    ImageSource.prototype.renderPage = function(pageNum, element) {
        var img = element;
        img.src = this.imageUrl;
        img.alt = this.filePath.replace(/^.*\//, '');
        return Promise.resolve(img);
    };

    ImageSource.prototype.createPageElement = function() {
        var img = document.createElement('img');
        img.className = 'reader-page-img';
        return img;
    };

    ImageSource.prototype.getPageStyle = function() {
        return '';
    };

    ImageSource.prototype.destroy = function() {
        if (this.imageUrl) URL.revokeObjectURL(this.imageUrl);
        this.imageUrl = null;
    };

    function MultiImageSource(blobs, paths, ctx, groupPath) {
        this.type = 'multi-image';
        this.blobs = blobs || [];
        this.paths = paths || [];
        this.ctx = ctx;
        this.groupPath = groupPath;
        this.imageUrls = [];
        this.totalPages = this.blobs.length;
        this._loaded = false;
    }

    MultiImageSource.prototype.load = function() {
        var self = this;
        var urls = [];
        for (var i = 0; i < self.blobs.length; i++) {
            urls.push(URL.createObjectURL(self.blobs[i]));
        }
        self.imageUrls = urls;
        self._loaded = true;
        return Promise.resolve();
    };

    MultiImageSource.prototype.renderPage = function(pageNum, element) {
        var img = element;
        img.src = this.imageUrls[pageNum - 1];
        img.alt = this.paths[pageNum - 1].replace(/^.*\//, '');
        return Promise.resolve(img);
    };

    MultiImageSource.prototype.createPageElement = function() {
        var img = document.createElement('img');
        img.className = 'reader-page-img';
        return img;
    };

    MultiImageSource.prototype.getPageStyle = function() {
        return '';
    };

    MultiImageSource.prototype.destroy = function() {
        for (var i = 0; i < this.imageUrls.length; i++) {
            URL.revokeObjectURL(this.imageUrls[i]);
        }
        this.imageUrls = [];
    };

    function EpubSource(blob, ctx, filePath) {
        this.type = 'epub';
        this.blob = blob;
        this.ctx = ctx;
        this.filePath = filePath;
        this.book = null;
        this.rendition = null;
        this._blobUrl = null;
        this.navMode = null;
        this._onLocationsReady = null;
        this._locationsReady = false;
        this._suppressProgressSave = false;
        this._contentEventHandler = null;
    }

    EpubSource.prototype.load = function() {
        var self = this;
        console.log('[GenericViewer] EpubSource.load: path="' + self.filePath + '"');
        if (typeof window.ePub !== 'undefined') {
            console.log('[GenericViewer] EpubSource.load: ePub already loaded, resolving immediately');
            return Promise.resolve();
        }
        return new Promise(function(resolve, reject) {
            var baseUrl = '';
            if (typeof OC !== 'undefined' && OC.getBaseUrl) {
                baseUrl = OC.getBaseUrl();
            } else if (self.ctx && typeof self.ctx.getBaseUrl === 'function') {
                baseUrl = self.ctx.getBaseUrl().replace(/\/$/, '');
            }
            var script = document.createElement('script');
            script.src = baseUrl + '/js/epub.min.js';
            script.onload = function() {
                if (window.ePub) { resolve(); } else { reject(new Error('epub.js non disponible')); }
            };
            script.onerror = function() { reject(new Error('Impossible de charger epub.js')); };
            document.head.appendChild(script);
        });
    };

    EpubSource.prototype.render = function(container) {
        var self = this;
        console.log('[GenericViewer] EpubSource.render: path="' + self.filePath + '" container=' + (container ? 'present' : 'null'));
        if (!window.ePub) {
            console.error('[GenericViewer] EpubSource.render: ePub library not available');
            return Promise.reject(new Error('epub.js non disponible'));
        }
        var book = window.ePub(self.blob);
        self.book = book;

        var rendition = book.renderTo(container, {
            width: '100%',
            height: '100%',
            method: 'default',
            allowScriptedContent: true
        });
        self.rendition = rendition;
        self.navMode = 'paginated';

        if (rendition.hooks && rendition.hooks.content && typeof rendition.hooks.content.register === 'function') {
            rendition.hooks.content.register(function(contents) {
                try {
                    var doc = contents && contents.document;
                    if (!doc || doc._renamerEpubHooked) return;
                    doc._renamerEpubHooked = true;
                    ['mousemove', 'click', 'keydown', 'touchstart', 'touchend'].forEach(function(type) {
                        doc.addEventListener(type, function(ev) {
                            if (typeof self._contentEventHandler === 'function') {
                                self._contentEventHandler(type, ev, contents);
                            }
                        });
                    });
                    doc.addEventListener('contextmenu', function(ev) {
                        ev.preventDefault();
                        if (typeof self._contentEventHandler === 'function') {
                            self._contentEventHandler('contextmenu', ev, contents);
                        }
                    });
                    var lpTimer = null;
                    var lpX = 0;
                    var lpY = 0;
                    doc.addEventListener('touchstart', function(ev) {
                        if (!ev.touches || ev.touches.length !== 1) return;
                        lpX = ev.touches[0].clientX;
                        lpY = ev.touches[0].clientY;
                        if (lpTimer) clearTimeout(lpTimer);
                        lpTimer = setTimeout(function() {
                            lpTimer = null;
                            if (typeof self._contentEventHandler === 'function') {
                                self._contentEventHandler('longpress', { clientX: lpX, clientY: lpY }, contents);
                            }
                        }, 600);
                    }, { passive: true });
                    doc.addEventListener('touchmove', function(ev) {
                        if (!lpTimer || !ev.touches || !ev.touches.length) return;
                        if (Math.abs(ev.touches[0].clientX - lpX) > 15 || Math.abs(ev.touches[0].clientY - lpY) > 15) {
                            clearTimeout(lpTimer);
                            lpTimer = null;
                        }
                    }, { passive: true });
                    function cancelLp() {
                        if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
                    }
                    doc.addEventListener('touchend', cancelLp);
                    doc.addEventListener('touchcancel', cancelLp);
                } catch (e) {}
            });
        }

        var readyTimeout = setTimeout(function() {
            console.error('[GenericViewer] EpubSource.render: book.ready timed out after 15s, path="' + self.filePath + '"');
            if (self.rendition && self.rendition.destroy) {
                try { self.rendition.destroy(); } catch (e) {}
            }
            if (self.book && self.book.destroy) {
                try { self.book.destroy(); } catch (e) {}
            }
        }, 15000);

        book.ready.then(function() {
            clearTimeout(readyTimeout);
            console.log('[GenericViewer] EpubSource.render: book ready, calling rendition.display() for "' + self.filePath + '"');
            rendition.display().catch(function(err) {
                console.error('[GenericViewer] EpubSource.render: rendition.display() failed:', err && err.message ? err.message : String(err));
            }).then(function() {
                if (!book.locations || typeof book.locations.generate !== 'function') {
                    console.warn('[GenericViewer] EpubSource.render: book.locations.generate not available');
                    return;
                }
                console.log('[GenericViewer] EpubSource.render: generating epub locations');
                book.locations.generate(1000).then(function(generatedLocations) {
                    self._locationsArray = generatedLocations;
                    self._locationsReady = true;
                    console.log('[GenericViewer] EpubSource.render: locations generated, total=' + (book.locations.total || 'unknown'));
                    if (typeof self._onLocationsReady === 'function') {
                        try { self._onLocationsReady(); } catch (e) {}
                    }
                }).catch(function(err) {
                    console.warn('[GenericViewer] EpubSource.render: locations.generate failed:', err.message);
                });
            });
        }).catch(function(err) {
            clearTimeout(readyTimeout);
            console.error('[GenericViewer] EpubSource.render: book.ready failed:', err && err.message ? err.message : String(err));
        });
        rendition.on('relocated', function(loc) {
            var pct = (loc && loc.percentage) ? loc.percentage : 0;
            var startIdx = (loc && loc.start && loc.start.index !== undefined) ? loc.start.index : -1;
            var startLoc = (loc && loc.start && loc.start.location !== undefined) ? loc.start.location : -1;
            var startPct = (loc && loc.start && loc.start.percentage !== undefined) ? loc.start.percentage : 0;
            console.log('[GenericViewer] EpubSource.render: relocated, percentage=' + pct + ' start.index=' + startIdx + ' start.location=' + startLoc + ' start.percentage=' + startPct + ' for "' + self.filePath + '"');
            if (self.ctx && self.ctx.state && typeof self.ctx.saveProgress === 'function') {
                if (self.ctx.state.readerBrowsingMode) return;
                if (self._suppressProgressSave) {
                    console.log('[GenericViewer] EpubSource.render: progress save suppressed (restore pending) loc=' + startLoc + ' index=' + startIdx);
                    return;
                }
                var rawPct = null;
                var locationsReady = !!(book.locations && typeof book.locations.total === 'number' && book.locations.total > 0);
                if (locationsReady && loc && loc.start && typeof loc.start.percentage === 'number') rawPct = loc.start.percentage;
                else if (!locationsReady && typeof pct === 'number' && pct > 0) rawPct = pct;
                var savePct;
                if (rawPct !== null) {
                    savePct = Math.max(0, Math.min(100, Math.round(rawPct * 100)));
                } else if (startIdx >= 0) {
                    var firstIdx = 0;
                    var lastIdx = 0;
                    try {
                        var firstItem = book.spine && typeof book.spine.first === 'function' ? book.spine.first() : null;
                        var lastItem = book.spine && typeof book.spine.last === 'function' ? book.spine.last() : null;
                        if (firstItem && typeof firstItem.index === 'number') firstIdx = firstItem.index;
                        if (lastItem && typeof lastItem.index === 'number') lastIdx = lastItem.index;
                    } catch (e) {}
                    if (!(lastIdx > firstIdx)) lastIdx = firstIdx + Math.max(1, (book.spine && book.spine.length) ? book.spine.length - 1 : 1);
                    savePct = Math.max(0, Math.min(100, Math.round(((startIdx - firstIdx) / (lastIdx - firstIdx)) * 100)));
                } else {
                    return;
                }
                self.ctx.state.readerCurrentPage = savePct;
                self.ctx.saveProgress(self.filePath, 'epub_percent', savePct, 100);
                console.log('[GenericViewer] EpubSource.render: saved progress=' + savePct + '% for "' + self.filePath + '"');
            }
        });

        var raceTimeoutId = null;
        return Promise.race([
            book.ready,
            new Promise(function(resolve, reject) {
                raceTimeoutId = setTimeout(function() {
                    console.error('[GenericViewer] EpubSource.render: book.ready timed out after 15s, path="' + self.filePath + '"');
                    if (self.rendition && self.rendition.destroy) {
                        try { self.rendition.destroy(); } catch (e) {}
                    }
                    if (self.book && self.book.destroy) {
                        try { self.book.destroy(); } catch (e) {}
                    }
                    reject(new Error('Timeout: epub.js n\'a pas réussi à charger le fichier après 15 secondes'));
                }, 15000);
            })
        ]).then(function() {
            if (raceTimeoutId) { clearTimeout(raceTimeoutId); raceTimeoutId = null; }
            clearTimeout(readyTimeout);
            console.log('[GenericViewer] EpubSource.render: book ready, path="' + self.filePath + '"');
            return book;
        });
    };

    EpubSource.prototype.destroy = function() {
        if (this.rendition && this.rendition.destroy) {
            try { this.rendition.destroy(); } catch (e) {}
        }
        if (this.book && this.book.destroy) {
            try { this.book.destroy(); } catch (e) {}
        }
        this.rendition = null;
        this.book = null;
    };

    function createSource(ext, blob, ctx, filePath) {
        console.log('[GenericViewer] createSource: ext="' + ext + '" path="' + filePath + '" blob=' + (blob ? 'present' : 'null'));
        if (ext === '.pdf') return new PdfSource(blob, ctx, filePath);
        if (ext === '.cbz') return new CbzSource(blob, ctx, filePath);
        if (ext === '.cbr') return new CbrSource(blob, ctx, filePath);
        if (/\.(jpe?g|png|gif|webp)$/i.test(ext)) return new ImageSource(blob, ctx, filePath);
        if (ext === '.epub') return new EpubSource(blob, ctx, filePath);
        if (ext === '.azw' || ext === '.azw3' || ext === '.mobi' || ext === '.prc') return new EpubSource(blob, ctx, filePath);
        console.warn('[GenericViewer] Unsupported extension "' + ext + '" for file "' + filePath + '" — no source handler available');
        return null;
    }

    function getBookmarks(ctx) {
        var s = ctx && ctx.state;
        if (!s) return {};
        return s.bookmarks || s.readerBookmarks || {};
    }

    function saveProgress(ctx, filePath, pageType, currentPage, totalPages) {
        if (ctx && ctx.saveProgress) {
            ctx.saveProgress(filePath, pageType, currentPage, totalPages);
        } else if (ctx && ctx.apiRequest && ctx.getBaseUrl) {
            ctx.apiRequest(ctx.getBaseUrl() + '/api/reader/progress', {
                method: 'POST',
                body: JSON.stringify({ path: filePath, type: pageType, value: currentPage, total: totalPages })
            }).catch(function() {});
        }
    }

    function markTomeAsRead(ctx, filePath, totalPages) {
        if (!totalPages || totalPages <= 0) totalPages = 0;
        saveProgress(ctx, filePath, 'read', totalPages, totalPages);
    }

    function eraseProgressForFile(ctx, filePath) {
        if (!ctx) return;
        var bm = getBookmarks(ctx);
        if (bm && bm[filePath]) {
            delete bm[filePath];
        }
        if (ctx.state && ctx.state.readerBookmarks && ctx.state.readerBookmarks[filePath]) {
            delete ctx.state.readerBookmarks[filePath];
        }
        if (ctx.state && ctx.state.bookmarks && ctx.state.bookmarks[filePath]) {
            delete ctx.state.bookmarks[filePath];
        }
        if (ctx.apiRequest && ctx.getBaseUrl) {
            ctx.apiRequest(ctx.getBaseUrl() + '/api/reader/progress', {
                method: 'DELETE',
                body: JSON.stringify({ path: filePath })
            }).catch(function() {});
        }
    }

    function eraseProgressBeforeTome(ctx, targetPath, currentPath) {
        if (!ctx || !ctx.state) return;
        var cf = getFilesInCurrentCollection(ctx, targetPath);
        if (!cf) return;
        if (cf.length) {
            var targetIdx = -1;
            var currentIdx = -1;
            for (var i = 0; i < cf.length; i++) {
                if (pathsMatch(cf[i].path, targetPath)) targetIdx = i;
                if (pathsMatch(cf[i].path, currentPath)) currentIdx = i;
            }
            if (targetIdx >= 0 && currentIdx > targetIdx) {
                for (var j = targetIdx + 1; j <= currentIdx; j++) {
                    eraseProgressForFile(ctx, cf[j].path);
                }
            }
        }
    }

    function markTomeAndEarlierAsRead(ctx, filePath, totalPages) {
        if (!ctx || !ctx.state) return;
        if (ctx.state.readerBrowsingMode) return;
        markTomeAsRead(ctx, filePath, totalPages);
        var cf = getFilesInCurrentCollection(ctx, filePath);
        if (!cf) return;
        if (cf.length) {
            var found = -1;
            for (var i = 0; i < cf.length; i++) {
                if (pathsMatch(cf[i].path, filePath)) { found = i; break; }
            }
            if (found > 0) {
                for (var j = 0; j < found; j++) {
                    var prevFile = cf[j];
                    var prevBm = getBookmarks(ctx)[prevFile.path];
                    if (!prevBm || prevBm.type !== 'read') {
                        var t = (prevBm && prevBm.total) ? prevBm.total : 0;
                        markTomeAsRead(ctx, prevFile.path, t);
                    }
                }
            }
        }
    }

    function restorePage(ctx, filePath, totalPages) {
        var savedBm = getBookmarks(ctx)[filePath];
        if (savedBm && savedBm.value > 0 && savedBm.value <= totalPages) {
            return savedBm.value;
        }
        return 1;
    }

    function createSwipeNav(element, handlers) {
        if (!element) return { destroy: function() {} };
        var onPrev = handlers.onPrev || function() {};
        var onNext = handlers.onNext || function() {};
        var onSwipeStart = handlers.onSwipeStart || function() {};
        var isEnabled = handlers.isEnabled || function() { return true; };

        var START_THRESHOLD = 30;
        var MAX_DURATION = 600;
        var startX = 0, startY = 0, startTime = 0, tracking = false;

        function isInPageSelector(e) {
            return !!(e && e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay'));
        }

        function onTouchStart(e) {
            if (isInPageSelector(e)) return;
            if (!isEnabled()) return;
            if (e.touches && e.touches.length === 1) {
                var t = e.touches[0];
                startX = t.clientX;
                startY = t.clientY;
                startTime = Date.now();
                tracking = true;
                if (onSwipeStart) onSwipeStart();
            }
        }

        function onTouchMove() {
            if (!tracking) return;
        }

        function onTouchEnd(e) {
            if (isInPageSelector(e)) { tracking = false; return; }
            if (!tracking || !isEnabled()) {
                tracking = false;
                return;
            }
            tracking = false;
            var deltaX = 0, deltaY = 0;
            if (e.changedTouches && e.changedTouches.length > 0) {
                var t = e.changedTouches[0];
                deltaX = t.clientX - startX;
                deltaY = t.clientY - startY;
            }
            var elapsed = Date.now() - startTime;
            var isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);
            if (isHorizontal && Math.abs(deltaX) > START_THRESHOLD && elapsed < MAX_DURATION) {
                if (deltaX > 0) {
                    onPrev();
                } else {
                    onNext();
                }
            }
        }

        var mouseDownX = 0, mouseDownY = 0, mouseDownTime = 0, mouseDragging = false;
        var MOUSE_THRESHOLD = 10;
        var MOUSE_MAX_DURATION = 1500;

        function onMouseDown(e) {
            if (isInPageSelector(e)) return;
            if (!isEnabled()) return;
            if (e.button !== 0) return;
            if (e.target && (e.target.classList.contains('reader-page-img') || e.target.classList.contains('reader-page-canvas'))) {
                e.preventDefault();
            }
            mouseDownX = e.clientX;
            mouseDownY = e.clientY;
            mouseDownTime = Date.now();
            mouseDragging = true;
        }

        function onMouseMove() {
            if (!mouseDragging) return;
        }

        function onMouseUp(e) {
            if (!mouseDragging) return;
            mouseDragging = false;
            if (!isEnabled()) return;
            var deltaX = e.clientX - mouseDownX;
            var deltaY = e.clientY - mouseDownY;
            var elapsed = Date.now() - mouseDownTime;
            var isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);
            if (isHorizontal && Math.abs(deltaX) > MOUSE_THRESHOLD && elapsed < MOUSE_MAX_DURATION) {
                if (deltaX > 0) {
                    onPrev();
                } else {
                    onNext();
                }
            }
        }

        var touchOpts = { passive: true };
        var mouseOpts = { passive: false };
        element.addEventListener('touchstart', onTouchStart, touchOpts);
        element.addEventListener('touchmove', onTouchMove, touchOpts);
        element.addEventListener('touchend', onTouchEnd, touchOpts);
        element.addEventListener('mousedown', onMouseDown, mouseOpts);
        document.addEventListener('mousemove', onMouseMove, mouseOpts);
        document.addEventListener('mouseup', onMouseUp, mouseOpts);

        return {
            destroy: function() {
                element.removeEventListener('touchstart', onTouchStart, touchOpts);
                element.removeEventListener('touchmove', onTouchMove, touchOpts);
                element.removeEventListener('touchend', onTouchEnd, touchOpts);
                element.removeEventListener('mousedown', onMouseDown, mouseOpts);
                document.removeEventListener('mousemove', onMouseMove, mouseOpts);
                document.removeEventListener('mouseup', onMouseUp, mouseOpts);
            }
        };
    }

    function createClickNavZone(element, handlers) {
        if (!element) return { destroy: function() {} };
        var onPrev = handlers.onPrev || function() {};
        var onNext = handlers.onNext || function() {};
        var isEnabled = handlers.isEnabled || function() { return true; };
        var ZONE = 0.2;

        function onClick(e) {
            if (e && e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) return;
            if (!isEnabled(e)) return;
            var rect = element.getBoundingClientRect();
            var viewportWidth = element.clientWidth || rect.width || window.innerWidth || document.documentElement.clientWidth;
            var translateX = 0;
            var computedTransform = window.getComputedStyle(element).transform;
            if (computedTransform && computedTransform !== 'none') {
                var matrixParts = computedTransform.match(/matrix(?:3d)?\(([^)]+)\)/);
                if (matrixParts) {
                    var matrixValues = matrixParts[1].split(',');
                    translateX = parseFloat(matrixValues.length >= 12 ? matrixValues[12] : matrixValues[4]) || 0;
                }
            }
            var x = e.clientX - rect.left + translateX;
            var zoneWidth = viewportWidth * ZONE;
            if (x < zoneWidth) {
                console.log('[GenericViewer] clickZone: elementRect.left=' + Math.round(rect.left) + ' width=' + Math.round(viewportWidth) + ' clientX=' + e.clientX + ' relX=' + Math.round(x) + ' zoneWidth=' + Math.round(zoneWidth) + ' -> prev');
                onPrev();
                e.stopPropagation();
            } else if (x > viewportWidth - zoneWidth) {
                console.log('[GenericViewer] clickZone: elementRect.left=' + Math.round(rect.left) + ' width=' + Math.round(viewportWidth) + ' clientX=' + e.clientX + ' relX=' + Math.round(x) + ' zoneWidth=' + Math.round(zoneWidth) + ' -> next');
                onNext();
                e.stopPropagation();
            }
        }

        element.addEventListener('click', onClick, true);
        return {
            destroy: function() {
                element.removeEventListener('click', onClick, true);
            }
        };
    }

    function initReaderSettingsPanel(ctx, options) {
        var nav = options.nav;
        var buttonGroup = options.buttonGroup;
        var container = options.container;
        var state = options.state;
        var clearHideTimer = options.clearHideTimer;
        var resumeInactivity = options.resumeInactivity;
        var settingsButtons = options.settingsButtons || [];

        var SETTINGS_GEAR_SVG = (window.RenamerIcons && window.RenamerIcons.SETTINGS_GEAR) || '';
        var settingsLabel = (ctx && ctx.t ? ctx.t('readerSettings') : '') || 'Settings';

        var settingsBtn = document.createElement('button');
        settingsBtn.type = 'button';
        settingsBtn.className = 'renamer-btn renamer-btn-secondary reader-settings-btn';
        settingsBtn.innerHTML = SETTINGS_GEAR_SVG || '⚙';
        settingsBtn.title = settingsLabel;
        settingsBtn.setAttribute('aria-label', settingsLabel);
        settingsBtn.dataset.state = 'closed';

        var panel = document.createElement('div');
        panel.className = 'reader-settings-panel';
        panel.setAttribute('role', 'group');
        panel.setAttribute('aria-label', settingsLabel);

        var navGroup = document.createElement('div');
        navGroup.className = 'reader-nav-group';
        if (settingsButtons.length > 0) {
            settingsButtons.forEach(function(btn) {
                navGroup.appendChild(btn);
            });
        } else {
            var placeholder = document.createElement('span');
            placeholder.className = 'reader-settings-placeholder';
            placeholder.textContent = (ctx && ctx.t ? (ctx.t('readerSettingsPlaceholder') || 'Bientôt') : 'Bientôt');
            navGroup.appendChild(placeholder);
        }
        panel.appendChild(navGroup);

        buttonGroup.appendChild(settingsBtn);
        nav.appendChild(panel);

        var outsideListener = null;
        var closeTimer = null;

        function openSettings() {
            if (state.active) return;
            if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
            state.active = true;
            settingsBtn.dataset.state = 'open';
            if (typeof clearHideTimer === 'function') clearHideTimer();
            if (container) container.classList.remove('reader-cursor-hidden');
            if (nav) nav.classList.add('reader-nav-settings-open');
            panel.classList.add('reader-settings-open');
            panel.style.height = '0';
            requestAnimationFrame(function() {
                panel.style.height = panel.scrollHeight + 'px';
            });
            attachOutside();
        }

        function closeSettings() {
            if (!state.active) return;
            state.active = false;
            settingsBtn.dataset.state = 'closed';
            panel.style.height = '0';
            if (closeTimer) clearTimeout(closeTimer);
            closeTimer = setTimeout(function() {
                closeTimer = null;
                panel.classList.remove('reader-settings-open');
                if (nav) nav.classList.remove('reader-nav-settings-open');
                panel.style.height = '';
            }, 300);
            detachOutside();
            if (typeof resumeInactivity === 'function') resumeInactivity();
        }

        function toggleSettings(e) {
            if (e) { e.stopPropagation(); }
            if (state.active) {
                closeSettings();
            } else {
                openSettings();
            }
        }

        function onDocumentClick(e) {
            if (!state.active) return;
            if (!nav) return;
            if (nav.contains(e.target)) return;
            if (e.target === settingsBtn) return;
            closeSettings();
            e.stopPropagation();
        }

        function attachOutside() {
            if (outsideListener) return;
            outsideListener = onDocumentClick;
            document.addEventListener('click', onDocumentClick, true);
        }

        function detachOutside() {
            if (!outsideListener) return;
            document.removeEventListener('click', outsideListener, true);
            outsideListener = null;
        }

        settingsBtn.addEventListener('click', toggleSettings);

        return {
            button: settingsBtn,
            panel: panel,
            toggle: toggleSettings,
            open: openSettings,
            close: closeSettings,
        destroy: function() {
            closeSettings();
            if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
            detachOutside();
        }
        };
    }

    function buildReaderUI(ctx, container, source, filePath) {
        var totalPages = source.totalPages;
        container.innerHTML = '';

        var fitMode = 'contain';
        var isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        var currentZoom = 1.0;
        var hideTimer = null;
        var readerSettingsState = { active: false };
        var favoritesOnlyMode = false;
        var favoritePages = [];
        var favoritesLoaded = false;
        var navsHidden = false;
        var suppressNextClick = false;
        var contextMenuOpen = false;
        var longPressTimer = null;
        var PREV_SVG = window.RenamerIcons ? window.RenamerIcons.BACK : '←';
        var NEXT_SVG = window.RenamerIcons ? window.RenamerIcons.POPUP_ARROW : '→';
        var CLOSE_SVG = window.RenamerIcons ? window.RenamerIcons.CLOSE : '×';

        container.classList.add('reader-container');
        document.body.classList.add('reader-navs-viewport');
         buildHeaderNav(ctx, container, filePath);
         var headerNavEl = container.querySelector('.reader-header-nav');
         if (headerNavEl) neutralizeAncestorTransforms(headerNavEl);

        var favoritesOnlyModeToggle = container.querySelector('.reader-favorites-only-btn');

        var pagesContainer = document.createElement('div');
        pagesContainer.className = 'reader-pages reader-pages-slider';
        container.appendChild(pagesContainer);

        var noFavoritesOverlay = document.createElement('div');
        noFavoritesOverlay.className = 'reader-no-favorites-overlay';
        noFavoritesOverlay.id = 'reader-no-favorites-overlay';
        var noFavIcon = document.createElement('div');
        noFavIcon.className = 'reader-no-favorites-icon';
        noFavIcon.innerHTML = getReaderStar(false);
        var noFavText = document.createElement('div');
        noFavText.className = 'reader-no-favorites-text';
        noFavText.textContent = (ctx.t ? ctx.t('readerNoPageFavorites') : '') || 'No favorite pages';
        noFavoritesOverlay.appendChild(noFavIcon);
        noFavoritesOverlay.appendChild(noFavText);
        container.appendChild(noFavoritesOverlay);

        function showNoFavoritesOverlay() {
            noFavoritesOverlay.classList.add('reader-no-favorites-visible');
        }

        function hideNoFavoritesOverlay() {
            noFavoritesOverlay.classList.remove('reader-no-favorites-visible');
        }

        var currentPage = restorePage(ctx, filePath, totalPages);
        var nextTome = findNextTome(ctx, filePath);
        var prevTome = findPrevTome(ctx, filePath);
        var collectionFiles = getFilesInCurrentCollection(ctx, filePath) || [];
        var hasCollection = !!collectionFiles.length;
        var preloadStarted = false;
        var direction = 'horizontal';

        function updateLayout(dir) {
            direction = dir;
            pagesContainer.classList.toggle('reader-pages-vertical', dir === 'vertical');
            goToPage(currentPage);
        }

        function goToPage(page) {
            var offset = -(computeOffset(page)) * 100;
            if (direction === 'horizontal') {
                pagesContainer.style.transform = 'translateX(' + offset + '%)';
            } else {
                pagesContainer.style.transform = 'translateY(' + offset + '%)';
            }
            if (pageLabel) pageLabel.textContent = page + ' / ' + totalPages;
            updateNavButtons();
        }

        function doSaveProgress() {
            if (ctx.state && ctx.state.readerBrowsingMode) return;
            if (currentPage >= totalPages && totalPages > 0) {
                var existing = getBookmarks(ctx)[filePath];
                if (!existing || existing.type !== 'read') {
                    markTomeAsRead(ctx, filePath, totalPages);
                }
            } else {
                var existingBm = getBookmarks(ctx)[filePath];
                if (existingBm && existingBm.type === 'read') return;
                saveProgress(ctx, filePath, 'reader_page', currentPage, totalPages);
            }
        }

        function updateExploreToggle() {
            if (exploreToggle) {
                exploreToggle.dataset.browsingMode = ctx.state && ctx.state.readerBrowsingMode ? 'true' : 'false';
                if (ctx.state && ctx.state.readerBrowsingMode) {
                    exploreToggle.classList.add('reader-explore-active');
                } else {
                    exploreToggle.classList.remove('reader-explore-active');
                }
            }
        }

        var RENDER_RADIUS = 2;

        function computeOffset(page) {
            if (!favoritesOnlyMode || !favoritePages.length) return page - 1;
            var idx = 0;
            for (var i = 0; i < favoritePages.length; i++) {
                if (favoritePages[i] < page) idx++;
            }
            return idx;
        }

        function isPageFavorite(page) {
            return favoritePages.indexOf(page) !== -1;
        }

        function nextFavoritePage(after) {
            for (var i = 0; i < favoritePages.length; i++) {
                if (favoritePages[i] > after) return favoritePages[i];
            }
            return null;
        }

        function prevFavoritePage(before) {
            for (var i = favoritePages.length - 1; i >= 0; i--) {
                if (favoritePages[i] < before) return favoritePages[i];
            }
            return null;
        }

         function syncFavoritesOnlyButtons() {
            var on = favoritesOnlyMode;
            if (favoritesOnlyModeToggle) {
                favoritesOnlyModeToggle.dataset.on = on ? 'true' : 'false';
                favoritesOnlyModeToggle.innerHTML = getReaderStar(on);
            }
            var selectorBtn = document.querySelector('.reader-favorites-only-btn[data-action="selector-favorites-only"]');
            if (selectorBtn) {
                selectorBtn.dataset.on = on ? 'true' : 'false';
                selectorBtn.innerHTML = getReaderStar(on);
            }
            var ctxBtn = document.getElementById('reader-ctx-favorites-only');
            if (ctxBtn) {
                ctxBtn.dataset.on = on ? 'true' : 'false';
                var ctxStar = getReaderStar(on);
                var ctxLabelSpan = ctxBtn.querySelector('#reader-ctx-fav-only-label');
                var ctxLabel = on
                    ? ((ctx.t ? ctx.t('readerCtxFavOnlyClassic') : '') || 'Affichage classique')
                    : ((ctx.t ? ctx.t('readerCtxFavOnlyShow') : '') || 'Afficher favoris');
                ctxBtn.innerHTML = '<span class="reader-ctx-icon">' + ctxStar + '</span><span id="reader-ctx-fav-only-label">' + ctxLabel + '</span>';
                ctxBtn.setAttribute('aria-label', ctxLabel);
                ctxBtn.classList.toggle('reader-ctx-active', on);
            }
            var grid = document.getElementById('reader-page-selector-grid');
            if (grid) {
                var showEmpty = favoritesOnlyMode && !favoritePages.length;
                var allBtns = grid.querySelectorAll('.reader-page-selector-btn');
                allBtns.forEach(function(b) {
                    var pn = parseInt(b.dataset.page, 10);
                    if (showEmpty) {
                        b.style.display = 'none';
                    } else if (favoritesOnlyMode && favoritePages.length) {
                        b.style.display = favoritePages.indexOf(pn) !== -1 ? '' : 'none';
                    } else {
                        b.style.display = '';
                    }
                });
                var noFavGridOverlay = grid.querySelector('.reader-no-favorites-grid-overlay');
                if (noFavGridOverlay) {
                    noFavGridOverlay.style.display = showEmpty ? 'flex' : 'none';
                }
                grid.classList.toggle('reader-grid-no-favorites', showEmpty);
            }
        }

        function refreshFavorites() {
            return loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                favoritePages = (favPages || []).slice().sort(function(a, b) { return a - b; });
                favoritesLoaded = true;
                refreshPageStar();
                if (favoritesOnlyModeToggle) {
                    favoritesOnlyModeToggle.dataset.active = favoritePages.length ? 'true' : 'false';
                    favoritesOnlyModeToggle.classList.toggle('reader-favorites-only-empty', !favoritePages.length);
                }
                if (favoritePages.length) {
                    hideNoFavoritesOverlay();
                } else if (favoritesOnlyMode) {
                    showNoFavoritesOverlay();
                } else {
                    hideNoFavoritesOverlay();
                }
                if (favoritesOnlyMode) {
                    if (!favoritePages.length) {
                        favoritesOnlyMode = false;
                        syncFavoritesOnlyButtons();
                        syncSlidesVisibility();
                    } else {
                        syncSlidesVisibility();
                        goToPage(currentPage);
                    }
                }
                syncStarStatesInSelector();
                syncFavoritesOnlyButtons();
                applyFavOnlyGridFilter();
                return favoritePages;
            }).catch(function() {
                favoritesLoaded = true;
                refreshPageStar();
                return favoritePages;
            });
        }

        function applyFavOnlyGridFilter() {
            var grid = document.getElementById('reader-page-selector-grid');
            if (!grid) return;
            var showEmpty = favoritesOnlyMode && !favoritePages.length;
            var allBtns = grid.querySelectorAll('.reader-page-selector-btn');
            allBtns.forEach(function(b) {
                var pn = parseInt(b.dataset.page, 10);
                if (showEmpty) {
                    b.style.display = 'none';
                } else if (favoritesOnlyMode && favoritePages.length) {
                    b.style.display = favoritePages.indexOf(pn) !== -1 ? '' : 'none';
                } else {
                    b.style.display = '';
                }
            });
            var noFavGridOverlay = grid.querySelector('.reader-no-favorites-grid-overlay');
            if (noFavGridOverlay) {
                noFavGridOverlay.style.display = showEmpty ? 'flex' : 'none';
            }
            grid.classList.toggle('reader-grid-no-favorites', showEmpty);
        }

        function syncSlidesVisibility() {
            applyFavOnlyVisibility();
        }

        var slides = [];
        for (var i = 1; i <= totalPages; i++) {
            (function(pageNum) {
                var slide = document.createElement('div');
                slide.className = 'reader-slide';
                slide.dataset.page = pageNum;

                var pageEl = source.createPageElement();
                pageEl.dataset.page = pageNum;
                pageEl.dataset.loaded = 'false';

                var spinner = document.createElement('div');
                spinner.className = 'reader-page-spinner';
                spinner.innerHTML = '<div></div>';

                slide.appendChild(pageEl);
                slide.appendChild(spinner);
                pagesContainer.appendChild(slide);

                slides.push({ pageNum: pageNum, slide: slide, img: pageEl, spinner: spinner });
            })(i);
        }

        function renderSlide(slideInfo) {
            if (slideInfo.img.dataset.loaded === 'true') return;
            if (slideInfo.img.dataset.loaded === 'error') return;
            source.renderPage(slideInfo.pageNum, slideInfo.img).then(function() {
                slideInfo.img.dataset.loaded = 'true';
                requestAnimationFrame(function() {
                    if (slideInfo.spinner.parentNode) slideInfo.spinner.classList.add('reader-spinner-hidden');
                });
            }).catch(function(err) {
                console.error('[GenericViewer] Error rendering page', slideInfo.pageNum, err);
                slideInfo.img.dataset.loaded = 'error';
                requestAnimationFrame(function() {
                    if (slideInfo.spinner.parentNode) slideInfo.spinner.classList.add('reader-spinner-hidden');
                });
            });
        }

        function renderVisiblePages() {
            for (var k = 0; k < slides.length; k++) {
                var si = slides[k];
                if (si.pageNum >= currentPage - RENDER_RADIUS && si.pageNum <= currentPage + RENDER_RADIUS) {
                    renderSlide(si);
                }
            }
        }

        function applyFavOnlyVisibility() {
            for (var k = 0; k < slides.length; k++) {
                var si = slides[k];
                var visible = !favoritesOnlyMode || !favoritePages.length || isPageFavorite(si.pageNum);
                si.slide.style.display = visible ? '' : 'none';
            }
        }

        var nav = document.createElement('div');
        nav.className = 'reader-nav-bar';

        var leftGroup = document.createElement('div');
        leftGroup.className = 'reader-nav-group';

        var fullscreenBtn = document.createElement('button');
        fullscreenBtn.type = 'button';
        fullscreenBtn.className = 'renamer-btn renamer-btn-secondary reader-fullscreen-btn';
        fullscreenBtn.innerHTML = getFullscreenIcon(false);
        fullscreenBtn.title = getFullscreenLabel(ctx, false);

        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'renamer-btn renamer-btn-secondary';
        prevBtn.innerHTML = PREV_SVG;
        prevBtn.disabled = currentPage <= 1;

        var pageLabel = document.createElement('button');
        pageLabel.type = 'button';
        pageLabel.className = 'renamer-btn renamer-btn-secondary reader-page-label';
        pageLabel.title = (ctx.t ? ctx.t('readerAllPages') : '') || 'Toutes les pages';
        pageLabel.textContent = currentPage + ' / ' + totalPages;
        pageLabel.addEventListener('click', function(e) {
            e.stopPropagation();
            openPageSelector();
        });

        var pageStarBtn = document.createElement('button');
        pageStarBtn.type = 'button';
        pageStarBtn.className = 'reader-page-star-btn';
        pageStarBtn.dataset.favorite = 'false';
        pageStarBtn.title = (ctx.t ? ctx.t('readerToggleFavorite') : '') || 'Toggle favorite';
        pageStarBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerToggleFavorite') : '') || 'Toggle favorite');
        pageStarBtn.innerHTML = getReaderStar(false);

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'renamer-btn renamer-btn-secondary';
        nextBtn.innerHTML = NEXT_SVG;
        nextBtn.disabled = currentPage >= totalPages;

        var rightGroup = document.createElement('div');
        rightGroup.className = 'reader-nav-group';

        var zoomResetBtn = document.createElement('button');
        zoomResetBtn.type = 'button';
        zoomResetBtn.className = 'renamer-btn renamer-btn-secondary reader-zoom-reset';
        zoomResetBtn.innerHTML = window.RenamerIcons ? window.RenamerIcons.LOOP : '⟲';
        zoomResetBtn.title = 'Reset zoom';

        var zoomOutBtn = document.createElement('button');
        zoomOutBtn.type = 'button';
        zoomOutBtn.className = 'renamer-btn renamer-btn-secondary reader-zoom-btn reader-zoom-out';
        zoomOutBtn.innerHTML = window.RenamerIcons ? window.RenamerIcons.MINUS : '−';
        zoomOutBtn.title = 'Zoom out (2%)';

        var zoomSlider = document.createElement('input');
        zoomSlider.type = 'range';
        zoomSlider.min = '100';
        zoomSlider.max = '300';
        zoomSlider.value = '100';
        zoomSlider.step = '2';
        zoomSlider.title = 'Zoom';
        zoomSlider.className = 'reader-zoom-slider';

        var zoomInBtn = document.createElement('button');
        zoomInBtn.type = 'button';
        zoomInBtn.className = 'renamer-btn renamer-btn-secondary reader-zoom-btn reader-zoom-in';
        zoomInBtn.innerHTML = window.RenamerIcons ? window.RenamerIcons.PLUS : '+';
        zoomInBtn.title = 'Zoom in (2%)';

        var zoomLabel = document.createElement('span');
        zoomLabel.className = 'reader-zoom-label';
        zoomLabel.textContent = '100%';

        var directionToggle = document.createElement('button');
        directionToggle.type = 'button';
        directionToggle.className = 'renamer-btn renamer-btn-secondary';
        directionToggle.innerHTML = window.RenamerIcons ? window.RenamerIcons.ARROW_LEFT_RIGHT : '↕';
        directionToggle.title = 'Basculer direction / Toggle direction';

        nav.appendChild(leftGroup);
        leftGroup.appendChild(prevBtn);
        leftGroup.appendChild(pageLabel);
        leftGroup.appendChild(nextBtn);
        leftGroup.appendChild(pageStarBtn);
        nav.appendChild(fullscreenBtn);
        nav.appendChild(rightGroup);
        container.appendChild(nav);
        neutralizeAncestorTransforms(nav);

        var iosNavSync = setupIOSNavSync(container);

        var exploreToggle = document.createElement('button');
        exploreToggle.type = 'button';
        exploreToggle.className = 'renamer-btn renamer-btn-secondary reader-explore-btn';
        exploreToggle.dataset.browsingMode = 'false';
        exploreToggle.title = (ctx.t ? ctx.t('readerExploreMode') : '') || 'Mode exploration / Exploration mode';
        exploreToggle.setAttribute('aria-label', (ctx.t ? ctx.t('readerExploreMode') : '') || 'Mode exploration / Exploration mode');
        var exploreLabel = document.createElement('span');
        exploreLabel.style.cssText = 'font-size:12px;opacity:0.8;';
        exploreLabel.textContent = (ctx.t ? ctx.t('readerExploreMode') : '') || 'Exploration';
        exploreToggle.appendChild(exploreLabel);
        exploreToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (ctx.state) {
                ctx.state.readerBrowsingMode = !ctx.state.readerBrowsingMode;
                updateExploreToggle();
                if (ctx && typeof ctx.updateUrl === 'function') {
                    ctx.updateUrl({ explore: ctx.state.readerBrowsingMode ? '1' : null });
                }
            }
        });

        var exploreSeparator = document.createElement('div');
        exploreSeparator.className = 'reader-ctx-separator';
        exploreSeparator.style.cssText = 'height:4px;border-top:1px solid rgba(255,255,255,0.15);margin:4px 0;width:100%';

        var settingsButtons = [zoomResetBtn, zoomOutBtn, zoomSlider, zoomInBtn, zoomLabel, directionToggle, exploreToggle];

        var readerSettings = initReaderSettingsPanel(ctx, {
            nav: nav,
            buttonGroup: rightGroup,
            container: container,
            state: readerSettingsState,
            clearHideTimer: function() { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } },
            resumeInactivity: function() { showCursor(); },
            settingsButtons: settingsButtons
        });

        updateExploreToggle();

        function updateNavButtons() {
            if (favoritesOnlyMode && favoritePages.length) {
                prevBtn.disabled = prevFavoritePage(currentPage) === null && !prevTome;
                nextBtn.disabled = (nextFavoritePage(currentPage) === null && !nextTome && !hasCollection);
            } else {
                prevBtn.disabled = (currentPage <= 1) && !prevTome;
                nextBtn.disabled = (currentPage >= totalPages) && !nextTome && !hasCollection;
            }
        }

        function maybePreloadNextTome() {
            if (!nextTome || preloadStarted) return;
            if (!totalPages || (totalPages - currentPage) > PRELOAD_MARGIN) return;
            preloadStarted = true;
            var nextExt = pathExt(nextTome.path);
            if (nextExt === '.pdf') {
                var tmpSrc = new PdfSource(null, ctx, nextTome.path);
                tmpSrc.load().catch(function(err) {
                    console.error('[GenericViewer] preload PDF next tome error:', err && err.message);
                });
            } else {
                var blobP = (window.RenamerReader && window.RenamerReader.fetchFileBlob)
                    ? window.RenamerReader.fetchFileBlob(ctx, nextTome.path)
                    : Promise.reject(new Error('fetchFileBlob unavailable'));
                blobP.then(function(blob) {
                    container._readerPreloadedBlob = { blob: blob, filePath: nextTome.path };
                }).catch(function(err) {
                    console.error('[GenericViewer] preload next tome blob error:', err && err.message);
                });
            }
        }

        function switchToNextTome() {
            if (!nextTome) return;
            markTomeAndEarlierAsRead(ctx, filePath, totalPages);
            if (container._readerUIInstance && typeof container._readerUIInstance.destroy === 'function') {
                try { container._readerUIInstance.destroy(); } catch (e) {}
            }
            container._readerUIInstance = null;
            delete container._readerPreloadedBlob;
            if (ctx.state) {
                ctx.state.currentTome = { path: nextTome.path, name: nextTome.name, tome: nextTome.tome || 0 };
            }
            if (ctx && typeof ctx.updateUrl === 'function') {
                ctx.updateUrl({ read: nextTome.path });
            }
            if (typeof window.RenamerReader !== 'undefined' && typeof window.RenamerReader.renderReader === 'function') {
                window.RenamerReader.renderReader(ctx, nextTome.path, container);
            } else {
                renderFile(ctx, nextTome.path, null, container);
            }
        }

        function switchToPrevTome(targetTome) {
            if (!targetTome) return;
            if (container._readerUIInstance && typeof container._readerUIInstance.destroy === 'function') {
                try { container._readerUIInstance.destroy(); } catch (e) {}
            }
            container._readerUIInstance = null;
            delete container._readerPreloadedBlob;
            if (ctx.state) {
                ctx.state.currentTome = { path: targetTome.path, name: targetTome.name, tome: targetTome.tome || 0 };
            }
            if (ctx && typeof ctx.updateUrl === 'function') {
                ctx.updateUrl({ read: targetTome.path });
            }
            if (typeof window.RenamerReader !== 'undefined' && typeof window.RenamerReader.renderReader === 'function') {
                window.RenamerReader.renderReader(ctx, targetTome.path, container);
            } else {
                renderFile(ctx, targetTome.path, null, container);
            }
        }

        function showPrevTomeDialog(targetTome) {
            var existing = document.getElementById('reader-prev-tome-overlay');
            if (existing) existing.remove();

            var overlay = document.createElement('div');
            overlay.id = 'reader-prev-tome-overlay';
            overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:200000;display:flex;align-items:center;justify-content:center;';

            var dialog = document.createElement('div');
            dialog.className = 'renamer-modal';
            dialog.style.cssText = 'background:var(--nc-bg);border-radius:var(--nc-radius);padding:20px;max-width:420px;width:90%;box-shadow:0 8px 24px rgba(0,0,0,0.3);color:var(--nc-text);';

            var title = document.createElement('h3');
            title.textContent = (ctx.t ? ctx.t('readerGoToPrevTome') : '') || 'Aller au tome précédent';

            var msg = document.createElement('div');
            msg.style.cssText = 'margin:12px 0;font-size:14px;line-height:1.4;';
            msg.textContent = (ctx.t ? ctx.t('readerPrevTomePrompt') : '') || 'Voulez-vous naviguer vers le tome précédent ?';

            var btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;margin-top:16px;';

            var browseBtn = document.createElement('button');
            browseBtn.type = 'button';
            browseBtn.className = 'renamer-btn renamer-btn-secondary';
            browseBtn.textContent = (ctx.t ? ctx.t('readerBrowseWithoutProgress') : '') || 'Navigation sans progression';
            browseBtn.onclick = function() {
                overlay.remove();
                if (ctx.state) ctx.state.readerBrowsingMode = true;
                if (ctx && typeof ctx.updateUrl === 'function') {
                    ctx.updateUrl({ explore: '1' });
                }
                switchToPrevTome(targetTome);
            };

            var eraseBtn = document.createElement('button');
            eraseBtn.type = 'button';
            eraseBtn.className = 'renamer-btn renamer-btn-secondary';
            eraseBtn.textContent = (ctx.t ? ctx.t('readerErasePrevProgress') : '') || 'Effacer la progression';
            eraseBtn.onclick = function() {
                overlay.remove();
                eraseProgressBeforeTome(ctx, targetTome.path, filePath);
                switchToPrevTome(targetTome);
            };

            var cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'renamer-btn';
            cancelBtn.textContent = (ctx.t ? ctx.t('readerCancel') : '') || 'Annuler';
            cancelBtn.onclick = function() { overlay.remove(); };

            btnRow.appendChild(cancelBtn);
            btnRow.appendChild(eraseBtn);
            btnRow.appendChild(browseBtn);

            dialog.appendChild(title);
            dialog.appendChild(msg);
            dialog.appendChild(btnRow);
            overlay.appendChild(dialog);
            document.body.appendChild(overlay);

            var escHandler = function(e) {
                if (e.key === 'Escape') {
                    e.stopPropagation();
                    overlay.remove();
                    document.removeEventListener('keydown', escHandler);
                }
            };
            document.addEventListener('keydown', escHandler);
        }

        function getCompletionCover(colObj, files) {
            var L = window.RenamerLibrary;
            if (L && typeof L.getCollectionCoverUrl === 'function' && colObj) {
                var u = L.getCollectionCoverUrl(colObj);
                if (u) return u;
            }
            if (L && typeof L.coverUrl === 'function' && files && files.length && files[0].path) {
                var u2 = L.coverUrl(files[0].path);
                if (u2) return u2;
            }
            if (L && typeof L.libCoverUrl === 'function' && files && files.length && files[0].path) {
                var u3 = L.libCoverUrl(files[0].path);
                if (u3) return u3;
            }
            return null;
        }

        function loadCollectionFavorites(cb) {
            var cf = collectionFiles.length ? collectionFiles : (getFilesInCurrentCollection(ctx, filePath) || []);
            if (!cf.length) { cb([]); return; }
            var results = [];
            var pending = cf.length;
            cf.forEach(function(f) {
                loadReaderPageFavorites(ctx, f.path).then(function(pages) {
                    if (pages && pages.length) {
                        results.push({ path: f.path, name: f.name, tome: f.tome || 0, pages: pages.slice().sort(function(a, b) { return a - b; }) });
                    }
                    if (--pending <= 0) cb(results);
                }).catch(function() {
                    if (--pending <= 0) cb(results);
                });
            });
        }

        function switchToCollectionTome(targetPath, opts) {
            opts = opts || {};
            var cf = collectionFiles.length ? collectionFiles : (getFilesInCurrentCollection(ctx, filePath) || []);
            var target = null;
            for (var i = 0; i < cf.length; i++) {
                if (pathsMatch(cf[i].path, targetPath)) { target = cf[i]; break; }
            }
            if (!target) target = cf.length ? cf[0] : null;
            if (!target) {
                if (ctx && typeof ctx.closeReader === 'function') ctx.closeReader();
                return;
            }
            markTomeAndEarlierAsRead(ctx, filePath, totalPages);
            if (container._readerUIInstance && typeof container._readerUIInstance.destroy === 'function') {
                try { container._readerUIInstance.destroy(); } catch (e) {}
            }
            container._readerUIInstance = null;
            delete container._readerPreloadedBlob;
            if (opts.forcePage1) eraseProgressForFile(ctx, target.path);
            if (ctx.state) {
                ctx.state.currentTome = { path: target.path, name: target.name, tome: target.tome || 0 };
                if (opts.favOnly) ctx.state.readerFavoritesOnly = true;
            }
            if (ctx && typeof ctx.updateUrl === 'function') ctx.updateUrl({ read: target.path });
            if (typeof window.RenamerReader !== 'undefined' && typeof window.RenamerReader.renderReader === 'function') {
                window.RenamerReader.renderReader(ctx, target.path, container);
            } else {
                renderFile(ctx, target.path, null, container);
            }
        }

        function gotoReaderHome() {
            var L = window.RenamerLibrary;
            if (ctx.state) {
                ctx.state.view = 'home';
                ctx.state.currentLibrary = null;
                ctx.state.currentCollection = null;
                ctx.state.readerTreePath = [];
            }
            if (typeof ctx.closeReader === 'function') ctx.closeReader();
            if (L && typeof L.invalidateViewCache === 'function') L.invalidateViewCache();
            var doHomeRender = function() {
                if (L && typeof L.render === 'function') L.render();
                if (ctx && typeof ctx.updateUrl === 'function') ctx.updateUrl({ view: 'home' });
            };
            if (L && typeof L.resolveReader === 'function') {
                L.resolveReader({ viewParam: 'home' }, doHomeRender);
            } else {
                doHomeRender();
            }
        }

        function iconLabelBtn(className, iconSvg, label) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = className;
            btn.innerHTML = '<span class="reader-complete-icon">' + (iconSvg || '') + '</span><span class="reader-complete-label"></span>';
            var lbl = btn.querySelector('.reader-complete-label');
            if (lbl) lbl.textContent = (label != null) ? label : '';
            return btn;
        }

        function bindCollectionFavoritesBtn(btn, overlayEl, files) {
            loadCollectionFavorites(function(favs) {
                if (!btn.parentNode) {
                    if (overlayEl && overlayEl.parentNode) overlayEl.remove();
                    return;
                }
                var icon = btn.querySelector('.reader-complete-icon');
                var label = btn.querySelector('.reader-complete-label');
                btn.disabled = false;
                if (favs.length) {
                    if (icon) icon.innerHTML = getReaderStar(true);
                    if (label) label.textContent = (ctx.t ? ctx.t('readerViewCollectionFavorites') : '') || 'Favoris de la collection';
                    btn.onclick = function() {
                        overlayEl.remove();
                        var firstFavPath = (favs[0] && favs[0].path) ? favs[0].path : (files.length ? files[0].path : filePath);
                        switchToCollectionTome(firstFavPath, { favOnly: true });
                    };
                } else {
                    if (icon) icon.innerHTML = getReaderStar(false);
                    if (label) label.textContent = (ctx.t ? ctx.t('readerNoCollectionFavorites') : '') || 'Pas de favoris dans cette collection';
                    btn.disabled = true;
                    btn.onclick = null;
                }
            });
        }

        function showCollectionCompletePopup() {
            var existing = document.getElementById('reader-collection-complete-overlay');
            if (existing) existing.remove();
            if (document.getElementById('reader-prev-tome-overlay')) return;

            var colObj = (ctx && ctx.state) ? (ctx.state.currentCollection || ctx.state.readerCurrentCollection) : null;
            var info = getTomeInfo(ctx, filePath);
            var files = collectionFiles.length ? collectionFiles : (getFilesInCurrentCollection(ctx, filePath) || []);

            var overlay = document.createElement('div');
            overlay.id = 'reader-collection-complete-overlay';
            overlay.className = 'reader-complete-overlay';
            overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:200000;display:flex;align-items:center;justify-content:center;';

            var dialog = document.createElement('div');
            dialog.className = 'reader-complete-dialog renamer-modal';

            var closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'renamer-btn-icon reader-close-btn';
            closeBtn.innerHTML = '×';
            closeBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerClose') : '') || 'Fermer');
            closeBtn.setAttribute('role', 'button');
            closeBtn.style.cssText = 'position:absolute;top:8px;right:8px;';
            closeBtn.onclick = function() { overlay.remove(); };
            dialog.appendChild(closeBtn);

            var head = document.createElement('div');
            head.className = 'reader-complete-head';

            var preview = document.createElement('div');
            preview.className = 'reader-complete-preview';
            preview.style.cssText = 'display:flex;align-items:center;justify-content:center;flex-shrink:0;';
            var cov = getCompletionCover(colObj, files);
            var altName = info.collectionName || (colObj && colObj.name) || 'Collection';
            if (cov) {
                var wrapper = document.createElement('div');
                wrapper.className = 'reader-complete-cover-wrapper';
                wrapper.style.cssText = 'width:190px;height:190px;display:flex;align-items:center;justify-content:center;border-radius:var(--nc-radius);overflow:hidden;flex-shrink:0;';
                var loader = document.createElement('div');
                loader.className = 'reader-cover-loader';
                loader.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:var(--reader-accent-bg,rgba(124,58,237,0.1));border-radius:var(--nc-radius);transition:opacity 0.3s,visibility 0.3s;z-index:1;';
                var spinner = document.createElement('div');
                spinner.className = 'renamer-reader-loading-spinner';
                loader.appendChild(spinner);
                var img = document.createElement('img');
                img.className = 'reader-complete-cover';
                img.src = cov;
                img.alt = (ctx.escapeHtml ? ctx.escapeHtml(altName) : altName);
                img.style.cssText = 'max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:var(--nc-radius);box-shadow:0 4px 12px rgba(0,0,0,0.3);opacity:0;transition:opacity 0.3s;z-index:2;';
                img.onload = function() {
                    this.style.opacity = 1;
                    if (loader) {
                        loader.style.display = 'none';
                    }
                };
                img.onerror = function() {
                    this.style.opacity = 1;
                    if (loader) {
                        loader.style.display = 'none';
                    }
                    this.onerror = null;
                    this.src = '';
                    this.alt = 'Cover unavailable';
                };
                wrapper.appendChild(loader);
                wrapper.appendChild(img);
                preview.appendChild(wrapper);
            } else if (typeof window.RenamerLibrary !== 'undefined' && window.RenamerLibrary.renderNoCoverPlaceholder && files.length) {
                preview.innerHTML = window.RenamerLibrary.renderNoCoverPlaceholder(files[0]) || ('<span style="color:var(--reader-accent-lighter);font-size:13px">' + (ctx.escapeHtml ? ctx.escapeHtml(altName) : altName) + '</span>');
            } else {
                preview.innerHTML = '<span style="color:var(--reader-accent-lighter);font-size:13px">' + (ctx.escapeHtml ? ctx.escapeHtml(altName) : altName) + '</span>';
            }

var title = document.createElement('h3');
            title.className = 'reader-complete-title';
            var titleTpl = (ctx.t ? ctx.t('readerCollectionCompleted') : '') || '{name}\nCollection terminée !';
            var colName = info.collectionName || (colObj && colObj.name) || 'la collection';
            title.innerHTML = titleTpl.replace('{name}', '<span>' + (ctx.escapeHtml ? ctx.escapeHtml(colName) : colName) + '</span>');

            head.appendChild(preview);
            head.appendChild(title);
            dialog.appendChild(head);

            var actions = document.createElement('div');
            actions.className = 'reader-complete-actions';

            var homeSvg = (window.RenamerLibrary && window.RenamerLibrary.HOME_SVG) || '';
            var homeBtn = iconLabelBtn('renamer-btn reader-complete-action', homeSvg, (ctx.t ? ctx.t('home') : '') || 'Accueil');
            homeBtn.onclick = function() { overlay.remove(); gotoReaderHome(); };
            actions.appendChild(homeBtn);

            var favBtn = iconLabelBtn('renamer-btn reader-complete-action reader-complete-fav', getReaderStar(false), (ctx.t ? ctx.t('loading') : '') || 'Chargement…');
            favBtn.disabled = true;
            actions.appendChild(favBtn);

            var restartBtn = iconLabelBtn('renamer-btn renamer-btn-primary reader-complete-action', '', (ctx.t ? ctx.t('readerRestartCollection') : '') || 'Recommencer la collection');
            restartBtn.onclick = function() {
                overlay.remove();
                switchToCollectionTome(files.length ? files[0].path : filePath, { forcePage1: true });
            };
            actions.appendChild(restartBtn);

            dialog.appendChild(actions);
            overlay.appendChild(dialog);
            document.body.appendChild(overlay);

            bindCollectionFavoritesBtn(favBtn, overlay, files);

            var escHandler = function(e) {
                if (e.key === 'Escape') {
                    e.stopPropagation();
                    overlay.remove();
                    document.removeEventListener('keydown', escHandler);
                }
            };
            document.addEventListener('keydown', escHandler);
        }

        function refreshPageStar() {
            if (!pageStarBtn || !pageStarBtn.parentNode) return;
            if (favoritesLoaded) {
                var isFavSynced = favoritePages.indexOf(currentPage) !== -1;
                pageStarBtn.dataset.favorite = isFavSynced ? 'true' : 'false';
                pageStarBtn.innerHTML = getReaderStar(isFavSynced);
                return;
            }
            loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                if (!pageStarBtn.parentNode) return;
                var pages = (favPages || []).slice();
                favoritePages = pages.sort(function(a, b) { return a - b; });
                favoritesLoaded = true;
                var isFav = favoritePages.indexOf(currentPage) !== -1;
                pageStarBtn.dataset.favorite = isFav ? 'true' : 'false';
                pageStarBtn.innerHTML = getReaderStar(isFav);
            }).catch(function() {});
        }

        pageStarBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            var isFav = pageStarBtn.dataset.favorite === 'true';
            var makeFav = !isFav;
            pageStarBtn.dataset.favorite = makeFav ? 'true' : 'false';
            pageStarBtn.innerHTML = getReaderStar(makeFav);
            toggleReaderPageFavorite(ctx, filePath, currentPage, makeFav).then(function(result) {
                if (ctx.showToast) {
                    ctx.showToast(makeFav ? (ctx.t ? ctx.t('readerFavoriteAdded') : '') || 'Page favorite added' : (ctx.t ? ctx.t('readerFavoriteRemoved') : '') || 'Page favorite removed', 'success');
                }
                refreshFavorites();
            }).catch(function() {
                if (!pageStarBtn.parentNode) return;
                pageStarBtn.dataset.favorite = isFav ? 'true' : 'false';
                pageStarBtn.innerHTML = getReaderStar(isFav);
                if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
            });
        });

        if (favoritesOnlyModeToggle) {
            favoritesOnlyModeToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                if (!favoritesLoaded || !favoritePages.length) {
                    if (ctx.showToast) {
                        ctx.showToast((ctx.t ? ctx.t('readerNoPageFavorites') : '') || 'No favorite pages', 'info');
                    }
                    showNoFavoritesOverlay();
                    syncSlidesVisibility();
                    return;
                }
                hideNoFavoritesOverlay();
                favoritesOnlyMode = !favoritesOnlyMode;
                syncFavoritesOnlyButtons();
                if (ctx.showToast) {
                    ctx.showToast(
                        favoritesOnlyMode
                            ? ((ctx.t ? ctx.t('readerFavoritesOnlyActive') : '') || 'Favorites mode active')
                            : ((ctx.t ? ctx.t('readerFavoritesOnlyInactive') : '') || 'Favorites mode deactivated'),
                        'success'
                    );
                }
                if (favoritesOnlyMode) {
                    syncSlidesVisibility();
                    if (favoritePages.indexOf(currentPage) === -1) {
                        currentPage = closestFavoritePage(favoritePages, currentPage) || currentPage;
                    }
                } else {
                    syncSlidesVisibility();
                }
                goToPage(currentPage);
                renderVisiblePages();
                refreshPageStar();
            });
        }

        function syncStarStatesInSelector() {
            var grid = document.getElementById('reader-page-selector-grid');
            if (!grid) return;
            var stars = grid.querySelectorAll('.reader-page-star');
            stars.forEach(function(star) {
                var pn = parseInt(star.dataset.page, 10);
                var isFav = favoritePages.indexOf(pn) !== -1;
                star.dataset.favorite = isFav ? 'true' : 'false';
                star.innerHTML = getReaderStar(isFav);
            });
        }

        function openPageSelector() {
            var existing = document.getElementById('reader-page-selector-overlay');
            if (existing) existing.remove();

            if (!ctx.state.pdfThumbCache) ctx.state.pdfThumbCache = {};
            var thumbCache = ctx.state.pdfThumbCache;

            var overlay = document.createElement('dialog');
            overlay.id = 'reader-page-selector-overlay';
            overlay.className = 'renamer-modal-overlay';

            var sheet = document.createElement('div');
            sheet.className = 'renamer-modal reader-page-selector-sheet';

            var modalHeader = document.createElement('div');
            modalHeader.className = 'reader-modal-header';

            var closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'renamer-btn-icon reader-close-btn';
            closeBtn.innerHTML = '×';
            closeBtn.setAttribute('aria-label', 'Fermer');
            closeBtn.setAttribute('role', 'button');

            var selectorFavOnlyBtn = document.createElement('button');
            selectorFavOnlyBtn.type = 'button';
            selectorFavOnlyBtn.className = 'renamer-btn renamer-btn-secondary reader-favorites-only-btn';
            selectorFavOnlyBtn.dataset.action = 'selector-favorites-only';
            selectorFavOnlyBtn.dataset.on = favoritesOnlyMode ? 'true' : 'false';
            selectorFavOnlyBtn.title = (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages';
            selectorFavOnlyBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages');
            selectorFavOnlyBtn.innerHTML = getReaderStar(favoritesOnlyMode);
            selectorFavOnlyBtn.style.cssText = 'width:32px;height:32px;font-size:14px;padding:6px;margin-right:4px;';
            modalHeader.appendChild(selectorFavOnlyBtn);

            modalHeader.appendChild(closeBtn);

             selectorFavOnlyBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                hideNoFavoritesOverlay();
                favoritesOnlyMode = !favoritesOnlyMode;
                syncFavoritesOnlyButtons();
                if (favoritesOnlyMode && !favoritePages.length) {
                    showNoFavoritesOverlay();
                    syncSlidesVisibility();
                } else if (favoritesOnlyMode) {
                    syncSlidesVisibility();
                    if (favoritePages.indexOf(currentPage) === -1) {
                        currentPage = closestFavoritePage(favoritePages, currentPage) || currentPage;
                    }
                    goToPage(currentPage);
                    renderVisiblePages();
                    updateNavButtons();
                } else {
                    syncSlidesVisibility();
                    goToPage(currentPage);
                    renderVisiblePages();
                }
                applyFavOnlyGridFilter();
                refreshPageStar();
            });
            sheet.appendChild(modalHeader);

            var tomeSearchWrap = document.createElement('div');
            tomeSearchWrap.className = 'reader-tome-search-wrap';

            var searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.inputMode = 'numeric';
            searchInput.placeholder = (ctx.t ? ctx.t('readerGoToPage') : '') || 'Aller à la page';
            searchInput.id = 'reader-page-search';
            tomeSearchWrap.appendChild(searchInput);

            if (hasCollection) {
                var prevTomeLabel = (ctx.t ? ctx.t('readerPrevTomeBtn') : '') || 'Tome précédent';
                var prevTomeBtn = document.createElement('button');
                prevTomeBtn.type = 'button';
                prevTomeBtn.className = 'renamer-btn renamer-btn-secondary reader-tome-prev';
                prevTomeBtn.title = prevTomeLabel;
                prevTomeBtn.setAttribute('aria-label', prevTomeLabel);
                prevTomeBtn.disabled = !prevTome;
                prevTomeBtn.innerHTML = PREV_SVG + '<span class="reader-tome-label" style="margin-left:4px;">' + prevTomeLabel + '</span>';
                prevTomeBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    closeSelector();
                    showPrevTomeDialog(prevTome);
                });
                tomeSearchWrap.insertBefore(prevTomeBtn, searchInput);
            }

            if (hasCollection) {
                var nextTomeLabel = (ctx.t ? ctx.t('readerNextTomeBtn') : '') || 'Tome suivant';
                var nextTomeBtn = document.createElement('button');
                nextTomeBtn.type = 'button';
                nextTomeBtn.className = 'renamer-btn renamer-btn-secondary reader-tome-next';
                nextTomeBtn.title = nextTomeLabel;
                nextTomeBtn.setAttribute('aria-label', nextTomeLabel);
                nextTomeBtn.disabled = !nextTome;
                nextTomeBtn.innerHTML = '<span class="reader-tome-label" style="margin-right:4px;">' + nextTomeLabel + '</span>' + NEXT_SVG;
                nextTomeBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    closeSelector();
                    switchToNextTome();
                });
                tomeSearchWrap.appendChild(nextTomeBtn);
            }

            sheet.appendChild(tomeSearchWrap);

            searchInput.addEventListener('input', function(e) {
                var val = e.target.value.trim();
                var pageNum = parseInt(val, 10);
                if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
                    var targetBtn = grid.querySelector('button[data-page="' + pageNum + '"]');
                    if (targetBtn) {
                        var allBtns = grid.querySelectorAll('.reader-page-selector-btn');
                        allBtns.forEach(function(b) {
                            b.classList.remove('selected');
                        });
                        targetBtn.classList.add('selected');
                        targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                } else {
                    syncHighlight();
                }
            });

            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    var val = searchInput.value.trim();
                    var pageNum = parseInt(val, 10);
                    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
                        currentPage = pageNum;
                        goToPage(pageNum);
                        renderVisiblePages();
                        doSaveProgress();
                        updateNavButtons();
                        closeSelector();
                    }
                }
            });

            var grid = document.createElement('div');
            grid.className = 'reader-page-selector-grid';

            var noFavGridOverlay = document.createElement('div');
            noFavGridOverlay.className = 'reader-no-favorites-grid-overlay';
            noFavGridOverlay.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;z-index:2;background:rgba(0,0,0,0.85);padding:24px;text-align:center;';
            var gridIcon = document.createElement('div');
            gridIcon.style.cssText = 'width:48px;height:48px;font-size:32px;display:flex;align-items:center;justify-content:center;border:2px solid var(--reader-accent-lighter,#a855f7);border-radius:50%;opacity:0.6;color:var(--reader-accent-lighter,#a855f7);';
            gridIcon.innerHTML = getReaderStar(false);
            var gridText = document.createElement('div');
            gridText.style.cssText = 'font-size:14px;color:var(--nc-text);';
            gridText.textContent = (ctx.t ? ctx.t('readerNoPageFavorites') : '') || 'No favorite pages';
            noFavGridOverlay.appendChild(gridIcon);
            noFavGridOverlay.appendChild(gridText);
            grid.appendChild(noFavGridOverlay);

            var imgMap = {};

            function loadThumb(pageNum) {
                var thumbKey = filePath + '#thumb#' + pageNum;
                if (thumbCache[thumbKey]) {
                    return Promise.resolve(thumbCache[thumbKey]);
                }
                if (source.type === 'pdf' && !source._pdfJsDoc) {
                    return source._fetchPage(pageNum).then(function(data) {
                        if (data && data.success && data.dataUrl) {
                            thumbCache[thumbKey] = data.dataUrl;
                            return data.dataUrl;
                        }
                        return null;
                    }).catch(function(err) {
                        console.error('[ReaderPageSelector] PDF thumb page ' + pageNum + ' error:', err && err.message ? err.message : String(err));
                        return null;
                    });
                } else if (source.type === 'cbz' || source.type === 'cbr') {
                    if (source.imageUrls && source.imageUrls[pageNum - 1]) {
                        thumbCache[thumbKey] = source.imageUrls[pageNum - 1];
                        return Promise.resolve(source.imageUrls[pageNum - 1]);
                    }
                    if (source.zip && source.imageNames[pageNum - 1]) {
                        var name = source.imageNames[pageNum - 1];
                        return source.zip.file(name).async('blob').then(function(imgBlob) {
                            var url = URL.createObjectURL(imgBlob);
                            source.imageUrls[pageNum - 1] = url;
                            thumbCache[thumbKey] = url;
                            return url;
                        }).catch(function(err) {
                            console.error('[ReaderPageSelector] CBZ thumb page ' + pageNum + ' error:', err && err.message ? err.message : String(err));
                            return null;
                        });
                    }
                    if (source.imageBlobs && source.imageBlobs[pageNum - 1]) {
                        var cbrBlob = source.imageBlobs[pageNum - 1];
                        var url = URL.createObjectURL(cbrBlob);
                        source.imageUrls[pageNum - 1] = url;
                        thumbCache[thumbKey] = url;
                        return Promise.resolve(url);
                    }
                    return Promise.resolve(null);
                } else if (source.type === 'image') {
                    if (source.imageUrl) {
                        thumbCache[thumbKey] = source.imageUrl;
                        return Promise.resolve(source.imageUrl);
                    }
                    return Promise.resolve(null);
                } else if (source.type === 'multi-image') {
                    if (source.imageUrls && source.imageUrls[pageNum - 1]) {
                        thumbCache[thumbKey] = source.imageUrls[pageNum - 1];
                        return Promise.resolve(source.imageUrls[pageNum - 1]);
                    }
                    return Promise.resolve(null);
                }
                return Promise.resolve(null);
            }

            for (var p = 1; p <= totalPages; p++) {
                (function(pageNum) {
                    var btn = document.createElement('button');
                    btn.type = 'button';
                    btn.dataset.page = pageNum;
                    btn.className = 'reader-page-selector-btn';
                    btn.style.position = 'relative';

var centerStar = document.createElement('div');
                    centerStar.className = 'reader-page-center-star';
                    centerStar.innerHTML = (window.RenamerIcons && window.RenamerIcons.OPEN_BOOK_READ) || '';
                    btn.appendChild(centerStar);

                    var starBtn = document.createElement('button');
                    starBtn.type = 'button';
                    starBtn.className = 'reader-page-star';
                    starBtn.dataset.page = pageNum;
                    starBtn.dataset.favorite = 'false';
                    starBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerToggleFavorite') : '') || 'Toggle favorite');
                    starBtn.innerHTML = getReaderStar(false);
                    btn.appendChild(starBtn);

                    starBtn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        var isFav = starBtn.dataset.favorite === 'true';
                        var makeFav = !isFav;
                        starBtn.dataset.favorite = makeFav ? 'true' : 'false';
                        starBtn.innerHTML = getReaderStar(makeFav);
                        toggleReaderPageFavorite(ctx, filePath, pageNum, makeFav).then(function(result) {
                            if (ctx.showToast) {
                                var msg = makeFav ?
                                    (ctx.t ? ctx.t('readerFavoriteAdded') : '') || 'Page favorite added' :
                                    (ctx.t ? ctx.t('readerFavoriteRemoved') : '') || 'Page favorite removed';
                                ctx.showToast(msg, 'success');
                            }
                             refreshFavorites().then(function() {
                                applyFavOnlyGridFilter();
                            });
                        }).catch(function() {
                            starBtn.dataset.favorite = isFav ? 'true' : 'false';
                            starBtn.innerHTML = getReaderStar(isFav);
                            if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                        });
                    });

                    var numLabel = document.createElement('span');
                    numLabel.textContent = String(pageNum);
                    btn.appendChild(numLabel);

                    var img = document.createElement('img');
                    btn.appendChild(img);
                    imgMap[pageNum] = { btn: btn, img: img };

                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        currentPage = pageNum;
                        goToPage(pageNum);
                        renderVisiblePages();
                        doSaveProgress();
                        updateNavButtons();
                        syncHighlight();
                        closeSelector();
                        refreshPageStar();
                        maybePreloadNextTome();
                    });

                    grid.appendChild(btn);
                })(p);
            }

            function syncStarStates(favorites) {
                if (!favorites) return;
                for (var i = 0; i < favorites.length; i++) {
                    var star = grid.querySelector('.reader-page-star[data-page="' + favorites[i] + '"]');
                    if (star) {
                        star.dataset.favorite = 'true';
                        star.innerHTML = getReaderStar(true);
                    }
                }
            }


            function syncHighlight() {
                var allBtns = grid.querySelectorAll('.reader-page-selector-btn');
                allBtns.forEach(function(b) {
                    var pn = parseInt(b.dataset.page, 10);
                    if (pn === currentPage) {
                        b.classList.add('selected');
                    } else {
                        b.classList.remove('selected');
                    }
                });
            }

            function applyFavOnlyGridFilter() {
                var showEmpty = favoritesOnlyMode && !favoritePages.length;
                var allBtns = grid.querySelectorAll('.reader-page-selector-btn');
                allBtns.forEach(function(b) {
                    var pn = parseInt(b.dataset.page, 10);
                    if (showEmpty) {
                        b.style.display = 'none';
                    } else if (favoritesOnlyMode && favoritePages.length) {
                        b.style.display = favoritePages.indexOf(pn) !== -1 ? '' : 'none';
                    } else {
                        b.style.display = '';
                    }
                });
                grid.classList.toggle('reader-grid-no-favorites', showEmpty);
                if (noFavGridOverlay) {
                    noFavGridOverlay.style.display = showEmpty ? 'flex' : 'none';
                }
            }


             syncHighlight();

            loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                syncStarStates(favPages);
            }).catch(function() {});

            var pending = [];
            for (var i = 1; i <= totalPages; i++) pending.push(i);

            pending.forEach(function(pageNum) {
                loadThumb(pageNum).then(function(dataUrl) {
                    if (dataUrl && imgMap[pageNum] && imgMap[pageNum].img.parentNode) {
                        imgMap[pageNum].img.src = dataUrl;
                    }
                });
            });

            sheet.appendChild(grid);
            overlay.appendChild(sheet);

            function closeSelector() {
                if (overlay.parentNode) overlay.remove();
            }

            closeBtn.addEventListener('click', closeSelector);
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeSelector();
                }
            });

            document.addEventListener('keydown', function escHandler(e) {
                if (e.key === 'Escape') {
                    e.stopImmediatePropagation();
                    closeSelector();
                    document.removeEventListener('keydown', escHandler, true);
                }
            }, true);

            container.appendChild(overlay);
            try { overlay.showModal(); } catch (e) { console.warn('[reader] showModal failed', e); }

            applyFavOnlyGridFilter();

            var currentBtn = grid.querySelector('button[data-page="' + currentPage + '"]');
            if (currentBtn) {
                currentBtn.scrollIntoView({ behavior: 'auto', block: 'center' });
            }

            searchInput.focus();
            showCursor();
        }

        function applyZoom() {
            var pageEls = pagesContainer.querySelectorAll('.reader-page-canvas, .reader-page-img');
             for (var k = 0; k < pageEls.length; k++) {
                var el = pageEls[k];
                if (currentZoom <= 1) {
                    el.style.transform = 'none';
                } else {
                    el.style.transform = 'scale(' + currentZoom + ')';
                }
                el.style.transformOrigin = el.dataset.zoomOrigin || 'center center';
            }
            var slides = pagesContainer.querySelectorAll('.reader-slide');
            for (var s = 0; s < slides.length; s++) {
                slides[s].classList.toggle('reader-slide-zoomed', currentZoom > 1);
            }
            pagesContainer.classList.toggle('reader-fit-cover', fitMode === 'cover');
            pagesContainer.classList.toggle('reader-fit-crop', fitMode === 'crop');
            var pct = Math.round(currentZoom * 100);
            zoomSlider.value = pct;
            zoomLabel.textContent = pct + '%';
            updateZoomOverflow();
        }

        function adjustZoom(delta) {
            currentZoom = Math.max(1.0, Math.min(3.0, currentZoom + delta));
            applyZoom();
        }

        function updateZoomOverflow() {
            container.classList.toggle('reader-zoomed', currentZoom > 1);
        }

        function hideCursor() {
            if (!container.isConnected) return;
            if (readerSettingsState.active) return;
            if (document.getElementById('reader-page-selector-overlay')) return;
            container.classList.add('reader-cursor-hidden');
            document.body.classList.add('reader-cursor-hidden');
        }

        function showCursor() {
            container.classList.remove('reader-cursor-hidden');
            document.body.classList.remove('reader-cursor-hidden');
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = setTimeout(hideCursor, 2000);
        }

        var navHovered = false;
        var navFocused = false;

        var cursorTargets = [container, pagesContainer];
        cursorTargets.forEach(function(el) {
            if (!el) return;
            el.addEventListener('mousemove', function() {
                if (contextMenuOpen) return;
                showCursor();
            });
            el.addEventListener('click', function(e) {
                if (suppressNextClick) {
                    suppressNextClick = false;
                    e.stopImmediatePropagation();
                    return;
                }
                if (!contextMenuOpen) showCursor();
            });
        });

        container.addEventListener('mouseenter', function() {
            showCursor();
        });
        container.addEventListener('mouseleave', function() {
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = null;
            container.classList.remove('reader-cursor-hidden');
            document.body.classList.remove('reader-cursor-hidden');
        });

         var swipeNav = createSwipeNav(pagesContainer, {
            onPrev: function() { navigatePrev(); suppressNextClick = true; setTimeout(function() { suppressNextClick = false; }, 800); },
            onNext: function() { navigateNext(); suppressNextClick = true; setTimeout(function() { suppressNextClick = false; }, 800); },
            onSwipeStart: function() { hideCursor(); },
            isEnabled: function() {
                if (currentZoom > 1) return false;
                if (contextMenuOpen) return false;
                if (window.visualViewport && window.visualViewport.scale > 1) return false;
                return true;
            }
        });

        var clickNavZone = createClickNavZone(pagesContainer, {
            onPrev: function() { navigatePrev(); },
            onNext: function() { navigateNext(); },
            isEnabled: function() {
                if (contextMenuOpen) return false;
                if (suppressNextClick) return false;
                return true;
            }
        });

        function toggleReaderNavs() {
            navsHidden = !navsHidden;
            container.classList.toggle('reader-navs-hidden', navsHidden);
            showCursor();
        }

        pagesContainer.addEventListener('click', function(e) {
            if (contextMenuOpen) return;
            e.stopPropagation();
            if (e.target.closest && e.target.closest('.reader-nav-bar, .reader-header-nav')) return;
            if (suppressNextClick) {
                suppressNextClick = false;
                return;
            }
            toggleReaderNavs();
        });

        nav.addEventListener('mouseenter', function() {
            navHovered = true;
            container.classList.remove('reader-cursor-hidden');
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = null;
        });

        nav.addEventListener('mouseleave', function() {
            navHovered = false;
            if (!navFocused) showCursor();
        });

        nav.addEventListener('focusin', function() {
            navFocused = true;
            container.classList.remove('reader-cursor-hidden');
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = null;
        });

        nav.addEventListener('focusout', function() {
            navFocused = false;
            if (!navHovered) showCursor();
        });

        var pseudoFullscreen = false;
        var savedContainerStyles = {};
        var savedBodyClass = '';
        var savedBodyStyles = {};

        function enterPseudoFullscreen() {
            savedContainerStyles = {
                position: container.style.position,
                top: container.style.top,
                left: container.style.left,
                right: container.style.right,
                bottom: container.style.bottom,
                width: container.style.width,
                height: container.style.height,
                zIndex: container.style.zIndex,
                transform: container.style.transform,
                margin: container.style.margin,
                padding: container.style.padding,
                borderRadius: container.style.borderRadius
            };
            savedBodyClass = document.body.className;
            savedBodyStyles = {
                overflow: document.body.style.overflow,
                height: document.body.style.height,
                margin: document.body.style.margin,
                padding: document.body.style.padding,
                background: document.body.style.background
            };
            container.style.position = 'fixed';
            container.style.top = '';
            container.style.left = '';
            container.style.right = '';
            container.style.bottom = '';
            container.style.inset = '0';
            container.style.width = '100dvw';
            container.style.margin = '0';
            container.style.padding = '0';
            container.style.borderRadius = '0';
            container.style.zIndex = '99999';
            container.style.transform = 'none';
            container.style.boxShadow = 'none';
            container.classList.add('reader-pseudo-fullscreen', 'reader-true-fullscreen');
            document.body.classList.add('reader-ios-fullscreen');
            document.body.style.overflow = 'hidden';
            document.body.style.background = '#000';
            enableReaderZoom();
            setFullscreenTheme();
            pseudoFullscreen = true;
            fullscreenBtn.innerHTML = getFullscreenIcon(true);
            fullscreenBtn.title = getFullscreenLabel(ctx, true);
            if (isPWAStandalone()) {
                fullscreenBtn.style.setProperty('display', 'none', 'important');
            }
            showCursor();
        }

        function exitPseudoFullscreen() {
            Object.keys(savedContainerStyles).forEach(function(k) {
                container.style[k] = savedContainerStyles[k];
            });
            container.classList.remove('reader-pseudo-fullscreen', 'reader-true-fullscreen');
            document.body.className = savedBodyClass;
            Object.keys(savedBodyStyles).forEach(function(k) {
                document.body.style[k] = savedBodyStyles[k];
            });
            pseudoFullscreen = false;
            fullscreenBtn.innerHTML = getFullscreenIcon(false);
            fullscreenBtn.title = getFullscreenLabel(ctx, false);
            fullscreenBtn.style.removeProperty('display');
            showCursor();
        }

        fullscreenBtn.addEventListener('click', function() {
            var el = container;
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else if (pseudoFullscreen) {
                exitPseudoFullscreen();
            } else if (needsCSSFullscreen()) {
                enterPseudoFullscreen();
            } else if (typeof el.requestFullscreen === 'function') {
                el.requestFullscreen().then(function() {
                    showCursor();
                }).catch(function() {
                    enterPseudoFullscreen();
                });
            } else {
                enterPseudoFullscreen();
            }
        });

        document.addEventListener('fullscreenchange', function() {
            var active = !!document.fullscreenElement;
            if (!active && pseudoFullscreen) {
                exitPseudoFullscreen();
                return;
            }
            if (!active && !pseudoFullscreen) {
                fullscreenBtn.innerHTML = getFullscreenIcon(false);
                fullscreenBtn.title = getFullscreenLabel(ctx, false);
            } else if (active && !pseudoFullscreen) {
                fullscreenBtn.innerHTML = getFullscreenIcon(true);
                fullscreenBtn.title = getFullscreenLabel(ctx, true);
                showCursor();
            }
        });

          var onFullScreenKeydown = function(e) {
              if (pseudoFullscreen && !document.fullscreenElement && (e.key === 'Escape' || e.key === 'Esc')) {
                  e.preventDefault();
                  exitPseudoFullscreen();
              }
              if (e.key === 'Escape' || e.key === 'Esc') {
                  showCursor();
                  container.classList.remove('reader-navs-hidden');
                  navsHidden = false;
              }
          };
         document.addEventListener('keydown', onFullScreenKeydown, true);

        directionToggle.addEventListener('click', function() {
            var newDir = direction === 'horizontal' ? 'vertical' : 'horizontal';
            updateLayout(newDir);
            prevBtn.disabled = false;
            nextBtn.disabled = false;
            updateNavButtons();
        });

        function navigatePrev() {
            if (document.getElementById('reader-page-selector-overlay')) return;
            if (favoritesOnlyMode && favoritePages.length) {
                var target = prevFavoritePage(currentPage);
                if (target !== null) {
                    currentPage = target;
                    pageLabel.textContent = currentPage + ' / ' + totalPages;
                    updateNavButtons();
                    goToPage(currentPage);
                    renderVisiblePages();
                    refreshPageStar();
                } else if (prevTome) {
                    showPrevTomeDialog(prevTome);
                } else {
                    prevBtn.disabled = true;
                }
                return;
            }
            if (currentPage > 1) {
                currentPage--;
                pageLabel.textContent = currentPage + ' / ' + totalPages;
                updateNavButtons();
                goToPage(currentPage);
                doSaveProgress();
                renderVisiblePages();
                refreshPageStar();
            } else if (prevTome) {
                showPrevTomeDialog(prevTome);
            } else {
                prevBtn.disabled = true;
            }
        }

        function navigateNext() {
            if (document.getElementById('reader-page-selector-overlay')) return;
            if (favoritesOnlyMode && favoritePages.length) {
                var target = nextFavoritePage(currentPage);
                if (target !== null) {
                    currentPage = target;
                    pageLabel.textContent = currentPage + ' / ' + totalPages;
                    updateNavButtons();
                    goToPage(currentPage);
                    renderVisiblePages();
                    refreshPageStar();
                    maybePreloadNextTome();
                } else if (nextTome) {
                    switchToNextTome();
                } else if (hasCollection) {
                    showCollectionCompletePopup();
                } else {
                    nextBtn.disabled = true;
                }
                return;
            }
            if (currentPage < totalPages) {
                currentPage++;
                pageLabel.textContent = currentPage + ' / ' + totalPages;
                updateNavButtons();
                goToPage(currentPage);
                doSaveProgress();
                renderVisiblePages();
                refreshPageStar();
                maybePreloadNextTome();
            } else if (nextTome) {
                switchToNextTome();
            } else if (hasCollection) {
                showCollectionCompletePopup();
            }
        }

        prevBtn.addEventListener('click', navigatePrev);

        nextBtn.addEventListener('click', navigateNext);

        zoomSlider.addEventListener('input', function() {
            currentZoom = parseInt(zoomSlider.value, 10) / 100;
            applyZoom();
        });

        zoomResetBtn.addEventListener('click', function() {
            zoomSlider.value = '100';
            currentZoom = 1;
            fitMode = 'contain';
            applyZoom();
        });

        zoomOutBtn.addEventListener('click', function() {
            adjustZoom(-0.02);
        });

        zoomInBtn.addEventListener('click', function() {
            adjustZoom(0.02);
        });

        var onKeyDown = function(e) {
            e.stopImmediatePropagation();
            if (!container.contains(e.target) && e.target !== document.body) {
                return;
            }
            var isArrowNav = (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown');
            if (!isArrowNav) {
                showCursor();
                container.classList.remove('reader-navs-hidden');
                navsHidden = false;
            }
            if (e.key === 'Escape' || e.key === 'Esc') {
                return;
            }
            if (e.key === 'f' || e.key === 'F') {
                e.preventDefault();
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                } else if (pseudoFullscreen) {
                    exitPseudoFullscreen();
                } else if (needsCSSFullscreen()) {
                    enterPseudoFullscreen();
                } else if (typeof container.requestFullscreen === 'function') {
                    container.requestFullscreen().catch(function() {
                        enterPseudoFullscreen();
                    });
                } else {
                    enterPseudoFullscreen();
                }
                return;
            }
            if (e.key === '+' || e.key === '=') {
                e.preventDefault();
                adjustZoom(0.02);
                return;
            }
            if (e.key === '-') {
                e.preventDefault();
                adjustZoom(-0.02);
                return;
            }
            if (direction === 'horizontal') {
                if (e.key === 'ArrowLeft') {
                    navigatePrev();
                    if (currentPage < totalPages || nextTome || (currentPage <= 1 && prevTome)) e.preventDefault();
                } else if (e.key === 'ArrowRight') {
                    navigateNext();
                    e.preventDefault();
                }
            } else {
                if (e.key === 'ArrowUp') {
                    navigatePrev();
                    if (currentPage < totalPages || nextTome || (currentPage <= 1 && prevTome)) e.preventDefault();
                } else if (e.key === 'ArrowDown') {
                    navigateNext();
                    e.preventDefault();
                }
            }
        };
         window.addEventListener('keydown', onKeyDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        container.addEventListener('keydown', onKeyDown, true);

         var focusHandler = function() { showCursor(); };
         window.addEventListener('focus', focusHandler);

         container.addEventListener('wheel', function(e) {
            if (e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) return;
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                adjustZoom(e.deltaY < 0 ? 0.1 : -0.1);
                return;
            }
            if (currentZoom > 1) {
                return;
            }
        }, { passive: false });

        container.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            contextMenuOpen = true;
            showCursor();
            if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
            var existing = document.getElementById('reader-ctx-menu');
            if (existing) existing.remove();

            var menu = document.createElement('div');
            menu.id = 'reader-ctx-menu';

            var currentFit = fitMode;

            function makeItem(label, mode) {
                var btn = document.createElement('button');
                btn.type = 'button';
                if (currentFit === mode) {
                    btn.classList.add('reader-ctx-active');
                }
                btn.innerHTML = '<span>' + label + '</span>' + (currentFit === mode ? '<span class="reader-ctx-check">✓</span>' : '');
                btn.addEventListener('click', function(ev) {
                    ev.stopPropagation();
                    fitMode = mode;
                    pagesContainer.dataset.fitMode = fitMode;
                    applyZoom();
                    closeMenu();
                });
                return btn;
            }

            var addFavLabel = (ctx.t ? ctx.t('readerCtxAddFavorite') : '') || 'Ajouter aux favoris';
            var removeFavLabel = (ctx.t ? ctx.t('readerCtxRemoveFavorite') : '') || 'Retirer des favoris';
            var favItem = document.createElement('button');
            favItem.type = 'button';
            favItem.dataset.action = 'reader-ctx-favorite';

            var favState = { isFav: false, loaded: false };

            function renderFavoriteBtn() {
                var starSvg = getReaderStar(favState.isFav);
                var label = favState.isFav ? removeFavLabel : addFavLabel;
                favItem.innerHTML = '<span class="reader-ctx-star">' + starSvg + '</span><span>' + label + '</span>';
            }

            function resolveCtxFavState() {
                if (favoritesLoaded) {
                    favState.isFav = favoritePages.indexOf(currentPage) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                    return Promise.resolve();
                }
                return loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                    if (!favItem.parentNode) return;
                    favoritePages = (favPages || []).slice().sort(function(a, b) { return a - b; });
                    favoritesLoaded = true;
                    favState.isFav = favoritePages.indexOf(currentPage) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                }).catch(function() {
                    if (!favItem.parentNode) return;
                    favState.isFav = favoritePages.indexOf(currentPage) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                });
            }

            favItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                if (!favState.loaded) return;
                var makeFav = !favState.isFav;
                favState.isFav = makeFav;
                renderFavoriteBtn();
                toggleReaderPageFavorite(ctx, filePath, currentPage, makeFav).then(function(result) {
                    if (result && result.success) {
                        var resPages = (result && result.pages) ? result.pages : null;
                        if (resPages) {
                            favoritePages = resPages.slice().sort(function(a, b) { return a - b; });
                            favoritesLoaded = true;
                        }
                        if (ctx.showToast) {
                            var msg = makeFav
                                ? ((ctx.t ? ctx.t('readerFavoriteAdded') : '') || 'Page favorite added')
                                : ((ctx.t ? ctx.t('readerFavoriteRemoved') : '') || 'Page favorite removed');
                            ctx.showToast(msg, 'success');
                        }
                        refreshFavorites().then(function() { closeMenu(); }).catch(function() { closeMenu(); });
                    } else {
                        favState.isFav = !makeFav;
                        renderFavoriteBtn();
                        if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                    }
                }).catch(function() {
                    if (!favItem.parentNode) return;
                    favState.isFav = !makeFav;
                    renderFavoriteBtn();
                    if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                });
            });

            menu.appendChild(favItem);

            var nextPageLabel = (ctx.t ? ctx.t('readerCtxNextPage') : '') || 'Page suivante';
            var nextPageBtn = document.createElement('button');
            nextPageBtn.type = 'button';
            nextPageBtn.innerHTML = '<span class="reader-ctx-icon">' + NEXT_SVG + '</span><span>' + nextPageLabel + '</span>';
            nextPageBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                navigateNext();
                closeMenu();
            });
            menu.appendChild(nextPageBtn);

            var prevPageLabel = (ctx.t ? ctx.t('readerCtxPrevPage') : '') || 'Page précédente';
            var prevPageBtn = document.createElement('button');
            prevPageBtn.type = 'button';
            prevPageBtn.innerHTML = '<span class="reader-ctx-icon">' + PREV_SVG + '</span><span>' + prevPageLabel + '</span>';
            prevPageBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                navigatePrev();
                closeMenu();
            });
            menu.appendChild(prevPageBtn);

            var coverLabel = (ctx.t ? ctx.t('readerFitCover') : '') || 'Zoom';
            var coverItem = makeItem(coverLabel, 'cover');
            coverItem.style.display = 'none';
            menu.appendChild(coverItem);

            var containLabel = (ctx.t ? ctx.t('readerFitContain') : '') || 'Classique';
            var containItem = makeItem(containLabel, 'contain');
            containItem.style.display = 'none';
            menu.appendChild(containItem);

            var cropLabel = (ctx.t ? ctx.t('readerFitCrop') : '') || 'Crop';
            var cropItem = makeItem(cropLabel, 'crop');
            cropItem.style.display = 'none';
            menu.appendChild(cropItem);

            var gridLabel = (ctx.t ? ctx.t('readerAllPages') : '') || 'Grille';
            var gridItem = document.createElement('button');
            gridItem.type = 'button';
            gridItem.innerHTML = '<span class="reader-ctx-icon">' + (window.RenamerIcons ? window.RenamerIcons.GRID : '⊞') + '</span><span>' + gridLabel + '</span>';
            gridItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                closeMenu();
                openPageSelector();
            });
            menu.appendChild(gridItem);

            var favOnlyShowLabel = (ctx.t ? ctx.t('readerCtxFavOnlyShow') : '') || 'Afficher favoris';
            var favOnlyClassicLabel = (ctx.t ? ctx.t('readerCtxFavOnlyClassic') : '') || 'Affichage classique';
            var ctxFavOnlyBtn = document.createElement('button');
            ctxFavOnlyBtn.type = 'button';
            ctxFavOnlyBtn.id = 'reader-ctx-favorites-only';
            ctxFavOnlyBtn.setAttribute('aria-label', favoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel);
            ctxFavOnlyBtn.innerHTML = '<span class="reader-ctx-icon">' + getReaderStar(favoritesOnlyMode) + '</span><span id="reader-ctx-fav-only-label">' + (favoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel) + '</span>';
            ctxFavOnlyBtn.classList.toggle('reader-ctx-active', favoritesOnlyMode);
            ctxFavOnlyBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                ev.preventDefault();
                hideNoFavoritesOverlay();
                favoritesOnlyMode = !favoritesOnlyMode;
                syncFavoritesOnlyButtons();
                if (favoritesOnlyMode && !favoritePages.length) {
                    showNoFavoritesOverlay();
                    syncSlidesVisibility();
                } else if (favoritesOnlyMode) {
                    syncSlidesVisibility();
                    if (favoritePages.indexOf(currentPage) === -1) {
                        currentPage = closestFavoritePage(favoritePages, currentPage) || currentPage;
                    }
                    goToPage(currentPage);
                    renderVisiblePages();
                    updateNavButtons();
                } else {
                    syncSlidesVisibility();
                    goToPage(currentPage);
                    renderVisiblePages();
                }
                if (ctx.showToast) {
                    ctx.showToast(
                        favoritesOnlyMode
                            ? ((ctx.t ? ctx.t('readerFavoritesOnlyActive') : '') || 'Favorites mode active')
                            : ((ctx.t ? ctx.t('readerFavoritesOnlyInactive') : '') || 'Favorites mode deactivated'),
                        'success'
                    );
                }
                refreshPageStar();
            });
            menu.appendChild(ctxFavOnlyBtn);

            if (!isPWAStandalone()) {
                var fsToggleItem = document.createElement('button');
                fsToggleItem.type = 'button';
                fsToggleItem.className = 'renamer-btn renamer-btn-secondary reader-fullscreen-btn';
                menu.appendChild(fsToggleItem);

                function renderFsCtxToggle() {
                    var fsActive = pseudoFullscreen || !!document.fullscreenElement;
                    var fsIcon = getFullscreenIcon(fsActive);
                    var fsLabel = getFullscreenLabel(ctx, fsActive);
                    fsToggleItem.innerHTML = '<span class="reader-ctx-icon">' + fsIcon + '</span><span>' + fsLabel + '</span>';
                    fsToggleItem.title = fsLabel;
                }
                renderFsCtxToggle();

                var fsCtxChangeHandler = function() {
                    if (!fsToggleItem.parentNode) return;
                    renderFsCtxToggle();
                };
                document.addEventListener('fullscreenchange', fsCtxChangeHandler);

                fsToggleItem.addEventListener('click', function(ev) {
                    ev.stopPropagation();
                    closeMenu();
                    fullscreenBtn.click();
                });
            }

            var closeSep = document.createElement('div');
            closeSep.className = 'reader-ctx-separator';
            menu.appendChild(closeSep);

            var closeLabel = (ctx.t ? ctx.t('readerClose') : '') || 'Fermer';
            var closeItem = document.createElement('button');
            closeItem.type = 'button';
            closeItem.innerHTML = '<span class="reader-ctx-icon">' + CLOSE_SVG + '</span><span>' + closeLabel + '</span>';
            closeItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                closeMenu();
                if (typeof ctx.closeReader === 'function') {
                    ctx.closeReader();
                }
            });
            menu.appendChild(closeItem);

            container.appendChild(menu);

            var menuRect = menu.getBoundingClientRect();
            var containerRect = container.getBoundingClientRect();
            var top = e.clientY - containerRect.top;
            var left = e.clientX - containerRect.left;
            if (left + menuRect.width > containerRect.width - 8) {
                left = Math.max(8, containerRect.width - menuRect.width - 8);
            }
            if (top + menuRect.height > containerRect.height - 8) {
                top = Math.max(8, containerRect.height - menuRect.height - 8);
            }
            menu.style.left = left + 'px';
            menu.style.top = top + 'px';

            var ctxEscHandler = function(ev) {
                if (ev.key === 'Escape') {
                    ev.stopImmediatePropagation();
                    closeMenu();
                }
            };
            var closingMenu = false;
            function closeMenu() {
                if (typeof fsCtxChangeHandler !== 'undefined' && fsCtxChangeHandler) {
                    document.removeEventListener('fullscreenchange', fsCtxChangeHandler);
                }
                if (!menu.parentNode || closingMenu) {
                    document.removeEventListener('click', onDocumentClick);
                    document.removeEventListener('keydown', ctxEscHandler, true);
                    return;
                }
                closingMenu = true;
                menu.classList.remove('reader-ctx-menu-visible');
                setTimeout(function() {
                    if (menu.parentNode) menu.remove();
                    contextMenuOpen = false;
                    hideCursor();
                    document.removeEventListener('click', onDocumentClick);
                    document.removeEventListener('keydown', ctxEscHandler, true);
                }, 130);
            }
            function onDocumentClick(e) {
                if (!contextMenuOpen || !menu.parentNode) {
                    document.removeEventListener('click', onDocumentClick);
                    return;
                }
                if (menu.contains(e.target)) return;
                closeMenu();
            }
            function revealCtxMenu() {
                if (!menu.parentNode) return;
                requestAnimationFrame(function() {
                    if (menu.parentNode) menu.classList.add('reader-ctx-menu-visible');
                });
            }
            resolveCtxFavState().then(revealCtxMenu).catch(revealCtxMenu);
            setTimeout(function() {
                document.addEventListener('click', onDocumentClick);
                document.addEventListener('keydown', ctxEscHandler, true);
            }, 10);
        });

        (function() {
            var lpStartX = 0, lpStartY = 0, lpTarget = null;
            function onLpTouchStart(e) {
                if (e.touches.length !== 1 || contextMenuOpen) return;
                var t = e.touches[0];
                lpStartX = t.clientX;
                lpStartY = t.clientY;
                lpTarget = t.target;
                longPressTimer = setTimeout(function() {
                    if (contextMenuOpen) return;
                    var ev = new MouseEvent('contextmenu', {
                        view: window,
                        bubbles: true,
                        cancelable: true,
                        clientX: lpStartX,
                        clientY: lpStartY
                    });
                    lpTarget.dispatchEvent(ev);
                }, 600);
            }
            function onLpTouchMove(e) {
                if (!longPressTimer) return;
                if (e.touches.length > 0) {
                    var t = e.touches[0];
                    if (Math.abs(t.clientX - lpStartX) > 15 || Math.abs(t.clientY - lpStartY) > 15) {
                        clearTimeout(longPressTimer);
                        longPressTimer = null;
                    }
                }
            }
            function onLpTouchEnd() {
                if (longPressTimer) {
                    clearTimeout(longPressTimer);
                    longPressTimer = null;
                }
            }
            container.addEventListener('touchstart', onLpTouchStart, { passive: true });
            container.addEventListener('touchmove', onLpTouchMove, { passive: true });
            container.addEventListener('touchend', onLpTouchEnd);
            container._readerLongPressHandlers = {
                destroy: function() {
                    container.removeEventListener('touchstart', onLpTouchStart);
                    container.removeEventListener('touchmove', onLpTouchMove);
                    container.removeEventListener('touchend', onLpTouchEnd);
                    if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
                }
            };
        })();

        pagesContainer.addEventListener('click', function(e) {
            var img = e.target.closest('.reader-page-img, .reader-page-canvas');
            if (!img) return;
            if (fitMode === 'cover' || fitMode === 'crop') {
                var rect = img.getBoundingClientRect();
                var x = ((e.clientX - rect.left) / rect.width) * 100;
                var y = ((e.clientY - rect.top) / rect.height) * 100;
                img.dataset.zoomOrigin = x + '% ' + y + '%';
                adjustZoom(0.2);
                showCursor();
            }
        });

        updateZoomOverflow();
        applyZoom();
        renderVisiblePages();
        goToPage(currentPage);
        doSaveProgress();
        refreshPageStar();
        showCursor();
        maybePreloadNextTome();

        loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
            favoritePages = (favPages || []).slice().sort(function(a, b) { return a - b; });
            favoritesLoaded = true;
            if (favoritesOnlyModeToggle) {
                favoritesOnlyModeToggle.dataset.active = favoritePages.length ? 'true' : 'false';
                favoritesOnlyModeToggle.classList.toggle('reader-favorites-only-empty', !favoritePages.length);
            }
            if (favoritePages.length) {
                hideNoFavoritesOverlay();
            } else if (favoritesOnlyMode) {
                showNoFavoritesOverlay();
                syncSlidesVisibility();
            } else {
                hideNoFavoritesOverlay();
            }
            var startFavOnly = !!(ctx.state && ctx.state.readerFavoritesOnly) && favoritePages.length > 0;
            if (startFavOnly) {
                favoritesOnlyMode = true;
                syncFavoritesOnlyButtons();
                if (favoritePages.indexOf(currentPage) === -1) {
                    currentPage = closestFavoritePage(favoritePages, currentPage) || currentPage;
                }
                 syncSlidesVisibility();
                goToPage(currentPage);
                renderVisiblePages();
                updateNavButtons();
                if (pageStarBtn.parentNode) {
                    var _isFav = favoritePages.indexOf(currentPage) !== -1;
                    pageStarBtn.dataset.favorite = _isFav ? 'true' : 'false';
                    pageStarBtn.innerHTML = getReaderStar(_isFav);
                }
            }
        }).catch(function() {
            favoritesLoaded = true;
        });
        var uiInstance = {
            killInactivityTimer: function() {
                if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
                if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
                container.classList.remove('reader-cursor-hidden');
                document.body.classList.remove('reader-cursor-hidden');
            },
            destroy: function() {
                document.getElementById('reader-ctx-menu')?.remove();
                if (readerSettings && typeof readerSettings.destroy === 'function') {
                    readerSettings.destroy();
                }
                 document.removeEventListener('keydown', onKeyDown, true);
                 window.removeEventListener('keydown', onKeyDown, true);
                 container.removeEventListener('keydown', onKeyDown, true);
                 if (focusHandler) { window.removeEventListener('focus', focusHandler); }
                 if (swipeNav && typeof swipeNav.destroy === 'function') {
                    try { swipeNav.destroy(); } catch (e) {}
                }
                if (clickNavZone && typeof clickNavZone.destroy === 'function') {
                    try { clickNavZone.destroy(); } catch (e) {}
                }
                if (container._readerLongPressHandlers && typeof container._readerLongPressHandlers.destroy === 'function') {
                    try { container._readerLongPressHandlers.destroy(); } catch (e) {}
                }
                if (source && typeof source.destroy === 'function') {
                    try { source.destroy(); } catch (e) {}
                }
                if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
                container.classList.remove('reader-cursor-hidden');
                document.body.classList.remove('reader-cursor-hidden');
                container.classList.remove('reader-navs-hidden');
                document.body.classList.remove('reader-navs-viewport');
                restoreAncestorTransforms();
                if (pseudoFullscreen) {
                    exitPseudoFullscreen();
                }
                  document.removeEventListener('keydown', onFullScreenKeydown, true);
                 restoreViewport();
                 if (iosNavSync && iosNavSync.cleanup) iosNavSync.cleanup();
              }
         };
         container._readerUIInstance = uiInstance;
         if (isPWAStandalone()) {
             enterPseudoFullscreen();
             if (iosNavSync && iosNavSync.sync) {
                 setTimeout(function() { iosNavSync.sync(); }, 50);
             }
         }
        return uiInstance;
    }

    function renderEpubUI(ctx, container, source, filePath) {
        console.log('[GenericViewer] renderEpubUI: path="' + filePath + '" source.type="' + source.type + '"');
        container.classList.remove('reader-container-layout');
        container.classList.add('reader-container', 'reader-container-epub');
        document.body.classList.add('reader-navs-viewport');
        container.innerHTML = '';

         buildHeaderNav(ctx, container, filePath);
         var headerNavEl = container.querySelector('.reader-header-nav');
         if (headerNavEl) neutralizeAncestorTransforms(headerNavEl);

          var nav = document.createElement('div');
          nav.className = 'reader-nav-bar reader-nav-bar-epub';

        var leftGroup = document.createElement('div');
        leftGroup.className = 'reader-nav-group';

        var PREV_SVG = window.RenamerIcons ? window.RenamerIcons.BACK : '←';
        var NEXT_SVG = window.RenamerIcons ? window.RenamerIcons.POPUP_ARROW : '→';

        var CLOSE_SVG = window.RenamerIcons ? window.RenamerIcons.CLOSE : '×';

        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'renamer-btn renamer-btn-secondary';
        prevBtn.innerHTML = PREV_SVG;
        prevBtn.disabled = true;

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'renamer-btn renamer-btn-secondary';
        nextBtn.innerHTML = NEXT_SVG;
        nextBtn.disabled = true;

        var pageLabel = document.createElement('button');
        pageLabel.type = 'button';
        pageLabel.className = 'renamer-btn renamer-btn-secondary reader-page-label';
        pageLabel.title = (ctx.t ? ctx.t('readerAllPages') : '') || 'Toutes les pages';
        pageLabel.textContent = '';

        leftGroup.appendChild(prevBtn);
        leftGroup.appendChild(pageLabel);
        leftGroup.appendChild(nextBtn);

        var rightGroup = document.createElement('div');
        rightGroup.className = 'reader-nav-group';

        var fullscreenBtn = document.createElement('button');
        fullscreenBtn.type = 'button';
        fullscreenBtn.className = 'renamer-btn renamer-btn-secondary reader-fullscreen-btn';
        fullscreenBtn.innerHTML = getFullscreenIcon(false);
        fullscreenBtn.title = getFullscreenLabel(ctx, false);

        rightGroup.appendChild(fullscreenBtn);
        nav.appendChild(leftGroup);
        nav.appendChild(rightGroup);

        var epubSettingsState = { active: false };
        var epubNavsHidden = false;
        var epubCurrentPage = 0;
        var epubLocPerPage = 0;
        var epubLocSamples = [];
        var epubTotalPages = 0;
        var epubDisplayTotal = 0;
        var epubPaginationLocked = false;
        var epubCalibratedPage = 0;
        var epubLastLocation = null;
        var epubLastSpineIndex = null;
        var epubPendingQueue = [];
        var epubNavSentDir = 0;
        var epubNavInFlight = false;
        var epubNavSendToken = 0;
        var epubJumpTargetPage = 0;
        var epubSessionSampleCount = 0;
        var epubDisplaySnapshotDone = false;
        try {
            var epubPersisted = JSON.parse(window.localStorage.getItem('renamerEpubPagination') || '{}');
            var epubPersistEntry = epubPersisted[filePath];
            var epubStoredWidth = epubPersistEntry && epubPersistEntry.width > 0 ? epubPersistEntry.width : 0;
            if (!epubPersistEntry) {
                var epubLegacyKeys = Object.keys(epubPersisted).filter(function(k) { return k.indexOf(filePath + '|') === 0; });
                var epubBestLegacyDist = Infinity;
                for (var li = 0; li < epubLegacyKeys.length; li++) {
                    var legacyEntry = epubPersisted[epubLegacyKeys[li]];
                    if (!legacyEntry || !(legacyEntry.locPerPage > 0) || !(legacyEntry.totalPages > 0)) continue;
                    var legacyBucket = parseInt(epubLegacyKeys[li].slice(filePath.length + 1), 10) || 0;
                    var legacyDist = Math.abs(legacyBucket * 100 - (window.innerWidth || 0));
                    if (legacyDist < epubBestLegacyDist) { epubBestLegacyDist = legacyDist; epubPersistEntry = legacyEntry; epubStoredWidth = legacyBucket * 100; }
                }
            }
            if (epubPersistEntry && epubPersistEntry.locPerPage > 0 && epubPersistEntry.totalPages > 0) {
                var epubCurWidth = window.innerWidth || 0;
                var epubWidthMismatch = epubStoredWidth > 0 && epubCurWidth > 0 && (epubCurWidth < epubStoredWidth * 0.6 || epubCurWidth > epubStoredWidth * 1.4);
                epubDisplayTotal = epubPersistEntry.totalPages;
                if (!epubWidthMismatch) {
                    epubLocPerPage = epubPersistEntry.locPerPage;
                    epubTotalPages = epubPersistEntry.totalPages;
                    var epubSeedN = Math.min(Math.max(parseInt(epubPersistEntry.n, 10) || 1, 1), 30);
                    epubLocSamples = [];
                    for (var epubSeedI = 0; epubSeedI < epubSeedN; epubSeedI++) epubLocSamples.push(epubLocPerPage);
                    epubDisplaySnapshotDone = epubSeedN >= 20;
                    epubPaginationLocked = true;
                }
                pageLabel.textContent = '– / ' + epubDisplayTotal;
                console.log('[GenericViewer] pagination: loaded persisted calibration locPerPage=' + epubPersistEntry.locPerPage.toFixed(2) + ' totalPages=' + epubPersistEntry.totalPages + ' storedW=' + (epubStoredWidth || '?') + ' curW=' + (epubCurWidth || '?') + ' widthMismatch=' + epubWidthMismatch + ' locked=' + epubPaginationLocked);
            }
        } catch (e) {}
        var epubContextMenuOpen = false;
        var epubLongPressTimer = null;
        var epubSuppressNextClick = false;
        container.appendChild(nav);
        neutralizeAncestorTransforms(nav);

        var epubIosNavSync = setupIOSNavSync(container);

        var epubExploreToggle = document.createElement('button');
        epubExploreToggle.type = 'button';
        epubExploreToggle.className = 'renamer-btn renamer-btn-secondary reader-explore-btn';
        epubExploreToggle.dataset.browsingMode = 'false';
        epubExploreToggle.title = (ctx.t ? ctx.t('readerExploreMode') : '') || 'Mode exploration / Exploration mode';
        epubExploreToggle.setAttribute('aria-label', (ctx.t ? ctx.t('readerExploreMode') : '') || 'Mode exploration / Exploration mode');
        var epubExploreLabel = document.createElement('span');
        epubExploreLabel.style.cssText = 'font-size:12px;opacity:0.8;';
        epubExploreLabel.textContent = (ctx.t ? ctx.t('readerExploreMode') : '') || 'Exploration';
        epubExploreToggle.appendChild(epubExploreLabel);
        epubExploreToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (ctx.state) {
                ctx.state.readerBrowsingMode = !ctx.state.readerBrowsingMode;
                epubExploreToggle.dataset.browsingMode = ctx.state.readerBrowsingMode ? 'true' : 'false';
                if (ctx.state.readerBrowsingMode) {
                    epubExploreToggle.classList.add('reader-explore-active');
                } else {
                    epubExploreToggle.classList.remove('reader-explore-active');
                }
                if (ctx && typeof ctx.updateUrl === 'function') {
                    ctx.updateUrl({ explore: ctx.state.readerBrowsingMode ? '1' : null });
                }
            }
        });

        if (ctx.state && ctx.state.readerBrowsingMode) {
            epubExploreToggle.dataset.browsingMode = 'true';
            epubExploreToggle.classList.add('reader-explore-active');
        }

        var epubSettings = initReaderSettingsPanel(ctx, {
            nav: nav,
            buttonGroup: rightGroup,
            container: container,
            state: epubSettingsState,
            clearHideTimer: function() { if (cursorHideTimer) { clearTimeout(cursorHideTimer); cursorHideTimer = null; } },
            resumeInactivity: function() { showCursor(); },
            settingsButtons: [fullscreenBtn, epubExploreToggle]
        });

        var cursorHideTimer = null;

        function hideCursor() {
            if (!container.isConnected) return;
            if (epubSettingsState.active) return;
            if (document.getElementById('reader-page-selector-overlay')) return;
            container.classList.add('reader-cursor-hidden');
        }

        function showCursor() {
            container.classList.remove('reader-cursor-hidden');
            if (cursorHideTimer) clearTimeout(cursorHideTimer);
            cursorHideTimer = setTimeout(hideCursor, 2000);
        }

        var epubNavHovered = false;
        var epubNavFocused = false;

        container.setAttribute('tabindex', '-1');
        container.addEventListener('click', function(e) {
            if (e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) return;
            container.focus();
        });

        [container].forEach(function(el) {
            if (!el) return;
            el.addEventListener('mousemove', function() {
                if (epubContextMenuOpen) return;
                showCursor();
            });
            el.addEventListener('click', function(e) {
                if (epubSuppressNextClick) {
                    epubSuppressNextClick = false;
                    e.stopImmediatePropagation();
                    return;
                }
                if (!epubContextMenuOpen) showCursor();
            });
        });

        nav.addEventListener('mouseenter', function() {
            epubNavHovered = true;
            container.classList.remove('reader-cursor-hidden');
            if (cursorHideTimer) clearTimeout(cursorHideTimer);
            cursorHideTimer = null;
        });

        nav.addEventListener('mouseleave', function() {
            epubNavHovered = false;
            if (!epubNavFocused) showCursor();
        });

        nav.addEventListener('focusin', function() {
            epubNavFocused = true;
            container.classList.remove('reader-cursor-hidden');
            if (cursorHideTimer) clearTimeout(cursorHideTimer);
            cursorHideTimer = null;
        });

        nav.addEventListener('focusout', function() {
            epubNavFocused = false;
            if (!epubNavHovered) showCursor();
        });

        container.addEventListener('mouseenter', function() {
            showCursor();
        });
        container.addEventListener('mouseleave', function() {
            if (cursorHideTimer) { clearTimeout(cursorHideTimer); cursorHideTimer = null; }
            container.classList.remove('reader-cursor-hidden');
            document.body.classList.remove('reader-cursor-hidden');
        });

        function epubQueueNav(dir) {
            epubPendingQueue.push(dir);
            console.log('[GenericViewer] pagination: navigate' + (dir > 0 ? 'Next' : 'Prev') + ' queued, pendingQueue=' + epubPendingQueue.length + ' queue=[' + epubPendingQueue.join(',') + '] sentDir=' + epubNavSentDir + ' inFlight=' + epubNavInFlight);
            epubPumpNav();
        }

        function epubPumpNav() {
            if (epubNavInFlight || epubPendingQueue.length === 0 || !source.rendition) return;
            var dir = epubPendingQueue.shift();
            var fn = dir > 0 ? source.rendition.next : source.rendition.prev;
            if (typeof fn !== 'function') return;
            epubNavSentDir = dir;
            epubNavInFlight = true;
            var token = ++epubNavSendToken;
            var done = function() {
                if (token !== epubNavSendToken) return;
                epubNavInFlight = false;
                if (epubNavSentDir === 0) epubPumpNav();
            };
            var forceTimeout = function() {
                if (token !== epubNavSendToken) return;
                epubNavInFlight = false;
                if (epubNavSentDir === dir) epubNavSentDir = 0;
                epubPumpNav();
            };
            try {
                Promise.resolve(source.rendition[dir > 0 ? 'next' : 'prev']()).then(done, done);
                setTimeout(forceTimeout, 1200);
            } catch (e) {
                console.warn('[GenericViewer] epubPumpNav: rendition nav error:', e.message);
                forceTimeout();
            }
        }

        function navigatePrev(suppressShow) {
            if (document.getElementById('reader-page-selector-overlay')) return;
            if (source.rendition && source.rendition.prev) {
                if (epubFavoritesOnlyMode && epubFavoritePages && epubFavoritePages.length) {
                    var curLocPrev = epubFavoriteKeyForCurrent();
                    var targetPrev = null;
                    epubFavoritePages.forEach(function(f) { if (curLocPrev !== -1 && f < curLocPrev && (targetPrev === null || f > targetPrev)) targetPrev = f; });
                    if (targetPrev !== null) goToEpubLocation(targetPrev);
                    if (!suppressShow) showCursor();
                    return;
                }
                epubQueueNav(-1);
                if (!suppressShow) showCursor();
            }
        }

        function navigateNext(suppressShow) {
            if (document.getElementById('reader-page-selector-overlay')) return;
            if (source.rendition && source.rendition.next) {
                if (epubFavoritesOnlyMode && epubFavoritePages && epubFavoritePages.length) {
                    var curLocNext = epubFavoriteKeyForCurrent();
                    var targetNext = null;
                    epubFavoritePages.forEach(function(f) { if (curLocNext !== -1 && f > curLocNext && (targetNext === null || f < targetNext)) targetNext = f; });
                    if (targetNext !== null) goToEpubLocation(targetNext);
                    if (!suppressShow) showCursor();
                    return;
                }
                epubQueueNav(1);
                if (!suppressShow) showCursor();
            }
        }

        prevBtn.addEventListener('click', function() { navigatePrev(); });

        nextBtn.addEventListener('click', function() { navigateNext(); });

        pageLabel.addEventListener('click', function(e) {
            e.stopPropagation();
            openEpubPageSelector();
        });

        var epubSwipeNav = createSwipeNav(container, {
            onPrev: function() { navigatePrev(true); epubSuppressNextClick = true; setTimeout(function() { epubSuppressNextClick = false; }, 800); },
            onNext: function() { navigateNext(true); epubSuppressNextClick = true; setTimeout(function() { epubSuppressNextClick = false; }, 800); },
            onSwipeStart: function() { hideCursor(); },
            isEnabled: function() { return !epubContextMenuOpen; }
        });

        var epubClickNavZone = createClickNavZone(container, {
            onPrev: function() { navigatePrev(true); },
            onNext: function() { navigateNext(true); },
            isEnabled: function(e) {
                if (!e || !e.target.closest) return false;
                if (epubContextMenuOpen) return false;
                return !e.target.closest('.reader-nav-bar, .reader-header-nav, a, button, input, select, textarea');
            }
        });

        container.addEventListener('click', function(e) {
            if (epubContextMenuOpen) return;
            if (e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) return;
            e.stopPropagation();
            if (e.target.closest && e.target.closest('.reader-nav-bar, .reader-header-nav')) return;
            if (epubSuppressNextClick) {
                epubSuppressNextClick = false;
                return;
            }
            var cRect = container.getBoundingClientRect();
            var relX = e.clientX - cRect.left;
            if (cRect.width > 0 && (relX < cRect.width * 0.2 || relX > cRect.width * 0.8)) {
                return;
            }
            epubNavsHidden = !epubNavsHidden;
            container.classList.toggle('reader-navs-hidden', epubNavsHidden);
            showCursor();
        });

        container.addEventListener('contextmenu', function(e) {
            if (e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) { e.preventDefault(); e.stopPropagation(); return; }
            e.preventDefault();
            e.stopPropagation();
            epubContextMenuOpen = true;
            showCursor();
            if (cursorHideTimer) { clearTimeout(cursorHideTimer); cursorHideTimer = null; }
            var existing = document.getElementById('reader-ctx-menu');
            if (existing) existing.remove();

            var menu = document.createElement('div');
            menu.id = 'reader-ctx-menu';

            var addFavLabel = (ctx.t ? ctx.t('readerCtxAddFavorite') : '') || 'Ajouter aux favoris';
            var removeFavLabel = (ctx.t ? ctx.t('readerCtxRemoveFavorite') : '') || 'Retirer des favoris';
            var favItem = document.createElement('button');
            favItem.type = 'button';
            favItem.dataset.action = 'reader-ctx-favorite';

            var favState = { isFav: false, loaded: false };

            function renderFavoriteBtn() {
                var starSvg = getReaderStar(favState.isFav);
                var label = favState.isFav ? removeFavLabel : addFavLabel;
                favItem.innerHTML = '<span class="reader-ctx-star">' + starSvg + '</span><span>' + label + '</span>';
            }

            function resolveCtxFavState() {
                if (typeof epubFavoritesLoaded !== 'undefined' && epubFavoritesLoaded) {
                    favState.isFav = (typeof epubFavoritePages !== 'undefined' ? epubFavoritePages : []).indexOf(epubFavoriteKeyForCurrent()) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                    return Promise.resolve();
                }
                return loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                    if (!favItem.parentNode) return;
                    var pages = (favPages || []).slice().sort(function(a, b) { return a - b; });
                    if (typeof epubFavoritePages !== 'undefined') epubFavoritePages = pages;
                    if (typeof epubFavoritesLoaded !== 'undefined') epubFavoritesLoaded = true;
                    favState.isFav = pages.indexOf(epubFavoriteKeyForCurrent()) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                }).catch(function() {
                    if (!favItem.parentNode) return;
                    favState.isFav = (typeof epubFavoritePages !== 'undefined' ? epubFavoritePages : []).indexOf(epubFavoriteKeyForCurrent()) !== -1;
                    favState.loaded = true;
                    renderFavoriteBtn();
                });
            }

            favItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                var favKey = epubFavoriteKeyForCurrent();
                if (!favState.loaded || favKey < 0) return;
                var makeFav = !favState.isFav;
                favState.isFav = makeFav;
                renderFavoriteBtn();
                toggleReaderPageFavorite(ctx, filePath, favKey, makeFav).then(function(result) {
                    if (result && result.success) {
                        var resPages = (result && result.pages) ? result.pages : null;
                        if (resPages) {
                            var sorted = resPages.slice().sort(function(a, b) { return a - b; });
                            if (typeof epubFavoritePages !== 'undefined') epubFavoritePages = sorted;
                            if (typeof epubFavoritesLoaded !== 'undefined') epubFavoritesLoaded = true;
                        } else {
                            loadReaderPageFavorites(ctx, filePath).then(function(p) {
                                if (typeof epubFavoritePages !== 'undefined') epubFavoritePages = (p || []).slice().sort(function(a, b) { return a - b; });
                                if (typeof epubFavoritesLoaded !== 'undefined') epubFavoritesLoaded = true;
                            }).catch(function() {});
                        }
                        if (ctx.showToast) {
                            var msg = makeFav
                                ? ((ctx.t ? ctx.t('readerCtxAddFavorite') : '') || 'Added to favorites')
                                : ((ctx.t ? ctx.t('readerCtxRemoveFavorite') : '') || 'Removed from favorites');
                            ctx.showToast(msg, 'success');
                        }
                        closeMenu();
                    } else {
                        favState.isFav = !makeFav;
                        renderFavoriteBtn();
                        if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                    }
                }).catch(function() {
                    if (!favItem.parentNode) return;
                    favState.isFav = !makeFav;
                    renderFavoriteBtn();
                    if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                });
            });

            menu.appendChild(favItem);

            var nextPageLabel = (ctx.t ? ctx.t('readerCtxNextPage') : '') || 'Page suivante';
            var nextPageBtn = document.createElement('button');
            nextPageBtn.type = 'button';
            nextPageBtn.innerHTML = '<span class="reader-ctx-icon">' + NEXT_SVG + '</span><span>' + nextPageLabel + '</span>';
            nextPageBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                navigateNext();
                closeMenu();
            });
            menu.appendChild(nextPageBtn);

            var prevPageLabel = (ctx.t ? ctx.t('readerCtxPrevPage') : '') || 'Page précédente';
            var prevPageBtn = document.createElement('button');
            prevPageBtn.type = 'button';
            prevPageBtn.innerHTML = '<span class="reader-ctx-icon">' + PREV_SVG + '</span><span>' + prevPageLabel + '</span>';
            prevPageBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                navigatePrev();
                closeMenu();
            });
            menu.appendChild(prevPageBtn);

            var gridLabel = (ctx.t ? ctx.t('readerAllPages') : '') || 'Grille';
            var gridItem = document.createElement('button');
            gridItem.type = 'button';
            gridItem.innerHTML = '<span class="reader-ctx-icon">' + (window.RenamerIcons ? window.RenamerIcons.GRID : '⊞') + '</span><span>' + gridLabel + '</span>';
            gridItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                closeMenu();
                openEpubPageSelector();
            });
            menu.appendChild(gridItem);

            var favOnlyShowLabel = (ctx.t ? ctx.t('readerCtxFavOnlyShow') : '') || 'Afficher favoris';
            var favOnlyClassicLabel = (ctx.t ? ctx.t('readerCtxFavOnlyClassic') : '') || 'Affichage classique';
            var ctxFavOnlyBtn = document.createElement('button');
            ctxFavOnlyBtn.type = 'button';
            ctxFavOnlyBtn.id = 'reader-ctx-favorites-only';
            ctxFavOnlyBtn.setAttribute('aria-label', epubFavoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel);
            ctxFavOnlyBtn.innerHTML = '<span class="reader-ctx-icon">' + getReaderStar(epubFavoritesOnlyMode) + '</span><span id="reader-ctx-fav-only-label">' + (epubFavoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel) + '</span>';
            ctxFavOnlyBtn.classList.toggle('reader-ctx-active', epubFavoritesOnlyMode);
            ctxFavOnlyBtn.addEventListener('click', function(ev) {
                ev.stopPropagation();
                ev.preventDefault();
                if (epubFavOnlyBtn) epubFavOnlyBtn.click();
                else epubFavoritesOnlyMode = !epubFavoritesOnlyMode;
                ctxFavOnlyBtn.setAttribute('aria-label', epubFavoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel);
                ctxFavOnlyBtn.innerHTML = '<span class="reader-ctx-icon">' + getReaderStar(epubFavoritesOnlyMode) + '</span><span id="reader-ctx-fav-only-label">' + (epubFavoritesOnlyMode ? favOnlyClassicLabel : favOnlyShowLabel) + '</span>';
                ctxFavOnlyBtn.classList.toggle('reader-ctx-active', epubFavoritesOnlyMode);
            });
            menu.appendChild(ctxFavOnlyBtn);

            if (!isPWAStandalone()) {
                var epubFsToggleItem = document.createElement('button');
                epubFsToggleItem.type = 'button';
                epubFsToggleItem.className = 'renamer-btn renamer-btn-secondary reader-fullscreen-btn';
                menu.appendChild(epubFsToggleItem);

                function renderEpubCtxFsToggle() {
                    var fsActive = epubPseudoFullscreen || !!document.fullscreenElement;
                    var fsIcon = getFullscreenIcon(fsActive);
                    var fsLabel = getFullscreenLabel(ctx, fsActive);
                    epubFsToggleItem.innerHTML = '<span class="reader-ctx-icon">' + fsIcon + '</span><span>' + fsLabel + '</span>';
                    epubFsToggleItem.title = fsLabel;
                }
                renderEpubCtxFsToggle();

                var epubCtxFsChangeHandler = function() {
                    if (!epubFsToggleItem.parentNode) return;
                    renderEpubCtxFsToggle();
                };
                document.addEventListener('fullscreenchange', epubCtxFsChangeHandler);

                epubFsToggleItem.addEventListener('click', function(ev) {
                    ev.stopPropagation();
                    closeMenu();
                    fullscreenBtn.click();
                });
            }

            var epubCloseSep = document.createElement('div');
            epubCloseSep.className = 'reader-ctx-separator';
            menu.appendChild(epubCloseSep);

            var epubCloseLabel = (ctx.t ? ctx.t('readerClose') : '') || 'Fermer';
            var epubCloseItem = document.createElement('button');
            epubCloseItem.type = 'button';
            epubCloseItem.innerHTML = '<span class="reader-ctx-icon">' + CLOSE_SVG + '</span><span>' + epubCloseLabel + '</span>';
            epubCloseItem.addEventListener('click', function(ev) {
                ev.stopPropagation();
                closeMenu();
                if (typeof ctx.closeReader === 'function') {
                    ctx.closeReader();
                }
            });
            menu.appendChild(epubCloseItem);

            container.appendChild(menu);

            var menuRect = menu.getBoundingClientRect();
            var containerRect = container.getBoundingClientRect();
            var top = e.clientY - containerRect.top;
            var left = e.clientX - containerRect.left;
            if (left + menuRect.width > containerRect.width - 8) {
                left = Math.max(8, containerRect.width - menuRect.width - 8);
            }
            if (top + menuRect.height > containerRect.height - 8) {
                top = Math.max(8, containerRect.height - menuRect.height - 8);
            }
            menu.style.left = left + 'px';
            menu.style.top = top + 'px';

            var ctxEscHandler = function(ev) {
                if (ev.key === 'Escape') {
                    ev.stopImmediatePropagation();
                    closeMenu();
                }
            };
            var closingMenu = false;
            function closeMenu() {
                if (typeof epubCtxFsChangeHandler !== 'undefined' && epubCtxFsChangeHandler) {
                    document.removeEventListener('fullscreenchange', epubCtxFsChangeHandler);
                }
                if (!menu.parentNode || closingMenu) {
                    epubContextMenuOpen = false;
                    document.removeEventListener('click', onDocumentClick);
                    document.removeEventListener('keydown', ctxEscHandler, true);
                    return;
                }
                closingMenu = true;
                menu.classList.remove('reader-ctx-menu-visible');
                setTimeout(function() {
                    if (menu.parentNode) menu.remove();
                    epubContextMenuOpen = false;
                    hideCursor();
                    document.removeEventListener('click', onDocumentClick);
                    document.removeEventListener('keydown', ctxEscHandler, true);
                }, 130);
            }
            function onDocumentClick(e) {
                if (!epubContextMenuOpen || !menu.parentNode) {
                    document.removeEventListener('click', onDocumentClick);
                    return;
                }
                if (menu.contains(e.target)) return;
                closeMenu();
            }
            function revealCtxMenu() {
                if (!menu.parentNode) return;
                requestAnimationFrame(function() {
                    if (menu.parentNode) menu.classList.add('reader-ctx-menu-visible');
                });
            }
            if (typeof resolveCtxFavState === 'function') {
                resolveCtxFavState().then(revealCtxMenu).catch(revealCtxMenu);
            } else {
                renderFavoriteBtn();
                revealCtxMenu();
            }
            setTimeout(function() {
                document.addEventListener('click', onDocumentClick);
                document.addEventListener('keydown', ctxEscHandler, true);
            }, 10);
        });

        (function() {
            var lpStartX = 0, lpStartY = 0, lpTarget = null;
            function onLpTouchStart(e) {
                if (e.touches.length !== 1 || epubContextMenuOpen) return;
                var t = e.touches[0];
                lpStartX = t.clientX;
                lpStartY = t.clientY;
                lpTarget = t.target;
                epubLongPressTimer = setTimeout(function() {
                    if (epubContextMenuOpen) return;
                    var ev = new MouseEvent('contextmenu', {
                        view: window,
                        bubbles: true,
                        cancelable: true,
                        clientX: lpStartX,
                        clientY: lpStartY
                    });
                    lpTarget.dispatchEvent(ev);
                }, 600);
            }
            function onLpTouchMove(e) {
                if (!epubLongPressTimer) return;
                if (e.touches.length > 0) {
                    var t = e.touches[0];
                    if (Math.abs(t.clientX - lpStartX) > 15 || Math.abs(t.clientY - lpStartY) > 15) {
                        clearTimeout(epubLongPressTimer);
                        epubLongPressTimer = null;
                    }
                }
            }
            function onLpTouchEnd() {
                if (epubLongPressTimer) {
                    clearTimeout(epubLongPressTimer);
                    epubLongPressTimer = null;
                }
            }
            container.addEventListener('touchstart', onLpTouchStart, { passive: true });
            container.addEventListener('touchmove', onLpTouchMove, { passive: true });
            container.addEventListener('touchend', onLpTouchEnd);
            container._readerEpubLongPressHandlers = {
                destroy: function() {
                    container.removeEventListener('touchstart', onLpTouchStart);
                    container.removeEventListener('touchmove', onLpTouchMove);
                    container.removeEventListener('touchend', onLpTouchEnd);
                    if (epubLongPressTimer) { clearTimeout(epubLongPressTimer); epubLongPressTimer = null; }
                }
            };
        })();

        var epubPseudoFullscreen = false;
        var epubSavedStyles = {};
        var epubSavedBodyClass = '';
        var epubSavedBodyStyles = {};

        function enterEpubPseudoFullscreen() {
            epubSavedStyles = {
                position: container.style.position,
                top: container.style.top,
                left: container.style.left,
                right: container.style.right,
                bottom: container.style.bottom,
                width: container.style.width,
                height: container.style.height,
                zIndex: container.style.zIndex,
                transform: container.style.transform,
                margin: container.style.margin,
                padding: container.style.padding,
                borderRadius: container.style.borderRadius
            };
            epubSavedBodyClass = document.body.className;
            epubSavedBodyStyles = {
                overflow: document.body.style.overflow,
                height: document.body.style.height,
                margin: document.body.style.margin,
                padding: document.body.style.padding,
                background: document.body.style.background
            };
            container.style.position = 'fixed';
            container.style.top = '';
            container.style.left = '';
            container.style.right = '';
            container.style.bottom = '';
            container.style.inset = '0';
            container.style.width = '100dvw';
            container.style.margin = '0';
            container.style.padding = '0';
            container.style.borderRadius = '0';
            container.style.zIndex = '99999';
            container.style.transform = 'none';
            container.style.boxShadow = 'none';
            container.classList.add('reader-pseudo-fullscreen', 'reader-true-fullscreen');
            document.body.classList.add('reader-ios-fullscreen');
            document.body.style.overflow = 'hidden';
            document.body.style.background = '#000';
            enableReaderZoom();
            setFullscreenTheme();
            epubPseudoFullscreen = true;
            fullscreenBtn.innerHTML = getFullscreenIcon(true);
            fullscreenBtn.title = getFullscreenLabel(ctx, true);
            if (isPWAStandalone()) {
                fullscreenBtn.style.setProperty('display', 'none', 'important');
            }
            showCursor();
        }

        function exitEpubPseudoFullscreen() {
            Object.keys(epubSavedStyles).forEach(function(k) {
                container.style[k] = epubSavedStyles[k];
            });
            container.classList.remove('reader-pseudo-fullscreen', 'reader-true-fullscreen');
            document.body.className = epubSavedBodyClass;
            Object.keys(epubSavedBodyStyles).forEach(function(k) {
                document.body.style[k] = epubSavedBodyStyles[k];
            });
            epubPseudoFullscreen = false;
            fullscreenBtn.innerHTML = getFullscreenIcon(false);
            fullscreenBtn.title = getFullscreenLabel(ctx, false);
            fullscreenBtn.style.removeProperty('display');
            showCursor();
        }

        fullscreenBtn.addEventListener('click', function() {
            var el = container;
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else if (epubPseudoFullscreen) {
                exitEpubPseudoFullscreen();
            } else if (needsCSSFullscreen()) {
                enterEpubPseudoFullscreen();
            } else if (typeof el.requestFullscreen === 'function') {
                el.requestFullscreen().then(function() {
                    showCursor();
                }).catch(function() {
                    enterEpubPseudoFullscreen();
                });
            } else {
                enterEpubPseudoFullscreen();
            }
        });

        document.addEventListener('fullscreenchange', function() {
            var active = !!document.fullscreenElement;
            if (!active && epubPseudoFullscreen) {
                exitEpubPseudoFullscreen();
                return;
            }
            if (!active && !epubPseudoFullscreen) {
                fullscreenBtn.innerHTML = getFullscreenIcon(false);
                fullscreenBtn.title = getFullscreenLabel(ctx, false);
            } else if (active && !epubPseudoFullscreen) {
                fullscreenBtn.innerHTML = getFullscreenIcon(true);
                fullscreenBtn.title = getFullscreenLabel(ctx, true);
                showCursor();
            }
        });

         var epubFullScreenKeydown = function(e) {
             if (epubPseudoFullscreen && !document.fullscreenElement && (e.key === 'Escape' || e.key === 'Esc')) {
                 e.preventDefault();
                 exitEpubPseudoFullscreen();
             }
             if (e.key === 'Escape' || e.key === 'Esc') {
                 showCursor();
                 container.classList.remove('reader-navs-hidden');
                 epubNavsHidden = false;
             }
         };
          document.addEventListener('keydown', epubFullScreenKeydown, true);

          var onKeyDown = function(e) {
               e.stopImmediatePropagation();
               showCursor();
               container.classList.remove('reader-navs-hidden');
               epubNavsHidden = false;
              if (e.key === 'Escape' || e.key === 'Esc') {
                  return;
              }
              if (source.rendition && source.rendition.display && source.book && source.book.ready) {
                 if (e.key === 'ArrowLeft') {
                     navigatePrev();
                     e.preventDefault();
                 } else if (e.key === 'ArrowRight') {
                     navigateNext();
                     e.preventDefault();
                 } else if (e.key === 'f' || e.key === 'F') {
                    e.preventDefault();
                    if (document.fullscreenElement) {
                        document.exitFullscreen();
                    } else if (epubPseudoFullscreen) {
                        exitEpubPseudoFullscreen();
                    } else if (needsCSSFullscreen()) {
                        enterEpubPseudoFullscreen();
                    } else if (typeof container.requestFullscreen === 'function') {
                        container.requestFullscreen().catch(function() {
                            enterEpubPseudoFullscreen();
                        });
                    } else {
                        enterEpubPseudoFullscreen();
                    }
                }
             }
         };
        window.addEventListener('keydown', onKeyDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        container.addEventListener('keydown', onKeyDown, true);


          var epubFocusHandler = function() { showCursor(); };
          window.addEventListener('focus', epubFocusHandler);

          function updateNavButtons(loc) {
             if (loc && (loc.atStart !== undefined || loc.atEnd !== undefined)) {
                 prevBtn.disabled = !!loc.atStart;
                 nextBtn.disabled = !!loc.atEnd;
                 return;
             }
             if (source.rendition && source.rendition.manager) {
                var mgr = source.rendition.manager;
                var current = null;
                try { current = mgr.current ? mgr.current() : null; } catch (e) { current = null; }
                if (!current || !current.section) {
                    prevBtn.disabled = true;
                    nextBtn.disabled = false;
                } else {
                    try {
                        prevBtn.disabled = !(typeof current.section.prev === 'function' && current.section.prev());
                        nextBtn.disabled = !(typeof current.section.next === 'function' && current.section.next());
                    } catch(e) {
                        prevBtn.disabled = true;
                        nextBtn.disabled = false;
                    }
                }
            } else {
                prevBtn.disabled = true;
                nextBtn.disabled = false;
            }
        }

        function epubPersistPagination() {
            if (epubTotalPages > 0) epubDisplayTotal = epubTotalPages;
            try {
                var epubStore = JSON.parse(window.localStorage.getItem('renamerEpubPagination') || '{}');
                epubStore[filePath] = { locPerPage: epubLocPerPage, totalPages: epubTotalPages, n: epubLocSamples.length, width: window.innerWidth || 0, height: window.innerHeight || 0 };
                window.localStorage.setItem('renamerEpubPagination', JSON.stringify(epubStore));
                console.log('[GenericViewer] pagination: persisted calibration locPerPage=' + epubLocPerPage.toFixed(2) + ' totalPages=' + epubTotalPages);
            } catch (e) {}
        }

        function epubSectionLocCount(spineIndex) {
            var arr = source && source._locationsArray;
            if (!arr || !arr.length) return 0;
            if (!source._sectionLocCounts) {
                var counts = {};
                arr.forEach(function(cfi) {
                    var m = /\/6\/(\d+)!/.exec(String(cfi));
                    if (m) {
                        var si = Math.round(parseInt(m[1], 10) / 2) - 1;
                        counts[si] = (counts[si] || 0) + 1;
                    }
                });
                source._sectionLocCounts = counts;
            }
            return source._sectionLocCounts[spineIndex] || 0;
        }

        function updatePageLabel(loc, isRelocated) {
            if (!loc || !loc.start) return;
            var start = loc.start;
            var locTotal = 0;
            var locations = source && source.book && source.book.locations;
            if (locations && typeof locations.total === 'number' && locations.total > 0) {
                locTotal = locations.total;
            }
            if (typeof start.page === 'number' && start.page > 0 && source.book && source.book.pageList && source.book.pageList.lastPage > 0) {
                epubPendingQueue.length = 0;
                if (typeof start.index === 'number') epubLastSpineIndex = start.index;
                pageLabel.textContent = start.page + ' / ' + source.book.pageList.lastPage;
                epubCurrentPage = start.page;
                return;
            }
            var locNow = -1;
            if (typeof start.location === 'number' && start.location >= 0) {
                locNow = start.location;
            } else if (typeof start.percentage === 'number' && locTotal > 0 && start.percentage >= 0) {
                locNow = Math.round(start.percentage * locTotal);
            }
            if (locNow >= 0 && locTotal > 0) {
                var deltaLoc = (epubLastLocation !== null) ? locNow - epubLastLocation : 0;
                var sameSpine = (epubLastSpineIndex !== null && typeof start.index === 'number' && start.index === epubLastSpineIndex);
                var pendingDir = 0;
                if (isRelocated && deltaLoc !== 0 && epubNavSentDir !== 0 && Math.sign(deltaLoc) === epubNavSentDir) {
                    pendingDir = epubNavSentDir;
                    epubNavSentDir = 0;
                    epubPumpNav();
                } else if (isRelocated && epubPendingQueue.length > 0 && deltaLoc !== 0) {
                    var matchIdx = epubPendingQueue.indexOf(deltaLoc > 0 ? 1 : -1);
                    if (matchIdx >= 0) { pendingDir = epubPendingQueue[matchIdx]; epubPendingQueue.splice(0, matchIdx + 1); }
                }
                var validTurn = !!isRelocated && pendingDir !== 0 && deltaLoc !== 0 && ((pendingDir > 0 && deltaLoc > 0) || (pendingDir < 0 && deltaLoc < 0));
                var bigJump = epubLocPerPage > 0 && deltaLoc !== 0 && Math.abs(deltaLoc) >= epubLocPerPage * 1.5;
                var calcInfo = '';
                if (!epubPaginationLocked && epubLocSamples.length === 0 && epubLocPerPage === 0 && start.displayed && start.displayed.total >= 3 && typeof start.index === 'number') {
                    var secLocs = epubSectionLocCount(start.index);
                    if (secLocs >= 15) {
                        var measuredLocPerPage = secLocs / start.displayed.total;
                        if (measuredLocPerPage >= 1 && measuredLocPerPage <= 50) {
                            epubLocPerPage = measuredLocPerPage;
                            epubTotalPages = Math.ceil((locTotal + 1) / measuredLocPerPage);
                            epubDisplayTotal = epubTotalPages;
                            console.log('[GenericViewer] pagination: deterministic measure section=' + start.index + ' secLocs=' + secLocs + ' secPages=' + start.displayed.total + ' locPerPage=' + measuredLocPerPage.toFixed(2) + ' totalPages=' + epubTotalPages);
                            calcInfo = 'deterministicMeasure secLocs=' + secLocs + ' secPages=' + start.displayed.total + ' locPerPage=' + measuredLocPerPage.toFixed(2);
                        }
                    }
                }
                if (loc.atStart) {
                    epubCalibratedPage = 1;
                    calcInfo = 'atStart->page=1';
                } else if (isRelocated && epubJumpTargetPage > 0 && deltaLoc !== 0) {
                    epubCalibratedPage = epubJumpTargetPage;
                    epubJumpTargetPage = 0;
                    calcInfo = 'jumpToPage -> ' + epubCalibratedPage;
                } else if (validTurn) {
                    var absDelta = Math.abs(deltaLoc);
                    if (absDelta >= 2 && absDelta <= 80 && sameSpine) {
                        var singleTurn = epubLocPerPage === 0 || absDelta <= epubLocPerPage * 2.5;
                        if (singleTurn) {
                            var locDeviates = epubLocPerPage > 0 && epubSessionSampleCount === 0 && (absDelta > epubLocPerPage * 1.5 || absDelta < epubLocPerPage * 0.6);
                            if (locDeviates) {
                                epubLocSamples = [];
                                epubSessionSampleCount = 0;
                                epubDisplaySnapshotDone = false;
                                epubPaginationLocked = false;
                                calcInfo = 'recalibrate: delta=' + absDelta + ' vs locPerPage=' + epubLocPerPage.toFixed(2) + ' -> unlock+resample ';
                            }
                            epubLocSamples.push(absDelta);
                            epubSessionSampleCount++;
                            var sampleSum = 0;
                            epubLocSamples.forEach(function(s2) { sampleSum += s2; });
                            epubLocPerPage = sampleSum / epubLocSamples.length;
                            if (epubSessionSampleCount >= 20 && !epubDisplaySnapshotDone) {
                                epubDisplaySnapshotDone = true;
                                epubPaginationLocked = true;
                                epubTotalPages = Math.ceil((locTotal + 1) / epubLocPerPage);
                                epubDisplayTotal = epubTotalPages;
                                console.log('[GenericViewer] pagination: LOCK locPerPage=' + epubLocPerPage.toFixed(2) + ' totalPages=' + epubTotalPages + ' sessionSamples=' + epubSessionSampleCount + ' totalSamples=' + epubLocSamples.length);
                                epubPersistPagination();
                            } else if (epubSessionSampleCount % 20 === 0) {
                                epubPersistPagination();
                            }
                            calcInfo += 'sample=' + absDelta + ' sessionN=' + epubSessionSampleCount + ' locPerPage=' + epubLocPerPage.toFixed(2) + ' displayTotal=' + epubDisplayTotal;
                        }
                    }
                    if (epubCalibratedPage > 0) {
                        var pagesTurned = 1;
                        if (epubLocPerPage > 0 && absDelta > epubLocPerPage * 1.5) pagesTurned = Math.max(1, Math.round(absDelta / epubLocPerPage));
                        epubCalibratedPage = Math.max(1, epubCalibratedPage + pendingDir * pagesTurned);
                        if (pagesTurned > 1) calcInfo += ' multiPage delta=' + absDelta + ' pages=' + pagesTurned;
                    } else if (epubLocPerPage > 0 && epubLastLocation !== null) {
                        epubCalibratedPage = Math.max(1, Math.floor((epubLastLocation + 1) / epubLocPerPage) + 1 + pendingDir);
                        calcInfo += ' anchor=floor((' + epubLastLocation + '+1)/' + epubLocPerPage.toFixed(2) + ')+1' + (pendingDir > 0 ? '+1' : '-1');
                    }
                } else if (isRelocated && epubCalibratedPage > 0 && deltaLoc !== 0 && Math.abs(deltaLoc) <= 80 && epubLocPerPage > 0 && Math.abs(deltaLoc) <= epubLocPerPage * 1.5) {
                    epubCalibratedPage = Math.max(1, epubCalibratedPage + (deltaLoc > 0 ? 1 : -1));
                    calcInfo = 'desyncFallback delta=' + deltaLoc + ' -> calPage±1';
                } else if (bigJump) {
                    epubCalibratedPage = Math.floor((locNow + 1) / epubLocPerPage) + 1;
                    if (epubTotalPages > 0) epubCalibratedPage = Math.max(1, Math.min(epubCalibratedPage, epubTotalPages));
                    calcInfo = 'bigJumpResync delta=' + deltaLoc + ' formula=floor((' + locNow + '+1)/' + epubLocPerPage.toFixed(2) + ')+1 expDir=' + pendingDir;
                } else if (epubCalibratedPage === 0 && epubLocPerPage > 0) {
                    epubCalibratedPage = Math.floor((locNow + 1) / epubLocPerPage) + 1;
                    if (epubTotalPages > 0) epubCalibratedPage = Math.max(1, Math.min(epubCalibratedPage, epubTotalPages));
                    calcInfo = 'anchorFormula=floor((' + locNow + '+1)/' + epubLocPerPage.toFixed(2) + ')+1 expDir=' + pendingDir;
                }
                if (loc.atEnd && epubTotalPages > 0) {
                    epubCalibratedPage = Math.max(epubCalibratedPage, epubTotalPages);
                    calcInfo += ' atEnd->page=total';
                }
                if (epubTotalPages > 0 && epubCalibratedPage > epubTotalPages) {
                    console.log('[GenericViewer] pagination: total raised ' + epubTotalPages + ' -> ' + epubCalibratedPage + ' (estimate was low, atEnd region)');
                    epubTotalPages = epubCalibratedPage;
                    if (epubPaginationLocked) epubDisplayTotal = epubTotalPages;
                }
                epubLastLocation = locNow;
                if (typeof start.index === 'number') epubLastSpineIndex = start.index;
                var labelText;
                if (epubCalibratedPage > 0 && epubPaginationLocked && epubTotalPages > 0) {
                    labelText = epubCalibratedPage + ' / ' + epubTotalPages;
                    epubCurrentPage = epubCalibratedPage;
                } else if (epubCalibratedPage > 0 && epubDisplayTotal > 0) {
                    labelText = epubCalibratedPage + ' / ' + epubDisplayTotal;
                    epubCurrentPage = epubCalibratedPage;
                } else if (epubDisplayTotal > 0) {
                    labelText = '– / ' + epubDisplayTotal;
                    epubCurrentPage = epubCalibratedPage > 0 ? epubCalibratedPage : locNow + 1;
                } else {
                    labelText = '';
                    epubCurrentPage = epubCalibratedPage > 0 ? epubCalibratedPage : locNow + 1;
                }
                pageLabel.textContent = labelText;
                console.log('[GenericViewer] pagination: relocated=' + !!isRelocated + ' loc=' + locNow + '/' + locTotal + ' delta=' + deltaLoc + ' pendingDir=' + pendingDir + ' validTurn=' + validTurn + ' sameSpine=' + sameSpine + ' index=' + start.index + ' atStart=' + !!loc.atStart + ' atEnd=' + !!loc.atEnd + ' locPerPage=' + (epubLocPerPage ? epubLocPerPage.toFixed(2) : '0') + ' locked=' + epubPaginationLocked + ' totalPages=' + epubTotalPages + ' calPage=' + epubCalibratedPage + ' | ' + calcInfo + ' | label="' + labelText + '"');
                return;
            }
            if (locNow >= 0) epubLastLocation = locNow;
            if (typeof start.index === 'number') epubLastSpineIndex = start.index;
            var spineTotal = (source && source.book && source.book.spine && source.book.spine.length) ? source.book.spine.length : 0;
            if (typeof start.index === 'number' && spineTotal > 0) {
                epubCurrentPage = start.index + 1;
                if (epubDisplayTotal > 0) pageLabel.textContent = '– / ' + epubDisplayTotal;
                console.log('[GenericViewer] pagination: relocated=' + !!isRelocated + ' locNow=' + locNow + ' locTotal=0 (locations pending) index=' + start.index + ' spineTotal=' + spineTotal + ' | label="' + (epubDisplayTotal > 0 ? '– / ' + epubDisplayTotal : '') + '"');
                return;
            }
            if (start.displayed && start.displayed.total > 0 && start.displayed.page > 0) {
                epubCurrentPage = start.displayed.page;
            }
        }

        function refreshEpubPageCount() {
            if (!source || !source.book || !source.book.ready || !source.rendition || !source.rendition.location) return;
            source.book.ready.then(function() {
                if (!source.book || !source.rendition || !source.rendition.location) return;
                try {
                    Promise.resolve(source.rendition.location()).then(function(currentLoc) {
                        if (currentLoc && currentLoc.start) {
                            updatePageLabel(currentLoc);
                            updateNavButtons(currentLoc);
                        }
                    }).catch(function() {});
                } catch(e) {}
            }).catch(function() {});
        }

        function goToEpubPage(pageNum) {
            var total = epubDisplayTotal || epubTotalPages;
            if (!source.rendition || !source.book || !source.book.locations) return;
            pageNum = Math.max(1, total > 0 ? Math.min(pageNum, total) : pageNum);
            epubPendingQueue.length = 0;
            epubNavSentDir = 0;
            epubJumpTargetPage = pageNum;
            epubCalibratedPage = pageNum;
            var locs = source.book.locations;
            var locTotal = (typeof locs.total === 'number' && locs.total > 0) ? locs.total : 0;
            var cfi = null;
            try {
                if (locTotal > 0 && epubLocPerPage > 0 && typeof locs.cfiFromLocation === 'function') {
                    var locIdx = Math.min(locTotal - 1, Math.max(0, Math.round((pageNum - 1) * epubLocPerPage)));
                    cfi = locs.cfiFromLocation(locIdx);
                }
                if (!cfi && total > 0 && typeof locs.cfiFromPercentage === 'function') cfi = locs.cfiFromPercentage((pageNum - 1) / total);
            } catch (e) { cfi = null; }
            if (cfi) { try { source.rendition.display(cfi).catch(function() {}); } catch (e) {} }
        }

        function epubFavoriteKeyForCurrent() {
            if (epubLastLocation !== null && epubLastLocation >= 0) return epubLastLocation;
            return epubLocPerPage > 0 && epubCurrentPage > 0 ? Math.round((epubCurrentPage - 1) * epubLocPerPage) : -1;
        }

        function epubPageForLoc(locIdx) {
            return epubLocPerPage > 0 ? Math.max(1, Math.floor((locIdx + 1) / epubLocPerPage) + 1) : 0;
        }

        function goToEpubLocation(locIdx) {
            if (!source.rendition || !source.book || !source.book.locations || typeof locIdx !== 'number') return;
            epubPendingQueue.length = 0;
            epubNavSentDir = 0;
            epubJumpTargetPage = epubPageForLoc(locIdx);
            epubCalibratedPage = epubJumpTargetPage;
            try {
                var cfi = source.book.locations.cfiFromLocation(Math.max(0, locIdx));
                if (cfi) source.rendition.display(cfi).catch(function() {});
            } catch (e) {}
        }

        function epubClosestFavoriteLoc() {
            if (!epubFavoritePages || !epubFavoritePages.length) return null;
            var cur = epubFavoriteKeyForCurrent();
            if (cur < 0) cur = 0;
            var best = epubFavoritePages[0], bestDist = Math.abs(best - cur);
            epubFavoritePages.forEach(function(f) {
                var dd = Math.abs(f - cur);
                if (dd < bestDist) { bestDist = dd; best = f; }
            });
            return best;
        }

        function openEpubPageSelector() {
            var existing = document.getElementById('reader-page-selector-overlay');
            if (existing) existing.remove();
            var total = epubDisplayTotal || epubTotalPages;
            if (!total || total <= 0) return;

            var overlay = document.createElement('dialog');
            overlay.id = 'reader-page-selector-overlay';
            overlay.className = 'renamer-modal-overlay';

            var sheet = document.createElement('div');
            sheet.className = 'renamer-modal reader-page-selector-sheet';

            var modalHeader = document.createElement('div');
            modalHeader.className = 'reader-modal-header';

            var closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'renamer-btn-icon reader-close-btn';
            closeBtn.innerHTML = '×';
            closeBtn.setAttribute('aria-label', 'Fermer');
            closeBtn.setAttribute('role', 'button');

            var selectorFavOnlyBtn = document.createElement('button');
            selectorFavOnlyBtn.type = 'button';
            selectorFavOnlyBtn.className = 'renamer-btn renamer-btn-secondary reader-favorites-only-btn';
            selectorFavOnlyBtn.dataset.action = 'selector-favorites-only';
            selectorFavOnlyBtn.dataset.on = epubFavoritesOnlyMode ? 'true' : 'false';
            selectorFavOnlyBtn.title = (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages';
            selectorFavOnlyBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerFavoritesOnlyHint') : '') || 'Show only favorite pages');
            selectorFavOnlyBtn.innerHTML = getReaderStar(epubFavoritesOnlyMode);
            selectorFavOnlyBtn.style.cssText = 'width:32px;height:32px;font-size:14px;padding:6px;margin-right:4px;';
            modalHeader.appendChild(selectorFavOnlyBtn);
            modalHeader.appendChild(closeBtn);
            sheet.appendChild(modalHeader);

            var tomeSearchWrap = document.createElement('div');
            tomeSearchWrap.className = 'reader-tome-search-wrap';
            var searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.inputMode = 'numeric';
            searchInput.placeholder = (ctx.t ? ctx.t('readerGoToPage') : '') || 'Aller à la page';
            searchInput.id = 'reader-page-search';
            tomeSearchWrap.appendChild(searchInput);
            sheet.appendChild(tomeSearchWrap);

            var grid = document.createElement('div');
            grid.className = 'reader-page-selector-grid';

            var noFavGridOverlay = document.createElement('div');
            noFavGridOverlay.className = 'reader-no-favorites-grid-overlay';
            noFavGridOverlay.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;z-index:2;background:rgba(0,0,0,0.85);padding:24px;text-align:center;';
            var gridIcon = document.createElement('div');
            gridIcon.style.cssText = 'width:48px;height:48px;font-size:32px;display:flex;align-items:center;justify-content:center;border:2px solid var(--reader-accent-lighter,#a855f7);border-radius:50%;opacity:0.6;color:var(--reader-accent-lighter,#a855f7);';
            gridIcon.innerHTML = getReaderStar(false);
            var gridText = document.createElement('div');
            gridText.style.cssText = 'font-size:14px;color:var(--nc-text);';
            gridText.textContent = (ctx.t ? ctx.t('readerNoPageFavorites') : '') || 'No favorite pages';
            noFavGridOverlay.appendChild(gridIcon);
            noFavGridOverlay.appendChild(gridText);
            grid.appendChild(noFavGridOverlay);

            function currentEpubPage() {
                return epubCalibratedPage > 0 ? epubCalibratedPage : epubCurrentPage;
            }

            function syncHighlight() {
                var cur = currentEpubPage();
                grid.querySelectorAll('.reader-page-selector-btn').forEach(function(b) {
                    b.classList.toggle('selected', parseInt(b.dataset.page, 10) === cur);
                });
            }

            function applyFavOnlyGridFilter() {
                var showEmpty = epubFavoritesOnlyMode && !epubFavoritePages.length;
                grid.querySelectorAll('.reader-page-selector-btn').forEach(function(b) {
                    var pn = parseInt(b.dataset.page, 10);
                    if (showEmpty) b.style.display = 'none';
                    else if (epubFavoritesOnlyMode && epubFavoritePages.length) b.style.display = epubFavoritePages.some(function(k) { return epubPageForLoc(k) === pn; }) ? '' : 'none';
                    else b.style.display = '';
                });
                grid.classList.toggle('reader-grid-no-favorites', showEmpty);
                if (noFavGridOverlay) noFavGridOverlay.style.display = showEmpty ? 'flex' : 'none';
            }

            function syncStarStates(favorites) {
                if (!favorites) return;
                favorites.forEach(function(locKey) {
                    var pp = epubPageForLoc(locKey);
                    if (!pp) return;
                    var star = grid.querySelector('.reader-page-star[data-page="' + pp + '"]');
                    if (star) { star.dataset.favorite = 'true'; star.innerHTML = getReaderStar(true); }
                });
            }

            for (var p = 1; p <= total; p++) {
                (function(pageNum) {
                    var btn = document.createElement('button');
                    btn.type = 'button';
                    btn.dataset.page = pageNum;
                    btn.className = 'reader-page-selector-btn';
                    btn.style.position = 'relative';
                    btn.style.height = '72px';

                    var centerStar = document.createElement('div');
                    centerStar.className = 'reader-page-center-star';
                    centerStar.innerHTML = (window.RenamerIcons && window.RenamerIcons.OPEN_BOOK_READ) || '';
                    btn.appendChild(centerStar);

                    var starBtn = document.createElement('button');
                    starBtn.type = 'button';
                    starBtn.className = 'reader-page-star';
                    starBtn.dataset.page = pageNum;
                    var isFavInitial = epubFavoritePages.some(function(k) { return epubPageForLoc(k) === pageNum; });
                    starBtn.dataset.favorite = isFavInitial ? 'true' : 'false';
                    starBtn.setAttribute('aria-label', (ctx.t ? ctx.t('readerToggleFavorite') : '') || 'Toggle favorite');
                    starBtn.innerHTML = getReaderStar(isFavInitial);
                    btn.appendChild(starBtn);

                    starBtn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        var isFav = starBtn.dataset.favorite === 'true';
                        var makeFav = !isFav;
                        var favLocKey = epubLocPerPage > 0 ? Math.round((pageNum - 1) * epubLocPerPage) : pageNum;
                        if (!makeFav) {
                            epubFavoritePages.forEach(function(k) { if (epubPageForLoc(k) === pageNum) favLocKey = k; });
                        }
                        starBtn.dataset.favorite = makeFav ? 'true' : 'false';
                        starBtn.innerHTML = getReaderStar(makeFav);
                        toggleReaderPageFavorite(ctx, filePath, favLocKey, makeFav).then(function(result) {
                            if (result && result.pages) {
                                epubFavoritePages = result.pages.slice().sort(function(a2, b2) { return a2 - b2; });
                                epubFavoritesLoaded = true;
                            } else {
                                loadReaderPageFavorites(ctx, filePath).then(function(fp) {
                                    epubFavoritePages = (fp || []).slice().sort(function(a2, b2) { return a2 - b2; });
                                    epubFavoritesLoaded = true;
                                }).catch(function() {});
                            }
                            if (ctx.showToast) {
                                var msg = makeFav ? ((ctx.t ? ctx.t('readerFavoriteAdded') : '') || 'Page favorite added') : ((ctx.t ? ctx.t('readerFavoriteRemoved') : '') || 'Page favorite removed');
                                ctx.showToast(msg, 'success');
                            }
                            applyFavOnlyGridFilter();
                        }).catch(function() {
                            starBtn.dataset.favorite = isFav ? 'true' : 'false';
                            starBtn.innerHTML = getReaderStar(isFav);
                            if (ctx.showToast) ctx.showToast((ctx.t ? ctx.t('networkError') : '') || 'Network error', 'error');
                        });
                    });

                    var numLabel = document.createElement('span');
                    numLabel.textContent = String(pageNum);
                    btn.appendChild(numLabel);

                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        goToEpubPage(pageNum);
                        closeSelector();
                    });

                    grid.appendChild(btn);
                })(p);
            }

            selectorFavOnlyBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                if (epubFavOnlyBtn) epubFavOnlyBtn.click();
                else epubFavoritesOnlyMode = !epubFavoritesOnlyMode;
                selectorFavOnlyBtn.dataset.on = epubFavoritesOnlyMode ? 'true' : 'false';
                selectorFavOnlyBtn.innerHTML = getReaderStar(epubFavoritesOnlyMode);
                if (epubFavoritesOnlyMode && epubFavoritePages.length && epubFavoritePages.indexOf(epubFavoriteKeyForCurrent()) === -1) {
                    var closestLoc = epubClosestFavoriteLoc();
                    if (closestLoc !== null) { goToEpubLocation(closestLoc); syncHighlight(); }
                }
                applyFavOnlyGridFilter();
            });

            searchInput.addEventListener('input', function(e) {
                var pageNum = parseInt(e.target.value.trim(), 10);
                if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= total) {
                    var targetBtn = grid.querySelector('button[data-page="' + pageNum + '"]');
                    if (targetBtn) {
                        grid.querySelectorAll('.reader-page-selector-btn').forEach(function(b) { b.classList.remove('selected'); });
                        targetBtn.classList.add('selected');
                        targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                } else {
                    syncHighlight();
                }
            });

            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    var pageNum = parseInt(searchInput.value.trim(), 10);
                    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= total) {
                        goToEpubPage(pageNum);
                        closeSelector();
                    }
                }
            });

            syncHighlight();
            if (epubFavoritesLoaded) syncStarStates(epubFavoritePages);
            else loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                epubFavoritePages = (favPages || []).slice().sort(function(a2, b2) { return a2 - b2; });
                epubFavoritesLoaded = true;
                syncStarStates(epubFavoritePages);
                applyFavOnlyGridFilter();
            }).catch(function() {});

            sheet.appendChild(grid);
            overlay.appendChild(sheet);

            function closeSelector() {
                document.removeEventListener('keydown', escHandler, true);
                if (overlay.parentNode) overlay.remove();
            }

            closeBtn.addEventListener('click', closeSelector);
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeSelector();
                }
            });

            function escHandler(e) {
                if (e.key === 'Escape') {
                    e.stopImmediatePropagation();
                    closeSelector();
                }
            }
            document.addEventListener('keydown', escHandler, true);

            container.appendChild(overlay);
            try { overlay.showModal(); } catch (e) { console.warn('[reader] showModal failed', e); }

            applyFavOnlyGridFilter();

            var currentBtn = grid.querySelector('button[data-page="' + currentEpubPage() + '"]');
            if (currentBtn) currentBtn.scrollIntoView({ behavior: 'auto', block: 'center' });

            searchInput.focus();
            showCursor();
        }

         showCursor();

         var epubWindowMouseMove = function(e) {
               if (!container.isConnected) return;
               try {
                   if (epubContextMenuOpen) return;
                   if (container.classList.contains('reader-cursor-hidden')) {
                       showCursor();
                   }
               } catch (err) {
                   console.warn('[GenericViewer] epubWindowMouseMove error:', err.message);
               }
           };
            var epubWindowMouseDown = function(e) {
                if (!container.isConnected) return;
                try {
                    if (epubContextMenuOpen) return;
                    if (e.target && e.target.closest && e.target.closest('#reader-page-selector-overlay')) return;
                    if (container.classList.contains('reader-cursor-hidden')) {
                        showCursor();
                    }
                    container.focus();
               } catch (err) {
                   console.warn('[GenericViewer] epubWindowMouseDown error:', err.message);
               }
           };
         window.addEventListener('mousemove', epubWindowMouseMove);
         window.addEventListener('mousedown', epubWindowMouseDown);

        var epubFavOnlyBtn = container.querySelector('.reader-favorites-only-btn');
        var epubFavoritesOnlyMode = false;
        var epubFavoritePages = [];
        var epubFavoritesLoaded = false;
        if (epubFavOnlyBtn) {
            epubFavOnlyBtn.style.opacity = '0.3';
            epubFavOnlyBtn.disabled = true;
            loadReaderPageFavorites(ctx, filePath).then(function(favPages) {
                epubFavoritePages = (favPages || []).slice().sort(function(a, b) { return a - b; });
                epubFavoritesLoaded = true;
                if (epubFavOnlyBtn.parentNode) {
                    epubFavOnlyBtn.disabled = !epubFavoritePages.length;
                }
                var startFavOnly = !!(ctx.state && ctx.state.readerFavoritesOnly) && epubFavoritePages.length > 0;
                if (startFavOnly) {
                    epubFavoritesOnlyMode = true;
                    epubFavOnlyBtn.dataset.on = 'true';
                    epubFavOnlyBtn.innerHTML = getReaderStar(true);
                }
            }).catch(function() {});
            epubFavOnlyBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                if (!epubFavoritePages.length) {
                    if (ctx.showToast) {
                        ctx.showToast((ctx.t ? ctx.t('readerNoPageFavorites') : '') || 'No favorite pages', 'info');
                    }
                    return;
                }
                epubFavoritesOnlyMode = !epubFavoritesOnlyMode;
                epubFavOnlyBtn.dataset.on = epubFavoritesOnlyMode ? 'true' : 'false';
                epubFavOnlyBtn.innerHTML = getReaderStar(epubFavoritesOnlyMode);
                if (epubFavoritesOnlyMode && epubFavoritePages.length) {
                    var closestFavLoc = epubClosestFavoriteLoc();
                    if (closestFavLoc !== null && closestFavLoc !== epubFavoriteKeyForCurrent()) goToEpubLocation(closestFavLoc);
                }
                if (ctx.showToast) {
                    ctx.showToast(
                        epubFavoritesOnlyMode
                            ? ((ctx.t ? ctx.t('readerFavoritesOnlyActive') : '') || 'Favorites mode active')
                            : ((ctx.t ? ctx.t('readerFavoritesOnlyInactive') : '') || 'Favorites mode deactivated'),
                        'success'
                    );
                }
            });
        }

        source._suppressProgressSave = true;
        return source.render(container).then(function() {
            var epubRestoreDone = false;
            function restoreEpubProgress() {
                if (epubRestoreDone) return;
                if (!source.book || !source.rendition || typeof source.rendition.display !== 'function') return;
                var locations = source.book.locations;
                if (!locations || typeof locations.length !== 'function' || locations.length() === 0) return;
                var savedBm2 = getBookmarks(ctx)[filePath];
                if (!savedBm2 || !(savedBm2.value > 0) || savedBm2.value > 100) { console.log('[GenericViewer] pagination: restore skipped, savedProgress=' + (savedBm2 ? savedBm2.value : 'none')); epubRestoreDone = true; source._suppressProgressSave = false; return; }
                var cfi = null;
                try { cfi = locations.cfiFromPercentage(savedBm2.value / 100); } catch (e) { cfi = null; }
                if (!cfi) { epubRestoreDone = true; source._suppressProgressSave = false; return; }
                epubRestoreDone = true;
                source._suppressProgressSave = false;
                console.log('[GenericViewer] pagination: restore progress=' + savedBm2.value + '% cfi=' + cfi);
                source.rendition.display(cfi).catch(function() {});
            }
            setTimeout(function() { source._suppressProgressSave = false; }, 20000);
            if (source.rendition) {
                source.rendition.on('relocated', function(loc) {
                    updateNavButtons(loc);
                    updatePageLabel(loc, true);
                });
                if (source.rendition.manager) {
                    source.rendition.manager.on('relocated', function() {
                        showCursor();
                    });
                }
                source.rendition.on('rendered', function() {
                    console.log('[GenericViewer] renderEpubUI: rendition rendered for "' + filePath + '"');
                    updateNavButtons();
                });
                source.rendition.on('displayed', function() {
                    updateNavButtons();
                    refreshEpubPageCount();
                });
                source.rendition.on('location_changed', function(loc) {
                    updatePageLabel(loc);
                });
                source.rendition.on('resized', function() {
                    epubLocSamples = [];
                    epubSessionSampleCount = 0;
                    epubDisplaySnapshotDone = false;
                    epubPaginationLocked = false;
                    if (pageLabel && epubDisplayTotal > 0) pageLabel.textContent = (epubCalibratedPage > 0 ? epubCalibratedPage + ' / ' + epubDisplayTotal : '– / ' + epubDisplayTotal);
                    console.log('[GenericViewer] pagination: resized -> unlocked (locPerPage kept=' + epubLocPerPage.toFixed(2) + ' total kept=' + epubTotalPages + ', re-sampled on next turns), calPage kept=' + epubCalibratedPage + ' displayTotal kept=' + epubDisplayTotal);
                });
                var epubTouchStartX = 0;
                var epubTouchStartY = 0;
                var epubTouchStartTime = 0;
                var epubTouchTracking = false;
                source._contentEventHandler = function(type, ev, contents) {
                    if (!ev) return;
                    if (type === 'mousemove') {
                        if (!epubContextMenuOpen) showCursor();
                        return;
                    }
                    if (type === 'contextmenu' || type === 'longpress') {
                        if (epubContextMenuOpen) return;
                        var frame = contents && contents.window && contents.window.frameElement;
                        var rect = frame ? frame.getBoundingClientRect() : container.getBoundingClientRect();
                        var synth = new MouseEvent('contextmenu', {
                            bubbles: true,
                            cancelable: true,
                            view: window,
                            clientX: rect.left + (ev.clientX || 0),
                            clientY: rect.top + (ev.clientY || 0)
                        });
                        container.dispatchEvent(synth);
                        return;
                    }
                    if (epubContextMenuOpen) {
                        if (type === 'click') {
                            (document.body || document.documentElement).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
                        } else if (type === 'keydown' && (ev.key === 'Escape' || ev.key === 'Esc')) {
                            (document.body || document.documentElement).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
                        }
                        return;
                    }
                    if (type === 'click') {
                        if (epubSuppressNextClick) {
                            epubSuppressNextClick = false;
                            return;
                        }
                        if (ev.target && ev.target.closest && ev.target.closest('a')) return;
                        var frameEl = contents && contents.window && contents.window.frameElement;
                        var frameRect = frameEl ? frameEl.getBoundingClientRect() : null;
                        var contRect = container.getBoundingClientRect();
                        var innerClickX = ev.clientX || 0;
                        var screenX = frameRect ? frameRect.left + innerClickX : innerClickX;
                        var relX = screenX - contRect.left;
                        var zoneW = contRect.width || container.clientWidth || window.innerWidth;
                        var clickZone = 'middle';
                        if (zoneW > 0 && relX < zoneW * 0.2) clickZone = 'prev';
                        else if (zoneW > 0 && relX > zoneW * 0.8) clickZone = 'next';
                        console.log('[GenericViewer] pagination: iframeClick innerX=' + innerClickX + ' frameRect=' + (frameRect ? ('left=' + Math.round(frameRect.left) + ' right=' + Math.round(frameRect.right) + ' w=' + Math.round(frameRect.width)) : 'none') + ' contRect.left=' + Math.round(contRect.left) + ' contW=' + Math.round(zoneW) + ' screenX=' + Math.round(screenX) + ' relX=' + Math.round(relX) + ' zoneEdge=' + Math.round(zoneW * 0.2) + ' -> ' + clickZone);
                        if (clickZone === 'prev') {
                            navigatePrev(true);
                            return;
                        }
                        if (clickZone === 'next') {
                            navigateNext(true);
                            return;
                        }
                        epubNavsHidden = !epubNavsHidden;
                        container.classList.toggle('reader-navs-hidden', epubNavsHidden);
                        showCursor();
                    } else if (type === 'keydown') {
                        container.classList.remove('reader-navs-hidden');
                        epubNavsHidden = false;
                        showCursor();
                        if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
                            ev.preventDefault();
                            navigatePrev(true);
                        } else if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
                            ev.preventDefault();
                            navigateNext(true);
                        } else if (ev.key === 'f' || ev.key === 'F') {
                            fullscreenBtn.click();
                        }
                    } else if (type === 'touchstart') {
                        if (!ev.touches || ev.touches.length !== 1) return;
                        epubTouchStartX = ev.touches[0].clientX;
                        epubTouchStartY = ev.touches[0].clientY;
                        epubTouchStartTime = Date.now();
                        epubTouchTracking = true;
                    } else if (type === 'touchend') {
                        if (!epubTouchTracking) return;
                        epubTouchTracking = false;
                        if (!ev.changedTouches || !ev.changedTouches.length) return;
                        var deltaX = ev.changedTouches[0].clientX - epubTouchStartX;
                        var deltaY = ev.changedTouches[0].clientY - epubTouchStartY;
                        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 30 && (Date.now() - epubTouchStartTime) < 600) {
                            if (deltaX > 0) navigatePrev(true); else navigateNext(true);
                            epubSuppressNextClick = true;
                            setTimeout(function() { epubSuppressNextClick = false; }, 800);
                        }
                    }
                };
                updateNavButtons();
                refreshEpubPageCount();

                source._onLocationsReady = function() {
                    console.log('[GenericViewer] renderEpubUI: locations ready, refreshing page label');
                    restoreEpubProgress();
                    try {
                        if (source.rendition && source.rendition.location) {
                            Promise.resolve(source.rendition.location()).then(function(currentLoc) {
                                if (currentLoc && currentLoc.start) {
                                    updatePageLabel(currentLoc);
                                    updateNavButtons(currentLoc);
                                }
                            }).catch(function() {});
                        }
                    } catch (e) {}
                };
                if (source._locationsReady) {
                    try { source._onLocationsReady(); } catch (e) {}
                }
            }
            if (isPWAStandalone()) {
                enterEpubPseudoFullscreen();
                if (epubIosNavSync && epubIosNavSync.sync) {
                    setTimeout(function() { epubIosNavSync.sync(); }, 50);
                }
            }
            return {
                killInactivityTimer: function() {
                    if (cursorHideTimer) { clearTimeout(cursorHideTimer); cursorHideTimer = null; }
                    if (epubLongPressTimer) { clearTimeout(epubLongPressTimer); epubLongPressTimer = null; }
                    container.classList.remove('reader-cursor-hidden');
                    document.body.classList.remove('reader-cursor-hidden');
                },
                destroy: function() {
                document.getElementById('reader-ctx-menu')?.remove();
                if (epubSettings && typeof epubSettings.destroy === 'function') {
                    epubSettings.destroy();
                }
                document.removeEventListener('keydown', onKeyDown, true);
                window.removeEventListener('keydown', onKeyDown, true);
                container.removeEventListener('keydown', onKeyDown, true);
                if (epubFocusHandler) { window.removeEventListener('focus', epubFocusHandler); }
                 if (epubSwipeNav && typeof epubSwipeNav.destroy === 'function') {
                    try { epubSwipeNav.destroy(); } catch (e) {}
                }
                if (epubClickNavZone && typeof epubClickNavZone.destroy === 'function') {
                    try { epubClickNavZone.destroy(); } catch (e) {}
                }
                if (container._readerEpubLongPressHandlers && typeof container._readerEpubLongPressHandlers.destroy === 'function') {
                    try { container._readerEpubLongPressHandlers.destroy(); } catch (e) {}
                }
                if (cursorHideTimer) { clearTimeout(cursorHideTimer); cursorHideTimer = null; }
                container.classList.remove('reader-cursor-hidden');
                document.body.classList.remove('reader-cursor-hidden');
                if (typeof window !== 'undefined') {
                    window.removeEventListener('mousemove', epubWindowMouseMove);
                    window.removeEventListener('mousedown', epubWindowMouseDown);
                }
                container.classList.remove('reader-navs-hidden');
                document.body.classList.remove('reader-navs-viewport');
                restoreAncestorTransforms();
                if (epubPseudoFullscreen) {
                    exitEpubPseudoFullscreen();
                }
                  document.removeEventListener('keydown', epubFullScreenKeydown, true);
                 restoreViewport();
                 source.destroy();
                if (epubIosNavSync && epubIosNavSync.cleanup) epubIosNavSync.cleanup();
              } };
        }).catch(function(err) {
            console.error('[GenericViewer] renderEpubUI: render error for "' + filePath + '":', err && err.message ? err.message : String(err));
            container.classList.remove('reader-container-layout');
            container.classList.add('reader-container', 'reader-container-epub');
            document.body.classList.add('reader-navs-viewport');
            container.innerHTML = '';
            buildHeaderNav(ctx, container, filePath);
            var headerNavEl = container.querySelector('.reader-header-nav');
            if (headerNavEl) neutralizeAncestorTransforms(headerNavEl);
            var errorDiv = document.createElement('div');
            errorDiv.className = 'reader-error';
            errorDiv.textContent = 'Erreur: ' + (err && err.message ? err.message : String(err));
            container.appendChild(errorDiv);
        });
    }

    function scheduleSourceLoad(source) {
        return new Promise(function(resolve, reject) {
            setTimeout(function() {
                source.load().then(resolve, reject);
            }, 0);
        });
    }

    function showPageLoader(container) {
        hidePageLoader();
        var overlay = document.createElement('div');
        overlay.id = 'reader-page-loading-overlay';
        overlay.className = 'reader-loading-overlay';
        overlay.innerHTML = '<div class="reader-loading-spinner"></div>';
        if (container) container.appendChild(overlay);
    }

    function hidePageLoader() {
        var overlay = document.getElementById('reader-page-loading-overlay');
        if (overlay && overlay.parentNode) {
            overlay.remove();
        }
    }

    function showReaderLoading(ctx, container, filePath) {
        if (!container) return;
        container.classList.add('reader-container');
        if (!container.querySelector('.reader-header-nav')) {
            buildHeaderNav(ctx, container, filePath);
        }
        showPageLoader(container);
    }

    function hideReaderLoading(container) {
        hidePageLoader();
    }

    function autoFullscreenIfPWA(container, ctx) {
        if (!isPWAStandalone()) return;
        if (!container) return;

        var fh = getFullscreenHeight();
        document.documentElement.style.setProperty('--renamer-app-height', fh);
        container.style.margin = '0';
        container.style.padding = '0';
        container.style.borderRadius = '0';
        container.style.zIndex = '99999';
        container.style.transform = 'none';
             container.style.boxShadow = 'none';
             container.style.height = '100dvh';
             container.classList.add('reader-pseudo-fullscreen', 'reader-true-fullscreen');
        document.body.classList.add('reader-ios-fullscreen');
        document.body.style.overflow = 'hidden';
        document.body.style.background = '#000';
        enableReaderZoom();
        setFullscreenTheme();

        var fullscreenBtn = container.querySelector('.reader-fullscreen-btn');
        if (fullscreenBtn) {
            fullscreenBtn.style.setProperty('display', 'none', 'important');
        }
     }

    function updateAppHeightForResize() {
        if (document.documentElement.style.getPropertyValue('--renamer-app-height') || isPWAStandalone()) {
            var h = getFullscreenHeight();
            document.documentElement.style.setProperty('--renamer-app-height', h);
        }
    }
    if (typeof window !== 'undefined') {
        window.addEventListener('resize', updateAppHeightForResize);
        window.addEventListener('orientationchange', updateAppHeightForResize);
    }

    function renderMultiImageSource(ctx, groupPath, blobs, paths, container) {
        var source = new MultiImageSource(blobs, paths, ctx, groupPath);
        container._renamerSource = source;
        container._readerFilePath = groupPath;
        container.setAttribute('tabindex', '-1');
        container.addEventListener('click', function() {
            container.focus();
        });

        showReaderLoading(ctx, container, groupPath);

        return scheduleSourceLoad(source).then(function() {
            buildReaderUI(ctx, container, source, groupPath);
            hideReaderLoading(container);
            if (typeof window.RenamerDevRefresh !== 'undefined' && window.RenamerDevRefresh.setActiveReader) {
                window.RenamerDevRefresh.setActiveReader(container, ctx, groupPath);
            }
            return source;
        }).catch(function(err) {
            hideReaderLoading(container);
            ctx.showToast('Erreur: ' + (err && err.message ? err.message : String(err)), 'error');
        });
    }

    function renderFile(ctx, filePath, blob, container) {
        var startTime = Date.now();
        var timerInterval = null;
        var isVerboseClient = !!(typeof window !== 'undefined' && window.RenamerLog && typeof window.RenamerLog.isClientMode === 'function' && window.RenamerLog.isClientMode());

        function startReaderTimer(label) {
            if (!isVerboseClient) return;
            var fileName = filePath.replace(/^.*\//, '');
            console.log('[Reader]', label, 'path:', filePath, 'elapsed: 00:00');
            container.innerHTML = '';

            var toastId = 'renamer-reader-loading-toast';
            var toast = document.getElementById(toastId);

            if (!toast) {
                if (container._readerLoadTimerInterval) {
                    clearInterval(container._readerLoadTimerInterval);
                    container._readerLoadTimerInterval = null;
                }
                var toastContainerEl = document.getElementById('renamer-toast-container');
                if (!toastContainerEl) {
                    toastContainerEl = document.createElement('div');
                    toastContainerEl.id = 'renamer-toast-container';
                    toastContainerEl.className = 'renamer-toast-container';
                    document.body.appendChild(toastContainerEl);
                }

                toast = document.createElement('div');
                toast.id = toastId;
                toast.className = 'renamer-toast renamer-toast-info';
                toast.innerHTML = '<span class="renamer-reader-loading-spinner"></span><span class="renamer-toast-text"></span><button class="renamer-toast-close" type="button" aria-label="Fermer">×</button>';
                toast.querySelector('.renamer-toast-close').addEventListener('click', function() {
                    clearReaderTimer();
                    if (toast.parentNode) toast.remove();
                });
                toastContainerEl.appendChild(toast);
                setTimeout(function() { toast.classList.add('renamer-toast-show'); }, 10);

                var textEl = toast.querySelector('.renamer-toast-text');
                textEl.textContent = (ctx.t('loading') || 'Chargement...') + ' \'' + fileName + '\' (00:00)';

                timerInterval = setInterval(function() {
                    var elapsed = Date.now() - startTime;
                    if (textEl) textEl.textContent = (ctx.t('loading') || 'Chargement...') + ' \'' + fileName + '\' (' + formatElapsedTime(elapsed) + ')';
                }, 1000);
                container._readerLoadTimerInterval = timerInterval;
                if (toast) toast._readerTimerInterval = timerInterval;
            }
        }

        function clearReaderTimer() {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
            if (container._readerLoadTimerInterval) {
                clearInterval(container._readerLoadTimerInterval);
                container._readerLoadTimerInterval = null;
            }
            var toast = document.getElementById('renamer-reader-loading-toast');
            if (toast) {
                if (toast._readerTimerInterval) {
                    clearInterval(toast._readerTimerInterval);
                    toast._readerTimerInterval = null;
                }
            }
        }

        function removeReaderToast() {
            clearReaderTimer();
            hidePageLoader();
            var toast = document.getElementById('renamer-reader-loading-toast');
            if (toast) {
                toast.classList.remove('renamer-toast-show');
                setTimeout(function() { if (toast.parentNode) toast.remove(); }, 300);
            }
        }

        var ext = pathExt(filePath);
        console.log('[GenericViewer] renderFile: path="' + filePath + '" ext="' + ext + '"', 'blob=' + (blob ? ('size=' + blob.size) : 'null'));
        var source = createSource(ext, blob, ctx, filePath);

        if (!source) {
            console.error('[GenericViewer] renderFile: no source created for ext="' + ext + '" path="' + filePath + '"');
            ctx.showToast('Format non supporté: ' + ext, 'error');
            return Promise.resolve();
        }

        enableReaderZoom();

        container._renamerSource = source;
        container._readerFilePath = filePath;
        if (blob) {
            container._readerCachedBlob = blob;
            if (typeof window.RenamerDevRefresh !== 'undefined' && window.RenamerDevRefresh.cacheBlob) {
                window.RenamerDevRefresh.cacheBlob(ctx, filePath, blob);
            }
        }
        container.setAttribute('tabindex', '-1');
        container.addEventListener('click', function() {
            container.focus();
        });

        if (source.type === 'epub') {
            console.log('[GenericViewer] renderFile: EPUB path detected, starting load for "' + filePath + '"');
            startReaderTimer('EPUB load');
            showReaderLoading(ctx, container, filePath);
            return scheduleSourceLoad(source).then(function() {
                console.log('[Reader] EPUB loaded', 'path:', filePath, 'elapsed:', formatElapsedTime(Date.now() - startTime));
                console.log('[GenericViewer] renderFile: EPUB loaded successfully, rendering UI for "' + filePath + '"');
                return renderEpubUI(ctx, container, source, filePath);
            }).then(function(result) {
                removeReaderToast();
                if (typeof window.RenamerDevRefresh !== 'undefined' && window.RenamerDevRefresh.setActiveReader) {
                    window.RenamerDevRefresh.setActiveReader(container, ctx, filePath);
                }
                return result;
            }).catch(function(err) {
                removeReaderToast();
                ctx.showToast('Erreur: ' + (err && err.message ? err.message : String(err)), 'error');
                container.classList.remove('reader-container-layout');
                container.classList.add('reader-container', 'reader-container-epub');
                document.body.classList.add('reader-navs-viewport');
                container.innerHTML = '';
                buildHeaderNav(ctx, container, filePath);
                var errorDiv = document.createElement('div');
                errorDiv.className = 'reader-error';
                errorDiv.textContent = 'Erreur: ' + (err && err.message ? err.message : String(err));
                container.appendChild(errorDiv);
            });
        }

        startReaderTimer('Début du chargement');
        showReaderLoading(ctx, container, filePath);

        return scheduleSourceLoad(source).then(function() {
            console.log('[Reader] Source loaded:', source.type, 'path:', filePath, 'elapsed:', formatElapsedTime(Date.now() - startTime));
            var result = buildReaderUI(ctx, container, source, filePath);
            removeReaderToast();
            if (typeof window.RenamerDevRefresh !== 'undefined' && window.RenamerDevRefresh.setActiveReader) {
                window.RenamerDevRefresh.setActiveReader(container, ctx, filePath);
            }
            return result;
        }).catch(function(err) {
            removeReaderToast();
            console.error('[Reader] Load error:', err && err.message ? err.message : String(err), 'path:', filePath, 'elapsed:', formatElapsedTime(Date.now() - startTime));
            ctx.showToast('Erreur: ' + (err && err.message ? err.message : String(err)), 'error');
            container.classList.remove('reader-container-layout');
            container.classList.add('reader-container');
            document.body.classList.add('reader-navs-viewport');
            container.innerHTML = '';
            buildHeaderNav(ctx, container, filePath);
            var errorDiv = document.createElement('div');
            errorDiv.className = 'reader-error';
            errorDiv.textContent = 'Erreur: ' + (err && err.message ? err.message : String(err));
            container.appendChild(errorDiv);
        });
    }

    window.RenamerGenericViewer = {
        renderFile: renderFile,
        renderMultiImageSource: renderMultiImageSource,
        showReaderLoading: showReaderLoading,
        hideReaderLoading: hideReaderLoading,
        getFullScreenLabel: getFullscreenLabel,
        getFullScreenIcon: getFullscreenIcon,
        isIOSDevice: isIOSDevice,
        isChromeIOS: isChromeIOS,
        isPWAStandalone: isPWAStandalone,
        needsCSSFullscreen: needsCSSFullscreen
    };
})();
