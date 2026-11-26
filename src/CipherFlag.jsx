import { memo, useEffect, useState } from "react";

/*
 * The hero flag, shown as a CTF flag being cracked: the text inside flag{...} starts as
 * ciphertext, decrypts left to right, stays readable for a while, then re-encrypts and
 * cracks again. Screen readers get the plain flag once; the scrambling is hidden from them.
 * Visitors who prefer reduced motion just see the plain flag.
 */

const CIPHER = "0123456789abcdef#$%&*+=?@<>";
const START_MS = 1400; // let the name finish decoding first
const STEP_MS = 55; // per character while decrypting, and per frame while scrambling
const SHUFFLE_FRAMES = 14; // frames of pure ciphertext before each crack
const HOLD_MS = 6500; // how long the cracked flag stays readable
const ENCRYPT_MS = 18; // per character while re-encrypting (faster than cracking)

const glyph = () => CIPHER[Math.floor(Math.random() * CIPHER.length)];
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function CipherFlag({ text }) {
  const [shown, setShown] = useState(() => (reducedMotion() ? text.length : 0));
  const [, setFrame] = useState(0); // bumps to re-roll the ciphertext

  useEffect(() => {
    if (reducedMotion()) return;
    let k = 0;
    let timer;
    const later = (fn, ms) => {
      timer = setTimeout(fn, ms);
    };
    const scramble = (left) => {
      setFrame((f) => f + 1);
      later(left > 0 ? () => scramble(left - 1) : crack, STEP_MS);
    };
    const crack = () => {
      k += 1;
      setShown(k);
      if (k < text.length) later(crack, STEP_MS);
      else later(encrypt, HOLD_MS);
    };
    const encrypt = () => {
      k = Math.max(0, k - 1);
      setShown(k);
      later(k > 0 ? encrypt : () => scramble(SHUFFLE_FRAMES), ENCRYPT_MS);
    };
    scramble(Math.ceil(START_MS / STEP_MS));
    return () => clearTimeout(timer);
  }, [text]);

  const cracked = shown >= text.length;
  const cipher = [...text.slice(shown)].map((c) => (c === " " ? " " : glyph())).join("");

  return (
    <p className={`hp-flag${cracked ? " is-cracked" : ""}`} lang="en">
      <span className="hp-sr">{`flag{${text}}`}</span>
      <span aria-hidden="true">
        <span className="hp-flag-k">flag</span>
        <span className="hp-flag-b">{"{"}</span>
        <span className="hp-flag-p">{text.slice(0, shown)}</span>
        <span className="hp-flag-c">{cipher}</span>
        <span className="hp-flag-b">{"}"}</span>
      </span>
    </p>
  );
}

export default memo(CipherFlag);
