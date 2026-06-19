/* ===============================
   RAED MASRI — VIDEO EDITOR PORTFOLIO
   Edit portfolio videos here
================================= */

const videos = [
  {
    title: "ChatGPT Documentary Intro",
    year: "2025",
    category: "AI Company Documentary",
    description:
      "A cinematic 20-second documentary intro about the history of ChatGPT and OpenAI, edited with fast pacing, dramatic sound design, clean motion graphics, and a hook-driven structure built to pull viewers into the story.",
    tags: ["AI Documentary", "Company History", "Cinematic Intro", "Sound Design"],
    videoUrl: "https://youtu.be/WjGbXnCPxpk",
    thumbnail: "assets/thumbs/chatgpt.png"
  },
  {
    title: "Coca-Cola Documentary Intro",
    year: "2025",
    category: "Brand History Documentary",
    description:
      "A 40-second documentary-style intro about the history of Coca-Cola, inspired by the MagnatesMedia editing style and rebuilt with engaging pacing, bold visuals, motion graphics, music-driven tension, and premium brand storytelling.",
    tags: ["Brand Documentary", "MagnatesMedia Style", "Motion Graphics", "Storytelling"],
    videoUrl: "https://youtu.be/HoCuOTET3kE",
    thumbnail: "assets/thumbs/magnatesmedia.png"
  },
  {
    title: "Geopolitical War Documentary Intro",
    year: "2025",
    category: "War Documentary Intro",
    description:
      "A high-stakes 40-second war documentary intro centered on a geopolitical conflict story, edited with dark cinematic pacing, intense sound design, dramatic visuals, and a serious documentary tone built to create curiosity fast.",
    tags: ["War Documentary", "Geopolitics", "Cinematic Editing", "Tension"],
    videoUrl: "https://youtu.be/yzAc5S0jFM0",
    thumbnail: "assets/thumbs/ali.png"
  },
  {
  title: "Sony Company Documentary Intro",
  year: "2025",
  category: "Brand History Documentary",
  description:
    "A long-form documentary intro about the history of Sony, edited with cinematic pacing, premium visuals, motion graphics, sound design, and a hook-driven structure built to make the company story feel sharp, modern, and engaging.",
  tags: ["Sony Documentary", "Company History", "Motion Graphics", "Cinematic Intro"],
  videoUrl: "https://youtu.be/yqdNfS-IyPE",
  thumbnail: "assets/thumbs/sony.png"
  },
  {
    title: "Kallaway-Style Creator Edit",
    year: "2025",
    category: "Creator Style Edit",
    description:
      "A short creator-focused edit inspired by Kallaway’s fast, clean, business-content editing style, using sharp cuts, visual emphasis, smooth pacing, and simple motion to make the message feel clear and premium.",
    tags: ["Creator Edit", "Kallaway Style", "Business Content", "Clean Pacing"],
    videoUrl: "https://youtu.be/eVSa5ZIr8hI",
    thumbnail: "assets/thumbs/kallaway.png"
  },
  {
    title: "Devin Jatho Nexus Short-Form Edit",
    year: "2025",
    category: "Short-Form Business Reel",
    description:
      "A short-form edit of Devin Jatho talking about his company Nexus, edited with clear captions, tight pacing, b-roll support, punchy cuts, and a business-focused structure designed to keep the message simple and persuasive.",
    tags: ["Short-Form", "Business Reel", "Captions", "Founder Content"],
    videoUrl: "https://youtube.com/shorts/Ly205gQryd8?feature=share",
    thumbnail: "assets/thumbs/nexus.png"
  },
  {
    title: "ChatGPT Content Ideas Reel",
    year: "2025",
    category: "Short-Form Talking Head",
    description:
      "A short-form talking-head edit featuring Joseph explaining how to get content ideas from ChatGPT, edited with readable captions, animated emphasis, quick cuts, and clear pacing that helps viewers understand and apply the advice fast.",
    tags: ["Talking Head", "ChatGPT Tips", "Captions", "Educational Reel"],
    videoUrl: "https://youtube.com/shorts/gV1Olh0LW4k?feature=share",
    thumbnail: "assets/thumbs/joseph.png"
  },
  {
    title: "How to Handle Video Editing Clients",
    year: "2025",
    category: "Short-Form Editor Education",
    description:
      "A short-form educational reel featuring Joseph explaining how to deal with a video editing client, edited with strong pacing, clean captions, visual emphasis, and a clear structure that makes the advice easy to follow.",
    tags: ["Video Editing Tips", "Client Advice", "Short-Form", "Captions"],
    videoUrl: "https://youtube.com/shorts/6A_yA-L0hLk?feature=share",
    thumbnail: "assets/thumbs/joseph2.png"
  }
];
/* ===============================
   RAED MASRI — VIDEO EDITOR PORTFOLIO
   Edit portfolio videos here
================================= */

