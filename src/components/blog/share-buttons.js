"use client";

import { useState } from "react";
import {  Link2, Check } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faXTwitter,faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

const BUTTON =
  "ax-focus grid h-11 w-11 cursor-pointer place-items-center rounded-[10px] border border-line text-ink transition-colors hover:border-ink-2 hover:bg-surface";

function ShareButtons({ title, url }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    url || (typeof window !== "undefined" ? window.location.href : "");
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Share on X",
      icon: faXTwitter,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Share on LinkedIn",
      icon: faLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Share on Facebook",
      icon: faFacebookF,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-ink-2">Share</span>
      <div className="flex items-center gap-2">
        {links.map(({ label, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={BUTTON}
          >
            <FontAwesomeIcon icon={Icon} width={16} height={16} aria-hidden="true" />
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Link copied" : "Copy link"}
          className={BUTTON}
        >
          {copied ? <Check size={16} className="text-brand" /> : <Link2 size={16} />}
        </button>
      </div>
    </div>
  );
}

export default ShareButtons;
