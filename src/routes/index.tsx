import { menuUrl } from "@/lib/menu-filters";
import { MobileNav } from "@/components/MobileNav";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/captured.css?raw";
import { HeroSlider } from "@/components/HeroSlider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { TrendingNow } from "@/components/TrendingNow";
import { NewArrivals } from "@/components/NewArrivals";
import { DiamondStorySlider } from "@/components/DiamondStorySlider";
import { ShopByCategories } from "@/components/ShopByCategories";
import { AssuranceSection } from "@/components/AssuranceSection";
import { CollectionsSection } from "@/components/CollectionsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Priince Jewellers | A Unit Of SBSKK | Gold & Diamond Jewellery" },
      { name: "description", content: "Discover bridal gold, diamond and everyday fine jewellery from Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:title", content: "Priince Jewellers | A Unit Of SBSKK | Gold & Diamond Jewellery" },
      { property: "og:description", content: "Discover bridal gold, diamond and everyday fine jewellery from Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {} } },
  component: Index,
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen((open) => !open);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  // isMobile kept for future use (was used by fw-storyblock widget)
  const _isMobile = useSyncExternalStore(subscribeMobile, () => matchMedia("(max-width: 767px)").matches, () => false);
  void _isMobile;
  useImportedLayout();

  useEffect(() => {
    const closeOverlaysOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOverlaysOnEscape);
    return () => window.removeEventListener("keydown", closeOverlaysOnEscape);
  }, []);
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{`
.header-section-m-spacing{display:none!important}
img[data-pj-fill]{object-fit:cover}
.pj-footer-brand{display:flex;align-items:center;gap:16px}
img:not([src]){display:none!important}
.pj-footer-name{font-size:22px;font-weight:700;margin:0;color:var(--site-import-primary-foreground)}
.pj-footer-unit{margin:0;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:var(--site-import-primary-foreground);opacity:.75}
[data-import-track-0="active"]{transform:translateX(var(--import-slide-offset))!important;transition-duration:300ms!important}
@media(prefers-reduced-motion:reduce){[data-import-track-0="active"]{transition-duration:0ms!important}}
@media(min-width:551px) and (max-width:1279px){
  #onetrust-banner-sdk.vertical-align-content #onetrust-button-group-parent{position:absolute;top:50%;left:auto;right:46px;transform:translateY(-50%);width:44%}
  #onetrust-banner-sdk #onetrust-button-group{display:flex;justify-content:flex-end;gap:8px;width:100%;margin:0}
  #onetrust-banner-sdk #onetrust-close-btn-container{right:12px;transform:translateY(-50%)}
  #onetrust-banner-sdk #onetrust-close-btn-container button{right:0}
}

/* ─── FIX 1: Mobile navigation ─────────────────────────────────────────────
   Brand-new pj-mobile-nav-panel replaces the broken Bootstrap ImportedNav.
   Panel slides in from the left with a smooth transition.
   z-index:1100 sits above the sticky header (z-1000) and backdrop (z-1099).
   ─────────────────────────────────────────────────────────────────────────── */
.pj-mobile-nav-panel {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(85vw, 360px);
  background: #fff;
  z-index: 1100;
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 4px 0 24px rgba(0,0,0,0.18);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.pj-mobile-nav-panel--open {
  transform: translateX(0) !important;
}
@media (min-width: 1024px) {
  .pj-mobile-nav-panel { display: none; }
}
/* Backdrop */
.pj-nav-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 1099;
}
.pj-nav-backdrop.active { display: block; }
/* Prevent body scroll while menu is open */
body.pj-menu-open { overflow: hidden; }

/* ─── FIX 2: Know More / Exchange section text visibility ───────────────────
     The .exchange-section styles are now cleanly and authoritatively handled
     in captured.css with full responsive coverage across mobile, tablet, and desktop.
     ─────────────────────────────────────────────────────────────────────────── */
  /* ─── FIX 3: Explore Now button — fix hp-exchange-cta position ─────────────
   The captured CSS sets top:-225px which puts the button completely outside
   its parent. Reset it to a sensible in-flow position.
   ─────────────────────────────────────────────────────────────────────────── */
.hp-exchange-cta{
  position:static !important;
  top:auto !important;
  display:flex;
  justify-content:flex-start;
  margin-top:28px !important;
}
.hp-exchange-cta a.cta{
  margin:0 !important;
}

/* ─── FIX 4: Gift section — match reference layout spacing ──────────────────
   Reference image shows proper vertical rhythm: heading, subtitle, price line,
   then space, then ribbon, then more space below ribbon.
   Current state: padding-top too small squashes text at top.
   Target: restore comfortable padding-top while keeping text above ribbon.
   Desktop ribbon is at bottom:80px (h:40px), tablet at bottom:35px (h:15px).
   ─────────────────────────────────────────────────────────────────────────── */
.gift-section .text-sec{
  position:relative;
  z-index:2;
}
/* Desktop: restore spacious top padding, text ends ~120px from bottom */
.gift-section{
  padding-top:80px !important;
  padding-bottom:140px !important;
}
/* ≤1400px: slightly tighter but still comfortable */
@media only screen and (max-width:1400px){
  .gift-section{
    padding-top:70px !important;
  }
}
/* ≤1023px (tablet): tighter spacing for smaller card */
@media only screen and (max-width:1023.5px){
  .gift-section{
    padding-top:50px !important;
    padding-bottom:100px !important;
  }
}

@media only screen and (max-width:767.5px){
  .gift-section{
    padding:50px 20px 80px 50px !important;
  }
  .gift-section .d-none.d-lg-block{display:none !important}
  .gift-section .d-lg-none{display:flex !important}
  .gift-section .d-lg-none a.cta{
    margin:16px 0 0 !important;
    font:500 12px "IBM Plex Sans",sans-serif !important;
    padding:8px 20px !important;
    height:auto !important;
    width:auto !important;
  }
}

/* ─── FIX 5: Responsive — prevent horizontal overflow on small screens ───── */
.hp-tq-collections-outer,
.hp-tq-pillars-outer,
.three-image-layout-main-container,
.six-image-layout-main-container{
  overflow:hidden;
}
@media(max-width:575px){
  .image-layout-main-container{height:auto !important}
  .hero-section img.layout-image,
  .normal-section-one img.layout-image,
  .normal-section-two img.layout-image{height:auto !important}
  .hp-tq-collections-inner-two{flex-direction:column}
  .cat-responsive{overflow-x:auto;flex-wrap:nowrap !important}
}
`}</style>
      <input type="hidden" id="customerFormURL" defaultValue="" />
      <input type="hidden" id="ssoEntryPoint" defaultValue="" />
      <input type="hidden" id="ssoNameDetailsEmpty" defaultValue="null" />
      <input type="hidden" id="basketID" defaultValue="null" />
      <input type="hidden" className={"price-range-gtm"} data-price={"{\n\t\"range1\": {\n\t\t\"priceText1\": \"<25k\",\n\t\t\"price1\": 25000,\n\t\t\"priceText2\": \"25k-50k\",\n\t\t\"price2\": 50000,\n\t\t\"priceText3\": \"50k-1L\",\n\t\t\"price3\": 100000,\n\t\t\"priceText4\": \"1L+\"\n\t}\n}"} />
      <input type="hidden" id="ssoRequestData" defaultValue="null" />
      <input type="hidden" id="ssoCustomerLogin" defaultValue="null" />
      <input type="hidden" id="ssoEnabled" defaultValue="true" />
      <input type="hidden" defaultValue="" id="ssoLogout" />
      <input type="hidden" defaultValue="null" id="megaMenu" />
      <input type="hidden" name="set-locale-url-menu" id="set-locale-url-menu" defaultValue="en_IN" />
      <input type="hidden" defaultValue="homeshow" id="currentPageAction" />
      <input type="hidden" defaultValue="" id="HomeStartEndpoint" />
      <input className={"page-action"} type="hidden" name="pageAction" defaultValue="Home-Show" />
      <input type="hidden" name="" id="customer-authenticate-check" defaultValue="false" />
      <input type="hidden" id="enable-consoleLog-webVitals" defaultValue="false" />
      <input type="hidden" id="enable-webVitals" defaultValue="false" />
      <input type="hidden" id="loginOverlay" name="loginOverlay" defaultValue="" data-url="" {...({ scope: "page" } as any)} />
      <input id="defaultRedirect" type="hidden" name="defaultRedirect" defaultValue="" />
      <input type="hidden" className={"js-usa-nudge-country-code"} defaultValue="US" />
      <div className={"\x63ontent-asset usa_website_nudge"}>
        <div className={"usa-website-nudge js-usa-website-nudge d-none"} aria-hidden="true">
          <div className={"usa-website-nudge__container"}>
            <p className={"usa-website-nudge__message"}>You're visiting Priince Jewellers India from USA.</p>
            <div className={"usa-website-nudge__actions"}> <a className={"btn btn-secondary usa-website-nudge__btn js-usa-nudge-go"} href={menuUrl("Go To USA Website")}>
              Go To USA Website
            </a><button type="button" className={"btn btn-outline-secondary usa-website-nudge__btn js-usa-nudge-stay"}>Stay on this Website</button><button type="button" className={"usa-website-nudge__close js-usa-nudge-dismiss"} aria-label="Close USA website recommendation banner">{"\n\t\t\t\t"}<span aria-hidden="true">X</span>{"\n\t\t\t"}</button></div>
          </div>
        </div>
      </div>
      <div className={"page"} data-action="Home-Show" data-querystring="null"><input className={"page-action"} type="hidden" name="pageAction" defaultValue="Home-Show" /><SiteHeader onToggleMenu={toggleMobileMenu} /><div className={"null"} data-action="homeshow" /><input type="hidden" id="imageSearchMaxUploadSize" defaultValue="2" /><input type="hidden" id="imageSearchUploadFileExtension" defaultValue="jpg, jpeg, png, webp" /><input type="hidden" id="imageSearchUploadFileExtensionErrorText" defaultValue="Allowed file types are jpg, jpeg, png and webp only" /><input type="hidden" defaultValue="" id="getCurrentSiteId" /><input type="hidden" defaultValue="" id="breadcrumbupdatedtext" /><input type="hidden" defaultValue="" id="imageSearchType" /><input type="hidden" name="getWishlistURL" defaultValue="" /><div id="custom-modal" className={"custom-modal image-search-modal"}><div className={"custom-modal-dialog"}><div className={"custom-modal-content"}><span className={"close-modal d-none d-md-block"}>{"\n            "}<div className={"close-icon"}><div className={"custom-img"}><svg width="14" height="14">{"\n                                "}<g><path d="M9.91683 4.08331L4.0835 9.91665M4.0835 4.08331L9.91683 9.91665" stroke="#5A0406" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n                            "}</svg></div></div></span><div className={"custom-modal-body"}><div className={"custom-modal-inner"}><div className={"search-box-section d-md-none d-lg-none"}><ImportedSection /></div><div className={"image-search-popup-container"}><div className={"image-search-result-section"}><div className={"spin-loader-logo d-none"} /><div className={"click-to-top d-none"}><i className={"fa fa-angle-up"} /></div><div className={"click-to-top \x74op-area"} /><div className={"imagesearch-product-response"} /></div><div className={"image-preview-section"}><div className={"\x74op-content"}><div className={"imageSearch-title d-none"}><div className={"\x63ontent-asset imageSearchImageUploadContent"}><h3 className={"title"}>Search With A Pic And Find The Same Or Similar Jewelleries</h3></div> </div><div className={"imageSearchSimilar-title d-none"}><div className={"\x63ontent-asset imageSearchSimilarProductContent"}><h3 className={"title"}>Find Similar Jewellery</h3></div> </div><div className={"upload-sample-img-container"}><img alt="image" className={"\x77-100 upload-sample-img"} id="imagePreview" data-defaultimg="" /><div className={"preview d-none"} /></div></div><div className={"upload-img-btn-sec \x6dt-0 \x6dt-md-4"} data-submit-url=""><div className={"upload-imgbtn-container upload-img-btn-left d-md-none d-lg-none"}><button type="button" className={"btn upload-img-btn"}>{"\n                                "}<svg className={"\x6dr-1"} width="21" height="17">{"\n                                    "}<g><g transform="translate(-1.5 -3.5)"><g><path d="M19,20H5a3,3,0,0,1-3-3V9A3,3,0,0,1,5,6H6.586l1-1A3.751,3.751,0,0,1,10,4h4a3.751,3.751,0,0,1,2.414,1l1,1H19a3,3,0,0,1,3,3v8A3,3,0,0,1,19,20ZM5,8A1,1,0,0,0,4,9v8a1,1,0,0,0,1,1H19a1,1,0,0,0,1-1V9a1,1,0,0,0-1-1H17a1,1,0,0,1-.707-.293L15,6.414A1.833,1.833,0,0,0,14,6H10a1.833,1.833,0,0,0-1,.414L7.707,7.707A1,1,0,0,1,7,8Z" fill="#832729" stroke="#fff" strokeWidth="1" /></g><g><path d="M12,10a2.5,2.5,0,1,1-2.5,2.5A2.5,2.5,0,0,1,12,10m0-1a3.5,3.5,0,1,0,3.5,3.5A3.5,3.5,0,0,0,12,9Z" fill="#832729" /></g><g transform="translate(0.597 0.597)"><path d="M17.6,8.7a.9.9,0,1,0,.9.9A.9.9,0,0,0,17.6,8.7Z" transform="translate(0 0)" fill="#832729" /></g></g></g>{"\n                                "}</svg>{" "}<span>Take Pic</span></button><input type="file" id="imageInputCapture" className={"image-input take-pic"} accept="image/*" {...({ capture: "" } as any)} /></div><div className={"upload-imgbtn-container upload-img-btn-right"}><button type="button" className={"btn upload-img-btn"}>{"\n                                "}<svg className={"\x6dr-1"} width="19.939" height="18.692">{"\n                                    "}<g><g transform="translate(0 -0.002)"><path d="M-10274.266-520.432V-536.9h17.722v16.471Zm.8-.8h16.128v-5.836l-2.209-1.435-2.816,1.168-4.373-2.083-6.729,2.6Zm0-6.437,6.761-2.616,4.365,2.078,2.872-1.191,2.13,1.381v-8.1h-16.128Zm18.346,4.06v-14.723h-16.525v-.794h17.322v15.517Zm-16.838-9.378a1.424,1.424,0,0,1,1.421-1.421,1.426,1.426,0,0,1,1.424,1.421,1.425,1.425,0,0,1-1.424,1.423A1.423,1.423,0,0,1-10271.961-532.984Zm.8,0a.627.627,0,0,0,.624.627.627.627,0,0,0,.627-.627.627.627,0,0,0-.627-.624A.626.626,0,0,0-10271.164-532.984Z" transform="translate(10274.266 539.125)" fill="#832729" /></g></g>{"\n                                "}</svg>{"\n                               "}<span>Upload Pic</span></button><input type="file" id="imageInput" className={"image-input"} accept="image/*" /></div></div><p className={"info \x6dt-3"}>The file size should not exceed 2 MB</p><p className={"error-uploadimg-size \x74ext-center d-none"}>File size exceeds the limit</p></div></div></div></div></div></div></div><div className={"find-in-store-modal-container"}><div className={"fis-modal-container \x70-md-0"}><div className={"fis-modal-back-btn-outer"}><button type="button" className={"fis-modal-back-btn d-none d-md-block d-lg-block"}>{"\n                    "}<svg width="12" height="12">{"\n                        "}<g><path d="M0.679954 3.52903L3.92506 0.283925C4.08872 0.120262 4.3541 0.120262 4.51776 0.283925C4.68142 0.447589 4.68146 0.712995 4.51779 0.876658L1.98826 3.40619L11.0352 3.40616C11.2667 3.40613 11.4543 3.5937 11.4543 3.82522C11.4543 3.941 11.4074 4.04578 11.3316 4.12161C11.2557 4.19744 11.151 4.24432 11.0352 4.24432L1.98795 4.24432L4.51776 6.77414C4.68142 6.9378 4.68142 7.20317 4.51776 7.36684C4.3541 7.5305 4.08869 7.53053 3.92503 7.36687L0.679923 4.12176C0.51626 3.9581 0.516291 3.69269 0.679954 3.52903Z" fill="black" /></g>{"\n                    "}</svg>{"\n                "}</button></div><div className={"fis-modal-close-con"}><button type="button" className={"close fis-modal-close-btn"}><svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">{"\n                        "}<path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />{"\n                    "}</svg></button></div><div className={"form-layout-container"}><div className={"req-block"}><div className={"heading-section"}><p className={"heading"}><svg width="12" height="12">{"\n                                "}<g><g opacity="0.4"><path d="M2.49961 2H9.49961C9.64128 2 9.76003 2.04792 9.85586 2.14375C9.95169 2.23958 9.99961 2.35833 9.99961 2.5C9.99961 2.64167 9.95169 2.76042 9.85586 2.85625C9.76003 2.95208 9.64128 3 9.49961 3H2.49961C2.35794 3 2.23919 2.95208 2.14336 2.85625C2.04753 2.76042 1.99961 2.64167 1.99961 2.5C1.99961 2.35833 2.04753 2.23958 2.14336 2.14375C2.23919 2.04792 2.35794 2 2.49961 2ZM2.49961 10C2.35794 10 2.23919 9.95208 2.14336 9.85625C2.04753 9.76042 1.99961 9.64167 1.99961 9.5V7H1.91211C1.75378 7 1.62461 6.93958 1.52461 6.81875C1.42461 6.69792 1.39128 6.55833 1.42461 6.4L1.92461 3.9C1.94961 3.78333 2.00794 3.6875 2.09961 3.6125C2.19128 3.5375 2.29544 3.5 2.41211 3.5H9.58711C9.70378 3.5 9.80794 3.5375 9.89961 3.6125C9.99128 3.6875 10.0496 3.78333 10.0746 3.9L10.5746 6.4C10.6079 6.55833 10.5746 6.69792 10.4746 6.81875C10.3746 6.93958 10.2454 7 10.0871 7H9.99961V9.5C9.99961 9.64167 9.95169 9.76042 9.85586 9.85625C9.76003 9.95208 9.64128 10 9.49961 10C9.35794 10 9.23919 9.95208 9.14336 9.85625C9.04753 9.76042 8.99961 9.64167 8.99961 9.5V7H6.99961V9.5C6.99961 9.64167 6.95169 9.76042 6.85586 9.85625C6.76003 9.95208 6.64128 10 6.49961 10H2.49961ZM2.99961 9H5.99961V7H2.99961V9Z" /></g></g>{"\n                            "}</svg>Find In Store</p><p className={"heading-dark"}>This product is available in <span>a few stores near you</span></p></div><form><div className={"fis-input-grp"}><svg width="16" height="18">{"\n                                "}<g><path d="M13.1311 13.0683L12.1419 14.0466C11.4128 14.7621 10.4669 15.6821 9.30365 16.8067C8.57682 17.5095 7.42365 17.5094 6.6969 16.8065L3.78762 13.9766C3.42199 13.6176 3.11593 13.3148 2.8694 13.0683C0.035722 10.2347 0.035722 5.64033 2.8694 2.80665C5.70307 -0.0270222 10.2974 -0.0270222 13.1311 2.80665C15.9647 5.64033 15.9647 10.2347 13.1311 13.0683ZM10.0837 8.16641C10.0837 7.0157 9.1509 6.08289 8.00024 6.08289C6.84957 6.08289 5.91672 7.0157 5.91672 8.16641C5.91672 9.31708 6.84957 10.2499 8.00024 10.2499C9.1509 10.2499 10.0837 9.31708 10.0837 8.16641Z" fill="#832729" /></g>{"\n                            "}</svg><input id="fis-form-pincode" type="text" name="pincode" placeholder="Enter pincode" minLength={6} maxLength={6} defaultValue="" {...({ "error-msg": "Please enter pincode" } as any)} /></div><div className={"fis-input-grp"}><svg width="13" height="16">{"\n                                "}<g><path d="M9.99971 3.8751C9.99971 5.73898 8.4887 7.24995 6.62485 7.24995C4.76097 7.24995 3.25 5.73898 3.25 3.8751C3.25 2.01122 4.76097 0.500244 6.62485 0.500244C8.4887 0.500244 9.99971 2.01122 9.99971 3.8751Z" fill="white" stroke="#A6A6A6" strokeLinecap="round" strokeLinejoin="round" /><path d="M6.62476 9.50024C3.51829 9.50024 1 12.1864 1 15.5H12.2495C12.2495 12.1864 9.73123 9.50024 6.62476 9.50024Z" fill="white" stroke="#A6A6A6" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n                            "}</svg><input id="fis-form-name" minLength={3} type="text" name="name" placeholder="Name" defaultValue="" {...({ "error-msg": "Please enter a valid name. Example:'John Peter'" } as any)} /></div><div className={"fis-input-grp"}><svg width="14" height="15">{"\n                                "}<g><path fillRule="evenodd" clipRule="evenodd" d="M2.27877 2.06076L1.43046 2.27287C1.49194 3.86184 1.81923 5.32122 2.37114 6.61834L3.81644 4.88693C4.05725 4.57708 4.07748 4.53791 4.08742 4.51058C4.10432 4.46408 4.11127 4.41456 4.10794 4.3652C4.10595 4.33589 4.09715 4.29206 3.94728 3.91722L3.44272 2.65586C3.34077 2.40109 3.27873 2.24725 3.22349 2.13498C3.19793 2.08297 3.17976 2.0525 3.16748 2.03438C3.15654 2.01828 3.15051 2.01253 3.15051 2.01253C3.10088 1.96542 3.03869 1.93361 2.97146 1.92099C2.97146 1.92099 2.96323 1.91941 2.94378 1.91999C2.92191 1.92066 2.88655 1.92378 2.8294 1.93348C2.70609 1.95445 2.545 1.99421 2.27877 2.06076ZM3.07469 7.99121L4.91436 5.78735C4.91961 5.78108 4.92473 5.77472 4.92977 5.76826C4.94375 5.75027 4.95781 5.7323 4.9718 5.71431C5.14793 5.48877 5.32506 5.26199 5.4219 4.99554C5.50638 4.76306 5.54131 4.51546 5.52456 4.26867C5.50525 3.98582 5.39783 3.71889 5.29106 3.45339C5.28254 3.43222 5.27402 3.41106 5.26557 3.3899L4.75228 2.10675C4.66191 1.88075 4.57977 1.6754 4.49755 1.50826C4.40881 1.32779 4.29785 1.14406 4.12831 0.983049C3.8804 0.747508 3.56966 0.588625 3.2335 0.525512C3.00369 0.48237 2.78979 0.499997 2.5915 0.53369C2.40791 0.564899 2.1933 0.618556 1.95717 0.677601C1.94964 0.679496 1.94205 0.681392 1.93445 0.683294L0.537709 1.03252C0.221642 1.11153 0 1.39549 0 1.72124C0 4.1558 0.558937 6.3693 1.58303 8.24614C1.58708 8.25381 1.59126 8.26148 1.5956 8.26907C2.13402 9.2507 2.80001 10.1399 3.58003 10.9199C4.4627 11.8025 5.48508 12.5392 6.62312 13.1102C6.6315 13.1146 6.63988 13.1188 6.6484 13.1229C8.43821 14.0158 10.5128 14.5 12.7789 14.5C13.1047 14.5 13.3887 14.2782 13.4677 13.9622L13.8167 12.5654L13.8224 12.5427C13.8814 12.3065 13.9351 12.092 13.9663 11.9083C14 11.71 14.0176 11.4961 13.9745 11.2663C13.9114 10.9302 13.7525 10.6195 13.517 10.3715C13.3559 10.202 13.1722 10.091 12.9917 10.0023C12.8246 9.92009 12.6192 9.83795 12.3932 9.74758L11.2458 9.28861C11.2215 9.27888 11.1972 9.26908 11.1729 9.25929C10.871 9.13782 10.5679 9.01578 10.25 9.00598C9.97296 8.99753 9.69777 9.05397 9.4465 9.17097C9.1581 9.30515 8.92761 9.53666 8.69801 9.76731C8.68018 9.7852 8.66235 9.80309 8.64451 9.82091L6.82616 11.6106C5.99298 11.1433 5.242 10.5738 4.5841 9.9159C4.01075 9.34263 3.50463 8.69865 3.07469 7.99121ZM8.19429 12.2563C9.41183 12.7311 10.7646 13.0129 12.2272 13.0696L12.4392 12.2211C12.5057 11.9549 12.5455 11.7937 12.5665 11.6704C12.5762 11.6133 12.5793 11.5779 12.58 11.5561C12.5806 11.5366 12.579 11.5284 12.579 11.5284C12.5664 11.4612 12.5346 11.399 12.4875 11.3494C12.4875 11.3494 12.4821 11.3435 12.4656 11.3324C12.4475 11.3201 12.417 11.3019 12.365 11.2763C12.2527 11.2211 12.0989 11.1591 11.8441 11.0571L10.7185 10.6069C10.29 10.4355 10.2389 10.4262 10.2064 10.4252C10.151 10.4235 10.0959 10.4348 10.0457 10.4582C10.0161 10.4719 9.97281 10.5007 9.64652 10.827L9.64255 10.8309L8.19429 12.2563Z" fill="#C2C2C2" /></g>{"\n                            "}</svg><input id="fis-form-mobile" type="text" name="phone" minLength={10} maxLength={10} placeholder="Enter Indian Mobile Number" defaultValue="" {...({ "error-msg": "Please Enter Valid Mobile Number" } as any)} /></div><button type="submit" id="fis-form-submit" data-getsimilarurl="">Find Stores <span><i className={"fa-solid fa-chevron-right"} /></span></button></form></div><div className={"additional-find-in-store-content-container"}><div className={"\x63ontent-asset additional-find-in-store-content"}><img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="find-store-img" loading="lazy" className={"img-fluid find-store-banner-img d-md-none d-block"} /><img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="find-store-img" loading="lazy" className={"img-fluid find-store-banner-img d-md-block d-none"} /></div> </div></div><div className={"display-fis-succes-container d-none"}><div className={"store-result-page-conatiner-outer"}><input type="hidden" className={"isnearestEposStores"} defaultValue="null" /><input type="hidden" className={"nearestEposStores"} defaultValue="null" /><input type="hidden" className={"firstName"} defaultValue="null" /><input type="hidden" className={"nearestSFCCStoreCode"} defaultValue="null" /><input type="hidden" className={"hasNearestStore"} defaultValue="null" /><input type="hidden" className={"caseNumber"} defaultValue="null" /><div className={"store-notfound-page-conatiner-outer"}><div className={"\x63ontent-asset find-in-store-success-details-new"}><div className={"fis-succes-details-container"}><h3 className={"\x6dy-2 fis-icontext"}><img alt="Store Icon" title="" />Find In Store</h3><h2 className={"\x6db-3 fis-heading"}>We’re looking for your favourite jewellery – Our experts will reach back to you on the availability!</h2><p className={"\x6db-3 fis-subheading"}>Thank you for your interest! Our team will get back to you soon with the details.</p><button type="button" className={"\x6dt-lg-3 \x6dt-5 continue-shopping-cta fis-continuecta"}>Continue shopping
        <span><i className={"fa-solid fa-chevron-right"} />{"\n\t\t"}</span>{"\n\t"}</button></div></div> <div className={"\x6dt-0 \x6dt-md-4 \x6db-1 find-instore-image-content-outer"}><div className={"\x63ontent-asset additional-find-in-store-content"}><img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="find-store-img" loading="lazy" className={"img-fluid find-store-banner-img d-md-none d-block"} /><img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="find-store-img" loading="lazy" className={"img-fluid find-store-banner-img d-md-block d-none"} /></div> </div></div></div></div></div></div><MobileNav open={mobileMenuOpen} onClose={closeMobileMenu} /><div className={"main-menu navbar-toggleable-md menu-toggleable-left multilevel-dropdown d-none d-lg-block"} id="sg-navbar-collapse-desktop"><ImportedNav onCloseMenu={() => { }} /></div><div className={"header-section-m-spacing d-lg-none "} /><div role="main" id="maincontent" className={"\x6fverflow-hidden"}><div className={"storepage"} id="homepage"><h1 data-title="homepage" className={"d-none"}>Priince Jewellers - Online Gold and Diamond Jewellery Shopping Store India</h1><div className={"container-fluid \x70x-0"}><div className={"row \x6dx-0"}><div className={"\x63ol-12 \x70x-0"}><HeroSlider /><div className={"experience-component experience-commerce_layouts-mobileGrid1r1c"}><div className={"mobile-1r-1c"}><div className={"row \x63ontainer \x6d-auto \x70x-2"}><div className={" region  \x63ol-12"}><div className={"experience-component experience-commerce_assets-emptyContainer"}><div id="" className={"evgHomeRecommender"} /></div></div></div></div></div><CollectionsSection /><div className={"experience-component experience-einstein-einsteinCarouselStaticGlobalRecomender"}><div className={"\x63ontainer"}><div className={"dataContainer"} data-md="3" data-sm="1" data-lg="4" data-bssm=" col-sm-4" data-bsxs=" col-12" data-bsmd=" col-md-3" /><div className={"einstein-carousel-global-recommender-container multi-image-container d-none"} {...({ "no-of-slides": "4" } as any)}><h3 className={"heading einstein-header"}>Pick up where you left</h3><h3 className={"heading einstein-subheading"}>Our products tend to sell out quickly, so don't delay in completing your purchase.</h3><div id="carousel-458309303865c1f3ea8369a46d" className={"einstein-carousel"} data-number-of-slides="9" data-recommender="recently-viewed" data-render-einstein-recommendations="true" data-static-product-recommendations="" data-template="commerce_assets/product/productTileWrapper" data-swatches="true" data-displayratings="false" data-product-load-url="" data-primary-product-id="null" data-secondary-product-id="null" data-alternative-group-type="null" data-alternative-group-id="null" data-limit="10.0" data-category-id="null" data-wishlist-svg="" data-promotion-ribbon-two="" data-promotion-ribbon=""><div className={"carousel-inner einstein-pd-slick-carousel"} /><div className={"einstein-navigators desktop-indicators"}><button className={"previous-slide"}>{"\n            "}<img alt="image" className={"previous-arrow previous-brown"} />{"\n            "}<img alt="image" className={"previous-arrow previous-white"} /></button><button className={"next-slide"}>{"\n            "}<img alt="image" className={"ongoing-arrow next-brown"} />{"\n            "}<img alt="image" className={"ongoing-arrow next-white"} />{"\n        "}</button></div></div></div></div><input type="hidden" name="getWishlistURL" id="getWishlistURL" defaultValue="" /><input type="hidden" name="wishlistProductId" id="wishlistProductId" defaultValue="" data-pid="" /></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"}><div className={"\x63ontent-asset bgr-banner"}><div className={"bgr-banner-container"} /></div> </div></div><ShopByCategories /><TrendingNow /><div className={"experience-component experience-commerce_assets-heading"}><div className={"\x63ontainer   "}><div className={"heading-component-main-container pj-world-heading"}><h1>Priince Jewellers World</h1><h2>A companion for every occasion</h2></div></div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"}><div className={"\x63ontent-asset homepage-tanishq-pillars"}><div className={"\x63ontainer padding-mobile"}><div className={"hp-tq-pillars-outer"}><div className={"hp-tq-pillars-inner-two"}><div className={"position-relative"}><a href={menuUrl("Wedding")}>{"\n                    "}<picture>{"\n                        "}<source media="(min-width: 768px)" srcSet="" />{"\n                        "}<img src="/site-assets/Earrings/Ornate Gold Teardrop Earrings with Pearls.png" data-pj-fill="" alt="Wedding Jewellery" width={1254} height={1254} loading="lazy" className={"\x61spect-one img-fluid \x77-100 br-12"} title="" />{"\n                    "}</picture>{"\n                    "}<div className={"hp-tq-pillars-heading"}><h2 className={"hp-tq-pillars-heading-h2"}>Wedding</h2></div>{"\n                "}</a></div><div className={"position-relative"}><a href={menuUrl("Gold")}>{"\n                    "}<picture>{"\n                        "}<source media="(min-width: 768px)" srcSet="" />{"\n                        "}<img src="/site-assets/Pendants/Ornate Gold Pendant with Ruby Drop.png" data-pj-fill="" alt="Gold Jewellery" width={1254} height={1254} loading="lazy" className={"\x61spect-two img-fluid \x77-100 br-12"} title="" />{"\n                    "}</picture>{"\n                    "}<div className={"hp-tq-pillars-heading"}><h2 className={"hp-tq-pillars-heading-h2"}>Gold</h2></div>{"\n                "}</a></div></div><div className={"hp-tq-pillars-inner-three"}><div className={"position-relative"}><a href={menuUrl("Diamond")}>{"\n                    "}<picture>{"\n                        "}<source media="(min-width: 768px)" srcSet="" />{"\n                        "}<img src="/site-assets/Diamond Rings/Paired Gold Target-Style Diamond Rings.png" data-pj-fill="" alt="Diamond Jewellery" width={1254} height={1254} loading="lazy" className={"\x61spect-two img-fluid \x77-100 br-12"} title="" />{"\n                    "}</picture>{"\n                    "}<div className={"hp-tq-pillars-heading"}><h2 className={"hp-tq-pillars-heading-h2"}>Diamond</h2></div>{"\n                "}</a></div><div className={"position-relative"}><a href={menuUrl("Dailywear")}>{"\n                    "}<picture>{"\n                        "}<source media="(min-width: 768px)" srcSet="" />{"\n                        "}<img src="/site-assets/Mens Ring/Two-Tone Diamond Wave Rings.png" data-pj-fill="" alt="Dailywear Jewellery" width={1254} height={1254} loading="lazy" className={"\x61spect-one img-fluid \x77-100 br-12"} title="" />{"\n                    "}</picture>{"\n                    "}<div className={"hp-tq-pillars-heading"}><h2 className={"hp-tq-pillars-heading-h2"}>Dailywear</h2></div>{"\n                "}</a></div></div></div></div></div> </div></div><div className={"experience-component experience-commerce_assets-heading"}><div className={"\x63ontainer  d-lg-none d-md-none "}><div className={"heading-component-main-container"}><h1 /><h2 /><img loading="lazy" className={"d-lg-none d-md-none"} alt="" /></div></div></div><NewArrivals /><div className={"experience-component experience-commerce_assets-heading"}><div className={"\x63ontainer   "}><div className={"heading-component-main-container"}><h1>Styling 101 With Diamonds</h1><h2>Trendsetting diamond jewellery suited for every occasion</h2></div></div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container d-lg-block \x70x-2"}><DiamondStorySlider /></div></div><AssuranceSection /><div className={"experience-component experience-commerce_assets-threeImageLayout"}><div className={"three-image-layout-main-container"}><div className={"\x63ontainer"}><div className={"heading-section"}><h1>Curated For You</h1><h2>Shop By Gender</h2></div><div className={"image-layout-main-container default-layout   mobileSlider threeimageSliderCentered pj-trending-layout"}><a className={"hero-section"} href={menuUrl("Women Jewellery")}>{"\n                "}<img src="/site-assets/Earrings/Ornate Gold Floral Drop Earrings.png" data-pj-fill="" className={"layout-image"} loading="lazy" alt="image" style={{ height: "90%" }} />{"\n                "}<div className={"help-text-section belowimage false false false false false d-flex  "}><p className={"image-help-text-container"} style={{ color: "rgb(86, 84, 78)" }}>Women Jewellery</p></div>{"\n            "}</a><a className={"normal-section-two"} href={menuUrl("Men Jewellery")}>{"\n                "}<img src="/site-assets/Mens Ring/Men’s Gold Chevron Diamond Ring.png" data-pj-fill="" className={"layout-image"} loading="lazy" alt="image" style={{ height: "90%" }} />{"\n                "}<div className={"help-text-section belowimage false false false false false d-flex  "}><p className={"image-help-text-container"} style={{ color: "rgb(86, 84, 78)" }}>Men Jewellery</p></div>{"\n            "}</a><a className={"normal-section-one"} href={menuUrl("Gifting Jewellery")}>{"\n                "}<img src="/site-assets/Earrings/Ornate Gold Crescent Drop Earrings.png" data-pj-fill="" className={"layout-image"} loading="lazy" alt="image" style={{ height: "90%" }} />{"\n                "}<div className={"help-text-section belowimage false false false false false d-flex  "}><p className={"image-help-text-container"} style={{ color: "rgb(86, 84, 78)" }}>Gifts Jewellery</p></div>{"\n            "}</a></div></div></div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"}><div className={"\x63ontent-asset homepage-gift-of-choice-and-exchange-section"}><div className={"homepage-gift-of-choice-and-exchange-section"}><div className={"\x63ontainer gift-exchange-sec"}><div className={"\x63ol-md-12 \x63ol-lg-6 gift-section"}><img loading="lazy" alt="img" className={"gift-icon"} /><div className={"\x74ext-sec"}><h3>#GiftOfChoice</h3><p>Breathtaking gifts for your loved one’s
                          <br /><span className={"bold"}>STARTING AT ₹10,000</span></p>
                        </div>
                          <a className={"gift-cta"} href="/return-policy">Explore Now <i className={"fa fa-chevron-right"} /></a></div><div className={"\x63ol-md-12 \x63ol-lg-6 exchange-section"}><img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="Exchange your gold at Priince Jewellers" loading="lazy" className={"exchange-bg"} /><div className={"\x74ext-sec"}><img loading="lazy" alt="img" className={"exchange-icon"} /><h3 className={"d-none d-lg-block"}>Exchange your old gold at Priince Jewellers, and help reduce India's dependency on
                            imports.</h3><h3 className={"d-lg-none"}>Exchange your old gold at Priince Jewellers, and help reduce India's dependency on imports.
                            </h3><a className={"cta"} href="/return-policy">Explore Now <i className={"fa fa-chevron-right"} /></a></div></div></div></div></div> </div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container d-none d-lg-none \x70x-2"}><div className={"\x63ontent-asset tanishq-pcw-videos"}><div className={"position-relative"}><div data-ce="fw-player" className={"fw-video-height needsclick lov-shadow-1"} style={{ width: "100%", aspectRatio: "1.77778 / 1" }} autoPlay {...({ channel: "tanishq", video: "gYG6XY", max_videos: "1", player_minimize: "false", branding: "false", player_captions: "false", player_fullscreen: "false" } as any)}><div data-testid="storyblock" className={"storyblock-scope cy-storyblock-ac65e744-4caa-459b-8db0-5aa8fbb5751e fwn-1jfytyi ez9g74s0"} data-ce-shadow-root="lov-shadow-1" {...({ height: "100%", width: "100%" } as any)}><div className={"fwn-89l7z8 ez9g74s1"} data-ce-shadow-root="lov-shadow-1"><div className={"fwn-1eoa7ja"} data-ce-shadow-root="lov-shadow-1"><div data-testid="player-wrapper" className={"cy-player-wrapper cy-initiated-by-ac65e744-4caa-459b-8db0-5aa8fbb5751e cy-belongs-to-ac65e744-4caa-459b-8db0-5aa8fbb5751e cy-relative notranslate fwn-15zy520"} data-ce-shadow-root="lov-shadow-1"><div className={"cy-focustrap fwn-10klw3m"} data-ce-shadow-root="lov-shadow-1"><div data-testid="player-drag-wrapper" role="region" aria-label="Video Player" className={"cy-drag-wrapper fwn-8a8ujd"} style={{ "--dndwrpr-position": "relative" } as CSSProperties} data-ce-shadow-root="lov-shadow-1"><div className={"fwn-16sv9sz eozettb0"} data-ce-shadow-root="lov-shadow-1"><div data-index="0" data-video-id="gYG6XY" data-testid="player-slot-gYG6XY" tabIndex={-1} className={"cy-snapped-slot fwn-1pgpqsp e1ib9ab70"} data-ce-shadow-root="lov-shadow-1" /></div></div><div id="DndDescribedBy-1" style={{ display: "none" }} data-ce-shadow-root="lov-shadow-1" /><div id="DndLiveRegion-1" role="status" aria-live="assertive" aria-atomic="true" style={{ position: "fixed", top: "0px", left: "0px", width: "1px", height: "1px", margin: "-1px", border: "0px", padding: "0px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(100%)", whiteSpace: "nowrap" } as CSSProperties} data-ce-shadow-root="lov-shadow-1" /></div></div></div></div></div></div><div className={"fod-btn-div"}><a className={"fod-cta"}>
                              View Products
                            </a></div></div><div className={"\x6dt-4"}><a>{"\n        "}<img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" className={"img-fluid \x77-100 d-lg-block d-md-block d-none \x61spect-plp-banner"} />{"\n        "}<img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" className={"img-fluid d-lg-none d-md-none d-block \x61spect-plp-banner"} />{"\n    "}</a></div></div> </div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"} /></div><div className={"experience-component experience-commerce_assets-heading"}><div className={"\x63ontainer  d-lg-none d-md-none "}><div className={"heading-component-main-container"}><h1 /><h2 /><img loading="lazy" className={"d-lg-none d-md-none"} alt="" /></div></div></div><div className={"experience-component experience-commerce_assets-sixImageLayout"}><div className={"six-image-layout-main-container"}><div className={"\x63ontainer"}><div className={"outer-border"}><div className={"heading-section"}><h1>Priince Jewellers Experience</h1><h2>Find a Boutique or Book a Consultation</h2></div><div className={"image-text-outer-section discovery-slider"}><a className={"img-container-section"} href={menuUrl("Visit Our Store")}>{"\n                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" loading="lazy" className={"tileimg"} alt="image" />{"\n\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                              Visit Our Store
                              <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a><a className={"img-container-section"} href={menuUrl("Book an Appointment")}>{"\n                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"tileimg"} loading="lazy" alt="image" />{"\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                                Book an Appniointment
                                <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a><a className={"img-container-section talk-to-expert-section"}>{"\n                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" loading="lazy" className={"tileimg"} alt="image" />{"\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                                  Talk to an Expert
                                  <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a><a className={"img-container-section"} href={menuUrl("Digi Gold")}>{"\n                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"tileimg"} loading="lazy" alt="image" />{"\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                                    Digi Gold
                                    <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a><a className={"img-container-section"} href={menuUrl("Blogs")}>{"\n                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"tileimg"} loading="lazy" alt="image" />{"\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                                      Blogs
                                      <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a><a className={"img-container-section"} href={menuUrl("Jewellery Guide")}>{"\n                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"tileimg"} loading="lazy" alt="image" />{"\n                    "}<p className={"siximagelayoutimagetext belowimage d-lg-block "} style={{ color: "rgb(0, 0, 0)" }}>
                                        Jewellery Guide
                                        <img className={"iconimg "} loading="lazy" alt="image" /></p>{"\n                "}</a></div></div></div></div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"} /></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"}><div className={"\x63ontent-asset homepage-generic-css"} /> </div></div><div className={"experience-component experience-commerce_assets-contentAsset"}><div className={"contentasset-component-container  d-lg-block \x70x-2"} /></div></div></div><div className={"row \x6dx-0"}><div className={" \x63ol-12 \x70x-0"} /></div></div></div></div><input type="hidden" id="loginViaOrganicOrNeuLed" defaultValue="null" /><div className={"\x63ontent-asset footer-all-section"}><ImportedFooterUsefulLinks /></div> </div>
      <div className={"error-messaging"} />
      <div className={"modal-background"} />
      <aside className={"tq-plp-drawer"} id="tqPlpDrawer" aria-label="Curated Recommendations Drawer">
        <div className={"tq-plp-drawer-header"}>
          <div className={"tq-plp-drawer-header-top"}>
            <div className={"tq-plp-drawer-title-group"}>
              <span className={"tq-plp-drawer-eyebrow"}>EXCLUSIVE RECOMMENDATIONS</span>
              <h2 className={"tq-plp-drawer-heading"}>Handpicked designs based on the filters you selected</h2>
            </div>
            <button type="button" className={"tq-plp-drawer-close"} id="tqPlpDrawerClose" aria-label="Close recommendations drawer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className={"tq-plp-drawer-subheader"}>
            <div className={"tq-plp-active-pills"} id="tqPlpActivePills" />
            <div className={"tq-plp-nav-actions"}><button type="button" className={"tq-nav-btn"} id="tqSwiperPrev" aria-label="Previous item">{"\n                    "}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{"\n                        "}<polyline points="18 15 12 9 6 15" />{"\n                    "}</svg>{"\n                "}</button><button type="button" className={"tq-nav-btn"} id="tqSwiperNext" aria-label="Next item">{"\n                    "}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{"\n                        "}<polyline points="6 9 12 15 18 9" />{"\n                    "}</svg>{"\n                "}</button></div>
          </div>
        </div>
        <div className={"tq-plp-drawer-body"}>
          <div className={"swiper tq-rec-swiper"} id="tqRecSwiper">
            <div className={"swiper-wrapper"} id="tqPlpDrawerBody" />
          </div>
        </div>
      </aside>
      <div id="batBeacon202663453035" style={{ width: "0px", height: "0px", display: "none", visibility: "hidden" }}>
        <img id="batBeacon977543724117" width="0" height="0" alt="" style={{ width: "0px", height: "0px", display: "none", visibility: "hidden" }} />
      </div>
      <div id="criteo-tags-div" style={{ display: "none" }} />
      <img width="1" height="1" frameBorder="0" style={{ display: "none" }} {...({ scrolling: "no" } as any)} />
      <img width="1" height="1" frameBorder="0" style={{ display: "none" }} {...({ scrolling: "no" } as any)} />
      {false && (
        <div id="onetrust-consent-sdk" data-nosnippet="true">
          <div className={"onetrust-pc-dark-filter ot-hide ot-fade-in"} />
          <div id="onetrust-banner-sdk" className={"otFlat bottom ot-wo-title vertical-align-content"} tabIndex={0} aria-label="Privacy" aria-describedby="onetrust-policy-text" style={{ animationTimingFunction: "ease-out", animationFillMode: "forwards", animationDuration: "1000ms", animationName: "slide-down-custom", bottom: "0px", display: "none" } as CSSProperties}>
            <div role="dialog" aria-label="Privacy" aria-describedby="onetrust-policy-text">
              <div className={"ot-sdk-container"}>
                <div className={"ot-sdk-row"}>
                  <div id="onetrust-group-container" className={"ot-sdk-eight ot-sdk-columns"}>
                    <div className={"banner_logo"} />
                    <div id="onetrust-policy">
                      <div id="onetrust-policy-text">Cookies and similar technologies allow us to enhance site navigation, provide personalized content, analyse site usage, and assist in our marketing efforts. Your privacy is important to us, and you can manage your preferences or withdraw consent anytime by clicking “Adjust your Preferences” or visiting our<a aria-label="More information about your privacy, opens in a new tab" className={"ot-cookie-policy-link"} href="/privacy-policy" rel="noopener noreferrer" >Cookie Policy.</a></div>
                    </div>
                  </div>
                  <div id="onetrust-button-group-parent" className={"ot-sdk-three ot-sdk-columns has-reject-all-button"}>
                    <div id="onetrust-button-group"><button type="button" id="onetrust-pc-btn-handler" aria-label="Adjust My Preferences, Opens the preference center dialog" aria-haspopup="dialog">Adjust My Preferences</button> <button type="button" id="onetrust-reject-all-handler">Reject All</button> <button type="button" id="onetrust-accept-btn-handler">Accept All</button></div>
                  </div>
                </div>
              </div>
              <div id="onetrust-close-btn-container">
                <button type="button" className={"onetrust-close-btn-handler onetrust-close-btn-ui banner-close-button ot-close-icon"} style={{ backgroundImage: "url(\"/site-assets/87e0caaedf7f9810-69fb4473908951161d2b26f8a2bf4647.png\")" }} aria-label="Close" />
              </div>
            </div>
          </div>
          <div id="onetrust-pc-sdk" className={"otPcPanel ot-hide ot-fade-in ot-tgl-with-label"} lang="en">
            <div role="dialog" aria-modal="true" style={{ height: "100%" }} aria-label="Privacy Preference Center">
              <div className={"ot-pc-header"}>
                <div className={"ot-pc-logo"}>
                  <img alt="Company Logo" />
                </div>
                <button id="close-pc-btn-handler" className={"ot-close-icon"} aria-label="Close preference center" style={{ backgroundImage: "url(\"/site-assets/87e0caaedf7f9810-69fb4473908951161d2b26f8a2bf4647.png\")" }} />
              </div>
              <div id="ot-pc-content" className={"ot-pc-scrollbar"}>
                <div className={"ot-optout-signal ot-hide"}>
                  <div className={"ot-optout-icon"} aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path className={"ot-floating-button__svg-fill"} d="M14.588 0l.445.328c1.807 1.303 3.961 2.533 6.461 3.688 2.015.93 4.576 1.746 7.682 2.446 0 14.178-4.73 24.133-14.19 29.864l-.398.236C4.863 30.87 0 20.837 0 6.462c3.107-.7 5.668-1.516 7.682-2.446 2.709-1.251 5.01-2.59 6.906-4.016zm5.87 13.88a.75.75 0 00-.974.159l-5.475 6.625-3.005-2.997-.077-.067a.75.75 0 00-.983 1.13l4.172 4.16 6.525-7.895.06-.083a.75.75 0 00-.16-.973z" fill="#FFF" fillRule="evenodd" />
                    </svg>
                  </div>
                  <span id="ot-pc-gpc-txt" />
                </div>
                <h2 id="ot-pc-title">Privacy Preference Center</h2>
                <div id="ot-pc-desc">When you visit any website, it may store or retrieve information on your browser, mostly in the form of cookies. This information might be about you, your preferences, or your device, and is mostly used to make the site work as you expect. The information does not usually identify you directly, but it can give you a more personalized web experience. Because we respect your right to privacy, you can choose not to allow some types of cookies. Click on the different category headings to learn more and change our default settings. Blocking some types of cookies may impact your experience of the site and the services we are able to offer.
                  <br /><a aria-label="More information about your privacy, opens in a new tab" className={"privacy-notice-link"} href="/privacy-policy" rel="noopener noreferrer" >More information</a></div>
                <button id="accept-recommended-btn-handler" {...({ "ot-button-order": "0" } as any)}>Allow All</button>
                <ImportedSection2 />
              </div>
              <ImportedSection3 />
              <div className={"ot-pc-footer ot-pc-scrollbar"}>
                <div className={"ot-btn-container"}><button className={"ot-pc-refuse-all-handler"} {...({ "ot-button-order": "1" } as any)}>Reject All</button> <button className={"save-preference-btn-handler onetrust-close-btn-handler"} {...({ "ot-button-order": "2" } as any)}>Confirm My Choices</button></div>
                <div className={"ot-pc-footer-logo"}>
                  <a aria-label="Powered by OneTrust Opens in a new Tab" href={menuUrl("Powered by Onetrust")} rel="noopener noreferrer" >
                    <img alt="Powered by Onetrust" title="Powered by OneTrust Opens in a new Tab" />
                  </a>
                </div>
              </div>
              <span className={"ot-scrn-rdr"} aria-atomic="true" aria-live="polite" />
            </div>
          </div>
        </div>
      )}

      <WhatsAppWidget />
      <img width="1" height="1" frameBorder="0" style={{ display: "none" }} {...({ scrolling: "no" } as any)} />
      <img width="1" height="1" frameBorder="0" style={{ display: "none" }} {...({ scrolling: "no" } as any)} />
      <img width="1" height="1" frameBorder="0" style={{ display: "none" }} {...({ scrolling: "no" } as any)} />
      <div id="chat-widget-container" style={{ opacity: "0", visibility: "hidden", zIndex: "-1", position: "fixed", bottom: "10px", width: "84px", height: "84px", maxWidth: "100%", maxHeight: "calc(100% - 10px)", minHeight: "0px", minWidth: "0px", backgroundColor: "transparent", border: "0px", overflow: "hidden", right: "0px", transition: "none" }}>
        <div aria-live="polite" id="lc-aria-announcer-polite" tabIndex={-1} style={{ height: "1px", width: "1px", margin: "-1px", overflow: "hidden", whiteSpace: "nowrap", border: "0px", padding: "0px", position: "absolute" }} />
        <div aria-live="assertive" id="lc-aria-announcer-assertive" tabIndex={-1} style={{ height: "1px", width: "1px", margin: "-1px", overflow: "hidden", whiteSpace: "nowrap", border: "0px", padding: "0px", position: "absolute" }} />
      </div>
      <span role="alert" aria-live="assertive" className={"fw-screenreader-alert"}>Unmute video</span>

    </>
  );
}

function ImportedSection() {
  return (
    <section id="search" className={"t-search-header"}>
      <div className={"site-search"}><form role="search" method="get" name="simpleSearch" className={"Search-Form"}><div className={"input-groups"}><button type="button" className={"exit-button-con d-none"}>{"\n                    "}<svg width="18" height="12">{"\n                        "}<g><path d="M17 7.22461C17.4142 7.22461 17.75 6.88882 17.75 6.47461C17.75 6.0604 17.4142 5.72461 17 5.72461V7.22461ZM0.469669 5.94428C0.176777 6.23717 0.176777 6.71205 0.469669 7.00494L5.24264 11.7779C5.53553 12.0708 6.01041 12.0708 6.3033 11.7779C6.59619 11.485 6.59619 11.0101 6.3033 10.7172L2.06066 6.47461L6.3033 2.23197C6.59619 1.93908 6.59619 1.4642 6.3033 1.17131C6.01041 0.878415 5.53553 0.878415 5.24264 1.17131L0.469669 5.94428ZM17 5.72461L1 5.72461V7.22461L17 7.22461V5.72461Z" fill="#631517" /></g>{"\n                    "}</svg>{"\n                "}</button><button type="submit" name="search-button" className={"search-button-color d-md-none \x70l-lg-1"} aria-label="Submit search keywords">{"\n                    "}<svg width="20" height="20">{"\n                        "}<g><path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n                    "}</svg>{"\n                "}</button><button type="submit" name="search-button" className={"search-button-color hidden-sm-down d-md-block"} aria-label="Submit search keywords">{"\n                    "}<svg width="20" height="20">{"\n                        "}<g><path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n                    "}</svg>{"\n                "}</button><div className={"search-open-mobile"}><div className={"search-pop \x77-100 d-flex \x61lign-items-center"}><div className={"search-input-animation"}><div className={"fixed-text"}>
        Search for
      </div><div className={"search-label"}><div className={"search-label-animation pre-init"}><p className={"search-by"}><span>gold necklace</span></p><p className={"search-by"}><span>engagement rings</span></p><p className={"search-by"}><span>diamond jewellery</span></p></div></div></div></div></div><input className={"form-control search-field"} type="text" name="q" defaultValue="" role="combobox" id="search-field" aria-describedby="search-assistive-text" aria-haspopup="listbox" aria-owns="search-results" aria-expanded="false" aria-autocomplete="list" aria-activedescendant="" aria-controls="search-results" maxLength={70} aria-label="Enter Keyword or Item No." autoComplete="off" /><div className={"image-search d-none"}><label>{"\n                        "}<div className={"custom-img"}><img height="35px" className={"default-img icons-search"} style={{ opacity: "1", aspectRatio: "150 / 150" }} /></div>{"\n                    "}</label></div><div className={"voice-search d-none"}><div className={"custom-img"}><img height="25px" alt="image" className={"default-img icons-search"} style={{ aspectRatio: "150 / 150" }} /></div></div><div className={"suggestions-wrapper position-relative"} data-url="" /><input type="hidden" defaultValue="en_IN" name="lang" /></div></form><button className={"image-search-popup-button"} type="button" data-btntext="Search With A Pic And Find The Same Or Similar Jewelleries" data-breadcrumbtext="Best Matches">{"\n   "}<svg className={"\x6dr-1"} width="20" height="20">{"\n        "}<g><path d="M18.3334 9.58317V12.1665C18.3334 14.0333 18.3334 14.9668 17.9701 15.6798C17.6505 16.307 17.1406 16.8169 16.5134 17.1365C15.8003 17.4998 14.8669 17.4998 13.0001 17.4998H7.00008C5.13324 17.4998 4.19982 17.4998 3.48678 17.1365C2.85957 16.8169 2.34964 16.307 2.03006 15.6798C1.66675 14.9668 1.66675 14.0333 1.66675 12.1665V7.83317C1.66675 5.96633 1.66675 5.03291 2.03006 4.31987C2.34964 3.69266 2.85957 3.18273 3.48678 2.86315C4.19982 2.49984 5.13324 2.49984 7.00008 2.49984H10.4167M15.8334 6.6665V1.6665M13.3334 4.1665H18.3334M13.3334 9.99984C13.3334 11.8408 11.841 13.3332 10.0001 13.3332C8.15913 13.3332 6.66675 11.8408 6.66675 9.99984C6.66675 8.15889 8.15913 6.6665 10.0001 6.6665C11.841 6.6665 13.3334 8.15889 13.3334 9.99984Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n    "}</svg>{"\n    "}<span className={"position-absolute tooltip-image-search-text \x7a-index-1 d-none"}>Click here to search your favorite jewellery using camera or image.</span>{"\n"}</button><button className={"voice-search-button"} {...({ type: "voiceSubmit" } as any)}>{"\n        "}<svg width="20" height="20" className={"default-voice-icon"}>{"\n            "}<g><path d="M16.6666 10V10.8333C16.6666 14.5152 13.6818 17.5 9.99992 17.5C6.31802 17.5 3.33325 14.5152 3.33325 10.8333V10M9.99992 14.1667C8.15897 14.1667 6.66659 12.6743 6.66659 10.8333V5.83333C6.66659 3.99238 8.15897 2.5 9.99992 2.5C11.8409 2.5 13.3333 3.99238 13.3333 5.83333V10.8333C13.3333 12.6743 11.8409 14.1667 9.99992 14.1667Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n        "}</svg>{"\n        "}<svg className={"onlisteing-voice-icon d-none"} width="72" height="25">{"\n            "}<g><rect y="0.5" width="72" height="24" rx="12" fill="#F5F5F4" /><path d="M18.6666 8.33333C18.6666 6.49238 20.159 5 21.9999 5C23.8409 5 25.3333 6.49238 25.3333 8.33333V13.3333C25.3333 15.1743 23.8409 16.6667 21.9999 16.6667C20.159 16.6667 18.6666 15.1743 18.6666 13.3333V8.33333Z" fill="#832729" /><path d="M28.6666 12.5V13.3333C28.6666 17.0152 25.6818 20 21.9999 20C18.318 20 15.3333 17.0152 15.3333 13.3333V12.5M21.9999 16.6667C20.159 16.6667 18.6666 15.1743 18.6666 13.3333V8.33333C18.6666 6.49238 20.159 5 21.9999 5C23.8409 5 25.3333 6.49238 25.3333 8.33333V13.3333C25.3333 15.1743 23.8409 16.6667 21.9999 16.6667Z" stroke="#832729" strokeLinecap="round" strokeLinejoin="round" /><rect x="38" y="7.5" width="2" height="10" rx="1" fill="#832729" /><rect x="42" y="4.5" width="2" height="16" rx="1" fill="#832729" /><rect x="46" y="7.5" width="2" height="10" rx="1" fill="#832729" /><rect x="50" y="5.5" width="2" height="14" rx="1" fill="#832729" /><rect x="54" y="6.5" width="2" height="12" rx="1" fill="#56544E" /><rect x="58" y="9.5" width="2" height="6" rx="1" fill="#56544E" /></g>{"\n        "}</svg>{"\n\n    "}</button></div>
    </section>
  );
}

