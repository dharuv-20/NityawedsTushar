/**
 * ══════════════════════════════════════════════════════════════════
 * ROYAL WEDDING INVITATION - CLIENT LOGIC & ANIMATIONS
 * Nitya Chaudhary & Tushar Malhotra • A Tale of Two Souls
 * 23–24 January 2027 • Star Continental, Greater Noida, UP
 *
 * Features:
 * - 3D Velvet Envelope Gate -> Wax Seal Burst -> Inner Letter Glide
 * - Background Audio Controller (starts at 0:10)
 * - Top Gold Scroll Progress Bar & Smart Scroll-Down Pill
 * - Delicate Falling Petals Canvas & Interactive Confetti Bursts
 * - Interactive Gold-Foil Scratch Card & Staggered 4-Tile Countdown
 * - Save Date to Calendar (.ics download) & Copy Hashtag Toast
 * - Layered 3D Story Deck Slider (Swipe + Arrows + Dots)
 * - Multi-Style Scroll-Reveal Entrance Choreography
 * - Full English & हिन्दी Dual-Language Real-time Switcher
 * ══════════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {

  // ════════════════════════════════════════════════════════════════
  // 1. PRELOADER
  // ════════════════════════════════════════════════════════════════
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('fade-out');
    }, 850);
  });
  setTimeout(() => {
    if (preloader) preloader.classList.add('fade-out');
  }, 2100);

  // ════════════════════════════════════════════════════════════════
  // 2. AUDIO ENGINE (STARTS AT 0:10)
  // ════════════════════════════════════════════════════════════════
  const SONG_START_SECONDS = 10;
  const audio = document.getElementById('wedding-music');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  let isMusicPlaying = false;
  let hasAppliedStartOffset = false;
  let audioContext = null;

  if (audio) {
    audio.addEventListener('loadedmetadata', () => {
      if (!hasAppliedStartOffset && audio.duration > SONG_START_SECONDS) {
        audio.currentTime = SONG_START_SECONDS;
        hasAppliedStartOffset = true;
      }
    }, { once: true });
  }

  function updateSpeakerIcons(isPlaying) {
    if (musicToggleBtn) {
      musicToggleBtn.classList.toggle('is-playing', isPlaying);
    }
  }

  function playMusic() {
    if (!audio) return;

    if (!hasAppliedStartOffset && audio.readyState >= 1) {
      try {
        audio.currentTime = SONG_START_SECONDS;
        hasAppliedStartOffset = true;
      } catch (e) {}
    }

    audio.play().then(() => {
      if (!hasAppliedStartOffset || audio.currentTime < 1) {
        try {
          audio.currentTime = SONG_START_SECONDS;
          hasAppliedStartOffset = true;
        } catch (e) {}
      }
      isMusicPlaying = true;
      updateSpeakerIcons(true);
    }).catch(err => {
      console.warn('Audio autoplay blocked by browser policy:', err);
      startProceduralAudio();
    });
  }

  function pauseMusic() {
    if (audio) audio.pause();
    isMusicPlaying = false;
    updateSpeakerIcons(false);
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (isMusicPlaying) {
        pauseMusic();
      } else {
        playMusic();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (isMusicPlaying && audio) audio.pause();
    } else {
      if (isMusicPlaying && audio) audio.play().catch(() => {});
    }
  });

  function startProceduralAudio() {
    try {
      if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
      isMusicPlaying = true;
      updateSpeakerIcons(true);
    } catch (e) {
      console.log('Web Audio not supported');
    }
  }

  // ════════════════════════════════════════════════════════════════
  // 3. BESPOKE 3D ROYAL VELVET ENVELOPE GATE
  // ════════════════════════════════════════════════════════════════
  const envelopeGate = document.getElementById('envelope-gate');
  const envelopeOverlay = document.getElementById('envelope-tap-prompt');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const scrollDownBtn = document.getElementById('scroll-down-btn');
  let hasOpened = false;

  function unlockInvitation() {
    if (!envelopeGate || envelopeGate.classList.contains('opened')) return;

    if (typeof triggerConfetti === 'function') {
      triggerConfetti();
    }

    envelopeGate.classList.add('opened');
    document.body.classList.remove('is-locked');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openEnvelope(e) {
    if (hasOpened) return;
    hasOpened = true;

    // 1. Immediate confetti burst from wax seal / tap point + start song at 0:10
    if (typeof triggerConfetti === 'function') {
      const rect = waxSealBtn ? waxSealBtn.getBoundingClientRect() : null;
      const cx = rect ? rect.left + rect.width / 2 : (e && e.clientX) || window.innerWidth / 2;
      const cy = rect ? rect.top + rect.height / 2 : (e && e.clientY) || window.innerHeight / 2;
      triggerConfetti(cx, cy);
    }
    playMusic();

    // 2. Trigger 3D flap fold + rising invitation slip
    if (envelopeGate) {
      envelopeGate.classList.add('opening');

      setTimeout(() => {
        envelopeGate.classList.add('vortex-active');
      }, 1050);

      setTimeout(() => {
        unlockInvitation();
      }, 2150);
    } else {
      unlockInvitation();
    }
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEnvelope(e);
    });
    waxSealBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope(e);
      }
    });
  }

  if (envelopeOverlay) {
    envelopeOverlay.addEventListener('click', openEnvelope);
  }

  if (scrollDownBtn) {
    const scrollToCard = () => {
      const scratchSec = document.getElementById('scratch-section');
      if (scratchSec) {
        scratchSec.scrollIntoView({ behavior: 'smooth' });
      }
    };
    scrollDownBtn.addEventListener('click', scrollToCard);
    scrollDownBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToCard();
      }
    });
  }

  // ════════════════════════════════════════════════════════════════
  // 3B. TOP SCROLL PROGRESS BAR & SMART SCROLL-DOWN PILL VISIBILITY
  // ════════════════════════════════════════════════════════════════
  const scrollProgressBar = document.getElementById('scroll-progress-bar');

  function handleScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${pct}%`;
    }
    if (scrollDownBtn) {
      scrollDownBtn.classList.toggle('is-hidden', pct > 12);
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  // ════════════════════════════════════════════════════════════════
  // 3C. INTERACTIVE TOUCH / TAP CONFETTI BURST ON PHOTOS & CARDS
  // ════════════════════════════════════════════════════════════════
  const interactivePhotos = document.querySelectorAll('.interactive-tap-photo, .celebrate-couple-img-box');
  interactivePhotos.forEach(photo => {
    const handleTapBurst = (e) => {
      if (typeof triggerConfetti === 'function') {
        const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : (e.clientX || window.innerWidth / 2);
        const clientY = e.touches && e.touches.length > 0 ? e.touches[0].clientY : (e.clientY || window.innerHeight / 2);
        triggerConfetti(clientX, clientY);
      }
    };
    photo.addEventListener('click', handleTapBurst);
  });

  // ════════════════════════════════════════════════════════════════
  // 3D. COPY HASHTAG & TOAST HELPER
  // ════════════════════════════════════════════════════════════════
  const copyToast = document.getElementById('copy-toast');
  const copyHashtagBtn = document.getElementById('copy-hashtag-btn');
  let toastTimer = null;

  function showToast(msg) {
    if (!copyToast) return;
    copyToast.innerText = msg;
    copyToast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.classList.remove('visible');
    }, 2200);
  }

  if (copyHashtagBtn) {
    copyHashtagBtn.addEventListener('click', () => {
      const tag = '#intuitiontopheras';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tag).then(() => {
          showToast(currentLang === 'hi' ? `${tag} कॉपी किया गया` : `Copied ${tag}`);
        }).catch(() => {
          showToast(tag);
        });
      } else {
        showToast(tag);
      }
    });
  }

  // ════════════════════════════════════════════════════════════════
  // 4. FALLING FLOWER PETALS CANVAS
  // ════════════════════════════════════════════════════════════════
  const petalCanvas = document.getElementById('petals-canvas');
  if (petalCanvas) {
    const pCtx = petalCanvas.getContext('2d');
    let pWidth = (petalCanvas.width = window.innerWidth);
    let pHeight = (petalCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      pWidth = petalCanvas.width = window.innerWidth;
      pHeight = petalCanvas.height = window.innerHeight;
    });

    const petalCount = 18;
    const petals = [];
    const petalColors = [
      { fill: 'rgba(201, 42, 66, 0.72)' },
      { fill: 'rgba(230, 57, 70, 0.66)' },
      { fill: 'rgba(244, 162, 97, 0.70)' },
      { fill: 'rgba(229, 193, 113, 0.72)' }
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * pWidth,
        y: Math.random() * pHeight - pHeight,
        size: Math.random() * 3 + 2.5,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        speedY: Math.random() * 1.1 + 0.55,
        speedX: Math.random() * 0.8 - 0.4,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: Math.random() * 0.02 - 0.01,
        flutter: Math.random() * Math.PI,
        flutterSpeed: Math.random() * 0.03 + 0.015
      });
    }

    function drawPetal(p) {
      pCtx.save();
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.angle);
      pCtx.scale(Math.sin(p.flutter), 1);

      pCtx.fillStyle = p.color.fill;
      pCtx.beginPath();
      pCtx.moveTo(0, -p.size);
      pCtx.bezierCurveTo(p.size * 0.8, -p.size * 0.8, p.size * 0.9, p.size * 0.4, 0, p.size);
      pCtx.bezierCurveTo(-p.size * 0.9, p.size * 0.4, -p.size * 0.8, -p.size * 0.8, 0, -p.size);
      pCtx.fill();

      pCtx.restore();
    }

    function updatePetals() {
      pCtx.clearRect(0, 0, pWidth, pHeight);

      petals.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.4;
        p.angle += p.angularSpeed;
        p.flutter += p.flutterSpeed;

        if (p.y > pHeight + 20) {
          p.y = -20;
          p.x = Math.random() * pWidth;
        }
        if (p.x > pWidth + 20) p.x = -20;
        if (p.x < -20) p.x = pWidth + 20;

        drawPetal(p);
      });

      requestAnimationFrame(updatePetals);
    }
    requestAnimationFrame(updatePetals);
  }

  // ════════════════════════════════════════════════════════════════
  // 5. INTERACTIVE SCRATCH-TO-REVEAL CARD
  // ════════════════════════════════════════════════════════════════
  const scratchCard = document.getElementById('scratch-card');
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchCoach = document.getElementById('scratch-coach');
  let sCtx = null;

  if (scratchCanvas) {
    sCtx = scratchCanvas.getContext('2d', { willReadFrequently: true });
  }

  let isScratching = false;
  let isRevealed = false;
  let lastScratchPos = null;
  let currentLang = 'en';

  function initScratchCanvas() {
    if (!scratchCard || !scratchCanvas || !sCtx || isRevealed) return;
    const rect = scratchCard.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;
    const sWidth = rect.width;
    const sHeight = rect.height;

    scratchCanvas.width = sWidth * dpr;
    scratchCanvas.height = sHeight * dpr;
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    sCtx.scale(dpr, dpr);
    sCtx.globalCompositeOperation = 'source-over';

    const grad = sCtx.createLinearGradient(0, 0, sWidth, sHeight);
    grad.addColorStop(0, '#c69a43');
    grad.addColorStop(0.25, '#fce5a6');
    grad.addColorStop(0.5, '#c3973a');
    grad.addColorStop(0.75, '#fce5a6');
    grad.addColorStop(1, '#9b7123');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, sWidth, sHeight);

    sCtx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    for (let i = 0; i < 180; i++) {
      const rx = Math.random() * sWidth;
      const ry = Math.random() * sHeight;
      const rr = Math.random() * 1.8 + 0.5;
      sCtx.beginPath();
      sCtx.arc(rx, ry, rr, 0, Math.PI * 2);
      sCtx.fill();
    }

    sCtx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    sCtx.lineWidth = 1.5;
    sCtx.strokeRect(10, 10, sWidth - 20, sHeight - 20);
    sCtx.strokeStyle = 'rgba(110, 60, 15, 0.25)';
    sCtx.lineWidth = 1;
    sCtx.strokeRect(15, 15, sWidth - 30, sHeight - 30);
  }

  setTimeout(initScratchCanvas, 350);
  window.addEventListener('resize', () => {
    if (!isRevealed) initScratchCanvas();
  });

  function scratch(x, y) {
    if (isRevealed || !sCtx) return;
    if (scratchCoach) scratchCoach.classList.add('hidden');

    sCtx.globalCompositeOperation = 'destination-out';
    sCtx.lineCap = 'round';
    sCtx.lineJoin = 'round';
    sCtx.lineWidth = 60;

    sCtx.beginPath();
    if (lastScratchPos) {
      sCtx.moveTo(lastScratchPos.x, lastScratchPos.y);
      sCtx.lineTo(x, y);
      sCtx.stroke();
    } else {
      sCtx.arc(x, y, 30, 0, Math.PI * 2);
      sCtx.fill();
    }
    lastScratchPos = { x, y };

    checkScratchProgress();
  }

  function checkScratchProgress() {
    if (isRevealed || !sCtx) return;

    const imgData = sCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
    const pixels = imgData.data;
    let transparentCount = 0;
    const stride = 24;

    for (let i = 3; i < pixels.length; i += 4 * stride) {
      if (pixels[i] < 140) {
        transparentCount++;
      }
    }

    const totalSampled = pixels.length / (4 * stride);
    const percent = (transparentCount / totalSampled) * 100;

    if (percent > 14) {
      isRevealed = true;
      isScratching = false;
      lastScratchPos = null;
      scratchCanvas.classList.add('revealed');
      if (scratchCard) scratchCard.classList.add('is-revealed');
      if (scratchCoach) scratchCoach.classList.add('hidden');

      if (typeof triggerConfetti === 'function') {
        const rect = scratchCard ? scratchCard.getBoundingClientRect() : null;
        const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
        triggerConfetti(cx, cy);
        setTimeout(() => triggerConfetti(cx, cy - 20), 180);
      }
    }
  }

  function getPos(e) {
    const rect = scratchCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  if (scratchCanvas) {
    scratchCanvas.addEventListener('mousedown', (e) => {
      isScratching = true;
      lastScratchPos = null;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isScratching) return;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    });

    window.addEventListener('mouseup', () => {
      isScratching = false;
      lastScratchPos = null;
    });

    scratchCanvas.addEventListener('touchstart', (e) => {
      isScratching = true;
      lastScratchPos = null;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    }, { passive: true });

    scratchCanvas.addEventListener('touchmove', (e) => {
      if (!isScratching) return;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    }, { passive: true });

    scratchCanvas.addEventListener('touchend', () => {
      isScratching = false;
      lastScratchPos = null;
    });
  }

  // ════════════════════════════════════════════════════════════════
  // 6. 4-TILE COUNTDOWN TIMER (SUNDAY, 24 JANUARY 2027, 10:00 PM IST)
  // ════════════════════════════════════════════════════════════════
  const targetDate = new Date('2027-01-24T22:00:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (cdDays) cdDays.innerText = '00';
      if (cdHours) cdHours.innerText = '00';
      if (cdMinutes) cdMinutes.innerText = '00';
      if (cdSeconds) cdSeconds.innerText = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (cdDays) cdDays.innerText = String(days);
    if (cdHours) cdHours.innerText = String(hours).padStart(2, '0');
    if (cdMinutes) cdMinutes.innerText = String(minutes).padStart(2, '0');
    if (cdSeconds) cdSeconds.innerText = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // ════════════════════════════════════════════════════════════════
  // 6B. SAVE DATE TO CALENDAR (.ICS DOWNLOAD)
  // ════════════════════════════════════════════════════════════════
  const addCalendarBtn = document.getElementById('add-calendar-btn');
  if (addCalendarBtn) {
    addCalendarBtn.addEventListener('click', () => {
      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Nitya & Tushar//Wedding Invitation//EN',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:nitya-tushar-wedding-2027@intuitiontopheras',
        'DTSTAMP:20261208T060000Z',
        'DTSTART:20270124T133000Z',
        'DTEND:20270124T183000Z',
        'SUMMARY:Wedding Celebration — Nitya Chaudhary & Tushar Malhotra',
        'DESCRIPTION:A Tale of Two Souls (#intuitiontopheras). Reception of the Baraat at 7:00 PM IST, Dinner at 8:00 PM IST. Hosted by the Chaudhary & Malhotra Families.',
        'LOCATION:Star Continental, 20, Institutional Greens-1, opposite CRPF Camp Gate No. 2, Suthiyana, Greater Noida, Uttar Pradesh',
        'URL:https://maps.app.goo.gl/Zja62M383uw9WSfz9',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Nitya-and-Tushar-Wedding.ics';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(currentLang === 'hi' ? 'कैलेंडर फ़ाइल डाउनलोड हुई!' : 'Calendar invite saved!');
    });
  }

  // ════════════════════════════════════════════════════════════════
  // 7. INTERACTIVE PREWEDDING SWIPE STACK
  //    - Swipe Left or Right to browse and cycle the stack cleanly
  // ════════════════════════════════════════════════════════════════
  const momentsDeck = document.getElementById('photo-deck');
  const momentCards = Array.from(document.querySelectorAll('.moment-arch-card'));
  const mDots = document.querySelectorAll('.moment-dots .mdot');
  const deckPrevBtn = document.getElementById('deck-prev-btn');
  const deckNextBtn = document.getElementById('deck-next-btn');

  let deckOrder = momentCards.map((_, idx) => idx);
  let isAnimatingSwipe = false;

  function renderDeck() {
    if (!momentCards.length) return;

    deckOrder.forEach((cardIdx, stackPos) => {
      const card = momentCards[cardIdx];
      if (!card) return;
      card.setAttribute('data-stack-pos', String(stackPos));
      card.style.transform = '';
      card.classList.remove('is-dragging', 'fly-left', 'fly-right');
    });

    const activeIdx = deckOrder[0];
    mDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  function bringCardToFront(targetIdx) {
    if (isAnimatingSwipe) return;
    const pos = deckOrder.indexOf(targetIdx);
    if (pos <= 0) return;
    deckOrder = [...deckOrder.slice(pos), ...deckOrder.slice(0, pos)];
    renderDeck();
  }

  function commitSwipe(direction) {
    if (isAnimatingSwipe || !deckOrder.length) return;
    isAnimatingSwipe = true;

    const frontIdx = deckOrder[0];
    const frontCard = momentCards[frontIdx];
    if (!frontCard) {
      isAnimatingSwipe = false;
      return;
    }

    frontCard.classList.remove('is-dragging');
    frontCard.style.transform = '';
    frontCard.classList.add(direction === 'left' ? 'fly-left' : 'fly-right');

    setTimeout(() => {
      if (direction === 'prev') {
        const last = deckOrder.pop();
        deckOrder.unshift(last);
      } else {
        const moved = deckOrder.shift();
        deckOrder.push(moved);
      }
      renderDeck();
      isAnimatingSwipe = false;
    }, 320);
  }

  renderDeck();

  mDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      bringCardToFront(idx);
    });
  });

  if (deckPrevBtn) {
    deckPrevBtn.addEventListener('click', () => commitSwipe('prev'));
  }
  if (deckNextBtn) {
    deckNextBtn.addEventListener('click', () => commitSwipe('right'));
  }

  if (momentsDeck) {
    let dragStartX = 0;
    let dragDx = 0;
    let activeDragCard = null;
    let pointerId = null;

    momentsDeck.addEventListener('pointerdown', (e) => {
      if (isAnimatingSwipe || !deckOrder.length) return;
      const frontCard = momentCards[deckOrder[0]];
      if (!frontCard) return;

      activeDragCard = frontCard;
      dragStartX = e.clientX;
      dragDx = 0;
      pointerId = e.pointerId;
      activeDragCard.classList.add('is-dragging');
      if (momentsDeck.setPointerCapture) {
        try { momentsDeck.setPointerCapture(pointerId); } catch (_) {}
      }
    });

    momentsDeck.addEventListener('pointermove', (e) => {
      if (!activeDragCard || e.pointerId !== pointerId) return;
      dragDx = e.clientX - dragStartX;

      const rot = dragDx * 0.065;
      const liftY = -Math.min(18, Math.abs(dragDx) * 0.08);
      activeDragCard.style.transform = `translate3d(${dragDx}px, ${liftY}px, 0) rotate(${rot}deg)`;
    });

    const endDrag = (e) => {
      if (!activeDragCard || e.pointerId !== pointerId) return;
      if (momentsDeck.releasePointerCapture) {
        try { momentsDeck.releasePointerCapture(pointerId); } catch (_) {}
      }

      const card = activeDragCard;
      const dx = dragDx;
      activeDragCard = null;
      pointerId = null;
      dragDx = 0;

      if (dx < -60) {
        commitSwipe('left');
      } else if (dx > 60) {
        commitSwipe('right');
      } else {
        card.classList.remove('is-dragging');
        card.style.transform = '';
      }
    };

    momentsDeck.addEventListener('pointerup', endDrag);
    momentsDeck.addEventListener('pointercancel', endDrag);
  }

  // ════════════════════════════════════════════════════════════════
  // 8. SCROLL-REVEAL ENTRANCE CHOREOGRAPHY
  // ════════════════════════════════════════════════════════════════
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ════════════════════════════════════════════════════════════════
  // 9. DUAL LANGUAGE SWITCHER (ENGLISH & हिन्दी)
  // ════════════════════════════════════════════════════════════════
  const translations = {
    en: {
      music_toggle_hint: 'Music',
      floating_made_by: 'Made by Dharuv',
      floating_create_site: 'Create your website',
      preloader_names: 'Nitya <span class="amp">&amp;</span> Tushar',
      opening_welcome: 'A Tale of Two Souls',
      devotional_blessing: '॥ ॐ नमः शिवाय ॥',
      devotional_roman: 'Om Namah Shivaya',
      website_heading: 'A Tale of Two Souls',
      gate_names: 'Nitya <span class="gate-amp">&amp;</span> Tushar',
      gate_date_place: 'Greater Noida',
      tap_to_reveal: 'Tap the Wax Seal to Open',
      scroll_down: 'SCROLL DOWN',
      hero_tale_sub: 'Nitya Chaudhary &amp; Tushar Malhotra',
      save_the_date: 'SAVE THE DATE',
      reveal_our_big_day: 'Reveal Our Big Day',
      scratch_instruction: 'Scratch the card to reveal',
      scratch_here: 'Scratch Here',
      secret_weekday: 'SUNDAY',
      secret_month: 'JAN',
      journey_lead: 'A beautiful journey begins...',
      days_txt: 'DAYS',
      hours_txt: 'HOURS',
      minutes_txt: 'MINS',
      seconds_txt: 'SECS',
      save_to_calendar: 'Save Date to Calendar',
      heavenly_blessings_title: 'In Loving Memory &amp; Heavenly Blessings of',
      bride_grandparents_line: 'Late Smt. Kamlesh Kumari &amp; Late Shri Gajpal Singh',
      groom_grandparents_line: 'Late Smt. Kamlesh Malhotra &amp; Late Shri Harish Chand Malhotra',
      formal_invite_line: 'With the blessings of their beloved grandparents, the <strong>Chaudhary and Malhotra families</strong> warmly invite you to celebrate the wedding of',
      bride_name_full: 'Nitya Chaudhary',
      bride_parents_line: 'Daughter of <strong>Smt. Mamta Chaudhary &amp; Shri Alok Chaudhary</strong>',
      groom_name_full: 'Tushar Malhotra',
      groom_parents_line: 'Son of <strong>Late Smt. Monika Malhotra &amp; Shri Amit Malhotra</strong>',
      delhi_city: 'Delhi',
      weds_label: 'weds',
      formal_closing_wish: 'Please join us to bless the couple as they begin their life together.',
      formal_date_lead: 'Sunday, 24th January, 2027',
      formal_baraat_time: 'Reception of the Baraat: <strong>7:00 PM IST</strong>',
      formal_dinner_time: 'Dinner: <strong>8:00 PM IST</strong>',
      venue_name: 'Star Continental',
      venue_full_address: '20, Institutional Greens-1, opposite CRPF Camp Gate No. 2, Suthiyana, Greater Noida, Uttar Pradesh',
      get_directions: 'Get Directions',
      glimpse_kicker: 'A GLIMPSE OF US',
      moments_title: 'Our Beautiful Moments',
      swipe_guide_text: 'Swipe left or right to browse memories',
      pw_cap_1: 'Golden Hour Sparks',
      pw_cap_2: 'Blooms & Smiles',
      pw_cap_3: 'Pure Joy Together',
      pw_cap_4: 'Sacred Blessings',
      pw_cap_5: 'Sunlit Serenity',
      moment_quote: '“We’ll remember the turmeric on our hands, the rings we exchanged, and the faces around us.”',
      unfolds_kicker: 'THE CELEBRATION UNFOLDS',
      celebrations_await: 'Celebrations Await',
      day_01_badge: 'DAY 01',
      day_01_date: 'Saturday, 23 January 2027',
      day_02_badge: 'DAY 02',
      day_02_date: 'Sunday, 24 January 2027',
      ev1_date_kicker: '23RD JANUARY, 2027',
      ev1_title: 'Haldi Ceremony',
      ev1_time: '11:00 AM IST',
      ev2_date_kicker: '23RD JANUARY, 2027',
      ev2_title: 'Ring Ceremony',
      ev2_time: '7:00 PM IST',
      ev3_date_kicker: '24TH JANUARY, 2027',
      ev3_title: 'Reception of the Baraat',
      ev3_time: '7:00 PM IST',
      ev4_date_kicker: '24TH JANUARY, 2027',
      ev4_title: 'Dinner',
      ev4_time: '8:00 PM IST',
      day_saturday: 'SATURDAY',
      day_sunday: 'SUNDAY',
      month_january: 'JANUARY',
      event_venue_short: 'Star Continental, Greater Noida',
      view_location: 'View on Map',
      join_kicker: 'JOIN THE CELEBRATION',
      celebrate_title: 'Celebrate With Us',
      celebrate_para: 'A celebration full of warmth, laughter, music, and love that brings our families together. Join us at Star Continental to share in the joy and create unforgettable memories!',
      footer_welcome_line: '“The Chaudhary and Malhotra families look forward to welcoming you and celebrating together.”',
      heavenly_blessings_kicker: 'HEAVENLY BLESSINGS',
      bride_gp_role: "Bride's Grandparents",
      groom_gp_role: "Groom's Grandparents",
      warm_welcome_title: 'WARM WELCOME',
      bride_parents_role: "Bride's Parents (Delhi)",
      bride_parents_names: '<strong>Smt. Mamta Chaudhary &amp; Shri Alok Chaudhary</strong>',
      groom_parents_role: "Groom's Parents (Delhi)",
      groom_parents_names: '<strong>Late Smt. Monika Malhotra &amp; Shri Amit Malhotra</strong>',
      hosting_families_note: 'The Chaudhary &amp; Malhotra Families',
      hospitality_title: 'WARM HOSPITALITY &amp; ENQUIRIES',
      main_host_role: 'Main Host',
      main_host_name: 'Shri Amit Malhotra',
      co_host_role: 'Co-Host',
      co_host_name: 'Shri Alok Chaudhary',
      sig_bride: 'Nitya',
      sig_groom: 'Tushar',
      handcrafted_for: 'Handcrafted for',
      handcrafted_couple: 'NITYA CHAUDHARY &amp; TUSHAR MALHOTRA',
      handcrafted_city: 'Star Continental • Greater Noida, Uttar Pradesh',
      cta_title: 'Create Your Wedding Invitation',
      crafted_by_dharuv: 'Designed &amp; Handcrafted with Love by <strong>Dharuv</strong>',
      make_your_invite_btn: 'WhatsApp Dharuv • 9996461616'
    },
    hi: {
      music_toggle_hint: 'संगीत',
      floating_made_by: 'Made by Dharuv',
      floating_create_site: 'अपनी वेबसाइट बनवाएं',
      preloader_names: 'नित्या <span class="amp">&amp;</span> तुषार',
      opening_welcome: 'दो रूहों की एक कहानी',
      devotional_blessing: '॥ ॐ नमः शिवाय ॥',
      devotional_roman: 'ॐ नमः शिवाय',
      website_heading: 'दो रूहों की एक कहानी',
      gate_names: 'नित्या <span class="gate-amp">एवं</span> तुषार',
      gate_date_place: 'ग्रेटर नोएडा',
      tap_to_reveal: 'निमंत्रण पत्र खोलने के लिए मोहर स्पर्श करें',
      scroll_down: 'नीचे स्क्रॉल करें',
      hero_tale_sub: 'नित्या चौधरी एवं तुषार मल्होत्रा',
      save_the_date: 'शुभ विवाह तिथि',
      reveal_our_big_day: 'विवाह तिथि जानें',
      scratch_instruction: 'शुभ तिथि देखने के लिए कार्ड स्क्रैच करें',
      scratch_here: 'यहाँ स्क्रैच करें',
      secret_weekday: 'रविवार',
      secret_month: 'जनवरी',
      journey_lead: 'एक ख़ूबसूरत सफ़र की शुरुआत...',
      days_txt: 'दिन',
      hours_txt: 'घंटे',
      minutes_txt: 'मिनट',
      seconds_txt: 'सेकंड',
      save_to_calendar: 'कैलेंडर में तिथि सहेजें',
      heavenly_blessings_title: 'परम पूज्य दादा-दादी के स्नेह एवं शुभाशीर्वाद से',
      bride_grandparents_line: 'स्वर्गीय श्रीमती कमलेश कुमारी एवं स्वर्गीय श्री गजपाल सिंह',
      groom_grandparents_line: 'स्वर्गीय श्रीमती कमलेश मल्होत्रा एवं स्वर्गीय श्री हरीश चंद मल्होत्रा',
      formal_invite_line: 'अपने पूज्य दादा-दादी के आशीर्वाद से, <strong>चौधरी एवं मल्होत्रा परिवार</strong> आपको सादर आमंत्रित करते हैं',
      bride_name_full: 'नित्या चौधरी',
      bride_parents_line: 'सुपुत्री: <strong>श्रीमती ममता चौधरी एवं श्री आलोक चौधरी</strong>',
      groom_name_full: 'तुषार मल्होत्रा',
      groom_parents_line: 'सुपुत्र: <strong>स्वर्गीय श्रीमती मोनिका मल्होत्रा एवं श्री अमित मल्होत्रा</strong>',
      delhi_city: 'दिल्ली',
      weds_label: 'संग',
      formal_closing_wish: 'कृपया सपरिवार पधारें और वर-वधू को अपना आशीर्वाद दें।',
      formal_date_lead: 'रविवार, 24 जनवरी, 2027',
      formal_baraat_time: 'बारात स्वागत: <strong>सायं 7:00 बजे</strong>',
      formal_dinner_time: 'रात्रिभोज: <strong>रात्रि 8:00 बजे</strong>',
      venue_name: 'स्टार कॉन्टिनेंटल',
      venue_full_address: '20, इंस्टीट्यूशनल ग्रीन्स-1, सीआरपीएफ कैंप गेट नं. 2 के सामने, सुथियाना, ग्रेटर नोएडा, उत्तर प्रदेश',
      get_directions: 'दिशा-निर्देश देखें',
      glimpse_kicker: 'मधुर स्मृतियाँ',
      moments_title: 'स्नेह के पल',
      swipe_guide_text: 'तस्वीरें देखने के लिए बाएँ या दाएँ स्वाइप करें',
      pw_cap_1: 'सुनहरे पल',
      pw_cap_2: 'मुस्कान एवं बहार',
      pw_cap_3: 'सच्ची ख़ुशी',
      pw_cap_4: 'पावन आशीर्वाद',
      pw_cap_5: 'धूप और सुकून',
      moment_quote: '“हाथों पर सजी हल्दी, एक-दूसरे को पहनाई अंगूठियाँ और अपनों के मुस्कुराते चेहरे हमें हमेशा याद रहेंगे।”',
      unfolds_kicker: 'मांगलिक कार्यक्रम',
      celebrations_await: 'उत्सव का शुभारंभ',
      day_01_badge: 'प्रथम दिवस',
      day_01_date: 'शनिवार, 23 जनवरी 2027',
      day_02_badge: 'द्वितीय दिवस',
      day_02_date: 'रविवार, 24 जनवरी 2027',
      ev1_date_kicker: '23 जनवरी, 2027',
      ev1_title: 'हल्दी समारोह',
      ev1_time: 'प्रातः 11:00 बजे',
      ev2_date_kicker: '23 जनवरी, 2027',
      ev2_title: 'सगाई समारोह',
      ev2_time: 'सायं 7:00 बजे',
      ev3_date_kicker: '24 जनवरी, 2027',
      ev3_title: 'बारात स्वागत',
      ev3_time: 'सायं 7:00 बजे',
      ev4_date_kicker: '24 जनवरी, 2027',
      ev4_title: 'रात्रिभोज',
      ev4_time: 'रात्रि 8:00 बजे',
      day_saturday: 'शनिवार',
      day_sunday: 'रविवार',
      month_january: 'जनवरी',
      event_venue_short: 'स्टार कॉन्टिनेंटल, ग्रेटर नोएडा',
      view_location: 'मैप पर लोकेशन देखें',
      join_kicker: 'उत्सव में पधारें',
      celebrate_title: 'हमारे साथ उत्सव मनाएं',
      celebrate_para: 'स्नेह, हँसी, संगीत और परिवारों के मिलन से सजा एक पावन उत्सव! आइए, स्टार कॉन्टिनेंटल पधारकर इस शुभ अवसर को अविस्मरणीय बनाएं।',
      footer_welcome_line: '“चौधरी एवं मल्होत्रा परिवार आपका हार्दिक स्वागत करने और इस उत्सव को साथ मिलकर मनाने की प्रतीक्षा कर रहे हैं।”',
      heavenly_blessings_kicker: 'स्वर्गीय शुभाशीर्वाद',
      bride_gp_role: 'वधू के दादा-दादी',
      groom_gp_role: 'वर के दादा-दादी',
      warm_welcome_title: 'स्वागतातुर',
      bride_parents_role: 'वधू पक्ष (दिल्ली)',
      bride_parents_names: '<strong>श्रीमती ममता चौधरी एवं श्री आलोक चौधरी</strong>',
      groom_parents_role: 'वर पक्ष (दिल्ली)',
      groom_parents_names: '<strong>स्वर्गीय श्रीमती मोनिका मल्होत्रा एवं श्री अमित मल्होत्रा</strong>',
      hosting_families_note: 'चौधरी एवं मल्होत्रा परिवार',
      hospitality_title: 'संपर्क एवं आतिथ्य सत्कार',
      main_host_role: 'मुख्य मेज़बान',
      main_host_name: 'श्री अमित मल्होत्रा',
      co_host_role: 'सह-मेज़बान',
      co_host_name: 'श्री आलोक चौधरी',
      sig_bride: 'नित्या',
      sig_groom: 'तुषार',
      handcrafted_for: 'सादर समर्पित',
      handcrafted_couple: 'नित्या चौधरी एवं तुषार मल्होत्रा',
      handcrafted_city: 'स्टार कॉन्टिनेंटल • ग्रेटर नोएडा, उत्तर प्रदेश',
      cta_title: 'अपना डिजिटल शादी का निमंत्रण बनवाएं',
      crafted_by_dharuv: 'धारुव द्वारा सप्रेम निर्मित एवं डिज़ाइन किया गया',
      make_your_invite_btn: 'व्हाट्सएप धारुव • 9996461616'
    }
  };

  const langToggleBtn = document.getElementById('lang-toggle-btn');

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-hi', lang === 'hi');

    document.querySelectorAll('.lang-opt').forEach(opt => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        const val = translations[lang][key];
        if (val.includes('<') || val.includes('\n') || val.includes('&')) {
          el.innerHTML = val.replace(/\n/g, '<br />');
        } else {
          el.innerText = val;
        }
      }
    });

    if (!isRevealed) {
      initScratchCanvas();
    }
  }

  setLanguage('en');

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', (e) => {
      const targetOpt = e.target.closest('.lang-opt');
      if (targetOpt) {
        setLanguage(targetOpt.getAttribute('data-lang'));
      } else {
        setLanguage(currentLang === 'en' ? 'hi' : 'en');
      }
    });
  }

  // ════════════════════════════════════════════════════════════════
  // 10. REMOVE NETLIFY DRAWER / BADGE IF INJECTED
  // ════════════════════════════════════════════════════════════════
  function purgeNetlifyBadge() {
    const netlifySelectors = [
      'netlify-drawer',
      '#netlify-drawer',
      '[data-netlify-drawer]',
      '.netlify-feedback-badge',
      '[class*="netlify-drawer"]',
      'iframe[title*="Netlify" i]',
      'iframe[src*="netlify" i]'
    ];
    netlifySelectors.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => el.remove());
    });
  }

  purgeNetlifyBadge();
  const netlifyPurgeObserver = new MutationObserver(() => purgeNetlifyBadge());
  netlifyPurgeObserver.observe(document.documentElement, { childList: true, subtree: true });

});
