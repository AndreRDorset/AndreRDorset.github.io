(function () {
  'use strict';

  let trackingStarted = false;

  window.startOptionalTracking = function () {
    if (trackingStarted) return;
    trackingStarted = true;

    // Google Tag Manager tracking code
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    const tagManager = document.createElement('script');
    tagManager.async = true;
    tagManager.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5MDQFPG8';
    document.head.appendChild(tagManager);

    // Inspectlet Tracking Code
    window.__insp = window.__insp || [];
    window.__insp.push(['wid', 2079395008]);
    const ldinsp = function () {
      if (typeof window.__inspld !== 'undefined') return;
      window.__inspld = 1;
      const insp = document.createElement('script');
      insp.type = 'text/javascript';
      insp.async = true;
      insp.id = 'inspsync';
      insp.src = (document.location.protocol === 'https:' ? 'https' : 'http') + '://cdn.inspectlet.com/inspectlet.js?wid=2079395008&r=' + Math.floor(Date.now() / 3600000);
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(insp, firstScript);
    };
    setTimeout(ldinsp, 0);
  };
})();
