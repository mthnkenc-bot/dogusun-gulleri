(function (root) {
  "use strict";

  var svgSeq = 0;

  function nextId(prefix) {
    svgSeq += 1;
    return prefix + "-" + svgSeq;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDialogueText(str) {
    return escapeHtml(str).replace(/_{3,}/g, '<span class="dialogue-blank" aria-label="boşluk">?</span>');
  }

  function hasBlank(str) {
    return /_{3,}/.test(String(str == null ? "" : str));
  }

  /* ------------------------------------------------------------------
   * 10 Minimalist Editorial Bust Archetypes (viewBox="0 0 64 64")
   * Crisp geometric silhouettes: alabaster, slate, obsidian + restrained crimson.
   * ------------------------------------------------------------------ */

  var AVATAR_ART = {
    man: function () {
      return (
        /* Hair cap */
        '<path d="M21 27c0-7.6 4.8-12.5 11-12.5s11 4.9 11 12.5c0-3.2-2.8-6.4-6.4-6.4H27.2C23.5 20.6 21 23.6 21 27z" fill="#9BA2B2"/>' +
        /* Head silhouette */
        '<path d="M22.5 26.5c0-5.4 4.2-9 9.5-9s9.5 3.6 9.5 9c0 6.6-4.2 12-9.5 12s-9.5-5.4-9.5-12z" fill="#E8E6E1"/>' +
        /* Architectural hair side sweep */
        '<path d="M22.2 25.5c.4-5.2 4.3-8.6 9.8-8.6 3.7 0 6.9 1.6 8.5 4.4-2.5-.9-5.6-1.3-8.9-1.1-4.1.3-7.3 2.1-9.4 5.3z" fill="#4B5263"/>' +
        /* Neck */
        '<rect x="28.2" y="36.5" width="7.6" height="8" rx="2" fill="#E8E6E1"/>' +
        /* Broad structured shoulders */
        '<path d="M9.5 64v-4.2c0-8.6 6.8-14.6 15.8-15.8L32 52.8l6.7-8.8c9 1.2 15.8 7.2 15.8 15.8V64H9.5z" fill="#9BA2B2"/>' +
        /* Crisp shirt V */
        '<path d="M24.2 44.2L32 58.6l7.8-14.4L36 42.6 32 45.2l-4-2.6-3.8 1.6z" fill="#E8E6E1"/>' +
        /* Subtle lapel lines */
        '<path d="M24.2 44.2l-3.4 4.4 5.1 3.4M39.8 44.2l3.4 4.4-5.1 3.4" fill="none" stroke="#1E2129" stroke-width="1.35" stroke-linejoin="round"/>' +
        /* Restrained crimson tie */
        '<path d="M30.1 45.2h3.8l-.8 3.2h-2.2l-.8-3.2zM30.9 48.6h2.2l1.1 10.6L32 62l-2.2-2.8 1.1-10.6z" fill="#D92632"/>'
      );
    },

    woman: function () {
      return (
        /* Sleek bob back silhouette */
        '<path d="M18.8 31.2c0-10.6 5.6-17.2 13.2-17.2s13.2 6.6 13.2 17.2c0 5.4-1.5 9.8-3.4 11.4H22.2c-1.9-1.6-3.4-6-3.4-11.4z" fill="#9BA2B2"/>' +
        /* Face plane */
        '<path d="M23.2 26.8c0-5 3.9-8.8 8.8-8.8s8.8 3.8 8.8 8.8c0 6.2-3.9 11.3-8.8 11.3s-8.8-5.1-8.8-11.3z" fill="#E8E6E1"/>' +
        /* Clean diagonal side part */
        '<path d="M23 26.2c.6-5.2 4.3-8.7 9.2-8.7 3.8 0 7.1 2 8.4 5.3-3.2-.6-6.2-1.8-8.2-3.8-2.4 3.4-5.6 5.8-9.4 7.2z" fill="#4B5263"/>' +
        /* Neck */
        '<rect x="28.6" y="36.2" width="6.8" height="8.5" rx="2" fill="#E8E6E1"/>' +
        /* Graceful shoulders */
        '<path d="M11.5 64v-3.5c0-8.6 6.4-14.6 15.2-16l5.3 5.2 5.3-5.2c8.8 1.4 15.2 7.4 15.2 16V64H11.5z" fill="#4B5263"/>' +
        /* Boat-neck collar trim */
        '<path d="M21.5 45.8c3 3.4 6.6 5.2 10.5 5.2s7.5-1.8 10.5-5.2" fill="none" stroke="#E8E6E1" stroke-width="2" stroke-linecap="round"/>' +
        /* Minimal crimson scarf accent */
        '<path d="M26.2 43.2c1.8 2 3.8 3 5.8 3s4-1 5.8-3l1.4 3.2c-2.2 1.8-4.7 2.8-7.2 2.8s-5-1-7.2-2.8l1.4-3.2z" fill="#D92632"/>' +
        '<path d="M35.2 46.8l3.2 8.2-3.4-1.2-1.8-6.4z" fill="#D92632" opacity="0.88"/>'
      );
    },

    engineer: function () {
      return (
        /* Headset headband arc */
        '<path d="M19.8 27.5c0-7.6 5.4-13.2 12.2-13.2s12.2 5.6 12.2 13.2" fill="none" stroke="#9BA2B2" stroke-width="2.4" stroke-linecap="round"/>' +
        /* Short architectural hair */
        '<path d="M22.2 25.4c0-5.8 4.2-9.6 9.8-9.6s9.8 3.8 9.8 9.6h-19.6z" fill="#4B5263"/>' +
        /* Head */
        '<path d="M22.8 26.8c0-5.2 4.1-8.8 9.2-8.8s9.2 3.6 9.2 8.8c0 6.2-4.1 11.4-9.2 11.4s-9.2-5.2-9.2-11.4z" fill="#E8E6E1"/>' +
        /* Fringe */
        '<path d="M22.8 24.4c1.2-4.2 4.8-6.7 9.4-6.7 3.8 0 7.1 1.6 8.8 4.6-3.1-1-6.5-1.2-9.8-.5-3 .6-5.8 1.5-8.4 2.6z" fill="#4B5263"/>' +
        /* Minimalist geometric glasses frame */
        '<rect x="24.2" y="25.2" width="6.4" height="4.4" rx="1.6" fill="none" stroke="#1E2129" stroke-width="1.3"/>' +
        '<rect x="33.4" y="25.2" width="6.4" height="4.4" rx="1.6" fill="none" stroke="#1E2129" stroke-width="1.3"/>' +
        '<line x1="30.6" y1="27.2" x2="33.4" y2="27.2" stroke="#1E2129" stroke-width="1.3"/>' +
        /* Earcups */
        '<rect x="18.2" y="24.8" width="4.4" height="8.2" rx="2.1" fill="#4B5263" stroke="#E8E6E1" stroke-width="0.9"/>' +
        '<rect x="41.4" y="24.8" width="4.4" height="8.2" rx="2.1" fill="#4B5263" stroke="#E8E6E1" stroke-width="0.9"/>' +
        /* Boom mic + crimson live dot */
        '<path d="M43.2 31.8c-1.4 3.4-4.8 4.8-8.6 4.6" fill="none" stroke="#9BA2B2" stroke-width="1.5" stroke-linecap="round"/>' +
        '<circle cx="33.6" cy="36.3" r="1.6" fill="#D92632"/>' +
        /* Neck */
        '<rect x="28.4" y="37" width="7.2" height="7.5" rx="2" fill="#E8E6E1"/>' +
        /* Structured crewneck / hoodie shoulders */
        '<path d="M10.5 64v-4.2c0-8.4 6.6-14.4 15.6-15.6h11.8c9 1.2 15.6 7.2 15.6 15.6V64h-43z" fill="#9BA2B2"/>' +
        /* Inner dark collar ring */
        '<path d="M24.8 44.2c1.8 3.2 4.4 4.8 7.2 4.8s5.4-1.6 7.2-4.8" fill="none" stroke="#1E2129" stroke-width="1.6"/>' +
        /* Zip line */
        '<line x1="32" y1="49" x2="32" y2="64" stroke="#1E2129" stroke-width="1.3"/>' +
        /* Crimson drawcord/node accent */
        '<circle cx="32" cy="52" r="1.4" fill="#D92632"/>'
      );
    },

    barista: function () {
      return (
        /* Rolled beanie */
        '<path d="M21.2 25.2c0-7.2 4.8-12 10.8-12s10.8 4.8 10.8 12H21.2z" fill="#4B5263"/>' +
        '<rect x="20.4" y="21.4" width="23.2" height="4.4" rx="2.2" fill="#9BA2B2"/>' +
        /* Head */
        '<path d="M22.8 26.8c0-1.2.1-1.6.2-2h18c.1.4.2.8.2 2 0 6.2-4.1 11.4-9.2 11.4s-9.2-5.2-9.2-11.4z" fill="#E8E6E1"/>' +
        /* Neck */
        '<rect x="28.4" y="36.5" width="7.2" height="7.8" rx="2" fill="#E8E6E1"/>' +
        /* Alabaster shirt shoulders */
        '<path d="M10.8 64v-4.2c0-8.2 6.4-14.2 15.2-15.4h12c8.8 1.2 15.2 7.2 15.2 15.4V64H10.8z" fill="#E8E6E1"/>' +
        /* Apron bib */
        '<path d="M21.6 46.8L23 44.2h2.8v6.2h12.4v-6.2H41l1.4 2.6L45 64H19l2.6-17.2z" fill="#4B5263"/>' +
        /* Apron shoulder straps */
        '<path d="M24.2 44.4L23.4 51.6M39.8 44.4l.8 7.2" stroke="#9BA2B2" stroke-width="2" stroke-linecap="round"/>' +
        /* Restrained crimson chest tab */
        '<rect x="33.2" y="54.2" width="5.2" height="2.4" rx="1.2" fill="#D92632"/>' +
        /* Minimal horizontal pocket line */
        '<line x1="25" y1="59.4" x2="39" y2="59.4" stroke="#9BA2B2" stroke-width="1.2" stroke-linecap="round"/>'
      );
    },

    traveler: function () {
      return (
        /* Hair silhouette */
        '<path d="M21.6 26.2c0-6.8 4.4-11.4 10.4-11.4s10.4 4.6 10.4 11.4c0-2.6-2.4-5.2-5.6-5.2h-9.6c-3.2 0-5.6 2.6-5.6 5.2z" fill="#4B5263"/>' +
        /* Head */
        '<path d="M22.8 26.8c0-5 4-8.6 9.2-8.6s9.2 3.6 9.2 8.6c0 6.2-4.1 11.2-9.2 11.2s-9.2-5-9.2-11.2z" fill="#E8E6E1"/>' +
        /* Swept hair */
        '<path d="M22.6 24.4c1.6-4.4 5.2-6.8 10.2-6.8 3.2 0 6.2 1.2 8 3.5-3.4-.6-7.4-.2-10.8 1.2-2.8 1.1-5.2 1.8-7.4 2.1z" fill="#4B5263"/>' +
        /* Neck */
        '<rect x="28.4" y="36.4" width="7.2" height="8" rx="2" fill="#E8E6E1"/>' +
        /* Outdoor jacket */
        '<path d="M10.5 64v-4.2c0-8.6 6.6-14.6 15.6-15.8h11.8c9 1.2 15.6 7.2 15.6 15.8V64h-43z" fill="#9BA2B2"/>' +
        /* Stand collar */
        '<path d="M24.2 44.2l1.8-2.6h12l1.8 2.6-3.2 5.4H27.4l-3.2-5.4z" fill="#4B5263"/>' +
        /* Backpack straps */
        '<path d="M20 45.6L16.4 64h4.8l2.8-17.2-4-1.2z" fill="#1E2129"/>' +
        '<path d="M44 45.6L47.6 64h-4.8L40 46.8l4-1.2z" fill="#1E2129"/>' +
        /* Crimson buckle / luggage tag accent on strap */
        '<rect x="17.8" y="53.6" width="4.4" height="3.2" rx="1" fill="#D92632"/>' +
        /* Crisp inner zip */
        '<line x1="32" y1="49.6" x2="32" y2="64" stroke="#E8E6E1" stroke-width="1.2" opacity="0.65"/>'
      );
    },

    conductor: function () {
      return (
        /* Peaked transit cap crown */
        '<path d="M18.6 20.6l4.6-6.2h17.6l4.6 6.2-2.2 3.8H20.8l-2.2-3.8z" fill="#9BA2B2"/>' +
        /* Cap band */
        '<rect x="20.4" y="21.4" width="23.2" height="3" rx="0.8" fill="#E8E6E1"/>' +
        /* Crimson cap insignia dot */
        '<circle cx="32" cy="18.2" r="2.1" fill="#D92632"/>' +
        /* Gloss visor */
        '<path d="M19.8 24.4h24.4c-1.8 2.2-6.8 3.2-12.2 3.2s-10.4-1-12.2-3.2z" fill="#1E2129"/>' +
        /* Head */
        '<path d="M23.2 27.6c0-.4 0-.8.1-1.2h17.4c.1.4.1.8.1 1.2 0 5.8-3.9 10.6-8.8 10.6s-8.8-4.8-8.8-10.6z" fill="#E8E6E1"/>' +
        /* Neck */
        '<rect x="28.4" y="36.8" width="7.2" height="7.4" rx="2" fill="#E8E6E1"/>' +
        /* Double-breasted uniform shoulders */
        '<path d="M9.8 64v-4.2c0-8.6 6.6-14.6 15.6-15.8L32 52l6.6-8c9 1.2 15.6 7.2 15.6 15.8V64H9.8z" fill="#4B5263"/>' +
        /* White shirt triangle + crimson tie */
        '<path d="M26 44l6 8.2L38 44h-12z" fill="#E8E6E1"/>' +
        '<path d="M30.5 45.2h3l-.6 6.2-.9 1.2-.9-1.2-.6-6.2z" fill="#D92632"/>' +
        /* Sharp lapels */
        '<path d="M26 44l-4.2 5 5.4 3.4M38 44l4.2 5-5.4 3.4" fill="none" stroke="#E8E6E1" stroke-width="1.3" stroke-linejoin="round" opacity="0.8"/>' +
        /* Subtle button dots */
        '<circle cx="27.2" cy="56.2" r="1.25" fill="#E8E6E1"/>' +
        '<circle cx="36.8" cy="56.2" r="1.25" fill="#E8E6E1"/>'
      );
    },

    manager: function () {
      return (
        /* Clean architectural hair */
        '<path d="M22 25.8c0-6.8 4.4-11.2 10-11.2s10 4.4 10 11.2c0-2.6-2.2-5-5.4-5H27.4c-3.2 0-5.4 2.4-5.4 5z" fill="#4B5263"/>' +
        /* Head */
        '<path d="M22.8 26.6c0-5 4-8.6 9.2-8.6s9.2 3.6 9.2 8.6c0 6.2-4.1 11.3-9.2 11.3s-9.2-5.1-9.2-11.3z" fill="#E8E6E1"/>' +
        /* Side-parted sharp hair contour */
        '<path d="M22.8 24.4c1.2-4.6 4.8-7.1 9.6-7.1 4.2 0 7.6 2 8.8 5.2-3.4-1.4-7.6-1.8-11.8-1-2.4.5-4.8 1.5-6.6 2.9z" fill="#9BA2B2"/>' +
        /* Neck */
        '<rect x="28.4" y="36.5" width="7.2" height="7.8" rx="2" fill="#E8E6E1"/>' +
        /* Tailored blazer */
        '<path d="M9.6 64v-4.2c0-8.8 6.8-14.8 15.8-15.8L32 54.6 38.6 44c9 1 15.8 7 15.8 15.8V64H9.6z" fill="#E8E6E1"/>' +
        /* Inner dark waistcoat/shirt */
        '<path d="M25.6 44L32 55.4 38.4 44h-12.8z" fill="#4B5263"/>' +
        /* Notched lapel lines */
        '<path d="M25.6 44l-4.4 5 5.2 2.4L24.8 55l7.2 9M38.4 44l4.4 5-5.2 2.4 1.6 3.6L32 64" fill="none" stroke="#1E2129" stroke-width="1.35" stroke-linejoin="round"/>' +
        /* Crimson pocket square */
        '<path d="M39.8 56.4l3.6-2.4 1.8 2.4h-5.4z" fill="#D92632"/>' +
        /* Subtle tie bar dot */
        '<rect x="30.5" y="50.4" width="3" height="1.4" rx="0.7" fill="#D92632"/>'
      );
    },

    doctor: function () {
      return (
        /* Clean parted hair */
        '<path d="M21.8 26.2c0-6.8 4.4-11.2 10.2-11.2s10.2 4.4 10.2 11.2c0-2.6-2.4-5.2-5.6-5.2h-9.2c-3.2 0-5.6 2.6-5.6 5.2z" fill="#9BA2B2"/>' +
        /* Head */
        '<path d="M23 26.6c0-4.9 4-8.5 9-8.5s9 3.6 9 8.5c0 6-4 11.1-9 11.1s-9-5.1-9-11.1z" fill="#E8E6E1"/>' +
        '<path d="M23 24.4c1.4-4.2 5-6.6 9.6-6.6 3.6 0 6.8 1.5 8.2 4.2-3.4-1.2-7.8-1.4-11.4-.4-2.4.7-4.5 1.6-6.4 2.8z" fill="#4B5263"/>' +
        /* Neck */
        '<rect x="28.4" y="36.2" width="7.2" height="8" rx="2" fill="#E8E6E1"/>' +
        /* Crisp alabaster lab coat */
        '<path d="M10.4 64v-4.2c0-8.6 6.6-14.6 15.6-15.6L32 55.6l6-11.4c9 1 15.6 7 15.6 15.6V64H10.4z" fill="#E8E6E1"/>' +
        /* Slate scrub V-neck inside */
        '<path d="M26 44.2L32 55.8l6-11.6h-12z" fill="#9BA2B2"/>' +
        /* Coat lapel seams */
        '<path d="M26 44.2l-3.6 5 4.4 2.4L29.6 64M38 44.2l3.6 5-4.4 2.4L34.4 64" fill="none" stroke="#1E2129" stroke-width="1.2" stroke-linejoin="round" opacity="0.72"/>' +
        /* Minimalist stethoscope loop */
        '<path d="M23.8 44.6c-.8 5.2-.6 9.8 1.8 12.2M40.2 44.6c.8 5.2.6 9.4-1.2 11.4" fill="none" stroke="#1E2129" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M23.8 44.6c-.8 5.2-.6 9.8 1.8 12.2M40.2 44.6c.8 5.2.6 9.4-1.2 11.4" fill="none" stroke="#4B5263" stroke-width="1.1" stroke-linecap="round"/>' +
        /* Stethoscope diaphragm with crimson ring */
        '<circle cx="25.8" cy="57.8" r="2.9" fill="#1E2129"/>' +
        '<circle cx="25.8" cy="57.8" r="1.5" fill="#D92632"/>' +
        /* Tiny tip */
        '<circle cx="38.8" cy="56.4" r="1.5" fill="#1E2129"/>'
      );
    },

    receptionist: function () {
      return (
        /* Pulled-back hair bun */
        '<circle cx="32" cy="14" r="5.2" fill="#9BA2B2"/>' +
        '<path d="M21.8 25.8c0-6.6 4.4-10.6 10.2-10.6s10.2 4 10.2 10.6c0 2.4-.8 4.4-1.6 5.6H23.4c-.8-1.2-1.6-3.2-1.6-5.6z" fill="#9BA2B2"/>' +
        /* Head */
        '<path d="M23.2 26.8c0-5 3.9-8.8 8.8-8.8s8.8 3.8 8.8 8.8c0 6-3.9 11-8.8 11s-8.8-5-8.8-11z" fill="#E8E6E1"/>' +
        /* Clean center part */
        '<path d="M23.2 24.4c1.2-4 4.6-6.6 8.8-6.6 4.2 0 7.6 2.6 8.8 6.6-3.2-1-6.2-2.2-8.8-4.2-2.6 2-5.6 3.2-8.8 4.2z" fill="#4B5263"/>' +
        /* Neck */
        '<rect x="28.6" y="36.2" width="6.8" height="8.2" rx="2" fill="#E8E6E1"/>' +
        /* Tailored shoulders */
        '<path d="M11 64v-3.8c0-8.6 6.6-14.6 15.6-15.8l5.4 7.8 5.4-7.8c9 1.2 15.6 7.2 15.6 15.8V64H11z" fill="#4B5263"/>' +
        /* White collar */
        '<path d="M26.6 44.4L32 52.2l5.4-7.8H26.6z" fill="#E8E6E1"/>' +
        /* Restrained crimson neck ribbon knot */
        '<path d="M28.2 44.6l3.8 2 3.8-2-.6 2.8-3.2-1-3.2 1-.6-2.8z" fill="#D92632"/>' +
        '<path d="M32 46.6l2.4 5.8-2.4-.9-2.4.9 2.4-5.8z" fill="#D92632"/>' +
        /* Crisp name badge pill */
        '<rect x="37.6" y="54.2" width="7.2" height="3.2" rx="1" fill="#E8E6E1"/>' +
        '<line x1="39.2" y1="55.8" x2="43.2" y2="55.8" stroke="#1E2129" stroke-width="1" stroke-linecap="round"/>'
      );
    },

    student: function () {
      return (
        /* Relaxed layered hair */
        '<path d="M21 26.8c0-7.4 4.8-12 11-12 6.2 0 11 4.6 11 12 0 2.6-.7 4.4-1.6 5.6H22.6c-.9-1.2-1.6-3-1.6-5.6z" fill="#4B5263"/>' +
        /* Head */
        '<path d="M23 26.8c0-4.9 4-8.4 9-8.4s9 3.5 9 8.4c0 6-4 11-9 11s-9-5-9-11z" fill="#E8E6E1"/>' +
        /* Relaxed asymmetric fringe */
        '<path d="M22.8 25c1.8-4.4 5.6-6.9 10.6-6.9 3.4 0 6.2 1.4 7.8 3.8-3.8-.6-8.4.4-12.8 2.4-2 .8-3.8 1-5.6.7z" fill="#4B5263"/>' +
        /* Minimal round glasses */
        '<circle cx="27.8" cy="27.6" r="2.7" fill="none" stroke="#1E2129" stroke-width="1.2"/>' +
        '<circle cx="36.2" cy="27.6" r="2.7" fill="none" stroke="#1E2129" stroke-width="1.2"/>' +
        '<line x1="30.5" y1="27.6" x2="33.5" y2="27.6" stroke="#1E2129" stroke-width="1.2"/>' +
        /* Neck */
        '<rect x="28.5" y="36.4" width="7" height="8" rx="2" fill="#E8E6E1"/>' +
        /* Crewneck sweater */
        '<path d="M10.8 64v-4c0-8.4 6.6-14.4 15.6-15.6h11.2c9 1.2 15.6 7.2 15.6 15.6v4H10.8z" fill="#9BA2B2"/>' +
        /* Crisp collared shirt tips under sweater */
        '<path d="M25.8 44.4l3.2 4.4 3-2.4 3 2.4 3.2-4.4h-12.4z" fill="#E8E6E1"/>' +
        /* Diagonal tote/messenger strap */
        '<path d="M20.2 45.8L41.8 64h-6.6L16.2 48l4-2.2z" fill="#1E2129"/>' +
        /* Minimal crimson lapel pin */
        '<circle cx="39.8" cy="53" r="1.8" fill="#D92632"/>'
      );
    }
  };

  function getAvatarSvg(archetype, options) {
    var key = AVATAR_ART[archetype] ? archetype : "man";
    var opts = options || {};
    var clipId = nextId("es-av-clip");
    var mirrored = opts.mirrored ? ' style="transform:scaleX(-1)"' : "";
    var accentRing = opts.accent
      ? '<circle cx="32" cy="32" r="29.5" fill="none" stroke="#D92632" stroke-opacity="0.45" stroke-width="1.2"/>'
      : '<circle cx="32" cy="32" r="29.5" fill="none" stroke="#E8E6E1" stroke-opacity="0.14" stroke-width="1.1"/>';

    return (
      '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"' + mirrored + ">" +
      "<defs>" +
      '<clipPath id="' + clipId + '"><circle cx="32" cy="32" r="29"/></clipPath>' +
      "</defs>" +
      '<circle cx="32" cy="32" r="29.5" fill="#1E2129"/>' +
      '<circle cx="32" cy="24" r="20" fill="#E8E6E1" fill-opacity="0.035"/>' +
      '<g clip-path="url(#' + clipId + ')">' +
      AVATAR_ART[key]() +
      "</g>" +
      accentRing +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------
   * Speaker -> Archetype + Turkish Role Label mapping
   * ------------------------------------------------------------------ */

  var SPEAKER_MAP = {
    "a": { archetype: "woman", role: "Konuşmacı A" },
    "b": { archetype: "man", role: "Konuşmacı B" },
    "c": { archetype: "student", role: "Konuşmacı C" },
    "speaker a": { archetype: "woman", role: "Konuşmacı A" },
    "speaker b": { archetype: "man", role: "Konuşmacı B" },
    "passenger": { archetype: "traveler", role: "Yolcu" },
    "traveller": { archetype: "traveler", role: "Yolcu" },
    "traveler": { archetype: "traveler", role: "Yolcu" },
    "tourist": { archetype: "traveler", role: "Turist" },
    "guest": { archetype: "traveler", role: "Misafir" },
    "visitor": { archetype: "traveler", role: "Ziyaretçi" },
    "conductor": { archetype: "conductor", role: "Kondüktör" },
    "pilot": { archetype: "conductor", role: "Pilot" },
    "driver": { archetype: "conductor", role: "Sürücü" },
    "officer": { archetype: "conductor", role: "Görevli" },
    "developer": { archetype: "engineer", role: "Geliştirici" },
    "engineer": { archetype: "engineer", role: "Mühendis" },
    "backend dev": { archetype: "engineer", role: "Backend Geliştirici" },
    "frontend dev": { archetype: "engineer", role: "Frontend Geliştirici" },
    "senior dev": { archetype: "engineer", role: "Kıdemli Geliştirici" },
    "dev": { archetype: "engineer", role: "Geliştirici" },
    "reviewer": { archetype: "engineer", role: "Kod İnceleyici" },
    "author": { archetype: "student", role: "Yazar" },
    "on-call a": { archetype: "engineer", role: "Nöbetçi A" },
    "on-call b": { archetype: "receptionist", role: "Nöbetçi B" },
    "alex": { archetype: "engineer", role: "Alex" },
    "sam": { archetype: "engineer", role: "Sam" },
    "tomas": { archetype: "engineer", role: "Tomas" },
    "ken": { archetype: "engineer", role: "Ken" },
    "tariq": { archetype: "man", role: "Tariq" },
    "liam": { archetype: "man", role: "Liam" },
    "maya": { archetype: "woman", role: "Maya" },
    "nora": { archetype: "woman", role: "Nora" },
    "hannah": { archetype: "woman", role: "Hannah" },
    "manager": { archetype: "manager", role: "Yönetici" },
    "boss": { archetype: "manager", role: "Yönetici" },
    "lead": { archetype: "manager", role: "Ekip Lideri" },
    "pm": { archetype: "manager", role: "Proje Yöneticisi" },
    "product lead": { archetype: "manager", role: "Ürün Lideri" },
    "tech lead": { archetype: "engineer", role: "Teknik Lider" },
    "account lead": { archetype: "manager", role: "Müşteri Lideri" },
    "scrum master": { archetype: "manager", role: "Scrum Master" },
    "interviewer": { archetype: "manager", role: "Görüşmeci" },
    "candidate": { archetype: "student", role: "Aday" },
    "client": { archetype: "man", role: "Müşteri" },
    "stakeholder a": { archetype: "manager", role: "Paydaş A" },
    "stakeholder b": { archetype: "woman", role: "Paydaş B" },
    "designer": { archetype: "woman", role: "Tasarımcı" },
    "coworker a": { archetype: "woman", role: "İş Arkadaşı A" },
    "coworker b": { archetype: "man", role: "İş Arkadaşı B" },
    "colleague": { archetype: "man", role: "Meslektaş" },
    "barista": { archetype: "barista", role: "Barista" },
    "waiter": { archetype: "barista", role: "Garson" },
    "waitress": { archetype: "barista", role: "Garson" },
    "server": { archetype: "barista", role: "Garson" },
    "chef": { archetype: "barista", role: "Şef" },
    "customer": { archetype: "man", role: "Müşteri" },
    "diner": { archetype: "woman", role: "Konuk" },
    "doctor": { archetype: "doctor", role: "Doktor" },
    "nurse": { archetype: "doctor", role: "Hemşire" },
    "patient": { archetype: "man", role: "Hasta" },
    "receptionist": { archetype: "receptionist", role: "Resepsiyonist" },
    "clerk": { archetype: "receptionist", role: "Görevli" },
    "agent": { archetype: "receptionist", role: "Temsilci" },
    "check-in agent": { archetype: "receptionist", role: "Check-in Görevlisi" },
    "shop assistant": { archetype: "receptionist", role: "Satış Danışmanı" },
    "student": { archetype: "student", role: "Öğrenci" },
    "teacher": { archetype: "woman", role: "Öğretmen" },
    "professor": { archetype: "manager", role: "Profesör" },
    "tutor": { archetype: "student", role: "Eğitmen" },
    "local": { archetype: "woman", role: "Yerel" },
    "friend": { archetype: "woman", role: "Arkadaş" },
    "friend 1": { archetype: "woman", role: "Arkadaş 1" },
    "friend 2": { archetype: "man", role: "Arkadaş 2" },
    "you": { archetype: "student", role: "Sen" }
  };

  var NON_SPEAKER_WORDS = {
    "note": 1, "example": 1, "tip": 1, "hint": 1, "context": 1,
    "task": 1, "question": 1, "passage": 1, "summary": 1, "warning": 1,
    "important": 1, "rule": 1, "answer": 1, "option": 1, "options": 1,
    "fill": 1, "complete": 1, "choose": 1, "read": 1, "translate": 1,
    "select": 1, "identify": 1, "which": 1, "rewrite": 1, "prompt": 1,
    "remember": 1, "notice": 1, "attention": 1, "grammar": 1, "vocab": 1,
    "vocabulary": 1, "meaning": 1, "focus": 1, "warning note": 1,
    "http": 1, "https": 1, "mailto": 1, "tel": 1
  };

  var ALTERNATE_ARCHETYPE = {
    man: "woman",
    woman: "man",
    engineer: "receptionist",
    manager: "woman",
    barista: "man",
    traveler: "conductor",
    conductor: "traveler",
    doctor: "woman",
    receptionist: "man",
    student: "woman"
  };

  function resolveSpeaker(rawName, index, usedByName) {
    var trimmed = String(rawName || "").trim();
    var key = trimmed.toLowerCase().replace(/\s+/g, " ");

    if (usedByName[key]) {
      return usedByName[key];
    }

    var mapped = SPEAKER_MAP[key];
    var archetype;
    var role;

    if (mapped) {
      archetype = mapped.archetype;
      role = mapped.role;
    } else if (/^friend\s*\d+$/i.test(trimmed)) {
      var fn = trimmed.replace(/\D/g, "");
      archetype = (Number(fn) % 2 === 1) ? "woman" : "man";
      role = "Arkadaş " + fn;
    } else if (/^speaker\s*([a-z0-9])$/i.test(trimmed)) {
      var sm = trimmed.match(/([a-z0-9])$/i)[1].toUpperCase();
      archetype = (index % 2 === 0) ? "woman" : "man";
      role = "Konuşmacı " + sm;
    } else if (/^[a-z]$/i.test(trimmed)) {
      archetype = (index % 2 === 0) ? "woman" : "man";
      role = "Konuşmacı " + trimmed.toUpperCase();
    } else if (/dev|engineer|code|tech/i.test(key)) {
      archetype = "engineer";
      role = trimmed;
    } else if (/lead|manager|boss|director|pm/i.test(key)) {
      archetype = "manager";
      role = trimmed;
    } else if (/doctor|nurse|medic|clinic/i.test(key)) {
      archetype = "doctor";
      role = trimmed;
    } else if (/barista|waiter|server|chef|cafe/i.test(key)) {
      archetype = "barista";
      role = trimmed;
    } else if (/recept|clerk|agent|desk|assistant/i.test(key)) {
      archetype = "receptionist";
      role = trimmed;
    } else if (/pass|travel|tour|guest|flight|train/i.test(key)) {
      archetype = "traveler";
      role = trimmed;
    } else if (/conduct|pilot|driver|captain/i.test(key)) {
      archetype = "conductor";
      role = trimmed;
    } else if (/stud|pupil|intern|cand/i.test(key)) {
      archetype = "student";
      role = trimmed;
    } else {
      archetype = (index % 2 === 0) ? "woman" : "man";
      role = trimmed;
    }

    var info = {
      name: trimmed,
      key: key,
      archetype: archetype,
      role: role
    };
    usedByName[key] = info;
    return info;
  }

  function isValidSpeakerCandidate(label, isLineStart, prevChar) {
    if (!label) return false;
    var cleaned = label.trim();
    if (!cleaned || cleaned.length > 22) return false;
    if (!/^[A-Z]/.test(cleaned)) return false;
    if (/^\d/.test(cleaned)) return false;

    var lower = cleaned.toLowerCase().replace(/\s+/g, " ");
    if (NON_SPEAKER_WORDS[lower]) return false;

    // Require word shape (letters, hyphen, optional single-digit or single uppercase tag)
    if (!/^[A-Z][A-Za-z\-]*(?:\s+(?:[A-Za-z\-]+|[A-Z]|[1-9])){0,2}$/.test(cleaned)) {
      return false;
    }

    if (isLineStart) {
      return true;
    }

    // Inline match: accept known speaker names OR labels preceded by clear turn boundary punctuation
    if (SPEAKER_MAP[lower]) return true;
    if (prevChar && /[.?!…"”’')\]–—_]/.test(prevChar)) return true;

    return false;
  }

  function findInlineMarkers(line) {
    var markers = [];
    // Scan potential "Speaker: " tokens in the line
    var re = /([A-Z][A-Za-z\-]*(?:\s+(?:[A-Za-z\-]+|[A-Z]|[1-9])){0,2}):(?=\s|$)/g;
    var m;

    while ((m = re.exec(line)) !== null) {
      var start = m.index;
      var rawLabel = m[1];
      var before = line.slice(0, start);
      var isStart = /^\s*$/.test(before);

      // Must be preceded by start-of-line or whitespace (prevents splitting inside words or URLs)
      if (!isStart && !/\s$/.test(before)) {
        continue;
      }

      var prevNonSpace = before.replace(/\s+$/, "");
      var prevChar = prevNonSpace ? prevNonSpace.charAt(prevNonSpace.length - 1) : "";

      if (isValidSpeakerCandidate(rawLabel, isStart, prevChar)) {
        markers.push({
          index: start,
          end: m.index + m[0].length,
          label: rawLabel.trim(),
          isStart: isStart
        });
      }
    }

    return markers;
  }

  function parseDialogue(prompt) {
    var raw = String(prompt == null ? "" : prompt).replace(/\r\n/g, "\n").trim();
    if (!raw) {
      return { isDialogue: false, turns: [], remainingPrompt: "" };
    }

    var lines = raw.split("\n");
    var rawTurns = [];
    var leading = [];
    var trailing = [];
    var seenDialogue = false;
    var i;

    for (i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;

      var markers = findInlineMarkers(line);
      // Only treat as inline-multi-turn if line starts with a speaker OR contains >= 2 speaker markers
      if (markers.length >= 2 || (markers.length === 1 && markers[0].isStart)) {
        seenDialogue = true;
        // Preserve any intro text on the same line before the first inline marker
        if (!markers[0].isStart) {
          var introPart = line.slice(0, markers[0].index).trim();
          if (introPart) leading.push(introPart);
        }

        for (var j = 0; j < markers.length; j++) {
          var cur = markers[j];
          var nextStart = (j + 1 < markers.length) ? markers[j + 1].index : line.length;
          var text = line.slice(cur.end, nextStart).trim();
          rawTurns.push({
            speaker: cur.label,
            text: text
          });
        }
      } else if (!seenDialogue) {
        leading.push(line);
      } else {
        trailing.push(line);
      }
    }

    // Must have at least 2 turns to render a dialogue stage
    if (rawTurns.length < 2) {
      return { isDialogue: false, turns: [], remainingPrompt: raw };
    }

    // Assign speakers, sides, archetypes, and distinct visuals for 2-speaker pairs
    var usedByName = {};
    var speakerOrder = [];
    var turns = [];

    for (i = 0; i < rawTurns.length; i++) {
      var t = rawTurns[i];
      var speakerKey = t.speaker.toLowerCase().replace(/\s+/g, " ");
      var orderIndex = speakerOrder.indexOf(speakerKey);
      if (orderIndex === -1) {
        orderIndex = speakerOrder.length;
        speakerOrder.push(speakerKey);
      }
      var info = resolveSpeaker(t.speaker, orderIndex, usedByName);
      turns.push({
        speaker: info.name,
        role: info.role,
        archetype: info.archetype,
        side: (orderIndex % 2 === 0) ? "left" : "right",
        text: t.text,
        hasBlank: hasBlank(t.text)
      });
    }

    // Ensure two distinct speakers never share the exact same bust silhouette
    if (speakerOrder.length === 2) {
      var s0 = usedByName[speakerOrder[0]];
      var s1 = usedByName[speakerOrder[1]];
      if (s0 && s1 && s0.archetype === s1.archetype) {
        var alt = ALTERNATE_ARCHETYPE[s1.archetype] || "man";
        s1.archetype = alt;
        for (i = 0; i < turns.length; i++) {
          if (turns[i].side === "right") {
            turns[i].archetype = alt;
          }
        }
      }
    }

    var remainingParts = leading.concat(trailing);
    return {
      isDialogue: true,
      turns: turns,
      remainingPrompt: remainingParts.join("\n").trim()
    };
  }

  /* ------------------------------------------------------------------
   * Reading Passage Editorial Banner Illustrations (viewBox="0 0 180 88")
   * ------------------------------------------------------------------ */

  var READING_ART = {
    prague: function () {
      return (
        /* Subtle celestial arc */
        '<circle cx="136" cy="24" r="10" stroke="#E8E6E1" stroke-opacity="0.24" stroke-width="1.2"/>' +
        '<circle cx="136" cy="24" r="2.2" fill="#D92632"/>' +
        /* River waterline */
        '<path d="M8 74h164" stroke="#E8E6E1" stroke-opacity="0.16" stroke-width="1.2"/>' +
        '<path d="M28 79h44M92 79h56" stroke="#9BA2B2" stroke-opacity="0.28" stroke-width="1" stroke-linecap="round"/>' +
        /* Charles Bridge arches */
        '<path d="M10 74v-14h160v14" fill="none" stroke="#9BA2B2" stroke-width="1.3"/>' +
        '<path d="M24 74a14 14 0 0128 0M62 74a14 14 0 0128 0M100 74a14 14 0 0128 0M138 74a12 12 0 0124 0" fill="#17191F" stroke="#9BA2B2" stroke-opacity="0.65" stroke-width="1.2"/>' +
        /* Astronomical clocktower */
        '<rect x="68" y="26" width="24" height="34" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.35"/>' +
        '<polygon points="66,26 80,8 94,26" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.35" stroke-linejoin="round"/>' +
        /* Clock face dial */
        '<circle cx="80" cy="39" r="6.5" fill="#17191F" stroke="#E8E6E1" stroke-width="1.2"/>' +
        '<line x1="80" y1="39" x2="80" y2="35" stroke="#D92632" stroke-width="1.3" stroke-linecap="round"/>' +
        '<line x1="80" y1="39" x2="83.6" y2="41" stroke="#E8E6E1" stroke-width="1.2" stroke-linecap="round"/>' +
        /* Flanking spire */
        '<rect x="108" y="38" width="12" height="22" fill="#17191F" stroke="#9BA2B2" stroke-width="1.15"/>' +
        '<polygon points="107,38 114,24 121,38" fill="#17191F" stroke="#9BA2B2" stroke-width="1.15" stroke-linejoin="round"/>' +
        /* Left turret */
        '<rect x="42" y="42" width="11" height="18" fill="#17191F" stroke="#9BA2B2" stroke-width="1.15"/>' +
        '<polygon points="41,42 47.5,31 54,42" fill="#17191F" stroke="#9BA2B2" stroke-width="1.15" stroke-linejoin="round"/>'
      );
    },

    edinburgh: function () {
      return (
        /* Fine editorial rain strokes */
        '<g stroke="#9BA2B2" stroke-opacity="0.32" stroke-width="1" stroke-linecap="round">' +
        '<line x1="34" y1="8" x2="29" y2="20"/>' +
        '<line x1="62" y1="12" x2="57" y2="24"/>' +
        '<line x1="98" y1="6" x2="93" y2="18"/>' +
        '<line x1="128" y1="10" x2="123" y2="22"/>' +
        '<line x1="154" y1="14" x2="149" y2="26"/>' +
        '<line x1="48" y1="26" x2="43" y2="38"/>' +
        '<line x1="140" y1="30" x2="135" y2="42"/>' +
        '</g>' +
        /* Castle crag rock */
        '<path d="M12 78L36 52l22-2 12-6h42l18 8 38 26H12z" fill="#1E2129" stroke="#9BA2B2" stroke-opacity="0.38" stroke-width="1.1"/>' +
        /* Castle battlements & towers */
        '<path d="M58 50V30h10v6h8V24h16v12h8v-8h10v16" fill="#17191F" stroke="#E8E6E1" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<polygon points="75,24 84,12 93,24" fill="#17191F" stroke="#E8E6E1" stroke-width="1.35" stroke-linejoin="round"/>' +
        /* Tiny warm/crimson beacon window */
        '<rect x="82" y="30" width="4" height="6" rx="1" fill="#D92632"/>' +
        '<rect x="62" y="36" width="3" height="4" rx="0.5" fill="#E8E6E1" fill-opacity="0.45"/>' +
        '<rect x="103" y="34" width="3" height="4" rx="0.5" fill="#E8E6E1" fill-opacity="0.45"/>' +
        /* Horizon mist lines */
        '<path d="M14 78h152" stroke="#E8E6E1" stroke-opacity="0.18" stroke-width="1.2"/>'
      );
    },

    ai: function () {
      return (
        /* Subtle geometric grid backdrop */
        '<g stroke="#E8E6E1" stroke-opacity="0.08" stroke-width="1">' +
        '<line x1="20" y1="22" x2="160" y2="22"/>' +
        '<line x1="20" y1="44" x2="160" y2="44"/>' +
        '<line x1="20" y1="66" x2="160" y2="66"/>' +
        '</g>' +
        /* Connecting edges */
        '<g stroke="#9BA2B2" stroke-opacity="0.55" stroke-width="1.25">' +
        '<line x1="34" y1="54" x2="66" y2="28"/>' +
        '<line x1="34" y1="54" x2="72" y2="62"/>' +
        '<line x1="66" y1="28" x2="104" y2="42"/>' +
        '<line x1="72" y1="62" x2="104" y2="42"/>' +
        '<line x1="66" y1="28" x2="112" y2="20"/>' +
        '<line x1="104" y1="42" x2="146" y2="28"/>' +
        '<line x1="104" y1="42" x2="142" y2="64"/>' +
        '<line x1="112" y1="20" x2="146" y2="28"/>' +
        '</g>' +
        /* Architectural nodes */
        '<circle cx="34" cy="54" r="5" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.4"/>' +
        '<circle cx="66" cy="28" r="6" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.4"/>' +
        '<circle cx="72" cy="62" r="4.5" fill="#1E2129" stroke="#9BA2B2" stroke-width="1.3"/>' +
        '<circle cx="112" cy="20" r="4.5" fill="#1E2129" stroke="#9BA2B2" stroke-width="1.3"/>' +
        '<circle cx="146" cy="28" r="5" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.4"/>' +
        '<circle cx="142" cy="64" r="4" fill="#1E2129" stroke="#9BA2B2" stroke-width="1.3"/>' +
        /* Crimson focal orchestration node */
        '<circle cx="104" cy="42" r="11" fill="#D92632" fill-opacity="0.14" stroke="#D92632" stroke-opacity="0.55" stroke-width="1.1"/>' +
        '<circle cx="104" cy="42" r="5.5" fill="#D92632"/>'
      );
    },

    sleep: function () {
      return (
        /* Quiet orbital arc */
        '<circle cx="122" cy="30" r="24" fill="none" stroke="#E8E6E1" stroke-opacity="0.08" stroke-width="1" stroke-dasharray="3 4"/>' +
        /* Clean crescent moon */
        '<path d="M127 14a14 14 0 100 28 11 11 0 110-28z" fill="#E8E6E1" fill-opacity="0.92"/>' +
        /* Distant pin stars */
        '<circle cx="96" cy="20" r="1.4" fill="#E8E6E1" fill-opacity="0.7"/>' +
        '<circle cx="60" cy="26" r="1.2" fill="#9BA2B2" fill-opacity="0.7"/>' +
        '<circle cx="152" cy="18" r="1.5" fill="#D92632"/>' +
        /* Harmonic memory waves */
        '<path d="M10 62c16-18 32-18 48 0s32 18 48 0 32-18 48 0 14 8 18 4" fill="none" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M10 70c18-10 34-10 52 0s34 10 52 0 34-10 56 0" fill="none" stroke="#9BA2B2" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M10 54c14-10 28-10 42 0s28 10 42 0 28-10 42 0 22 6 34-2" fill="none" stroke="#D92632" stroke-opacity="0.7" stroke-width="1.2" stroke-linecap="round"/>'
      );
    },

    cycling: function () {
      return (
        /* Road / desk horizon arc */
        '<path d="M10 70h160" stroke="#E8E6E1" stroke-opacity="0.18" stroke-width="1.3"/>' +
        '<path d="M22 44c34-24 98-24 136 0" fill="none" stroke="#9BA2B2" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 4"/>' +
        /* Minimalist architectural bicycle */
        '<circle cx="58" cy="56" r="14" fill="none" stroke="#E8E6E1" stroke-width="1.5"/>' +
        '<circle cx="118" cy="56" r="14" fill="none" stroke="#E8E6E1" stroke-width="1.5"/>' +
        /* Hubs */
        '<circle cx="58" cy="56" r="2.2" fill="#E8E6E1"/>' +
        '<circle cx="118" cy="56" r="2.2" fill="#D92632"/>' +
        /* Diamond frame */
        '<path d="M58 56l20-20h28l12 20M78 36l8 20H58M86 56l20-20" fill="none" stroke="#9BA2B2" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>' +
        /* Handlebar & saddle */
        '<path d="M106 36l-3-7h9M72 32h11" fill="none" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        /* Subtle motion line */
        '<line x1="22" y1="54" x2="36" y2="54" stroke="#D92632" stroke-width="1.3" stroke-linecap="round"/>' +
        '<line x1="16" y1="60" x2="32" y2="60" stroke="#9BA2B2" stroke-opacity="0.5" stroke-width="1.1" stroke-linecap="round"/>'
      );
    },

    dialogueCheck: function () {
      return (
        /* Twin minimal editorial bubbles */
        '<rect x="26" y="18" width="66" height="32" rx="10" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.35"/>' +
        '<path d="M40 50l-4 9 11-9" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<line x1="38" y1="30" x2="78" y2="30" stroke="#9BA2B2" stroke-width="1.3" stroke-linecap="round"/>' +
        '<line x1="38" y1="38" x2="64" y2="38" stroke="#9BA2B2" stroke-opacity="0.55" stroke-width="1.3" stroke-linecap="round"/>' +
        '<rect x="88" y="34" width="66" height="32" rx="10" fill="#1E2129" stroke="#D92632" stroke-opacity="0.72" stroke-width="1.35"/>' +
        '<path d="M140 66l4 9-11-9" fill="#1E2129" stroke="#D92632" stroke-opacity="0.72" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<line x1="100" y1="46" x2="140" y2="46" stroke="#E8E6E1" stroke-width="1.3" stroke-linecap="round"/>' +
        '<line x1="100" y1="54" x2="124" y2="54" stroke="#D92632" stroke-width="1.3" stroke-linecap="round"/>'
      );
    },

    book: function () {
      return (
        /* Architectural open book spread */
        '<path d="M30 22c18-6 38-6 60 6 22-12 42-12 60-6v44c-18-6-38-6-60 6-22-12-42-12-60-6V22z" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<line x1="90" y1="28" x2="90" y2="72" stroke="#E8E6E1" stroke-opacity="0.6" stroke-width="1.2"/>' +
        /* Text line hints */
        '<g stroke="#9BA2B2" stroke-opacity="0.62" stroke-width="1.2" stroke-linecap="round">' +
        '<line x1="42" y1="34" x2="78" y2="34"/>' +
        '<line x1="42" y1="43" x2="74" y2="43"/>' +
        '<line x1="42" y1="52" x2="78" y2="52"/>' +
        '<line x1="102" y1="34" x2="138" y2="34"/>' +
        '<line x1="102" y1="43" x2="134" y2="43"/>' +
        '<line x1="102" y1="52" x2="126" y2="52"/>' +
        '</g>' +
        /* Crimson bookmark ribbon */
        '<path d="M126 16h8v24l-4-3.5-4 3.5V16z" fill="#D92632"/>'
      );
    }
  };

  function detectReadingTheme(question) {
    var ctx = String((question && question.context) || "");
    var hay = (
      ctx + " " +
      ((question && question.title) || "") + " " +
      ((question && question.unit) || "")
    ).toLowerCase();

    if (/^diyalogu\s+dilbilgisi/.test(ctx.trim().toLowerCase())) {
      return { key: "dialogueCheck", tag: "Diyalog İncelemesi", isCheck: true };
    }
    if (/prague|prag|charles bridge|astronomical/.test(hay)) {
      return { key: "prague", tag: "Okuma Parçası · Seyahat" };
    }
    if (/edinburgh|scotland|castle/.test(hay)) {
      return { key: "edinburgh", tag: "Okuma Parçası · Gezi" };
    }
    if (/\bai\b|engineering|coding assistant|software|modern engineering/.test(hay)) {
      return { key: "ai", tag: "Okuma Parçası · Teknoloji" };
    }
    if (/sleep|memory|deep sleep|rem\b|circadian/.test(hay)) {
      return { key: "sleep", tag: "Okuma Parçası · Bilim" };
    }
    if (/cycling|bicycle|bike|remote work|hybrid work/.test(hay)) {
      return { key: "cycling", tag: "Okuma Parçası · Yaşam" };
    }
    return { key: "book", tag: "Okuma Parçası" };
  }

  function extractPassageMeta(question, theme) {
    var ctx = String((question && question.context) || "").trim();
    var lines = ctx.split(/\r?\n/);
    var firstLine = (lines[0] || "").trim();
    var title = "";

    if (theme.isCheck) {
      title = "Dilbilgisi Kontrolü";
    } else if (firstLine && firstLine.length <= 68 && !/[.!?]$/.test(firstLine)) {
      title = firstLine;
    } else if (question && question.title) {
      title = String(question.title);
    } else {
      title = "Bağlam & Anlama";
    }

    var words = ctx ? ctx.split(/\s+/).filter(Boolean).length : 0;
    return {
      title: title,
      wordCount: words,
      level: (question && question.level) ? String(question.level) : ""
    };
  }

  function renderReadingBanner(question) {
    if (!question || !question.context) return "";
    var theme = detectReadingTheme(question);
    var meta = extractPassageMeta(question, theme);
    var artFn = READING_ART[theme.key] || READING_ART.book;

    var pills = [];
    if (meta.level) {
      pills.push('<span class="reading-banner-pill">' + escapeHtml(meta.level) + "</span>");
    }
    if (!theme.isCheck && meta.wordCount >= 25) {
      pills.push('<span class="reading-banner-pill">~' + meta.wordCount + " kelime</span>");
    }

    return (
      '<div class="reading-banner" data-theme="' + escapeHtml(theme.key) + '">' +
      '<div class="reading-banner-art" aria-hidden="true">' +
      '<svg viewBox="0 0 180 88" width="180" height="88" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      artFn() +
      "</svg>" +
      "</div>" +
      '<div class="reading-banner-meta">' +
      '<span class="reading-banner-eyebrow">' + escapeHtml(theme.tag) + "</span>" +
      '<strong class="reading-banner-title">' + escapeHtml(meta.title) + "</strong>" +
      (pills.length ? '<div class="reading-banner-pills">' + pills.join("") + "</div>" : "") +
      "</div>" +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------
   * Compact Unit Micro-Cue SVGs (viewBox="0 0 36 36")
   * ------------------------------------------------------------------ */

  var UNIT_META = {
    "comparatives": {
      label: "Karşılaştırma & Kıyas",
      svg:
        '<line x1="7" y1="27" x2="29" y2="27" stroke="#9BA2B2" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="9" y="16" width="6" height="11" rx="1.5" stroke="#E8E6E1" stroke-width="1.5"/>' +
        '<rect x="21" y="9" width="6" height="18" rx="1.5" fill="#D92632" fill-opacity="0.22" stroke="#D92632" stroke-width="1.5"/>'
    },
    "describe": {
      label: "Betimleme & Görünüş",
      svg:
        '<rect x="7" y="7" width="22" height="22" rx="5" stroke="#9BA2B2" stroke-width="1.4"/>' +
        '<circle cx="18" cy="15" r="4" stroke="#E8E6E1" stroke-width="1.5"/>' +
        '<path d="M11.5 25.5c1.4-3.4 3.8-5 6.5-5s5.1 1.6 6.5 5" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round"/>' +
        '<circle cx="24.5" cy="11.5" r="1.6" fill="#D92632"/>'
    },
    "can-places": {
      label: "Yetenek & Mekânlar",
      svg:
        '<path d="M18 29s8.5-7.4 8.5-13.8a8.5 8.5 0 10-17 0C9.5 21.6 18 29 18 29z" stroke="#E8E6E1" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<circle cx="18" cy="15" r="3" fill="#D92632"/>'
    },
    "past": {
      label: "Geçmiş Zaman",
      svg:
        '<path d="M10.5 13.5A9.5 9.5 0 1110 21" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round"/>' +
        '<polyline points="8.5,9.5 10.5,13.5 14.5,12" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="18" y1="18" x2="18" y2="12.5" stroke="#9BA2B2" stroke-width="1.5" stroke-linecap="round"/>' +
        '<line x1="18" y1="18" x2="22" y2="20" stroke="#D92632" stroke-width="1.6" stroke-linecap="round"/>'
    },
    "future-grammar": {
      label: "Gelecek Zaman & Planlar",
      svg:
        '<path d="M7 25c6-1 12-6 18-14" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round"/>' +
        '<polyline points="20,10.5 25.5,10.5 25.5,16" stroke="#D92632" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="8" cy="24.5" r="2" fill="#9BA2B2"/>'
    },
    "tenses-perfect": {
      label: "Zamanlar & Perfect",
      svg:
        '<line x1="6" y1="21" x2="30" y2="21" stroke="#9BA2B2" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M10 21c0-7 16-7 16 0" stroke="#E8E6E1" stroke-width="1.5" stroke-linecap="round"/>' +
        '<circle cx="10" cy="21" r="2.6" fill="#1E2129" stroke="#E8E6E1" stroke-width="1.5"/>' +
        '<circle cx="26" cy="21" r="2.8" fill="#D92632"/>'
    },
    "conditionals-passive": {
      label: "Koşul & Edilgen Yapı",
      svg:
        '<polygon points="18,7 26,15 18,23 10,15" stroke="#E8E6E1" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<line x1="18" y1="23" x2="18" y2="29" stroke="#9BA2B2" stroke-width="1.5" stroke-linecap="round"/>' +
        '<line x1="26" y1="15" x2="30" y2="15" stroke="#D92632" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="18" cy="15" r="2" fill="#D92632"/>'
    },
    "modals-clauses": {
      label: "Kipler & Yan Cümleler",
      svg:
        '<path d="M13 9h-2.5a2 2 0 00-2 2v5l-2 2 2 2v5a2 2 0 002 2H13" stroke="#E8E6E1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M23 9h2.5a2 2 0 012 2v5l2 2-2 2v5a2 2 0 01-2 2H23" stroke="#9BA2B2" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="18" cy="18" r="2.2" fill="#D92632"/>'
    },
    "phrasal-vocab": {
      label: "Phrasal Verb & Kelime",
      svg:
        '<circle cx="13.5" cy="18" r="5.5" stroke="#E8E6E1" stroke-width="1.5"/>' +
        '<circle cx="22.5" cy="18" r="5.5" stroke="#9BA2B2" stroke-width="1.5"/>' +
        '<circle cx="18" cy="18" r="2" fill="#D92632"/>'
    },
    "everyday-dialogue": {
      label: "Günlük Diyalog",
      svg:
        '<rect x="6" y="9" width="16" height="11" rx="3.5" stroke="#E8E6E1" stroke-width="1.4"/>' +
        '<rect x="14" y="16" width="16" height="11" rx="3.5" fill="#1E2129" stroke="#D92632" stroke-width="1.4"/>'
    },
    "reading": {
      label: "Okuma & Anlama",
      svg:
        '<path d="M6 11c4-2 8-2 12 1 4-3 8-3 12-1v15c-4-2-8-2-12 1-4-3-8-3-12-1V11z" stroke="#E8E6E1" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<line x1="18" y1="12" x2="18" y2="27" stroke="#D92632" stroke-width="1.3"/>'
    },
    "reading-b1b2": {
      label: "Okuma & Anlama",
      svg:
        '<path d="M6 11c4-2 8-2 12 1 4-3 8-3 12-1v15c-4-2-8-2-12 1-4-3-8-3-12-1V11z" stroke="#E8E6E1" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<line x1="18" y1="12" x2="18" y2="27" stroke="#D92632" stroke-width="1.3"/>'
    },
    "default": {
      label: "Dilbilgisi Odağı",
      svg:
        '<polygon points="18,7 28,18 18,29 8,18" stroke="#9BA2B2" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<circle cx="18" cy="18" r="2.6" fill="#D92632"/>'
    }
  };

  function getUnitCueSvg(unit) {
    var entry = UNIT_META[unit] || UNIT_META["default"];
    return (
      '<svg viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      entry.svg +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------
   * Question Scene Renderer
   * ------------------------------------------------------------------ */

  function renderQuestionScene(question) {
    if (!question) {
      return { isDialogue: false, bannerHtml: "", cueHtml: "" };
    }

    var parsed = parseDialogue(question.prompt);

    if (parsed.isDialogue && parsed.turns.length >= 2) {
      var rows = [];
      for (var i = 0; i < parsed.turns.length; i++) {
        var turn = parsed.turns[i];
        var isRight = turn.side === "right";
        var rowCls = "dialogue-row" + (isRight ? " is-right" : "");
        var bubbleCls = "speech-bubble" +
          (isRight ? " is-right" : "") +
          (turn.hasBlank ? " is-blank" : "");

        var avatarHtml =
          '<div class="dialogue-speaker">' +
          '<div class="dialogue-avatar">' +
          getAvatarSvg(turn.archetype, { accent: isRight }) +
          "</div>" +
          '<span class="dialogue-role">' + escapeHtml(turn.role) + "</span>" +
          "</div>";

        var textHtml = turn.text
          ? formatDialogueText(turn.text)
          : '<span class="dialogue-blank" aria-label="boşluk">?</span>';

        var bubbleHtml =
          '<div class="' + bubbleCls + '">' +
          '<p class="speech-bubble-text">' + textHtml + "</p>" +
          "</div>";

        rows.push(
          '<div class="' + rowCls + '">' +
          avatarHtml +
          bubbleHtml +
          "</div>"
        );
      }

      var followupHtml = parsed.remainingPrompt
        ? '<p class="dialogue-followup">' + formatDialogueText(parsed.remainingPrompt) + "</p>"
        : "";

      var stageHtml =
        '<div class="dialogue-stage" role="group" aria-label="Diyalog">' +
        rows.join("") +
        "</div>" +
        followupHtml;

      return {
        isDialogue: true,
        remainingPrompt: parsed.remainingPrompt,
        html: stageHtml
      };
    }

    if (question.context) {
      return {
        isDialogue: false,
        bannerHtml: renderReadingBanner(question),
        cueHtml: ""
      };
    }

    var unitKey = question.unit || "default";
    var unitEntry = UNIT_META[unitKey] || UNIT_META["default"];
    var cueHtml =
      '<div class="grammar-cue" data-unit="' + escapeHtml(unitKey) + '">' +
      '<span class="grammar-cue-icon">' + getUnitCueSvg(unitKey) + "</span>" +
      '<span class="grammar-cue-label">' + escapeHtml(unitEntry.label) + "</span>" +
      "</div>";

    return {
      isDialogue: false,
      bannerHtml: "",
      cueHtml: cueHtml
    };
  }

  var Illustrations = {
    parseDialogue: parseDialogue,
    renderQuestionScene: renderQuestionScene,
    renderReadingBanner: renderReadingBanner,
    getAvatarSvg: getAvatarSvg,
    getUnitCueSvg: getUnitCueSvg
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Illustrations = Illustrations;

  if (typeof module === "object" && module && module.exports) {
    module.exports = Illustrations;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
