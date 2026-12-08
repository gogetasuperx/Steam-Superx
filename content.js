const DEFAULTS = {
  compactHeader:true, extraCompact:false, hideBreadcrumbs:true, hideLiveBar:true,
  hideQueue:true, blockQueuePages:true, hideInstallSteam:false, hideOpenInApp:false,
  // homepage
  hideFeatured:false, hideDiscountsEvents:false, hideRecommender:false, hideDeepDive:false,
  hideHomeTabs:false, hideSidebar:false, hideAccountBlocks:false, hideRecentlyUpdated:false,
  hideCreators:false, hideCommunityRecs:false, hideUnder10:false, hideGiftCard:false, hideFooter:false,
  // app page sections
  hideCurators:false, hideReviews:false, hideRelated:false, hideDLC:false, hideBundles:false,
  hideDemo:false, hideLegal:false, hideContentDescriptors:false, hideSysReq:false, hideLanguages:false,
  hideFeaturesSpecs:false, hideShareEmbed:false, hideLinksInfo:false, hideRecommendReasons:false,
  hideEarlyAccess:false, hideEvents:false,
};
const QUEUE = ['[data-featuretarget="discovery-queue-home"]','[data-featuretarget*="queue"]',
  '.discovery_queue_ctn','#discovery_queue_ctn','.discovery_queue_static','.discovery_queue_customize_ctn',
  '.queue_ctn','.queue_actions_ctn','.btn_next_in_queue','#next_in_queue',
  'a.submenuitem[href*="/explore/"]','#store_nav_area a[href*="/explore/"]','a[href*="/explore/startnew"]'];
const HIDE_MAP = {
  hideBreadcrumbs:['.breadcrumbs'], hideLiveBar:['#broadcast'], hideQueue:QUEUE,
  hideInstallSteam:['.header_installsteam_btn'],
  hideOpenInApp:['.open_in_steam_container','.banner_open_in_steam'],
  hideFeatured:['.home_cluster_ctn','#home_maincap_v7'],
  hideDiscountsEvents:['#module_discounts_and_events'],
  hideRecommender:['#module_recommender'], hideDeepDive:['#module_deep_dive'],
  hideHomeTabs:['#home_tab_section_autoload','.home_tab_section'],
  hideSidebar:['.home_rightcol'], hideAccountBlocks:['#home_accountblocks_section'],
  hideRecentlyUpdated:['.recently_updated_block','#home_recentlyupdated'],
  hideCreators:['.recommended_creators_ctn'],
  hideCommunityRecs:['#module_community_recommendations'],
  hideUnder10:['#sale_under10_area'],
  hideGiftCard:['.home_gift_card_link','#gift_card_banner_mobile'],
  hideFooter:['#footer','#footer_spacer'],
  // app page
  hideCurators:['.steam_curators_block'],
  hideReviews:['.review_ctn','#app_reviews_hash'],
  hideRelated:['.related_items_ctn'],
  hideDLC:['#gameAreaDLCSection','#contentForThisGame_ctn','.game_area_dlc_section'],
  hideBundles:['.game_area_purchase_game_wrapper.dynamic_bundle_description'],
  hideDemo:['.download_demo_button','.demo_above_purchase','#demoGameBtn'],
  hideLegal:['#game_area_legal'],
  hideContentDescriptors:['#game_area_content_descriptors'],
  hideSysReq:['.block:has(.sysreq_tabs)'],
  hideLanguages:['.block:has(#LanguagesHeader)'],
  hideFeaturesSpecs:['#category_block','.game_area_features_list_ctn'],
  hideShareEmbed:['#shareEmbedRow','#shareBtn'],
  hideLinksInfo:['#appDetailsUnderlinedLinks'],
  hideRecommendReasons:['.recommendation_reasons','.recommendation_noinfo','.referring_curator_ctn'],
  hideEarlyAccess:['.early_access_banner','.early_access_discussions_banner','.game_area_early_access'],
  hideEvents:['.recent_events','.recentupdates_block'],
};
const LEGACY = ['.discovery_queue_ctn','#discovery_queue_ctn','.discovery_queue_static',
  '.discovery_queue_customize_ctn','.queue_ctn','.queue_actions_ctn','.btn_next_in_queue','#next_in_queue'].join(',');

const style=document.createElement('style'); style.id='steam-superx';
(document.head||document.documentElement).appendChild(style);
let settings={...DEFAULTS}, loaded=false, redirected=false, observer=null, scheduled=false;

function buildCss(s){
  let css='';
  if(s.compactHeader){
    css+=`#global_header .content{height:52px!important}#global_header .logo{padding-top:4px!important}
      #global_header .menuitem{padding-top:18px!important}#global_actions{top:2px!important}
      #global_header .menuitem_new{top:0!important}#global_header .menuitem:focus-visible::before{top:13px!important}`;
    if(s.extraCompact) css+=`#header_wallet_ctn{display:none!important}#global_header .content{height:44px!important}
      #global_header .logo{padding-top:0!important}#global_header .menuitem{padding-top:14px!important}`;
  }
  const hide=[];
  for(const [k,sel] of Object.entries(HIDE_MAP)) if(s[k]) hide.push(...sel);
  if(hide.length) css+=hide.join(',')+'{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important}';
  return css;
}
function scrub(){scheduled=false;try{document.querySelectorAll(LEGACY).forEach(el=>{if(!el.closest('[data-featuretarget]'))el.remove();});}catch(e){}}
function schedule(){if(!scheduled){scheduled=true;setTimeout(scrub,100);}}
function updateObserver(){
  if(settings.hideQueue){ if(!observer)observer=new MutationObserver(schedule);
    observer.observe(document.documentElement,{childList:true,subtree:true}); schedule();
  } else if(observer) observer.disconnect();
}
function maybeRedirect(){ if(!loaded||redirected)return;
  if(settings.blockQueuePages&&/^\/explore(?:\/|$)/i.test(location.pathname)){redirected=true;location.replace('https://store.steampowered.com/');}}
function apply(){style.textContent=buildCss(settings);updateObserver();maybeRedirect();}
apply();
chrome.storage.sync.get(DEFAULTS,s=>{settings={...DEFAULTS,...s};loaded=true;apply();});
chrome.storage.onChanged.addListener((ch,a)=>{if(a!=='sync')return;for(const[k,{newValue}]of Object.entries(ch))settings[k]=newValue;apply();});