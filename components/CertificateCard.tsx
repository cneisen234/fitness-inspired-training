"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Icon } from "@/components/Icons";
import type { Certification } from "@/lib/site";

// A single credential: a framed preview of the real certificate plus the facts
// printed on it. Clicking the preview (or "View certificate") opens a branded
// lightbox with the full scan — no hosted portal, no JS alert.
export function CertificateCard({ cert }: { cert: Certification }) {
  const [open, setOpen] = useState(false);

  const meta = [
    { label: "Issued", value: cert.issued },
    { label: "Cert No.", value: cert.certNo },
    { label: "Valid thru", value: cert.validThrough },
  ];

  return (
    <article className={`card-hard accent-${cert.accent} p-5 md:p-6 flex flex-col`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cert-thumb"
        aria-label={`View the ${cert.title} certificate`}
      >
        <span className="cert-thumb-frame">
          <Image
            src={cert.image}
            alt={cert.alt}
            fill
            sizes="(max-width: 768px) 90vw, 520px"
            className="object-cover"
          />
        </span>
        <span className="cert-thumb-hint" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
          </svg>
          View certificate
        </span>
      </button>

      <div className="mt-5 flex items-start gap-3">
        <span className={`cert-badge cert-badge-${cert.accent}`} aria-hidden="true">
          <Icon name={cert.icon} size={22} />
        </span>
        <div>
          <h3 className="text-xl md:text-2xl leading-tight">{cert.title}</h3>
          <p className="mt-1 text-sm" style={{ color: "var(--stone)" }}>
            {cert.issuer} ({cert.issuerShort})
          </p>
        </div>
      </div>

      <dl className="cert-meta mt-5">
        {meta.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-outline mt-6 self-start"
        style={{ fontSize: "0.95rem", padding: "0.55rem 1.3rem" }}
      >
        View certificate
      </button>

      {open && <Lightbox cert={cert} onClose={() => setOpen(false)} />}
    </article>
  );
}

function Lightbox({ cert, onClose }: { cert: Certification; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="cert-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      onClick={onClose}
    >
      <div className="cert-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="cert-lightbox-close"
          onClick={onClose}
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <Image
          src={cert.image}
          alt={cert.alt}
          width={1600}
          height={1236}
          sizes="(max-width: 900px) 94vw, 880px"
          className="cert-lightbox-img"
        />

        <div className="cert-lightbox-foot">
          <p>
            {cert.title} · {cert.issuerShort}
          </p>
          <a
            href={cert.image}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue"
            style={{ fontSize: "0.9rem", padding: "0.5rem 1.2rem" }}
          >
            Open full image
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
