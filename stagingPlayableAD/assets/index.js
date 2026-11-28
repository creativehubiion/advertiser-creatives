// Test slot loader: opens the current test creative full screen inside the GAM tag.
// The current test build is hosted on the creative-mocks CDN.
// To go back to Rob it live (iion-display-ad-tag/creatives/current/), revert this commit.
(function () {
  var CREATIVE = 'https://creative-mocks.iion.media/inapp-test/6p7nzbkp6g/g16/index.html';

  function start() {
    var params = ['cb=' + Date.now()];
    var click = window.setTracker || '';
    // GAM fills this macro in the tag. Skip it if it reached us unfilled.
    if (click && click.indexOf('%%') !== 0) params.push('clickTag=' + encodeURIComponent(click));

    var frame = document.createElement('iframe');
    frame.id = 'creative-frame';
    frame.src = CREATIVE + '?' + params.join('&');
    frame.setAttribute('allow', 'autoplay; fullscreen');
    frame.setAttribute('scrolling', 'no');
    frame.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;border:0;margin:0;padding:0;background:#000;z-index:2147483647';
    document.body.appendChild(frame);
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
