s
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: "Fraunces", serif;
  --font-sans: "Inter", sans-serif;
}

* {
  scroll-behavior: smooth;
}

body {
  background-color: #0a0a0a;
  color: #f5f5f0;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-track {
  background: #0a0a0a;
}
::-webkit-scrollbar-thumb {
  background: #2a2a2a;
  border-radius: 8px;
}
::-webkit-scrollbar-thumb:hover {
  background: #e4142d;
}

/* Signature: perforated film-strip divider */
.film-divider {
  position: relative;
  height: 18px;
  background-image:
    radial-gradient(circle, #1f1f1f 2.5px, transparent 2.6px);
  background-size: 22px 18px;
  background-position: center;
  opacity: 0.6;
}

.film-divider::before,
.film-divider::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #1f1f1f;
}
.film-divider::before {
  top: 3px;
}
.film-divider::after {
  bottom: 3px;
}

/* Ticket-stub hover corner on cards */
.stub-corner {
  clip-path: polygon(
    0 0, 100% 0, 100% 100%, 12px 100%,
    12px calc(100% - 4px), 0 calc(100% - 4px)
  );
}

/* Row scroll snap */
.row-scroll {
  scroll-snap-type: x proximity;
}
.row-scroll > * {
  scroll-snap-align: start;
}
.row-scroll::-webkit-scrollbar {
  height: 0px;
}

/* Focus visibility - accessibility */
a:focus-visible,
button:focus-visible,
input:focus-visible,
[tabindex]:focus-visible {
  outline: 2px solid #e4142d;
  outline-offset: 2px;
  border-radius: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

.text-balance {
  text-wrap: balance;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-3 {
  display: -we...[truncated]
