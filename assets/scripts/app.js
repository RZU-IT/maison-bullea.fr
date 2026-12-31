// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.

"use strict";

document.documentElement.classList.add("js");

const select = (selector, parent = document) => parent.querySelector(selector);
const selectAll = (selector, parent = document) => [
  ...parent.querySelectorAll(selector),
];
const mobileMenuQuery = window.matchMedia("(max-width: 850px)");
const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

const products = [
  {
    name: "Nuage de Rose",
    ingredients: "Rose, argile blanche, beurre de karité",
    description: "Savon floral rose pastel avec motifs nuageux.",
    price: 8.9,
    image: "assets/images/savon_nuage_rose_web.jpg",
  },
  {
    name: "Océan Turquoise",
    ingredients: "Spiruline, sel marin, aloe vera",
    description: "Savon bleu extravagant inspiré des vagues.",
    price: 9.5,
    image: "assets/images/savon_ocean_turquoise_web.jpg",
  },
  {
    name: "Jardin Secret",
    ingredients: "Menthe, verveine, huile d’olive",
    description: "Savon vert frais, très végétal et lumineux.",
    price: 8.5,
    image: "assets/images/savon_jardin_secret_web.jpg",
  },
  {
    name: "Licorne Gourmande",
    ingredients: "Vanille, coco, mica rose",
    description: "Savon pop avec couleurs bonbon et paillettes.",
    price: 10.2,
    image: "assets/images/savon_licorne_web.jpg",
  },
  {
    name: "Rêve Tropical",
    ingredients: "Mangue, coco, calendula",
    description: "Savon solaire jaune et vert pour voyager.",
    price: 9.2,
    image: "assets/images/savon_tropical_web.jpg",
  },
  {
    name: "Perle d’Agen",
    ingredients: "Miel, prune, avoine",
    description: "Clin d’œil local chic, doux et doré.",
    price: 10.8,
    image: "assets/images/savon_perle_agen_web.jpg",
  },
];

let revealObserver;
let bubbleParticles = [];
let audioContext;

function setMenuState(open) {
  const button = select("#hamburger");
  const navigation = select("#navLinks");

  if (!button || !navigation) return;

  button.classList.toggle("active", open);
  navigation.classList.toggle("open", open);

  for (const element of selectAll("main, footer, .skip-link")) element.inert = open;
  document.body.classList.toggle("menu-open", open);
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}

function placeMobileMenu() {
  const navigation = select("#navLinks");
  const navbar = select("#navbar") || select(".navbar");

  if (!navigation || !navbar) return;

  if (mobileMenuQuery.matches) {
    if (navigation.parentElement !== document.body)
      document.body.append(navigation);
    return;
  }

  if (navigation.parentElement !== navbar) navbar.append(navigation);
  setMenuState(false);
}

function initNavigation() {
  const button = select("#hamburger");
  const navigation = select("#navLinks");
  const navbar = select("#navbar");

  if (!button || !navigation) return;

  if (location.pathname.endsWith("boutique.html")) navbar?.classList.add("solid");

  const hero = select(".hero");
  if (hero) {
    // The top margin also accounts for anchors just below the hero.
    const heroObserver = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("in-hero", entry.isIntersecting);
    }, { rootMargin: "-100px 0px 0px" });
    heroObserver.observe(hero);
  }

  placeMobileMenu();
  mobileMenuQuery.addEventListener("change", placeMobileMenu);

  select(".brand")?.addEventListener("click", () => setMenuState(false));
  button.addEventListener("click", () => {
    setMenuState(button.getAttribute("aria-expanded") !== "true");
  });

  selectAll("a", navigation).forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (!navigation.classList.contains("open")) return;
    if (event.key === "Escape") {
      setMenuState(false);
      button.focus();
    }
  });
}

function playPopSound() {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(180, now);
    oscillator.frequency.exponentialRampToValueAtTime(68, now + 0.13);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.18);
  } catch {}
}

function burst(x, y, amount = 10) {
  for (let index = 0; index < amount; index += 1) {
    bubbleParticles.push({
      x,
      y,
      velocityX: (Math.random() - 0.5) * 3,
      velocityY: (Math.random() - 0.5) * 3,
      radius: 1.5 + Math.random() * 3,
      life: 1,
    });
  }
}