/*
  HOW TO USE YOUTUBE VIDEOS:

  You can use any of these formats:

  videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
  videoUrl: "https://youtu.be/YOUR_VIDEO_ID"
  videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
  videoUrl: "https://www.youtube.com/shorts/YOUR_VIDEO_ID"

  For best speed:
  - Use YouTube for the actual video.
  - Keep the thumbnail as a local image.
  - Do not use videoFile for large portfolio videos.
*/
/*
const videos = [
  {
    title: "YouTube Documentary Edit",
    year: "2025",
    category: "Long-Form Documentary",
    description:
      "A documentary-style edit built to hold attention, make the story easy to follow, and keep viewers engaged through pacing, visuals, and sound.",
    tags: ["Documentary", "Motion", "Sound Design", "Story"],

    // Replace this with your real YouTube link:
    videoUrl: "https://www.youtube.com/watch?v=YOUR_FIRST_VIDEO_ID",

    // Keep this as a lightweight local thumbnail:
    thumbnail: "assets/thumbs/chatgpt.png"
  },
  {
    title: "MagnatesMedia-Style Documentary",
    year: "2025",
    category: "YouTube Edit",
    description:
      "A long-form YouTube edit built with engaging graphics, punchy sound, motion accents, and structure that keeps the message clear.",
    tags: ["YouTube", "Documentary", "Motion Graphics", "Pacing"],

    // Replace this with your real YouTube link:
    videoUrl: "https://www.youtube.com/watch?v=YOUR_SECOND_VIDEO_ID",

    thumbnail: "assets/thumbs/magnatesmedia.png"
  },
  {
    title: "Talking Head Reel",
    year: "2025",
    category: "Short-Form Reel",
    description:
      "A high-energy talking-head reel with clear captions, b-roll support, animated emphasis, and pacing designed to move viewers through the message.",
    tags: ["Reels", "Captions", "B-Roll", "Short-Form"],

    // Replace this with your real YouTube link:
    videoUrl: "https://www.youtube.com/watch?v=YOUR_THIRD_VIDEO_ID",

    thumbnail: "assets/thumbs/joseph.png"
  },
  {
    title: "YouTube Talking Head Edit",
    year: "2025",
    category: "Long-Form YouTube",
    description:
      "A polished YouTube edit with jump cuts, b-roll, zooms, audio cleanup, and clean pacing that makes the content easier to watch and understand.",
    tags: ["YouTube", "B-Roll", "Audio Cleanup", "Pacing"],

    // Replace this with your real YouTube link:
    videoUrl: "https://www.youtube.com/watch?v=YOUR_FOURTH_VIDEO_ID",

    thumbnail: "assets/thumbs/youtube-edit.svg"
  }
];
*/
const selectors = {
  videoGrid: "#videoGrid",
  modal: "#videoModal",
  videoFrame: "#videoFrame",
  closeModal: "[data-close-modal]",
  navToggle: "[data-nav-toggle]",
  nav: "[data-nav]",
  year: "#year",
  reveal: ".reveal"
};

