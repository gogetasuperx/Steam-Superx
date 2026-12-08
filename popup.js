const DEFAULTS = {
  compactHeader:true, extraCompact:false, hideBreadcrumbs:true, hideLiveBar:true,
  hideQueue:true, blockQueuePages:true, hideInstallSteam:false, hideOpenInApp:false,
  hideFeatured:false, hideDiscountsEvents:false, hideRecommender:false, hideDeepDive:false,
  hideHomeTabs:false, hideSidebar:false, hideAccountBlocks:false, hideRecentlyUpdated:false,
  hideCreators:false, hideCommunityRecs:false, hideUnder10:false, hideGiftCard:false, hideFooter:false,
  hideCurators:false, hideReviews:false, hideRelated:false, hideDLC:false, hideBundles:false,
  hideDemo:false, hideLegal:false, hideContentDescriptors:false, hideSysReq:false, hideLanguages:false,
  hideFeaturesSpecs:false, hideShareEmbed:false, hideLinksInfo:false, hideRecommendReasons:false,
  hideEarlyAccess:false, hideEvents:false,
};
const LABELS = {
  compactHeader:'Compact top header', extraCompact:'Extra-compact (44px, hide wallet)',
  hideInstallSteam:'Hide "Install Steam" button', hideBreadcrumbs:'Hide "All Games > …" breadcrumbs',
  hideLiveBar:'Hide Live / broadcasting bar', hideOpenInApp:'Hide "Open in desktop app" banner',
  hideQueue:'Hide Discovery Queue & Next in Queue', blockQueuePages:'Block /explore queue pages',
  hideFeatured:'Featured & Recommended carousel', hideDiscountsEvents:'Discounts & Events',
  hideRecommender:'Interactive Recommender', hideDeepDive:'Deep Dive',
  hideHomeTabs:'New & Trending / Top Sellers tabs', hideSidebar:'Right sidebar',
  hideAccountBlocks:'Wishlist DLC / Your tags blocks', hideRecentlyUpdated:'Recently Updated',
  hideCreators:'Recommended creators', hideCommunityRecs:'Community recommendations',
  hideUnder10:'Under $10 / sale carousel', hideGiftCard:'Gift card banner', hideFooter:'Footer',
  hideCurators:'What Curators Say', hideReviews:'Customer reviews', hideRelated:'More like this / related',
  hideDLC:'DLC / Content for this game', hideBundles:'Bundle purchase boxes', hideDemo:'Demo download',
  hideLegal:'Legal / 3rd-party DRM notice', hideContentDescriptors:'AI / mature content disclosure',
  hideSysReq:'System requirements', hideLanguages:'Languages table',
  hideFeaturesSpecs:'Features / specs list', hideShareEmbed:'Share / Embed row',
  hideLinksInfo:'Links & info', hideRecommendReasons:'"Is this game relevant to you"',
  hideEarlyAccess:'Early Access banners', hideEvents:'Recent events & announcements',
};
const GROUPS = [
  ['Header', ['compactHeader','extraCompact','hideInstallSteam'], true],
  ['Discovery queue', ['hideQueue','blockQueuePages'], true],
  ['App page', ['hideBreadcrumbs','hideLiveBar','hideOpenInApp','hideCurators','hideReviews','hideRelated',
    'hideDLC','hideBundles','hideDemo','hideLegal','hideContentDescriptors','hideSysReq','hideLanguages',
    'hideFeaturesSpecs','hideShareEmbed','hideLinksInfo','hideRecommendReasons','hideEarlyAccess','hideEvents'], true],
  ['Homepage', ['hideFeatured','hideDiscountsEvents','hideRecommender','hideDeepDive','hideHomeTabs',
    'hideSidebar','hideAccountBlocks','hideRecentlyUpdated','hideCreators','hideCommunityRecs',
    'hideUnder10','hideGiftCard','hideFooter'], false],
];
chrome.storage.sync.get(DEFAULTS, s => {
  const box = document.getElementById('rows');
  for (const [title, keys, open] of GROUPS) {
    const det = document.createElement('details'); det.open = open;
    const sum = document.createElement('summary'); sum.textContent = title; det.append(sum);
    for (const key of keys) {
      const label = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = !!s[key];
      cb.addEventListener('change', () => chrome.storage.sync.set({ [key]: cb.checked }));
      label.append(cb, document.createTextNode(LABELS[key]));
      det.append(label);
    }
    box.append(det);
  }
});