function createDoorConfetti(button) {
  const bounds = button.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height * 0.62;

  for (let index = 0; index < 34; index += 1) {
    const particle = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 230;
    const size = index % 3 ? 7 + Math.random() * 24 : 8 + Math.random() * 16;

    particle.className =
      index % 2 ? "door-pop bubble-pop" : "door-pop sparkle-pop";
    particle.style.cssText = [
      `left:${centerX}px`,
      `top:${centerY}px`,
      `width:${size}px`,
      `height:${size}px`,
      `--tx:${Math.cos(angle) * distance}px`,
      `--ty:${Math.sin(angle) * distance - 30}px`,
      `--rot:${Math.random() * 260 - 130}deg`,
      `--delay:${Math.random() * 80}ms`,
    ].join(";");

    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 1200);
  }
}

function initIntro() {
  const intro = select("#intro");
  const button = select("#enterSite");

  if (!intro || !button) {
    document.body.classList.remove("intro-active");
    return;
  }

  const replayRequested =
    new URLSearchParams(window.location.search).get("intro") === "1";

  if (replayRequested) {
    sessionStorage.removeItem("entered-bullea");
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.hash,
    );
  }

  if (!replayRequested && (location.hash || sessionStorage.getItem("entered-bullea"))) {
    intro.hidden = true;
    document.body.classList.remove("intro-active");
    return;
  }

  const behind = selectAll("main, footer, .skip-link");
  behind.forEach((element) => { element.inert = true; });
  button.focus({ preventScroll: true });

  button.addEventListener(
    "click",
    () => {
      const transitionDelay = reducedMotionQuery.matches ? 0 : 620;
      const completionDelay = reducedMotionQuery.matches ? 0 : 1220;

      button.disabled = true;
      button.classList.add("open");
      createDoorConfetti(button);
      burst(window.innerWidth / 2, window.innerHeight / 2, 34);

      window.setTimeout(() => intro.classList.add("entering"), transitionDelay);
      window.setTimeout(() => {
        intro.hidden = true;
        document.body.classList.remove("intro-active");
        behind.forEach((element) => { element.inert = false; });
        sessionStorage.setItem("entered-bullea", "1");
        select("#top")?.focus({ preventScroll: true });
      }, completionDelay);
    },
    { once: true },
  );
}

function observeRevealElements(parent = document) {
  const elements = selectAll(".reveal:not(.visible)", parent);

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
  }

  elements.forEach((element) => revealObserver.observe(element));
}

function initHeroParallax() {
  const hero = select(".hero");
  if (!hero) return;
  let frame = 0;
  let x, y;

  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    hero.classList.remove("is-tracking");
    hero.style.removeProperty("--hero-bg-x");
    hero.style.removeProperty("--hero-bg-y");
  };

  function move() {
    frame = 0;
    const rect = hero.getBoundingClientRect();
    const offset = (value) => Math.max(-1, Math.min(1, value * 2 - 1));
    hero.style.setProperty("--hero-bg-x", offset((x - rect.left) / rect.width) * -29 + "px");
    hero.style.setProperty("--hero-bg-y", offset((y - rect.top) / rect.height) * -19 + "px");
  }

  function follow(point) {
    if (reducedMotionQuery.matches) return;
    x = point.clientX;
    y = point.clientY;
    if (!frame) frame = requestAnimationFrame(move);
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch") follow(event);
  });
  hero.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") reset();
  });

  // Keep native scrolling and pinch zoom available over the photograph.
  const touch = (event) => {
    if (event.touches.length !== 1 || reducedMotionQuery.matches) return reset();
    if (event.target.closest("a")) return;
    if (event.type === "touchstart") hero.classList.add("is-tracking");
    follow(event.touches[0]);
  };
  hero.addEventListener("touchstart", touch, { passive: true });
  hero.addEventListener("touchmove", touch, { passive: true });
  hero.addEventListener("touchend", reset, { passive: true });
  hero.addEventListener("touchcancel", reset, { passive: true });
  reducedMotionQuery.addEventListener("change", reset);
}

function initTiltCards() {
  selectAll("[data-tilt]").forEach((card) => {
    let animationFrame = 0;

    card.addEventListener("pointermove", (event) => {
      if (reducedMotionQuery.matches) return;
      if (animationFrame) window.cancelAnimationFrame(animationFrame);

      animationFrame = window.requestAnimationFrame(() => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.transform = `rotateY(${x * 8}deg) rotateX(${y * -8}deg)`;
      });
    });

    card.addEventListener("pointerleave", () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      card.style.removeProperty("transform");
    });
  });
}