const videoGrid = document.querySelector(selectors.videoGrid);
const modal = document.querySelector(selectors.modal);
const videoFrame = document.querySelector(selectors.videoFrame);
const closeButtons = document.querySelectorAll(selectors.closeModal);
const navToggle = document.querySelector(selectors.navToggle);
const nav = document.querySelector(selectors.nav);
const yearElement = document.querySelector(selectors.year);

let previouslyFocusedElement = null;

/* -------------------------------
   Helpers
-------------------------------- */

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isSelfHostedVideo(src) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);
}

function getVideoType(src) {
  if (/\.webm(\?.*)?$/i.test(src)) return "video/webm";
  if (/\.ogg(\?.*)?$/i.test(src)) return "video/ogg";
  return "video/mp4";
}

function getPlayableSource(video) {
  return video.videoUrl || video.videoFile || "";
}

function isYouTubeUrl(src) {
  return /youtube\.com|youtu\.be/i.test(src);
}

function getYouTubeVideoId(src) {
  if (!src || typeof src !== "string") return null;

  try {
    const url = new URL(src);

    if (url.hostname.includes("youtube.com")) {
      if (url.pathname.startsWith("/embed/")) {
        return url.pathname.split("/embed/")[1]?.split("/")[0] || null;
      }

      if (url.pathname.startsWith("/shorts/")) {
        return url.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      }

      if (url.pathname.startsWith("/watch")) {
        return url.searchParams.get("v");
      }
    }

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").split("?")[0] || null;
    }
  } catch {
    /*
      Fallback for unusual YouTube strings.
      This tries to extract common 11-character YouTube IDs.
    */
    const match = src.match(/(?:v=|\/embed\/|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  return null;
}

function getYouTubeWatchUrl(src) {
  const videoId = getYouTubeVideoId(src);

  if (!videoId) {
    return src;
  }

  return `https://www.youtube.com/watch?v=${videoId}`;
}

function getEmbedUrl(src) {
  if (!isYouTubeUrl(src)) {
    return src;
  }

  const videoId = getYouTubeVideoId(src);

  if (!videoId) {
    return src;
  }

  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1"
  });

  if (window.location.origin && window.location.origin !== "null") {
    params.set("origin", window.location.origin);
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

/* -------------------------------
   Portfolio cards
-------------------------------- */

function createVideoCard(video) {
  const article = document.createElement("article");
  article.className = "video-card reveal";

  const title = escapeHTML(video.title);
  const source = escapeHTML(getPlayableSource(video));
  const thumbnail = escapeHTML(video.thumbnail);
  const category = escapeHTML(video.category);
  const year = escapeHTML(video.year);
  const description = escapeHTML(video.description);

  const thumbnailMarkup = video.videoFile
    ? `
      <video muted loop playsinline preload="metadata" poster="${thumbnail}" class="video-thumb-video">
        <source src="${escapeHTML(video.videoFile)}" type="${getVideoType(video.videoFile)}" />
      </video>
    `
    : `
      <img src="${thumbnail}" alt="${title} thumbnail" loading="lazy" />
    `;

  const tagsMarkup = video.tags
    .map(tag => `<span>${escapeHTML(tag)}</span>`)
    .join("");

  article.innerHTML = `
    <div class="video-thumb" data-video="${source}" role="button" tabindex="0" aria-label="Play ${title}">
      ${thumbnailMarkup}
      <button class="play-btn" type="button" aria-label="Play ${title}">
        <span aria-hidden="true">▶</span>
      </button>
    </div>

    <div class="video-info">
      <div class="video-meta" aria-label="Project details">
        <span>${category}</span>
        <span>${year}</span>
      </div>

      <h3>${title}</h3>
      <p>${description}</p>

      <div class="video-tags" aria-label="Project skills">
        ${tagsMarkup}
      </div>

      <button class="btn btn-secondary watch-link" data-video="${source}" type="button">
  ${video.videoUrl ? "Watch on YouTube" : "Watch Edit"}
</button>
    </div>
  `;

  return article;
}

function renderVideos() {
  if (!videoGrid) return;

  const fragment = document.createDocumentFragment();

  videos.forEach(video => {
    fragment.appendChild(createVideoCard(video));
  });

  videoGrid.innerHTML = "";
  videoGrid.appendChild(fragment);
}

/* -------------------------------
   Modal
-------------------------------- */

function setModalTitle(src) {
  const modalTitle = document.querySelector("#modalTitle");
  if (!modalTitle) return;

  const matchingVideo = videos.find(video => getPlayableSource(video) === src);
  modalTitle.textContent = matchingVideo ? matchingVideo.title : "Portfolio video";
}

function openModal(src) {
  if (!modal || !videoFrame || !src) return;

  previouslyFocusedElement = document.activeElement;
  setModalTitle(src);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (isSelfHostedVideo(src)) {
    videoFrame.innerHTML = `
      <video controls autoplay playsinline preload="metadata">
        <source src="${escapeHTML(src)}" type="${getVideoType(src)}" />
        Your browser does not support the video tag.
      </video>
    `;
  } else if (isYouTubeUrl(src)) {
    videoFrame.innerHTML = `
      <iframe
        src="${escapeHTML(getEmbedUrl(src))}"
        title="Portfolio video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    `;
  } else {
    videoFrame.innerHTML = `
      <iframe
        src="${escapeHTML(src)}"
        title="Portfolio video player"
        allow="autoplay; fullscreen; picture-in-picture"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    `;
  }

  const closeButton = modal.querySelector("[data-close-modal]");
  closeButton?.focus();
}

function closeModal() {
  if (!modal || !videoFrame || !modal.classList.contains("is-open")) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  videoFrame.innerHTML = "";

  if (previouslyFocusedElement instanceof HTMLElement) {
    previouslyFocusedElement.focus();
  }

  previouslyFocusedElement = null;
}

function handleVideoTrigger(event) {
  const trigger = event.target.closest("[data-video]");
  if (!trigger) return;

  event.preventDefault();
  openModal(trigger.dataset.video);
}

function handleVideoKeyboard(event) {
  const trigger = event.target.closest?.("[data-video]");
  if (!trigger) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openModal(trigger.dataset.video);
  }
}

/* -------------------------------
   Thumbnail previews
-------------------------------- */

function setupThumbnailPreviews() {
  document.querySelectorAll(".video-thumb").forEach(thumb => {
    const previewVideo = thumb.querySelector("video");
    if (!previewVideo) return;

    thumb.addEventListener("mouseenter", () => {
      previewVideo.play().catch(() => {});
    });

    thumb.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });

    thumb.addEventListener("focusin", () => {
      previewVideo.play().catch(() => {});
    });

    thumb.addEventListener("focusout", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
  });
}

