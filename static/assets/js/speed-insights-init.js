// Vercel Speed Insights initialization
// This script injects the Speed Insights tracking code
(() => {
  // Initialize the queue for Speed Insights
  if (window.si) return;
  
  window.si = (...params) => {
    window.siq = window.siq || [];
    window.siq.push(params);
  };

  // Create and inject the Speed Insights script
  const script = document.createElement('script');
  script.src = '/_vercel/speed-insights/script.js';
  script.defer = true;
  script.dataset.sdkn = '@vercel/speed-insights';
  script.dataset.sdkv = '2.0.0';
  
  // Add the script to the page
  const firstScript = document.getElementsByTagName('script')[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }
})();