function initAtelierViewer() {
  const viewer = select("#atelierViewer");
  const windowElement = select(".atelier-window", viewer || document);

  if (!viewer || !windowElement) return;

  viewer.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  viewer.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  let dragging = false;
  let dragStart = 0;
  let initialScroll = 0;
  let panFrame = 0;
  let panDirection = 0;

  const stopPanning = () => {
    panDirection = 0;
    if (panFrame) window.cancelAnimationFrame(panFrame);
    panFrame = 0;
  };

  const pan = () => {
    if (!panDirection) return;
    windowElement.scrollLeft += panDirection * 16;
    panFrame = window.requestAnimationFrame(pan);
  };

  selectAll("[data-pan]", viewer).forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      stopPanning();
      panDirection = Number(button.dataset.pan);
      pan();
    });

    ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(
      (eventName) => {
        button.addEventListener(eventName, stopPanning);
      },
    );
  });

  windowElement.addEventListener("pointerdown", (event) => {
    dragging = true;
    dragStart = event.clientX;
    initialScroll = windowElement.scrollLeft;
    windowElement.setPointerCapture(event.pointerId);
  });

  windowElement.addEventListener("pointermove", (event) => {
    if (dragging)
      windowElement.scrollLeft = initialScroll - (event.clientX - dragStart);
  });

  ["pointerup", "pointercancel"].forEach((eventName) => {
    windowElement.addEventListener(eventName, () => {
      dragging = false;
    });
  });

  windowElement.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    windowElement.scrollBy({
      left: event.key === "ArrowLeft" ? -140 : 140,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  });
}

function initProductDeck() {
  const deck = select("#cardDeck");
  const previewImage = select("#deckPreviewImg");
  const previewTitle = select("#deckPreviewTitle");
  const previewText = select("#deckPreviewText");

  if (!deck || !previewImage || !previewTitle || !previewText) return;

  const cards = selectAll(".deck-card", deck);

  const positions = ["mobile-center", "mobile-right", "mobile-left"];
  const preview = select(".deck-preview", deck);
  let active = cards.findIndex((card) => card.classList.contains("active"));

  // The descriptions share one grid cell, sized by the longest text at this width.
  const descriptions = cards.map((card, index) => {
    if (index === active) return previewText;
    const text = document.createElement("p");
    text.textContent = card.dataset.text;
    text.setAttribute("aria-hidden", "true");
    previewText.parentElement.append(text);
    return text;
  });

  // Decode the two other photos as the deck approaches the viewport.
  if ("IntersectionObserver" in window) {
    const warmup = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      warmup.disconnect();
      for (const card of cards) {
        if (card.classList.contains("active")) continue;
        const photo = new Image();
        photo.src = card.dataset.img;
        photo.decode?.().catch(() => {});
      }
    }, { rootMargin: "400px" });
    warmup.observe(deck);
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (index === active) return;
      cards.forEach((item, i) => {
        const previous = positions[(i - active + cards.length) % cards.length];
        const next = positions[(i - index + cards.length) % cards.length];
        item.classList.replace(previous, next);
        item.classList.toggle("leaving", i === active);
        item.classList.toggle("active", i === index);
        item.setAttribute("aria-pressed", String(i === index));
      });

      descriptions[active].setAttribute("aria-hidden", "true");
      descriptions[index].removeAttribute("aria-hidden");
      active = index;
      previewImage.src = card.dataset.img;
      previewImage.alt = `Savon ${card.dataset.title}`;
      previewTitle.textContent = card.dataset.title;

      // Keep the preview moving smoothly if another tap arrives mid-transition.
      if (!reducedMotionQuery.matches && !preview.getAnimations().length) {
        preview.animate(
          [{ opacity: .62, transform: "translateX(12px)" }, { opacity: 1, transform: "none" }],
          { duration: 550, easing: "cubic-bezier(.22,.65,.3,1)" },
        );
      }
    });
  });
}

const currency = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