/* -------------------------------
   Navigation
-------------------------------- */

function toggleNavigation() {
  if (!nav || !navToggle) return;

  const isOpen = nav.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

function closeNavigation() {
  if (!nav || !navToggle) return;

  nav.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
}

function setupNavigation() {
  if (!nav || !navToggle) return;

  navToggle.addEventListener("click", toggleNavigation);

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("click", event => {
    const clickedInsideNav = nav.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeNavigation();
    }
  });
}

/* -------------------------------
   Events
-------------------------------- */

function setupModalEvents() {
  document.addEventListener("click", handleVideoTrigger);
  document.addEventListener("keydown", handleVideoKeyboard);

  closeButtons.forEach(button => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      closeNavigation();
    }
  });
}

/* -------------------------------
   Reveal animations
-------------------------------- */

function setupRevealAnimations() {
  const reveals = document.querySelectorAll(selectors.reveal);

  if (!("IntersectionObserver" in window)) {
    reveals.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  reveals.forEach(element => observer.observe(element));
}

/* -------------------------------
   Footer year
-------------------------------- */

function setCurrentYear() {
  if (!yearElement) return;
  yearElement.textContent = new Date().getFullYear();
}

/* -------------------------------
   Init
-------------------------------- */

function init() {
  renderVideos();
  setupThumbnailPreviews();
  setupNavigation();
  setupModalEvents();
  setupRevealAnimations();
  setCurrentYear();
}

document.addEventListener("DOMContentLoaded", init);