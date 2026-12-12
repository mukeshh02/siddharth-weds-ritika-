/**
 * ACP Invites • Universal Interaction & Audio Polish
 * Enhances user experience on mobile and desktop
 */
(function() {
  if (window.__ACP_PREVIEW_MODE__) return;

  function ensureAcpFavicon() {
    var head = document.head || document.getElementsByTagName('head')[0];
    if (!head) return;
    document.querySelectorAll('link[rel*="icon"]').forEach(function(link) {
      var href = link.getAttribute('href') || '';
      if (href !== '/favicon.ico') {
        link.remove();
      }
    });
    if (!head.querySelector('link[rel="icon"][href="/favicon.ico"]')) {
      var icon = document.createElement('link');
      icon.rel = 'icon';
      icon.href = '/favicon.ico';
      icon.setAttribute('sizes', 'any');
      head.appendChild(icon);
    }
  }
  ensureAcpFavicon();
  window.addEventListener('load', ensureAcpFavicon);
  setTimeout(ensureAcpFavicon, 1500);

  function initAudioEnhancer() {
    var hasInteracted = false;
    function unlockAudio() {
      if (hasInteracted) return;
      hasInteracted = true;
      var audios = document.querySelectorAll('audio');
      audios.forEach(function(a) {
        if (a && a.paused && !a.muted && a.src) {
          a.play().catch(function() {});
        }
      });
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    }

    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
  }

  
  
  function ensureBrandFooter() {
    // 1. Remove duplicate/legacy demo brands so only ONE footer exists across all templates
    var demoBrand = document.getElementById('acp-demo-brand');
    if (demoBrand) {
      demoBrand.remove();
    }
    var kalyanamBrand = document.getElementById("acp-branding");
    var rajwadaFooter = document.querySelector(".acp-footer");
    if (rajwadaFooter) {
      rajwadaFooter.remove();
    }
    var anantCredits = document.querySelector(".acp-credits");
    if (anantCredits) {
      anantCredits.remove();
    }
    var mangalamFooter = document.querySelector(".acp-footer-strip");
    if (mangalamFooter) {
      mangalamFooter.remove();
    }
    var orphanPhone = document.querySelector(".acp-phone");
    if (orphanPhone) {
      orphanPhone.remove();
    }
    if (kalyanamBrand) {
      kalyanamBrand.remove();
    }

    // Remove any legacy "Created with ♥" or duplicate sample footers
    var legacyNotes = document.querySelectorAll('div, p');
    legacyNotes.forEach(function(el) {
      if (el.textContent && /Created with.*ACP Invites/i.test(el.textContent)) {
        el.remove();
      }
    });

    // If template already has custom integrated branding in-slide (e.g. shiv-parvati Slide 7)
    // NEVER add a second footer bar — ensure strictly ONE brand element exists!
    var hasInSlideBranding = document.querySelector('.acp-brand-signoff') || 
                             window.location.pathname.indexOf('shiv-parvati') !== -1;
    if (hasInSlideBranding) {
      var extraFooters = document.querySelectorAll('#acp-brand-footer');
      extraFooters.forEach(function(el) { el.remove(); });
      return;
    }

    // 2. Ensure strictly a single #acp-brand-footer element exists for other templates
    var allExisting = document.querySelectorAll('#acp-brand-footer');
    if (allExisting.length > 0) {
      allExisting.forEach(function(el, idx) {
        if (idx === 0) {
          el.innerHTML = '<div style="font-weight:700!important;font-size:15px!important;margin-bottom:4px!important;letter-spacing:0.6px!important;color:#8d784d!important;">A.C.P Invites</div><div><a href="tel:+917000371321" style="color:#8d784d!important;text-decoration:none!important;font-weight:600!important;font-size:14px!important;">7000371321</a></div>';
        } else {
          el.remove();
        }
      });
      return;
    }

    var footer = document.createElement('footer');
    footer.id = 'acp-brand-footer';
    footer.style.cssText = 'display:block!important;text-align:center!important;padding:18px 14px!important;font-family:sans-serif!important;color:#8d784d!important;background:rgba(255,248,237,0.96)!important;border-top:1px solid rgba(212,175,55,0.3)!important;position:relative!important;z-index:99999!important;letter-spacing:0.5px!important;box-sizing:border-box!important;width:100%!important;line-height:1.5!important;';
    footer.innerHTML = '<div style="font-weight:700!important;font-size:15px!important;margin-bottom:4px!important;letter-spacing:0.6px!important;color:#8d784d!important;">A.C.P Invites</div><div><a href="tel:+917000371321" style="color:#8d784d!important;text-decoration:none!important;font-weight:600!important;font-size:14px!important;">7000371321</a></div>';
    document.body.appendChild(footer);
  }

  function cleanRSVPAndBranding() {
    // 1. Remove/hide any RSVP elements
    var rsvpSelectors = [
      '[data-framer-name="PAGE 6"]',
      '.acp-rsvp-page',
      '.acp-primary-action',
      '.acp-action-layout',
      '.acp-rsvp-seal',
      '[data-framer-name*="RSVP" i]',
      '[data-framer-name*="rsvp" i]',
      '[data-framer-name="Click the link to RSVP"]',
      '[data-framer-name="CTA - RSVP"]',
      '[data-framer-name="WILL YOU JOIN US"]',
      '[data-framer-name*="WILL YOU JOIN US" i]',
      '#rsvp',
      '[id="rsvp"]',
      '#rsvpButtons',
      '#rsvpFormContainer',
      '#rsvpNoContainer',
      '.rsvp-inner',
      '.rsvp-choice',
      '.rsvp-actions',
      '.rsvp-step',
      '.framer-qjkx73-container',
      '.framer-p6x9fc',
      '.framer-2du27c',
      '.framer-1su62bo',
      '.framer-1i3op6x-container',
      '.framer-1ygcks4-container',
      '.framer-1muswfk-container',
      '.framer-1ckhhc0',
      '.framer-1ecqv69',
      '.framer-r0208o',
      '.framer-sgkhjh-container'
    ];
    rsvpSelectors.forEach(function(sel) {
      try {
        var els = document.querySelectorAll(sel);
        els.forEach(function(el) {
          if (el) {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('height', '0px', 'important');
          }
        });
      } catch(e) {}
    });

    // Also hide any button or link whose text says RSVP
    try {
      var clickable = document.querySelectorAll('button, a, div[role="button"]');
      clickable.forEach(function(el) {
        if (el && el.textContent && /\bRSVP\b/i.test(el.textContent)) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } catch(e) {}

    // 2. Sanitize and replace third-party contacts and handles
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      var node;
      while ((node = walker.nextNode())) {
        var val = node.nodeValue;
        if (!val) continue;
        var updated = val
          .replace(/@theartfulinvites/gi, 'A.C.P Invites')
          .replace(/@invityfy\b/gi, 'A.C.P Invites')
          .replace(/The Artful Invites/gi, 'A.C.P Invites')
          .replace(/Artful Invites/gi, 'A.C.P Invites')
          .replace(/ACP Team/gi, 'A.C.P Invites')
          .replace(/Rishi Kapoor/gi, 'A.C.P Invites')
          .replace(/Jaskaran Singh/gi, 'A.C.P Invites')
          .replace(/\+91\s*82360\s*16009/g, '7000371321')
          .replace(/82360\s*16009/g, '7000371321')
          .replace(/\+91\s*70003\s*71321/g, '7000371321')
          .replace(/9999999999/g, '7000371321')
          .replace(/91XXXXXXXXXX/g, '7000371321');
        if (updated !== val) {
          node.nodeValue = updated;
        }
      }
    } catch(e) {}

    // 3. Update links (WhatsApp, Instagram, etc.)
    try {
      var anchors = document.querySelectorAll('a[href]');
      anchors.forEach(function(a) {
        var href = a.getAttribute('href') || '';
        if (/wa\.me|8236016009|7000371321/i.test(href)) {
          a.setAttribute('href', 'https://wa.me/917000371321?text=Hello%20A.C.P%20Invites');
        }
        if (/tel:/i.test(href) && (/8236016009/.test(href) || /9999999999/.test(href))) {
          a.setAttribute('href', 'tel:+917000371321');
          a.textContent = '7000371321';
        }
        if (/demo2artfulinvites/i.test(href)) {
          a.setAttribute('href', '/invites');
        }
        if (href === 'https://www.instagram.com' || href === 'https://instagram.com') {
          a.setAttribute('href', 'https://www.instagram.com/akash.camera/');
        }
      });
    } catch(e) {}
  }

  function cleanCompetitorElements() {
    var selectors = [
      '#__framer-badge-container',
      '.framer-badge',
      '[data-framer-name*="Watermark"]',
      '[data-framer-name*="The Artful Invites Tile"]'
    ];
    selectors.forEach(function(sel) {
      try {
        var els = document.querySelectorAll(sel);
        els.forEach(function(el) {
          if (el && el.parentNode) {
            el.style.display = 'none';
          }
        });
      } catch(e) {}
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initAudioEnhancer();
      cleanCompetitorElements();
      cleanRSVPAndBranding();
      ensureBrandFooter();
    });
  } else {
    initAudioEnhancer();
    cleanCompetitorElements();
      cleanRSVPAndBranding();
      ensureBrandFooter();
  }
})();

  // Intercept and prevent any unwanted external links (design.com, missingpiecedesign, etc.)
  document.addEventListener('click', function(e) {
    var target = e.target;
    if (!target) return;

    var isLocation = target.closest('#location') || 
                     target.closest('[data-framer-name*="Google Maps" i]') || 
                     target.closest('[data-framer-name*="route" i]') ||
                     /see the route|open the map|location/i.test(target.textContent);

    var isInstagram = target.closest('[data-framer-name*="Instagram" i]') ||
                      /instagram/i.test(target.textContent);

    var anchor = target.closest('a');
    var href = anchor ? (anchor.getAttribute('href') || '') : '';

    if (/design\.com|missingpiece/i.test(href) || isLocation || isInstagram) {
      if (isLocation) {
        e.preventDefault();
        e.stopPropagation();
        window.open('https://maps.google.com/?q=JW+Marriott+Mussoorie', '_blank', 'noopener,noreferrer');
        return false;
      }
      if (isInstagram) {
        e.preventDefault();
        e.stopPropagation();
        window.open('https://www.instagram.com/akash.camera/', '_blank', 'noopener,noreferrer');
        return false;
      }
      if (/design\.com|missingpiece/i.test(href)) {
        e.preventDefault();
        e.stopPropagation();
        window.open('/invites', '_blank', 'noopener,noreferrer');
        return false;
      }
    }
  }, true);

  // ── Bulletproof WhatsApp & Contact Number Enforcer ──
  (function() {
    var ACP_PHONE = '917000371321';
    var ACP_WA_URL = 'https://wa.me/' + ACP_PHONE + '?text=Hello%20A.C.P%20Invites';

    // Intercept window.open
    var _origOpen = window.open;
    window.open = function(url, target, features) {
      if (url && typeof url === 'string') {
        if (/wa\.me|api\.whatsapp\.com/i.test(url)) {
          if (!url.includes(ACP_PHONE) || /XXXXXXXXXX/i.test(url) || /8236016009/.test(url)) {
            url = ACP_WA_URL;
          }
        }
      }
      return _origOpen.call(window, url, target, features);
    };

    // Intercept clicks on any WhatsApp link or button
    document.addEventListener('click', function(e) {
      var target = e.target;
      if (!target) return;

      var waEl = target.closest('a[href*="wa.me"], a[href*="whatsapp"], [data-framer-name*="WhatsApp" i]');
      var isWa = waEl !== null || /whatsapp/i.test(target.textContent);

      if (isWa) {
        var anchor = target.closest('a');
        if (anchor) {
          anchor.setAttribute('href', ACP_WA_URL);
        } else {
          e.preventDefault();
          e.stopPropagation();
          window.open(ACP_WA_URL, '_blank', 'noopener,noreferrer');
          return false;
        }
      }
    }, true);
  })();
