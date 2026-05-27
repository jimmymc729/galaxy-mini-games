(function () {
  // Galaxy Mini Games GA4 property.
  const MEASUREMENT_ID = 'G-3RJDQ22MJ8';

  function canTrack() {
    if (!MEASUREMENT_ID) {
      return false;
    }

    if (window.location.protocol === 'file:') {
      return false;
    }

    return true;
  }

  if (!canTrack()) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  if (!window.__GMG_GA_LOADER_ADDED) {
    const loader = document.createElement('script');
    loader.async = true;
    loader.src =
      'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    loader.dataset.gmgGaLoader = '1';
    document.head.appendChild(loader);
    window.__GMG_GA_LOADER_ADDED = true;
  }

  if (!window.__GMG_GA_CONFIGURED) {
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {
      anonymize_ip: true
    });
    window.__GMG_GA_CONFIGURED = true;
  }

  window.GMGAnalytics = {
    track: function (eventName, eventParams) {
      if (!eventName || typeof window.gtag !== 'function') {
        return;
      }

      window.gtag('event', eventName, eventParams || {});
    }
  };
})();