function ImportedNav({ onCloseMenu }: { onCloseMenu: () => void }) {
  return (
    <nav className={"navbar navbar-expand-lg \x62g-inverse \x63ol-12 nav-bar-mobile navbar-megamenu"}>
      <div className={"close-menu clearfix d-lg-none"}><div className={"login-mobile-link login-modal-open"} style={{ position: "absolute" }}><svg width="18" height="20">{"\n            "}<g><path d="M8.99985 13C5.82977 13 3.01065 14.5306 1.21585 16.906C0.829555 17.4172 0.63641 17.6728 0.642728 18.0183C0.647609 18.2852 0.815212 18.6219 1.02522 18.7867C1.29704 19 1.67372 19 2.42708 19H15.5726C16.326 19 16.7027 19 16.9745 18.7867C17.1845 18.6219 17.3521 18.2852 17.357 18.0183C17.3633 17.6728 17.1701 17.4172 16.7839 16.906C14.9891 14.5306 12.1699 13 8.99985 13Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /><path d="M8.99985 10C11.4851 10 13.4999 7.98528 13.4999 5.5C13.4999 3.01472 11.4851 1 8.99985 1C6.51457 1 4.49985 3.01472 4.49985 5.5C4.49985 7.98528 6.51457 10 8.99985 10Z" stroke="#631517" strokeLinecap="round" strokeLinejoin="round" /></g>{"\n        "}</svg></div><div className={"close-button-container pull-right \x6austify-content-end"}><button className={"\x66loat-right close-menu-button"} type="button" aria-label="Close Menu" onClick={onCloseMenu}>{"\n            "}<i className={"fa fa-close"} />{"\n        "}</button></div><input type="hidden" name="customerAuthenticated" id="customer-authenticated" defaultValue="false" /><input type="hidden" name="customerName" id="customer-name" defaultValue="null null" /><input type="hidden" name="showEncirclePoints" id="showEncirclePoints" defaultValue="" /><input type="hidden" name="encirclePoints" id="encirclePoints" defaultValue="0" /><input type="hidden" name="showNeuCoins" id="showNeuCoins" defaultValue="null" /><input type="hidden" name="neuCoins" id="neuCoins" defaultValue="null" /><div className={"html-slot-container \x63ol-sm-6 \x63ol-8"}><div className={"\x70-0 \x70t-3 promotion-content login-mobile-link login-modal-open"} data-toggle="modal" data-target="#loginModal"><img alt="background Icon" className={"subtract-background"} /><div className={"row position-relative"}><div className={"\x63ol-5 \x6ceft-sec \x70l-4 \x70r-0"}><img alt="background Icon" className={"promotion-slot"} /></div><div className={"\x63ol-7 \x70l-4 \x72ight-sec"}><div className={"html-slot-container \x70t-2"}><div className={""}><p className={"\x74ext-header-menu-1 \x6d-0"}>Flat Rs. 500 off</p><p className={"\x74ext-header-menu-2"}>on your first order</p></div><div className={"\x74ext-header-menu \x70b-2 \x70t-0"} data-toggle="modal" data-target="#loginModal"><a className={"login-mobile \x70r-2"} href="#">
        LOGIN </a><a className={"signup-mobile \x70l-2"} href="#">SIGN UP</a></div></div></div></div></div></div></div>
      <div className={"\x77-100 d-lg-none"}>
        <ul id="accordion" className={"\x6d-menu-header"}>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse1" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-jewellery" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> All Jewellery
            </a>
          </li>
          <ul id="collapse1" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> All Jewellery</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-jewellery-category" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-jewellery" href={menuUrl("All Jewellery")} rel="noopener" target="">
                    All Jewellery
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-earrings" href={menuUrl("Earrings")} rel="noopener" target="">
                    Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-pendants" href={menuUrl("Pendants")} rel="noopener" target="">
                    Pendants
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-finger-rings" href={menuUrl("Finger Rings")} rel="noopener" target="">
                    Finger Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mangalsutra" href={menuUrl("Mangalsutra")} rel="noopener" target="">
                    Mangalsutra
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-chains" href={menuUrl("Chains")} rel="noopener" target="">
                    Chains
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-nosepins" href={menuUrl("Nose Pin")} rel="noopener" target="">
                    Nose Pin
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-necklaces" href={menuUrl("Necklaces")} rel="noopener" target="">
                    Necklaces
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-necklace-set" href={menuUrl("Necklace Set")} rel="noopener" target="">
                    Necklace Set
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-bangles" href={menuUrl("Bangles")} rel="noopener" target="">
                    Bangles
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-bracelets" href={menuUrl("Bracelets")} rel="noopener" target="">
                    Bracelets
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-pendant-earrings-set" href={menuUrl("Pendants & Earring Set")} rel="noopener" target="">
                    Pendants &amp; Earring Set
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>Jewellery for Every Moment—See It All Here!</h3>
                      <p>14,000+ designs to choose from</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("All Jewellery")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-jewellery-price-band" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k" href={"/products"} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k" href={"/products"} rel="noopener" target="">
                    25K-50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l" href={"/products"} rel="noopener" target="">
                    50K-1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1l-above" href={"/products"} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-jewellery-occasion" rel="noopener" target="">
                Occasion
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-jewellery-office-wear" href={"/products"} rel="noopener" target="">
                    Office Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-jewellery-modern-wear" href={"/products"} rel="noopener" target="">
                    Modern Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-jewellery-casual-wear" href={"/products"} rel="noopener" target="">
                    Casual Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-jewellery-traditional-wear" href={"/products"} rel="noopener" target="">
                    Traditional Wear
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-jewellery-gender" rel="noopener" target="">
                Gender
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-womens-jewellery" href={menuUrl("Women")} rel="noopener" target="">
                    Women
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-jewellery" href={menuUrl("Men")} rel="noopener" target="">
                    Men
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-kids-jewellery" href={menuUrl("Kids & Teens")} rel="noopener" target="">
                    Kids &amp; Teens
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                  <h3>Discover Timeless Crafted Gold Jewellery.</h3>
                  <a className={"custom-btn"} href={menuUrl("All Jewellery")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Explore
                    Now
                    <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse2" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-gold" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Gold
            </a>
          </li>
          <ul id="collapse2" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Gold</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gold-category" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-gold" href={menuUrl("All Gold")} rel="noopener" target="">
                    All Gold
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-bangles" href={menuUrl("Gold Bangles")} rel="noopener" target="">
                    Gold Bangles
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-bracelets" href={menuUrl("Gold Bracelets")} rel="noopener" target="">
                    Gold Bracelets
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-earrings" href={menuUrl("Gold Earrings")} rel="noopener" target="">
                    Gold Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-chains" href={menuUrl("Gold Chains")} rel="noopener" target="">
                    Gold Chains
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-pendants" href={menuUrl("Gold Pendants")} rel="noopener" target="">
                    Gold Pendants
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-finger-rings" href={menuUrl("Gold Rings")} rel="noopener" target="">
                    Gold Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-engagement-rings" href={menuUrl("Gold Engagement Rings")} rel="noopener" target="">
                    Gold Engagement Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-necklaces" href={menuUrl("Gold Necklaces")} rel="noopener" target="">
                    Gold Necklaces
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-nosepins" href={menuUrl("Gold Nose Pins")} rel="noopener" target="">
                    Gold Nose Pins
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-kada" href={menuUrl("Gold Kadas")} rel="noopener" target="">
                    Gold Kadas
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-mangalsutra" href={menuUrl("Gold Mangalsutras")} rel="noopener" target="">
                    Gold Mangalsutras
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>From Classic to Contemporary.</h3>
                      <p>Explore 6000+ Stunning Designs.</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gold-price" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-gold" href={"/products"} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k-gold" href={"/products"} rel="noopener" target="">
                    25K - 50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l-gold" href={"/products"} rel="noopener" target="">
                    50K - 1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1L-above-gold" href={"/products"} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gold-occasion" rel="noopener" target="">
                Occasion
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-office-wear" href={"/products"} rel="noopener" target="">
                    Office Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-modern-wear" href={"/products"} rel="noopener" target="">
                    Modern Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-casual-wear" href={"/products"} rel="noopener" target="">
                    Casual Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-traditional-wear" href={"/products"} rel="noopener" target="">
                    Traditional Wear
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gold-coins" rel="noopener" target="">
                Gold Coin
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-1" href={menuUrl("1 Gram")} rel="noopener" target="">
                    1 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-2" href={menuUrl("2 Gram")} rel="noopener" target="">
                    2 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-4" href={menuUrl("4 Gram")} rel="noopener" target="">
                    4 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-5" href={menuUrl("5 Gram")} rel="noopener" target="">
                    5 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-8" href={menuUrl("8 Gram")} rel="noopener" target="">
                    8 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-10" href={menuUrl("10 Gram")} rel="noopener" target="">
                    10 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-25" href={menuUrl("25 Gram")} rel="noopener" target="">
                    25 Gram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-gram-50" href={menuUrl("50 Gram")} rel="noopener" target="">
                    50 Gram
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gold-mens" rel="noopener" target="">
                Men
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-bracelets" href={menuUrl("Men's Bracelets")} rel="noopener" target="">
                    Men's Bracelets
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-chains" href={menuUrl("Men's Chains")} rel="noopener" target="">
                    Men's Chains
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-engagement-ring" href={menuUrl("Men's Engagement Rings")} rel="noopener" target="">
                    Men's Engagement Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-kadas" href={menuUrl("Men's Kadas")} rel="noopener" target="">
                    Men's Kadas
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-pendants" href={menuUrl("Men's Pendants")} rel="noopener" target="">
                    Men's Pendants
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-mens-rings" href={menuUrl("Men's Rings")} rel="noopener" target="">
                    Men's Rings
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-metal" rel="noopener" target="">
                Metal
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rose-gold-jewellery" href={menuUrl("Rose")} rel="noopener" target="">
                    Rose
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-white-gold-jewellery" href={menuUrl("White")} rel="noopener" target="">
                    White
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-yellow-gold-jewellery" href={menuUrl("Yellow")} rel="noopener" target="">
                    Yellow
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                  <h3>Jewellery for every story your wedding holds</h3>
                  <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Explore
                    Now
                    <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse3" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-diamond" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Diamond
            </a>
          </li>
          <ul id="collapse3" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Diamond</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-diamond-category" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-diamond" href={menuUrl("All Diamond")} rel="noopener" target="">
                    All Diamond
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-bangles" href={menuUrl("Diamond Bangles")} rel="noopener" target="">
                    Diamond Bangles
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-bracelets" href={menuUrl("Diamond Bracelets")} rel="noopener" target="">
                    Diamond Bracelets
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-earrings" href={menuUrl("Diamond Earrings")} rel="noopener" target="">
                    Diamond Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-finger-rings" href={menuUrl("Diamond Rings")} rel="noopener" target="">
                    Diamond Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-mangalsutra" href={menuUrl("Diamond Mangalsutra")} rel="noopener" target="">
                    Diamond Mangalsutra
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-necklace-set" href={menuUrl("Diamond Necklace Set")} rel="noopener" target="">
                    Diamond Necklace Set
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-necklaces" href={menuUrl("Diamond Necklaces")} rel="noopener" target="">
                    Diamond Necklaces
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-nosepins" href={menuUrl("Diamond Nose Pins")} rel="noopener" target="">
                    Diamond Nose Pins
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-pendants" href={menuUrl("Diamond Pendants")} rel="noopener" target="">
                    Diamond Pendants
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>Diamonds for Every Sparkle</h3>
                      <p>Discover 6500+ Exquisite Designs.</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("All Diamond")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-diamond-price" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-diamond" href={"/products"} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k-diamond" href={"/products"} rel="noopener" target="">
                    25K - 50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l-diamond" href={"/products"} rel="noopener" target="">
                    50K - 1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1L-above-diamond" href={"/products"} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-diamond-occasion" rel="noopener" target="">
                Occasion
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-office-wear" href={"/products"} rel="noopener" target="">
                    Office Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-modern-wear" href={"/products"} rel="noopener" target="">
                    Modern Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-casual-wear" href={"/products"} rel="noopener" target="">
                    Casual Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-traditional-wear" href={"/products"} rel="noopener" target="">
                    Traditional Wear
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-diamond-gender" rel="noopener" target="">
                Gender
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-women" href={"/products"} rel="noopener" target="">
                    Women
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-men" href={"/products"} rel="noopener" target="">
                    Men
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-kids" href={"/products"} rel="noopener" target="">
                    Kids &amp; Teens
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                  <h3>Natural Diamonds</h3>
                  <a className={"custom-btn"} href={menuUrl("All Diamond")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>
                    Explore Now
                    <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse4" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-all-earrings" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Earrings
            </a>
          </li>
          <ul id="collapse4" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Earrings</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-earrings-style" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-style-earring" href={menuUrl("All Earrings")} rel="noopener" target="">
                    All Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-drop-earrings" href={menuUrl("Drop & Danglers")} rel="noopener" target="">
                    Drop &amp; Danglers
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-hoop-earrings" href={menuUrl("Hoop & Huggies")} rel="noopener" target="">
                    Hoop &amp; Huggies
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-jhumka-earrings" href={menuUrl("Jhumkas")} rel="noopener" target="">
                    Jhumkas
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-stud-earrings" href={menuUrl("Studs & Tops")} rel="noopener" target="">
                    Studs &amp; Tops
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                      <p>Explore 3500+ Stunning Styles.</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-earrings-price" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-earrings" href={menuUrl("<25K")} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k-earrings" href={menuUrl("25K-50K")} rel="noopener" target="">
                    25K-50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l-earrings" href={menuUrl("50K-1L")} rel="noopener" target="">
                    50K-1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1l-above-earrings" href={menuUrl("1L & Above")} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-earrings-occasion" rel="noopener" target="">
                Occasion
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-work-earrings" href={menuUrl("Office Wear")} rel="noopener" target="">
                    Office Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-modren-earrings" href={menuUrl("Modern Wear")} rel="noopener" target="">
                    Modern Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-casual-earrings" href={menuUrl("Casual Wear")} rel="noopener" target="">
                    Casual Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-traditional-earrings" href={menuUrl("Traditional Wear")} rel="noopener" target="">
                    Traditional Wear
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-earrings-gender" rel="noopener" target="">
                Gender
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-women-earrings" href={menuUrl("Women's Earrings")} rel="noopener" target="">
                    Women's Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-kids-earrings" href={menuUrl("Kids & Teens")} rel="noopener" target="">
                    Kids &amp; Teens
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-earrings-metal" rel="noopener" target="">
                Metal &amp; Stones
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-diamond-metal" href={menuUrl("Diamond")} rel="noopener" target="">
                    Diamond
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-metal" href={menuUrl("Gold")} rel="noopener" target="">
                    Gold
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-platinum-metal" href={menuUrl("Platinum Metal")} rel="noopener" target="">
                    Platinum Metal
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rose-metal" href={menuUrl("Rose Gold")} rel="noopener" target="">
                    Rose Gold
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                  <h3>Singular brilliance, infinite charm</h3>
                  <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Shop
                    now
                    <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse5" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-dailywear" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Daily Wear
            </a>
          </li>
          <ul id="collapse5" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Daily Wear</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-category-dailywear" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-dailywear" href={menuUrl("Dailywear Jewellery")} rel="noopener" target="">
                    Dailywear Jewellery
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-chains" href={menuUrl("Dailywear Chains")} rel="noopener" target="">
                    Dailywear Chains
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-earrings" href={menuUrl("Dailywear Earrings")} rel="noopener" target="">
                    Dailywear Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-finger-rings" href={menuUrl("Dailywear Rings")} rel="noopener" target="">
                    Dailywear Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-mangalsutra" href={menuUrl("Dailywear Mangalsutra")} rel="noopener" target="">
                    Dailywear Mangalsutra
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-pendants" href={menuUrl("Dailywear Pendants")} rel="noopener" target="">
                    Dailywear Pendants
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>From Everyday Glow to Extraordinary Sparkle.</h3>
                      <p>3000+ Designs Await.</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-price-dailywear" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-dailywear" href={"/products"} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k-dailywear" href={"/products"} rel="noopener" target="">
                    25K - 50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l-dailywear" href={"/products"} rel="noopener" target="">
                    50K - 1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1l-above-dailywear" href={"/products"} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-dailywear-style" rel="noopener" target="">
                Style
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-office-wear" href={"/products"} rel="noopener" target="">
                    Office Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-modern-wear" href={"/products"} rel="noopener" target="">
                    Modern Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-casual-wear" href={"/products"} rel="noopener" target="">
                    Casual Wear
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-traditional-wear" href={"/products"} rel="noopener" target="">
                    Traditional Wear
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-dailywear-gender" rel="noopener" target="">
                Gender
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-women" href={"/products"} rel="noopener" target="">
                    Women
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-men" href={menuUrl("Men")} rel="noopener" target="">
                    Men
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-dailywear-kids" href={menuUrl("Kids & Teens")} rel="noopener" target="">
                    Kids &amp; Teens
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                  <h3>Effortless style to make everyday sparkle.</h3>
                  <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Shop
                    now
                    <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse6" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="clp-gemstone" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Gemstone
            </a>
          </li>
          <ul id="collapse6" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Gemstone</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gemstone-category" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gemstone-metal" href={menuUrl("Gemstone")} rel="noopener" target="">
                    Gemstone
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gemstone-earrings" href={menuUrl("Gemstone Earrings")} rel="noopener" target="">
                    Gemstone Earrings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gemstone-pendants" href={menuUrl("Gemstone Pendants")} rel="noopener" target="">
                    Gemstone Pendants
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gemstone-rings" href={menuUrl("Gemstone Rings")} rel="noopener" target="">
                    Gemstone Rings
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-emerald-stone" href={menuUrl("Emerald Stone")} rel="noopener" target="">
                    Emerald Stone
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-ruby" href={menuUrl("Ruby")} rel="noopener" target="">
                    Ruby
                  </a>
                </li>
              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                  <h3>Natural gemstones, vibrant colours</h3>
                  <a className={"custom-btn"} href={menuUrl("Gemstone")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Explore
                    now
                    <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                </div>
              </div>
            </div>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse7" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="clp-rivaah" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Wedding
            </a>
          </li>
          <ul id="collapse7" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Wedding</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-rivaah-category" rel="noopener" target="">
                Category
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-all-rivaah" href={menuUrl("All Rivaah")} rel="noopener" target="">
                    All Rivaah
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-choker" href={"/products"} rel="noopener" target="">
                    Wedding Choker
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-haram" href={"/products"} rel="noopener" target="">
                    Wedding Haram
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-bangles" href={"/products"} rel="noopener" target="">
                    Wedding Bangles
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-diamond" href={"/products"} rel="noopener" target="">
                    Wedding Diamond
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-mangalsutra" href={"/products"} rel="noopener" target="">
                    Wedding Mangalsutra
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-accessories" href={"/products"} rel="noopener" target="">
                    Accessories
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-rivaah-community" rel="noopener" target="">
                Community
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-bengali-bride" href={menuUrl("Bengali Bride")} rel="noopener" target="">
                    Bengali Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-bihari-bride" href={menuUrl("Bihari Bride")} rel="noopener" target="">
                    Bihari Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-gujarati-bride" href={menuUrl("Gujarati Bride")} rel="noopener" target="">
                    Gujarati Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-kannada-bride" href={menuUrl("Kannada Bride")} rel="noopener" target="">
                    Kannada Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-marathi-bride" href={menuUrl("Marathi Bride")} rel="noopener" target="">
                    Marathi Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-marwari-bride" href={menuUrl("Marwari Bride")} rel="noopener" target="">
                    Marwari Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-metro-bride" href={menuUrl("Metro Bride")} rel="noopener" target="">
                    Metro Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-tamil-bride" href={menuUrl("Tamil Bride")} rel="noopener" target="">
                    Tamil Bride
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-telugu-bride" href={menuUrl("Telugu Bride")} rel="noopener" target="">
                    Telugu Bride
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-rivaah-metal" rel="noopener" target="">
                Metal
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-plain-gold" href={"/products"} rel="noopener" target="">
                    Plain Gold
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-pjws" href={"/products"} rel="noopener" target="">
                    Plain Jewellery With Stones
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-glass-kundan" href={menuUrl("Glass Kundan")} rel="noopener" target="">
                    Glass Kundan
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-jwg" href={"/products"} rel="noopener" target="">
                    Jewellery With Gemstones
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-rivaah-polki" href={menuUrl("Polki")} rel="noopener" target="">
                    Polki
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-rivaah-kannada" href={menuUrl("Rivaah Kannada")} rel="noopener" target="">
                Rivaah Kannada
              </a>
            </li>
          </ul>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse8" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Gifting
            </a>
          </li>
          <ul id="collapse8" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> Gifting</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gift-for" rel="noopener" target="">
                Gifts for
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gift-her" href={menuUrl("Her")} rel="noopener" target="">
                    Her
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gift-him" href={menuUrl("Him")} rel="noopener" target="">
                    Him
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gift-kids" href={menuUrl("Kids")} rel="noopener" target="">
                    Kids
                  </a>
                </li>
              </ul>
            </li>
            <div className={"banner \x62ottom-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"\x63ontent-image-vertical-banner"}>
                  <div className={"image-content-contaier"}>
                    <div className={"img-container"}>
                      <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                    </div>
                    <div className={"content"}>
                      <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                      <p>Find the jewellery for all occasions and celebrations here.</p>
                    </div>
                  </div>
                  <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                </div>
              </div>
              <div className={"mobile"}>
                <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                  <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                </a>
              </div>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-giftcards" rel="noopener" target="">
                Gift Card
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="" href={menuUrl("Priince Jewellers Gift Card")} rel="noopener" target="">
                    Priince Jewellers Gift Card
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="" href={menuUrl("Priince Jewellers E-Gift Card")} rel="noopener" target="">
                    Priince Jewellers E-Gift Card
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-gifting-price" rel="noopener" target="">
                Price
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-gifting" href={"/products"} rel="noopener" target="">
                    &lt;25K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-25k-50k-gifting" href={"/products"} rel="noopener" target="">
                    25K - 50K
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-50k-1l-gifting" href={"/products"} rel="noopener" target="">
                    50K - 1L
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-1L-above-gifting" href={"/products"} rel="noopener" target="">
                    1L &amp; Above
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-occasion-giting" rel="noopener" target="">
                Occasion
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gift-wedding" href={menuUrl("Wedding")} rel="noopener" target="">
                    Wedding
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-birthday-anniversary-gifts" href={menuUrl("Birthday")} rel="noopener" target="">
                    Birthday
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gift-anniversary" href={menuUrl("Anniversary")} rel="noopener" target="">
                    Anniversary
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-auspicious-occasions" href={menuUrl("Auspicious")} rel="noopener" target="">
                    Auspicious
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-corporate-gifting" rel="noopener" target="">
                Corporate Gifting
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>

              </ul>
            </li>
            <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
              <div className={"desktop"}>
                <div className={"image-text-container"}>
                  <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                </div>
              </div>
            </div>
          </ul>
          <li className={" collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse9" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="clp-under-50k" href={menuUrl("Under 50K")} rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> Under 50K
            </a>
          </li>
          <li className={"nav-list-arrow collapsed \x6d-category-h"} data-toggle="collapse" data-target="#collapse10" aria-expanded="false">
            <a className={"gtm-menu-m"} data-id="tq-more" rel="noopener" target="">{"\n                    "}<img className={"\x6db-1 \x6dr-1"} alt="" height="20" width="20" /> More
            </a>
          </li>
          <ul id="collapse10" className={"\x63ollapse \x6d-sub-menu-header"} data-parent="#accordion">
            <div className={"head-sec"}>
              <button className={"back-btn"} role="button">
                <svg className={"svg-sprite-img arrow-icon"}>
                  <g>
                    <path d="M8.3125 17C6.75536 13.3914 4.7676 11.7351 0.000172599 9.00384" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19 9.00293L0.000398636 9.00293" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.32031 1C6.76317 4.60857 4.77541 6.26493 0.0079837 8.99616" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
              <h3 className={"category-name"}><img alt="" height="30" width="30" /> More</h3>
              <button className={"close-btn"}>
                <svg className={"svg-sprite-img close-icon"}>
                  <g>
                    <path d="M7.36364 1L1 7.36364M1 1L7.36364 7.36364" stroke="#300708" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </button>
            </div>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-exchange-program" rel="noopener" target="">
                Exchange Program
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-exchange" href="/return-policy" rel="noopener" target="">
                    Gold Exchange
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-collections" rel="noopener" target="">
                Collections
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-elan" href={menuUrl("Elan")} rel="noopener" target="">
                    Elan
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-konkonkotha" href={menuUrl("KonkonKotha")} rel="noopener" target="">
                    KonkonKotha
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-kundan-stories" href={menuUrl("Kundan Stories")} rel="noopener" target="">
                    Kundan Stories
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-maithili" href={menuUrl("Maithili")} rel="noopener" target="">
                    Maithili
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-unbound" href={menuUrl("Unbound")} rel="noopener" target="">
                    Unbound
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-joyofdressing" href={menuUrl("Joy Of Dressing")} rel="noopener" target="">
                    Joy Of Dressing
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-nav-raani" href={menuUrl("Nav-raani")} rel="noopener" target="">
                    Nav-raani
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-glamdays" href={menuUrl("GlamDays")} rel="noopener" target="">
                    GlamDays
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-investments" rel="noopener" target="">
                Investments
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-digi-gold" href={menuUrl("Digital Gold")} rel="noopener" target="">
                    Digital Gold
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h tataneu-hide-section"}>
                  <a className={"gtm-menu-m"} data-id="tq-golden-harvest" href={menuUrl("Golden Harvest")} rel="noopener" >
                    Golden Harvest
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-gold-rate" href={menuUrl("Gold Rate")} rel="noopener" target="">
                    Gold Rate
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="clp-more-mia" rel="noopener" target="">
                Mia
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="clp-mia" href={menuUrl("Mia")} rel="noopener" target="">
                    Mia
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-loyalty-points" rel="noopener" target="">
                Loyalty Points
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-tata-neu" href={menuUrl("Tata NeuPass")} rel="noopener" target="">
                    Tata NeuPass
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h "}>
              <a className={"gtm-menu-m"} data-id="tq-customer-services" rel="noopener" target="">
                Customer Services
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>
                <li className={"\x6d-sub-v-category-h tataneu-hide-section"}>
                  <a className={"gtm-menu-m"} data-id="tq-blog" href={menuUrl("Blogs")} rel="noopener" target="">
                    Blogs
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-book-an-appointment" href={menuUrl("Book An Appointment")} rel="noopener" target="">
                    Book An Appointment
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-find-jewellery-care-guide" href={menuUrl("Jewellery Care Guide")} rel="noopener" target="">
                    Jewellery Care Guide
                  </a>
                </li>
                <li className={"\x6d-sub-v-category-h "}>
                  <a className={"gtm-menu-m"} data-id="tq-find-your-ring-size" href={menuUrl("Ring Size Guide")} rel="noopener" target="">
                    Ring Size Guide
                  </a>
                </li>
              </ul>
            </li>
            <li className={"\x6d-sub-category-h tataneu-hide-section"}>
              <a className={"gtm-menu-m"} data-id="tq-our-brands" rel="noopener" target="">
                Our Brands
              </a>
              <ul className={"mob-thirdlevel-menu \x70l-0 "}>









              </ul>
            </li>

          </ul>
        </ul>
        <input type="hidden" name="customerAuthenticated" id="customer-authenticated" defaultValue="false" />

      </div>
      <div className={"menu-group d-none d-lg-block headings \x70x-1 megamenu-group"} role="navigation">
        <div className={"\x63ontainer"}>
          <ul className={"nav firstlevel-menu"} role="menu">
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("All Jewellery")} id="tq-jewellery" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><path d="M4 5c2.2 5.2 5 8 8 8s5.8-2.8 8-8" /><circle cx="12" cy="13.2" r="1" /><path d="M12 14.2c-1.8 1.9-2.8 3.3-2.8 4.6a2.8 2.8 0 0 0 5.6 0c0-1.3-1-2.7-2.8-4.6Z" /><path d="M12 16.5v2" /></svg>
                All Jewellery</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-jewellery" style={{ left: "-100.5px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href={menuUrl("Category")} id="tq-jewellery-category" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-100.5px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("All Jewellery")} id="tq-all-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>All Jewellery</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Earrings")} id="tq-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Pendants")} id="tq-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Pendants</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Finger Rings")} id="tq-finger-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Finger Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Mangalsutra")} id="tq-mangalsutra" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Mangalsutra</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Chains")} id="tq-chains" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Chains</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Nose Pin")} id="tq-nosepins" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Nose Pin</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Necklaces")} id="tq-necklaces" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Necklaces</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Necklace Set")} id="tq-necklace-set" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Necklace Set</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Bangles")} id="tq-bangles" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Bangles</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Bracelets")} id="tq-bracelets" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Bracelets</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Pendants & Earring Set")} id="tq-pendant-earrings-set" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}> Pendants &amp; Earring Set</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Jewellery for Every Moment—See It All Here!</h3>
                                  <p>14,000+ designs to choose from</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Discover Timeless Crafted Gold Jewellery.</h3>
                            <a className={"custom-btn"} href={menuUrl("All Jewellery")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Explore
                              Now
                              <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-jewellery-price-band" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-100.5px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-50k" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K-50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-50k-1l" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K-1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-1l-above" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Jewellery for Every Moment—See It All Here!</h3>
                                  <p>14,000+ designs to choose from</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Discover Timeless Crafted Gold Jewellery.</h3>
                            <a className={"custom-btn"} href={menuUrl("All Jewellery")} style={{ minHeight: "auto", width: "fit-content", marginLeft: "15px", color: "rgb(149, 70, 72)", padding: "0px", fontWeight: "400", textDecoration: "underline" }}>Explore
                              Now
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-jewellery-occasion" rel="noopener" role="menuitem" tabIndex={0}>Occasion
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-100.5px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-jewellery-office-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Office Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-jewellery-modern-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Modern Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-jewellery-casual-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Casual Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-jewellery-traditional-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Traditional Wear</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Jewellery for Every Moment—See It All Here!</h3>
                                  <p>14,000+ designs to choose from</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Discover Timeless Crafted Gold Jewellery.</h3>
                            <a className={"custom-btn"} href={menuUrl("All Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-jewellery-gender" rel="noopener" role="menuitem" tabIndex={0}>Gender
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-100.5px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Women")} id="tq-womens-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Women</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men")} id="tq-mens-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kids & Teens")} id="tq-kids-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kids &amp; Teens</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Jewellery for Every Moment—See It All Here!</h3>
                                  <p>14,000+ designs to choose from</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Discover Timeless Crafted Gold Jewellery.</h3>
                            <a className={"custom-btn"} href={menuUrl("All Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Gold")} id="tq-gold" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><path d="M3 19.5l1.8-5h14.4l1.8 5H3Z" /><path d="M5.5 16.5h13" /><path d="M6.8 14.5l1.7-5h7l1.7 5H6.8Z" /><path d="M9.2 11.5h5.6" /><path d="M19 4v3M17.5 5.5h3" /></svg>
                Gold</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-gold" style={{ left: "-263.391px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href={menuUrl("Category")} id="tq-gold-category" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("All Gold")} id="tq-all-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>All Gold</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Bangles")} id="tq-gold-bangles" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Bangles</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Bracelets")} id="tq-gold-bracelets" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Bracelets</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Earrings")} id="tq-gold-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Chains")} id="tq-gold-chains" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Chains</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Pendants")} id="tq-gold-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Pendants</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Rings")} id="tq-gold-finger-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Engagement Rings")} id="tq-gold-engagement-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Engagement Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Necklaces")} id="tq-gold-necklaces" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Necklaces</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Nose Pins")} id="tq-gold-nosepins" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Nose Pins</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Kadas")} id="tq-gold-kada" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Kadas</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Mangalsutras")} id="tq-gold-mangalsutra" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Mangalsutras</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-gold-price" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-50k-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K - 50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-50k-1l-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K - 1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-1L-above-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-gold-occasion" rel="noopener" role="menuitem" tabIndex={0}>Occasion
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-gold-office-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Office Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-gold-modern-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Modern Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-gold-casual-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Casual Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-gold-traditional-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Traditional Wear</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href={menuUrl("Gold Coin")} id="tq-gold-coins" rel="noopener" role="menuitem" tabIndex={0}>Gold Coin
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("1 Gram")} id="tq-gold-gram-1" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("2 Gram")} id="tq-gold-gram-2" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>2 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("4 Gram")} id="tq-gold-gram-4" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>4 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("5 Gram")} id="tq-gold-gram-5" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>5 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("8 Gram")} id="tq-gold-gram-8" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>8 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("10 Gram")} id="tq-gold-gram-10" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>10 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("25 Gram")} id="tq-gold-gram-25" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25 Gram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("50 Gram")} id="tq-gold-gram-50" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50 Gram</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   4 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href={menuUrl("Men")} id="tq-gold-mens" rel="noopener" role="menuitem" tabIndex={0}>Men
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Bracelets")} id="tq-mens-bracelets" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Bracelets</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Chains")} id="tq-mens-chains" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Chains</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Engagement Rings")} id="tq-mens-engagement-ring" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Engagement Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Kadas")} id="tq-mens-kadas" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Kadas</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Pendants")} id="tq-mens-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Pendants</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men's Rings")} id="tq-mens-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men's Rings</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   5 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-metal" rel="noopener" role="menuitem" tabIndex={0}>Metal
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-263.391px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Rose")} id="tq-rose-gold-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Rose</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("White")} id="tq-white-gold-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>White</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Yellow")} id="tq-yellow-gold-jewellery" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Yellow</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Classic to Contemporary.</h3>
                                  <p>Explore 6000+ Stunning Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Gold")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Jewellery for every story your wedding holds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Gold")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              Now
                              <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Diamond")} id="tq-diamond" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><path d="M6 4h12l4 5.2L12 20.5 2 9.2 6 4Z" /><path d="M2 9.2h20" /><path d="M6 4l2.5 5.2L12 20.5l3.5-11.3L18 4" /><path d="M8.5 9.2L12 4l3.5 5.2" /></svg>
                Diamond</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-diamond" style={{ left: "-368.047px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-diamond-category" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-368.047px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("All Diamond")} id="tq-all-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>All Diamond</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Bangles")} id="tq-diamond-bangles" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Bangles</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Bracelets")} id="tq-diamond-bracelets" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Bracelets</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-1 column-header-color-1 \x66ont-weight-bold"} href={menuUrl("Diamond Earrings")} id="tq-diamond-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-1 column-header-color-1 \x66ont-weight-bold"} href={menuUrl("Diamond Rings")} id="tq-diamond-finger-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Mangalsutra")} id="tq-diamond-mangalsutra" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Mangalsutra</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Necklace Set")} id="tq-diamond-necklace-set" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Necklace Set</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Necklaces")} id="tq-diamond-necklaces" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Necklaces</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond Nose Pins")} id="tq-diamond-nosepins" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Nose Pins</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-1 column-header-color-1 \x66ont-weight-bold"} href={menuUrl("Diamond Pendants")} id="tq-diamond-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond Pendants</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Diamonds for Every Sparkle</h3>
                                  <p>Discover 6500+ Exquisite Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Diamond")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Natural Diamonds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Diamond")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>
                              Explore Now
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-diamond-price" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-368.047px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-50k-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K - 50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-50k-1l-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K - 1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-1L-above-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Diamonds for Every Sparkle</h3>
                                  <p>Discover 6500+ Exquisite Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Diamond")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Natural Diamonds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Diamond")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>
                              Explore Now
                              <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-diamond-occasion" rel="noopener" role="menuitem" tabIndex={0}>Occasion
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-368.047px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-office-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Office Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-modern-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Modern Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-casual-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Casual Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-traditional-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Traditional Wear</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Diamonds for Every Sparkle</h3>
                                  <p>Discover 6500+ Exquisite Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Diamond")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Natural Diamonds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Diamond")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>
                              Explore Now
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-diamond-gender" rel="noopener" role="menuitem" tabIndex={0}>Gender
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-368.047px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-women" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Women</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-men" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-diamond-kids" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kids &amp; Teens</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Diamonds for Every Sparkle</h3>
                                  <p>Discover 6500+ Exquisite Designs.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Diamond")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"image-pointer"} alt="banner" loading="lazy" />
                            <h3>Natural Diamonds</h3>
                            <a className={"custom-btn"} href={menuUrl("All Diamond")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>
                              Explore Now
                              <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Earrings")} id="tq-all-earrings" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><path d="M6.5 5.8a1.5 1.5 0 0 1 3 0c0 .9-.7 1.4-1.5 2" /><circle cx="8" cy="9" r="1.1" /><path d="M8 10.1c-1.8 2.2-2.7 4-2.7 5.6a2.7 2.7 0 0 0 5.4 0c0-1.6-.9-3.4-2.7-5.6Z" /><path d="M8 13.5v2.2" /><path d="M14.5 5.8a1.5 1.5 0 0 1 3 0c0 .9-.7 1.4-1.5 2" /><circle cx="16" cy="9" r="1.1" /><path d="M16 10.1c-1.8 2.2-2.7 4-2.7 5.6a2.7 2.7 0 0 0 5.4 0c0-1.6-.9-3.4-2.7-5.6Z" /><path d="M16 13.5v2.2" /></svg>
                Earrings</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-all-earrings" style={{ left: "-503.578px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-earrings-style" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-503.578px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("All Earrings")} id="tq-all-style-earring" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>All Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Drop & Danglers")} id="tq-drop-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Drop &amp; Danglers</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Hoop & Huggies")} id="tq-hoop-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Hoop &amp; Huggies</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Jhumkas")} id="tq-jhumka-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Jhumkas</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Studs & Tops")} id="tq-stud-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Studs &amp; Tops</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                                  <p>Explore 3500+ Stunning Styles.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Singular brilliance, infinite charm</h3>
                            <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-earrings-price" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-503.578px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("<25K")} id="tq-25k-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("25K-50K")} id="tq-25k-50k-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K-50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("50K-1L")} id="tq-50k-1l-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K-1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("1L & Above")} id="tq-1l-above-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                                  <p>Explore 3500+ Stunning Styles.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Singular brilliance, infinite charm</h3>
                            <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-earrings-occasion" rel="noopener" role="menuitem" tabIndex={0}>Occasion
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-503.578px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Office Wear")} id="tq-work-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Office Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Modern Wear")} id="tq-modren-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Modern Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Casual Wear")} id="tq-casual-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Casual Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Traditional Wear")} id="tq-traditional-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Traditional Wear</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                                  <p>Explore 3500+ Stunning Styles.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Singular brilliance, infinite charm</h3>
                            <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-earrings-gender" rel="noopener" role="menuitem" tabIndex={0}>Gender
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-503.578px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Women's Earrings")} id="tq-women-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Women's Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kids & Teens")} id="tq-kids-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kids &amp; Teens</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                                  <p>Explore 3500+ Stunning Styles.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Singular brilliance, infinite charm</h3>
                            <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   4 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-earrings-metal" rel="noopener" role="menuitem" tabIndex={0}>Metal &amp; Stones
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-503.578px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Diamond")} id="tq-diamond-metal" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Diamond</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold")} id="tq-gold-metal" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Platinum Metal")} id="tq-platinum-metal" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Platinum Metal</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Rose Gold")} id="tq-rose-metal" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Rose Gold</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Earrings for You — Crafted with Precision, Designed for Elegance.</h3>
                                  <p>Explore 3500+ Stunning Styles.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Earrings")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Singular brilliance, infinite charm</h3>
                            <a className={"custom-btn"} href={menuUrl("All Earrings")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Daily Wear")} id="tq-dailywear" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><circle cx="8.8" cy="12" r="4.5" /><circle cx="8.8" cy="12" r="2.1" /><circle cx="15.2" cy="12" r="4.5" /><circle cx="15.2" cy="12" r="2.1" /></svg>
                Daily Wear</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-dailywear" style={{ left: "-633.469px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-2 column-header-color-2  \x70r-4"} href="#" id="tq-category-dailywear" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-633.469px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Jewellery")} id="tq-all-dailywear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Jewellery</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Chains")} id="tq-dailywear-chains" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Chains</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Earrings")} id="tq-dailywear-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Rings")} id="tq-dailywear-finger-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Mangalsutra")} id="tq-dailywear-mangalsutra" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Mangalsutra</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Dailywear Pendants")} id="tq-dailywear-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Dailywear Pendants</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Everyday Glow to Extraordinary Sparkle.</h3>
                                  <p>3000+ Designs Await.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Effortless style to make everyday sparkle.</h3>
                            <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-price-dailywear" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-633.469px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-dailywear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-50k-dailywear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K - 50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-50k-1l-dailywear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K - 1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-1l-above-dailywear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Everyday Glow to Extraordinary Sparkle.</h3>
                                  <p>3000+ Designs Await.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Effortless style to make everyday sparkle.</h3>
                            <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-dailywear-style" rel="noopener" role="menuitem" tabIndex={0}>Style
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-633.469px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-dailywear-office-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Office Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-dailywear-modern-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Modern Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-dailywear-casual-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Casual Wear</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-dailywear-traditional-wear" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Traditional Wear</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Everyday Glow to Extraordinary Sparkle.</h3>
                                  <p>3000+ Designs Await.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Effortless style to make everyday sparkle.</h3>
                            <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-dailywear-gender" rel="noopener" role="menuitem" tabIndex={0}>Gender
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-633.469px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-dailywear-women" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Women</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Men")} id="tq-dailywear-men" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Men</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kids & Teens")} id="tq-dailywear-kids" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kids &amp; Teens</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>From Everyday Glow to Extraordinary Sparkle.</h3>
                                  <p>3000+ Designs Await.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Effortless style to make everyday sparkle.</h3>
                            <a className={"custom-btn"} href={menuUrl("Dailywear Jewellery")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Shop
                              now
                              <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Gemstone")} id="clp-gemstone" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><circle cx="12" cy="12" r="8.5" /><polygon points="12,7.8 15,9 16.2,12 15,15 12,16.2 9,15 7.8,12 9,9" /><path d="M12 3.5V7.8M12 16.2v4.3M3.5 12H7.8M16.2 12h4.3M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" /></svg>
                Gemstone</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="clp-gemstone" style={{ left: "-780.875px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1 \x66ont-weight-bold \x70r-4"} href="#" id="tq-gemstone-category" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-780.875px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gemstone")} id="tq-gemstone-metal" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gemstone</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gemstone Earrings")} id="tq-gemstone-earrings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gemstone Earrings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gemstone Pendants")} id="tq-gemstone-pendants" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gemstone Pendants</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gemstone Rings")} id="tq-gemstone-rings" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gemstone Rings</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Emerald Stone")} id="tq-emerald-stone" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Emerald Stone</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Ruby")} id="tq-ruby" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Ruby</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"mobile"}>
                          <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                            <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                          </a>
                        </div>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                            <h3>Natural gemstones, vibrant colours</h3>
                            <a className={"custom-btn"} href={menuUrl("Gemstone")} style={{ color: "#954648", minHeight: "auto", padding: "0", width: "fit-content", fontWeight: "400", textDecoration: "underline", marginLeft: "15px" }}>Explore
                              now
                              <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />{"\n        "}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Wedding")} id="clp-rivaah" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><circle cx="9.2" cy="13.5" r="5" /><circle cx="14.8" cy="13.5" r="5" /><path d="M13 6.2l1.8-2.2 1.8 2.2-1.8 2.3L13 6.2Z" /></svg>
                Wedding</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="clp-rivaah" style={{ left: "-925.75px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-rivaah-category" rel="noopener" role="menuitem" tabIndex={0}>Category
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-925.75px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("All Rivaah")} id="tq-all-rivaah" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>All Rivaah</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-choker" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding Choker</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-haram" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding Haram</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-bangles" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding Bangles</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-diamond" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding Diamond</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-mangalsutra" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding Mangalsutra</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-accessories" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Accessories</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href={menuUrl("Community")} id="tq-rivaah-community" rel="noopener" role="menuitem" tabIndex={0}>Community
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-925.75px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Bengali Bride")} id="clp-bengali-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Bengali Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Bihari Bride")} id="clp-bihari-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Bihari Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gujarati Bride")} id="clp-gujarati-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gujarati Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kannada Bride")} id="clp-kannada-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kannada Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Marathi Bride")} id="clp-marathi-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Marathi Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Marwari Bride")} id="clp-marwari-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Marwari Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Metro Bride")} id="clp-metro-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Metro Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Tamil Bride")} id="clp-tamil-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Tamil Bride</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Telugu Bride")} id="clp-telugu-bride" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Telugu Bride</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-rivaah-metal" rel="noopener" role="menuitem" tabIndex={0}>Metal
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-925.75px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-plain-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Plain Gold</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-pjws" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Plain Jewellery With Stones</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Glass Kundan")} id="tq-rivaah-glass-kundan" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Glass Kundan</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-rivaah-jwg" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Jewellery With Gemstones</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Polki")} id="tq-rivaah-polki" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Polki</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href={menuUrl("Rivaah Kannada")} id="tq-rivaah-kannada" rel="noopener" role="menuitem" tabIndex={0}>Rivaah Kannada
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-1-icon-with-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-925.75px" }} />
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href={menuUrl("Gifting")} id="" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><rect x="4" y="10.5" width="16" height="9.5" rx="1.2" /><rect x="3" y="7" width="18" height="3.5" rx="0.8" /><path d="M12 7v13" /><path d="M12 7H8.5a2 2 0 1 1 0-4c2.1 0 3.5 4 3.5 4Z" /><path d="M12 7h3.5a2 2 0 1 0 0-4c-2.1 0-3.5 4-3.5 4Z" /></svg>
                Gifting</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-tanishq-gifting" style={{ left: "-1059.61px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-2 column-header-color-2  \x70r-4"} href="#" id="tq-gift-for" rel="noopener" role="menuitem" tabIndex={0}>Gifts for
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1059.61px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Her")} id="tq-gift-her" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Her</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Him")} id="tq-gift-him" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Him</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kids")} id="tq-gift-kids" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kids</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                                  <p>Find the jewellery for all occasions and celebrations here.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-2 column-header-color-1 \x66ont-weight-bold \x70r-4"} href={menuUrl("Gift Card")} id="tq-giftcards" rel="noopener" role="menuitem" tabIndex={0}>Gift Card
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1059.61px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Priince Jewellers Gift Card")} id="" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Priince Jewellers Gift Card</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Priince Jewellers E-Gift Card")} id="" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Priince Jewellers E-Gift Card</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                                  <p>Find the jewellery for all occasions and celebrations here.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/56c04a6582edfa00.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/68f2d20fbdc5ebf9.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-gifting-price" rel="noopener" role="menuitem" tabIndex={0}>Price
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1059.61px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-gifting" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>&lt;25K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={"/products"} id="tq-25k-50k-gifting" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>25K - 50K</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-1 column-header-color-2 "} href={"/products"} id="tq-50k-1l-gifting" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>50K - 1L</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-1 column-header-color-2 "} href={"/products"} id="tq-1L-above-gifting" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>1L &amp; Above</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/58bc918b195e8dd1.webp" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                                  <p>Find the jewellery for all occasions and celebrations here.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/685b7911d5b22c8a.webp" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/884158cbbb5d448f.jpg" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-occasion-giting" rel="noopener" role="menuitem" tabIndex={0}>Occasion
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1059.61px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Wedding")} id="tq-gift-wedding" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Wedding</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Birthday")} id="tq-birthday-anniversary-gifts" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Birthday</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Anniversary")} id="tq-gift-anniversary" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Anniversary</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Auspicious")} id="tq-auspicious-occasions" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Auspicious</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                                  <p>Find the jewellery for all occasions and celebrations here.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/fcf837a3c8cdcdfe.webp" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   4 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-2 column-header-color-2  \x70r-4"} href="#" id="tq-corporate-gifting" rel="noopener" role="menuitem" tabIndex={0}>Corporate Gifting
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side "}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1059.61px" }}>

                        </ul>
                        <div className={"banner \x62ottom-category-banner-section"}>
                          <div className={"desktop"}>
                            <div className={"\x63ontent-image-vertical-banner"}>
                              <div className={"image-content-contaier"}>
                                <div className={"img-container"}>
                                  <img src="/site-assets/priince-wedding-hero.jpg" data-pj-fill="" alt="banner" loading="lazy" />
                                </div>
                                <div className={"content"}>
                                  <h3>Celebrate life’s joys with Priince Jewellers.</h3>
                                  <p>Find the jewellery for all occasions and celebrations here.</p>
                                </div>
                              </div>
                              <a className={"custom-btn"} href={menuUrl("All Rivaah")}> View All</a>
                            </div>
                          </div>
                          <div className={"mobile"}>
                            <a className={"\x77-100 \x68-100"} href={menuUrl("banner")}>
                              <img src="/site-assets/priince-diamond-hero.jpg" data-pj-fill="" alt="banner" className={"single-img"} loading="lazy" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"\x72ight-side \x72ight-side-category-banner-section"} style={{ minHeight: "558.344px" }}>
                        <div className={"desktop"}>
                          <div className={"image-text-container"}>
                            <img src="/site-assets/bd489986e613719f.webp" data-pj-fill="" alt="banner" className={"image-pointer"} loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <li className={"nav-item firstlevel-menu-item"} role="presentation">
              <a className={"nav-link"} href={menuUrl("Under 50K")} id="clp-under-50k" role="link" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><circle cx="9" cy="14.5" r="5" /><path d="M7.2 9.5L9 6.5l1.8 3" /><path d="M6.8 7.8h4.4" /><path d="M13.5 9.2l4.2-4.2H21v3.3l-4.2 4.2-3.3-3.3Z" /><circle cx="18.8" cy="7.2" r="0.6" /></svg>
                Under 50K</a>
            </li>
            <li className={"nav-item dropdown firstlevel-menu-item megamenu-item"} role="presentation">
              <a aria-expanded="false" aria-haspopup="true" className={"nav-link dropdown-toggle"} data-toggle="dropdown" href="#" id="tq-more" role="button" tabIndex={0} target="">{"\n                                        "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"category-thumbnail \x6dr-2"} width="20" height="20"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="8" cy="12" r="0.85" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="0.85" fill="currentColor" stroke="none" /><circle cx="16" cy="12" r="0.85" fill="currentColor" stroke="none" /></svg>
                More</a>
              <ul className={"secondlevel-menu"} role="menu" aria-hidden="true" aria-label="tq-more" style={{ left: "-1325.97px", minHeight: "558.344px" }}>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   0 show"} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-exchange-program" rel="noopener" role="menuitem" tabIndex={0}>Exchange Program
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href="/return-policy" id="clp-exchange" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Exchange</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   1 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href={menuUrl("Collections")} id="tq-collections" rel="noopener" role="menuitem" tabIndex={0}>Collections
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Elan")} id="tq-elan" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Elan</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("KonkonKotha")} id="tq-konkonkotha" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>KonkonKotha</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Kundan Stories")} id="tq-kundan-stories" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Kundan Stories</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Maithili")} id="clp-maithili" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Maithili</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Unbound")} id="tq-unbound" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Unbound</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Joy Of Dressing")} id="clp-joyofdressing" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Joy Of Dressing</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Nav-raani")} id="tq-nav-raani" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Nav-raani</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("GlamDays")} id="tq-glamdays" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>GlamDays</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   2 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-investments" rel="noopener" role="menuitem" tabIndex={0}>Investments
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Digital Gold")} id="tq-digi-gold" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Digital Gold</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item tataneu-hide-section \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Golden Harvest")} id="tq-golden-harvest" rel="noopener" role="menuitem" tabIndex={0} >{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Golden Harvest</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Gold Rate")} id="tq-gold-rate" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Gold Rate</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   3 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="clp-more-mia" rel="noopener" role="menuitem" tabIndex={0}>Mia
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Mia")} id="clp-mia" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Mia</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   4 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-loyalty-points" rel="noopener" role="menuitem" tabIndex={0}>Loyalty Points
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Tata NeuPass")} id="tq-tata-neu" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Tata NeuPass</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item   5 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-1 column-header-color-1  \x70r-4"} href="#" id="tq-customer-services" rel="noopener" role="menuitem" tabIndex={0}>Customer Services
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item tataneu-hide-section \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Blogs")} id="tq-blog" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Blogs</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Book An Appointment")} id="tq-book-an-appointment" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Book An Appointment</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Jewellery Care Guide")} id="tq-find-jewellery-care-guide" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Jewellery Care Guide</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Ring Size Guide")} id="tq-find-your-ring-size" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Ring Size Guide</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item tataneu-hide-section  6 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav  column-header-font-2 column-header-color-2  \x70r-4"} href="#" id="tq-our-brands" rel="noopener" role="menuitem" tabIndex={0}>Our Brands
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Zoya")} id="tq-brand-zoya" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Zoya</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Mia")} id="tq-brand-mia" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Mia</span>{"\n                                                "}</a>
                          </li>

                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Fastrack")} id="tq-brand-fastrack" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Fastrack</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Sonata")} id="tq-brand-sonata" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Sonata</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Taneira")} id="tq-brand-taneira" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Taneira</span>{"\n                                                "}</a>
                          </li>

                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Skinn")} id="tq-brand-skinn" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/e2ae71b85eebf941.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Skinn</span>{"\n                                                "}</a>
                          </li>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item  \x70y-0 \x61lign-items-center "} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav column-header-font-2 column-header-color-2 "} href={menuUrl("Irth")} id="tq-brand-irth" rel="noopener" role="menuitem" tabIndex={0} target="">{"\n                                                    "}<img src="/site-assets/2efd015d36c9487c.jpg" data-pj-fill="" className={"category-thumbnail"} alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>Irth</span>{"\n                                                "}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"dropdown-item dropdown \x70y-c-1 secondlevel-menu-item  d-flex 7 "} role="presentation">
                  <a className={"dropdown-link menu column-header \x70y-0 secondlevel-menu-item-nav \x70r-0 column-header-font-2 column-header-color-2  \x70r-4"} href="#" id="tq-currency" rel="noopener" role="menuitem" tabIndex={0}>Currency Selector
                  </a>
                  <div className={"thirdlevel-menu-outer-section template-2-thumbnail-image-and-text"} style={{ minHeight: "558.344px" }}>
                    <div className={"\x6ceft-and-right-container"}>
                      <div className={"\x6ceft-side full-width-left-side"}>
                        <ul className={"thirdlevel-menu"} style={{ left: "-1325.97px" }}>
                          <li className={"dropdown-item dropdown thirdlevel-menu-item \x70y-0 \x61lign-items-center d-flex show"} role="presentation">
                            <a className={"dropdown-link menu \x70-0 thirdlevel-menu-item-nav getcurrency active"} data-locale="en_IN" id="tq-inr" rel="noopener" role="menuitem">{"\n                                                    "}<img src="/site-assets/c80e52c2d02b4588.jpg" data-pj-fill="" className={"category-thumbnail"} loading="lazy" alt="" height="30" width="30" />{" \n                                                    "}<span className={"name"}>INR (₹)</span>{"\n                                                "}</a>
                          </li>

                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            <div className={"d-none"}>
              <div className={"country-selector currency-toggle \x6austify-content-end sign-rupees"} data-url="" tabIndex={0}>
                <label className={"\x66loat-right"}>{"\n            \n                "}<input className={"currency-checkbox"} type="checkbox" />{"\n            \n                "}<span />{"\n                "}<div className={"currency"}><div className={"rupee-sign"}>
                  ₹
                </div></div>{"\n            "}</label>
              </div>
            </div>
          </ul>
          <div className={"d-none"}>
            <div className={"country-selector currency-toggle \x6austify-content-end sign-rupees"} data-url="" tabIndex={0}>
              <label className={"\x66loat-right"}>{"\n            \n                "}<input className={"currency-checkbox"} type="checkbox" />{"\n            \n                "}<span />{"\n                "}<div className={"currency"}><div className={"rupee-sign"}>
                ₹
              </div></div>{"\n            "}</label>
            </div>
          </div>
        </div>
      </div>
      <div className={"menu-data-div"} hidden data-controller="" />
    </nav>
  );
}