function productCard(product, index) {
  const article = document.createElement("article");
  article.className = `shop-card reveal${index >= 3 ? " mobile-extra" : ""}`;
  article.innerHTML = `
    <div class="product-art">
      <img src="${product.image}" alt="Savon ${product.name}" width="600" height="600" loading="lazy" decoding="async">
    </div>
    <h2 class="shop-card-title">${product.name}</h2>
    <p>${product.description}</p>
    <p><strong>Ingrédients :</strong> ${product.ingredients}</p>
    <span class="price">${currency.format(product.price)}</span>
    <button class="btn primary" type="button" data-product="${index}">Vue rapide</button>
  `;
  return article;
}

function renderShop() {
  const grid = select("#shopGrid");

  if (!grid) return;

  const fragment = document.createDocumentFragment();
  products.forEach((product, index) =>
    fragment.append(productCard(product, index)),
  );
  grid.replaceChildren(fragment);
  observeRevealElements(grid);
}

function initShopToggle() {
  const grid = select("#shopGrid");
  const button = select("#shopToggle");

  if (!grid || !button) return;

  button.addEventListener("click", () => {
    const expanded = !grid.classList.contains("expanded");
    grid.classList.toggle("expanded", expanded);
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded
      ? "Masquer les 3 derniers savons"
      : "Afficher les 3 autres savons";
  });
}

function initProductModal() {
  const modal = select("#modal");
  const modalBody = select("#modalBody");
  const closeButton = select("#modalClose");

  if (!modal || !modalBody || !closeButton) return;

  let trigger = null;

  const closeModal = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    trigger?.focus();
  };

  const openModal = (product, button) => {
    trigger = button;
    modalBody.innerHTML = `
      <h2 id="modalTitle">${product.name}</h2>
      <div class="product-art">
        <img src="${product.image}" alt="Savon ${product.name}" width="600" height="600">
      </div>
      <p>${product.description}</p>
      <p><strong>Ingrédients :</strong> ${product.ingredients}</p>
      <p class="price">${currency.format(product.price)} — produit fictif</p>
      <button class="btn primary" type="button" data-close-modal>Fermer</button>
    `;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalBody.parentElement.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  };

  document.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element
        ? event.target.closest("[data-product]")
        : null;
    if (!button) return;
    openModal(products[Number(button.dataset.product)], button);
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (
      event.target === modal ||
      (event.target instanceof Element &&
        event.target.closest("[data-close-modal]"))
    ) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("show")) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusableElements = selectAll(
      'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modal,
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) return;

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });
}

function initDemoForm() {
  const form = select("#contactForm");
  const status = select("#contactStatus");

  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.hidden = false;
    status.focus({ preventScroll: true });
  });

  form.addEventListener("input", () => {
    status.hidden = true;
  });
}

