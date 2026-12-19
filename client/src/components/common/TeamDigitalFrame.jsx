import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TeamDigitalFrame
 * Renders a portrait inside a themed digital photo frame:
 * - Pops up sequentially on scroll (Owner -> Agent 1 -> Agent 2 -> Agent 3 -> Agent 4)
 * - Shows ONLY the portrait image by default (download-protected + watermarked)
 * - On hover, reveals a slightly transparent frosted overlay over the bottom ~48% of the image
 *   with a live typewriter typing animation for the role, name, and summary.
 */
export const TeamDigitalFrame = ({
  photo,
  name,
  role,
  summary,
  focalPoint = 'center 10%',
  isPrimary = false,
  isVisible = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (!isHovered) {
      setTypedText('');
      return undefined;
    }

    const fullText = summary || '';
    let i = 0;
    setTypedText('');

    const interval = setInterval(() => {
      i += 2; // Crisp, responsive 2-chars-per-tick typing speed
      if (i >= fullText.length) {
        setTypedText(fullText);
        clearInterval(interval);
      } else {
        setTypedText(fullText.slice(0, i));
      }
    }, 18);

    return () => clearInterval(interval);
  }, [isHovered, summary]);

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.86, y: 36 }}
      animate={
        isVisible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.86, y: 36 }
      }
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={isVisible ? 0 : -1}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
      className={`d2-digital-frame ${isPrimary ? 'd2-digital-frame--primary' : ''}`}
      aria-label={`${name} — ${role}`}
    >
      <div className="d2-frame-inner img-protect-wrap" onContextMenu={(e) => e.preventDefault()}>
        <img
          src={photo}
          alt={name}
          loading="lazy"
          style={{ objectPosition: focalPoint }}
          className="d2-frame-photo"
        />

        {/* Translucent Hover Overlay Covering Bottom Portion of Image with Full Typewriter Text */}
        <div
          className={`d2-frame-type-overlay ${isHovered ? 'is-visible' : ''}`}
          aria-hidden={!isHovered}
        >
          <span className="d2-frame-role">{role}</span>
          <h3 className="d2-frame-name">{name}</h3>
          <p className="d2-frame-typed">
            {typedText}
            <span className="d2-type-cursor" aria-hidden="true">
              |
            </span>
          </p>
        </div>
      </div>
    </motion.article>
  );
};

export default TeamDigitalFrame;