function ImportedFooterUsefulLinks() {
  return (
    <SiteFooter />
  );
}

function ImportedSection2() {
  return (
    <section className={"ot-sdk-row ot-cat-grp"}>
      <h3 id="ot-category-title"> Manage Consent Preferences</h3>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0001">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0001" aria-labelledby="ot-header-id-C0001 ot-status-id-C0001" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr ot-always-active-group"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0001">Strictly Necessary Cookies</h4>
          <div id="ot-status-id-C0001" className={"ot-always-active"}>Always Active</div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0001">These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms. You can set your browser to block or alert you about these cookies, but some parts of the site will not then work. These cookies do not store any personally identifiable information.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Strictly Necessary Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0001">Cookies Details</button>
          </div>
        </div>
      </div>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0003">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0003" aria-labelledby="ot-header-id-C0003" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0003">Functional Cookies</h4>
          <div className={"ot-tgl"}><input type="checkbox" name="ot-group-id-C0003" id="ot-group-id-C0003" role="switch" className={"category-switch-handler"} data-optanongroupid="C0003" aria-labelledby="ot-header-id-C0003" /> <label className={"ot-switch"} htmlFor="ot-group-id-C0003"><span className={"ot-switch-nob"} />{" "}<span className={"ot-label-txt"}>Functional Cookies</span></label> <span className={"ot-label-status"}>Inactive</span></div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0003">These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third party providers whose services we have added to our pages. If you do not allow these cookies then some or all of these services may not function properly.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Functional Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0003">Cookies Details</button>
          </div>
        </div>
      </div>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0002">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0002" aria-labelledby="ot-header-id-C0002 ot-status-id-C0002" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr ot-always-active-group"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0002">Performance Cookies</h4>
          <div id="ot-status-id-C0002" className={"ot-always-active"}>Always Active</div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0002">These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous. If you do not allow these cookies we will not know when you have visited our site, and will not be able to monitor its performance.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Performance Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0002">Cookies Details</button>
          </div>
        </div>
      </div>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0004">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0004" aria-labelledby="ot-header-id-C0004 ot-status-id-C0004" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr ot-always-active-group"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0004">Targeting Cookies</h4>
          <div id="ot-status-id-C0004" className={"ot-always-active"}>Always Active</div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0004">These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store directly personal information, but are based on uniquely identifying your browser and internet device. If you do not allow these cookies, you will experience less targeted advertising.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Targeting Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0004">Cookies Details</button>
          </div>
        </div>
      </div>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0007">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0007" aria-labelledby="ot-header-id-C0007" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0007">Analytics Cookies</h4>
          <div className={"ot-tgl"}><input type="checkbox" name="ot-group-id-C0007" id="ot-group-id-C0007" role="switch" className={"category-switch-handler"} data-optanongroupid="C0007" aria-labelledby="ot-header-id-C0007" /> <label className={"ot-switch"} htmlFor="ot-group-id-C0007"><span className={"ot-switch-nob"} />{" "}<span className={"ot-label-txt"}>Analytics Cookies</span></label> <span className={"ot-label-status"}>Inactive</span></div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0007">These cookies used for analytics help collect data that allows services to analyze and measure our audience, traffic, and engagement with the site. – for example, the number of users on a website, how long they stay on the site, and what parts of the site they visit.  These insights allow services both to improve the content and to build better features that improve the user’s experience.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Analytics Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0007">Cookies Details</button>
          </div>
        </div>
      </div>
      <div className={"ot-accordion-layout ot-cat-item ot-vs-config"} data-optanongroupid="C0005">
        <button aria-expanded="false" aria-controls="ot-desc-id-C0005" aria-labelledby="ot-header-id-C0005" {...({ "ot-accordion": "true" } as any)} />
        <div className={"ot-acc-hdr"}>
          <div className={"ot-plus-minus"}>
            <span />
            <span />
          </div>
          <h4 className={"ot-cat-header"} id="ot-header-id-C0005">Social Media Cookies</h4>
          <div className={"ot-tgl"}><input type="checkbox" name="ot-group-id-C0005" id="ot-group-id-C0005" role="switch" className={"category-switch-handler"} data-optanongroupid="C0005" aria-labelledby="ot-header-id-C0005" /> <label className={"ot-switch"} htmlFor="ot-group-id-C0005"><span className={"ot-switch-nob"} />{" "}<span className={"ot-label-txt"}>Social Media Cookies</span></label> <span className={"ot-label-status"}>Inactive</span></div>
        </div>
        <div className={"ot-acc-grpcntr ot-acc-txt"}>
          <p className={"ot-acc-grpdesc ot-category-desc"} id="ot-desc-id-C0005">These cookies are set by a range of social media services that we have added to the site to enable you to share our content with your friends and networks. They are capable of tracking your browser across other sites and building up a profile of your interests. This may impact the content and messages you see on other websites you visit. If you do not allow these cookies you may not be able to use or see these sharing tools.</p>
          <div className={"ot-hlst-cntr"}>
            <button className={"ot-link-btn category-host-list-handler"} dir="ltr" aria-label="Social Media Cookies - Cookie Details button opens Cookie List menu" data-parent-id="C0005">Cookies Details</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection3() {
  return (
    <section id="ot-pc-lst" className={"ot-hide ot-pc-scrollbar"}>
      <div id="ot-pc-hdr">
        <div id="ot-lst-title">
          <button className={"ot-link-btn back-btn-handler"} aria-label="Back">
            <svg id="ot-back-arw" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 444.531 444.531" xmlSpace="preserve">
              <title>Back Button</title>
              <g>
                <path fill="#656565" d={"M213.13,222.409L351.88,83.653c7.05-7.043,10.567-15.657,10.567-25.841c0-10.183-3.518-18.793-10.567-25.835\n          l-21.409-21.416C323.432,3.521,314.817,0,304.637,0s-18.791,3.521-25.841,10.561L92.649,196.425\n          c-7.044,7.043-10.566,15.656-10.566,25.841s3.521,18.791,10.566,25.837l186.146,185.864c7.05,7.043,15.66,10.564,25.841,10.564\n          s18.795-3.521,25.834-10.564l21.409-21.412c7.05-7.039,10.567-15.604,10.567-25.697c0-10.085-3.518-18.746-10.567-25.978\n          L213.13,222.409z"} />
              </g>
            </svg>
          </button>
          <h3>Cookie Details</h3>
        </div>
        <div className={"ot-lst-subhdr"}>
          <div className={"ot-search-cntr"}><p role="status" className={"ot-scrn-rdr"} /><input id="vendor-search-handler" type="text" name="vendor-search-handler" placeholder="Search…" aria-label="Cookie list search" /> <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 -30 110 110" aria-hidden="true"><title>Search Icon</title><path fill="#2e3644" d={"M55.146,51.887L41.588,37.786c3.486-4.144,5.396-9.358,5.396-14.786c0-12.682-10.318-23-23-23s-23,10.318-23,23\n            s10.318,23,23,23c4.761,0,9.298-1.436,13.177-4.162l13.661,14.208c0.571,0.593,1.339,0.92,2.162,0.92\n            c0.779,0,1.518-0.297,2.079-0.837C56.255,54.982,56.293,53.08,55.146,51.887z M23.984,6c9.374,0,17,7.626,17,17s-7.626,17-17,17\n            s-17-7.626-17-17S14.61,6,23.984,6z"} /></svg></div>
          <div className={"ot-fltr-cntr"}>
            <button id="filter-btn-handler" aria-label="Filter Cookie Details" aria-haspopup="true" aria-expanded="false">
              <svg role="presentation" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 402.577 402.577" xmlSpace="preserve">
                <title>Filter Icon</title>
                <g>
                  <path fill="#fff" d={"M400.858,11.427c-3.241-7.421-8.85-11.132-16.854-11.136H18.564c-7.993,0-13.61,3.715-16.846,11.136\n      c-3.234,7.801-1.903,14.467,3.999,19.985l140.757,140.753v138.755c0,4.955,1.809,9.232,5.424,12.854l73.085,73.083\n      c3.429,3.614,7.71,5.428,12.851,5.428c2.282,0,4.66-0.479,7.135-1.43c7.426-3.238,11.14-8.851,11.14-16.845V172.166L396.861,31.413\n      C402.765,25.895,404.093,19.231,400.858,11.427z"} />
                </g>
              </svg>
            </button>
          </div>
          <div id="ot-anchor" />
          <section id="ot-fltr-modal">
            <div id="ot-fltr-cnt">
              <button id="clear-filters-handler">Clear</button>
              <fieldset className={"ot-fltr-scrlcnt ot-pc-scrollbar"}>
                <legend id="ot-filter-list-header" />
                <ul className={"ot-fltr-opts"}>
                  <li className={"ot-fltr-opt"}>
                    <div className={"ot-chkbox"}><input id="chkbox-id" type="checkbox" className={"category-filter-handler"} /> <label htmlFor="chkbox-id"><span className={"ot-label-txt"}>checkbox label</span></label> <span className={"ot-label-status"}>label</span></div>
                  </li>
                </ul>
                <div className={"ot-fltr-btns"}><button id="filter-apply-handler">Apply</button> <button id="filter-cancel-handler">Cancel</button></div>
              </fieldset>
            </div>
          </section>
        </div>
      </div>
      <section id="ot-lst-cnt" className={"ot-pc-scrollbar"}>
        <div id="ot-sel-blk">
          <div className={"ot-sel-all"}>
            <div className={"ot-sel-all-hdr"}><span className={"ot-consent-hdr"}>Consent</span> <span className={"ot-li-hdr"}>Leg.Interest</span></div>
            <div className={"ot-sel-all-chkbox"}>
              <div className={"ot-chkbox"} id="ot-selall-hostcntr"><input id="select-all-hosts-groups-handler" type="checkbox" /> <label htmlFor="select-all-hosts-groups-handler"><span className={"ot-label-txt"}>checkbox label</span></label> <span className={"ot-label-status"}>label</span></div>
              <div className={"ot-chkbox"} id="ot-selall-vencntr"><input id="select-all-vendor-groups-handler" type="checkbox" /> <label htmlFor="select-all-vendor-groups-handler"><span className={"ot-label-txt"}>checkbox label</span></label> <span className={"ot-label-status"}>label</span></div>
              <div className={"ot-chkbox"} id="ot-selall-licntr"><input id="select-all-vendor-leg-handler" type="checkbox" /> <label htmlFor="select-all-vendor-leg-handler"><span className={"ot-label-txt"}>checkbox label</span></label> <span className={"ot-label-status"}>label</span></div>
            </div>
          </div>
        </div>
        <div className={"ot-sdk-row"}>
          <div className={"ot-sdk-column"}>
            <ul id="ot-host-lst" />
          </div>
        </div>
      </section>
    </section>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => { });
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}

function subscribeMobile(onChange: () => void) {
  const query = matchMedia("(max-width: 767px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