function initBubbles() {
  const canvas = select("#bubble-canvas");
  const context = canvas?.getContext("2d");

  if (!canvas || !context) {
    if (canvas) canvas.hidden = true;
    return;
  }

  const bubbles = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  let resizePending = true;
  let animationFrame = 0;

  const createBubble = () => ({
    x: Math.random() * width,
    y: height + 20 + Math.random() * 100,
    radius: 8 + Math.random() * 16,
    speed: 0.28 + Math.random() * 0.38,
    drift: (Math.random() - 0.5) * 0.18,
  });

  // The mobile browser toolbar can trigger several resizes per frame.
  const resize = () => {
    resizePending = false;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const nextWidth = window.innerWidth;
    const nextHeight = window.innerHeight;
    if (!nextWidth || !nextHeight ||
        (width === nextWidth && height === nextHeight && pixelRatio === ratio)) return;
    for (const bubble of bubbles) {
      bubble.x *= nextWidth / width;
      bubble.y *= nextHeight / height;
    }
    const firstDraw = width === 0;
    width = nextWidth;
    height = nextHeight;
    pixelRatio = ratio;
    const pixelsX = Math.round(width * ratio);
    const pixelsY = Math.round(height * ratio);
    if (canvas.width !== pixelsX) canvas.width = pixelsX;
    if (canvas.height !== pixelsY) canvas.height = pixelsY;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const total = width <= 700 || (width <= 1000 && height <= 520) ? 8 : 18;
    if (bubbles.length > total) bubbles.length = total;
    while (bubbles.length < total) {
      const bubble = createBubble();
      if (firstDraw) bubble.y = Math.random() * height;
      bubbles.push(bubble);
    }
  };

  // Paint the highlight once, then reuse it at each bubble's size.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 96;
  const paint = sprite.getContext("2d");
  const gradient = paint.createRadialGradient(34, 32, 2, 48, 48, 47);
  gradient.addColorStop(0, "rgba(255,255,255,.82)");
  gradient.addColorStop(.55, "rgba(171,229,255,.24)");
  gradient.addColorStop(1, "rgba(255,170,215,.08)");
  paint.fillStyle = gradient;
  paint.arc(48, 48, 47, 0, Math.PI * 2);
  paint.fill();
  paint.strokeStyle = "rgba(255,255,255,.62)";
  paint.lineWidth = 2;
  paint.stroke();

  const drawBubble = ({ x, y, radius }) => {
    context.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
  };

  const drawParticles = (step) => {
    if (!bubbleParticles.length) return;
    bubbleParticles = bubbleParticles.filter((particle) => particle.life > 0);

    bubbleParticles.forEach((particle) => {
      particle.x += particle.velocityX * step;
      particle.y += particle.velocityY * step;
      particle.life -= 0.05 * step;
      context.globalAlpha = Math.max(0, particle.life);
      context.fillStyle = "rgba(255,255,255,.9)";
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
  };

  // Keep the 60 Hz speed on faster displays and avoid repainting duplicate frames.
  const interval = 1000 / 60;
  let previous, nextPaint;
  const draw = (now) => {
    animationFrame = window.requestAnimationFrame(draw);
    if (now < nextPaint - 0.5 && !resizePending) return;
    const step = previous == null ? 1 : Math.min(2, (now - previous) / interval);
    previous = now;
    if (nextPaint < now - interval || nextPaint > now + 0.5) nextPaint = now;
    nextPaint += interval;
    if (resizePending) resize();
    context.clearRect(0, 0, width, height);

    bubbles.forEach((bubble) => {
      bubble.y -= bubble.speed * step;
      bubble.x += bubble.drift * step;
      if (bubble.y < bubble.radius * -2) Object.assign(bubble, createBubble());
      drawBubble(bubble);
    });

    drawParticles(step);
  };

  window.addEventListener("resize", () => { resizePending = true; }, { passive: true });
  document.addEventListener("click", (event) => {
    if (!animationFrame) return;
    if (
      event.target instanceof Element &&
      event.target.closest("a,button,input,textarea,label")
    )
      return;

    let index = -1;

    for (
      let bubbleIndex = bubbles.length - 1;
      bubbleIndex >= 0;
      bubbleIndex -= 1
    ) {
      const bubble = bubbles[bubbleIndex];
      const distance = Math.hypot(
        event.clientX - bubble.x,
        event.clientY - bubble.y,
      );

      if (distance < bubble.radius + 10) {
        index = bubbleIndex;
        break;
      }
    }

    if (index < 0) return;

    const [bubble] = bubbles.splice(index, 1);
    playPopSound();
    burst(bubble.x, bubble.y);
    bubbles.push(createBubble());
  });

  const synchronizeAnimation = () => {
    const pause = document.hidden || reducedMotionQuery.matches ||
      document.body.matches(".intro-active, .menu-open, .modal-open");
    if (pause) {
      if (!animationFrame) return;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      context.clearRect(0, 0, width, height);
    } else if (!animationFrame) {
      previous = null;
      nextPaint = 0;
      animationFrame = window.requestAnimationFrame(draw);
    }
  };
  new MutationObserver(synchronizeAnimation).observe(document.body, {
    attributes: true, attributeFilter: ["class"],
  });
  document.addEventListener("visibilitychange", synchronizeAnimation);
  reducedMotionQuery.addEventListener("change", synchronizeAnimation);
  synchronizeAnimation();
}

function init() {
  initNavigation();
  initIntro();
  observeRevealElements();
  initHeroParallax();
  initTiltCards();
  initAtelierViewer();
  initProductDeck();
  renderShop();
  initShopToggle();
  initProductModal();
  initDemoForm();
  const soaps = select(".contact-soaps");
  if (soaps && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      soaps.classList.toggle("paused", !entry.isIntersecting);
    }, { rootMargin: "96px" }).observe(soaps);
  }
  initBubbles();
}

document.addEventListener("DOMContentLoaded", init);

// Copyright © 2026 RZU Informatique.
