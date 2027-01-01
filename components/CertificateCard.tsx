"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Certification } from "@/lib/site";
import { Button, RoundButton } from "./Button";
import { Card } from "./Card";
import Icon, { IconTile } from "./Icon";
import Title from "./Title";
import { useDialog } from "./use-dialog";

/** One of her certificates, with the facts printed on it. Pressed, the whole scan opens over the page. */
export function CertificateCard({ cert }: { cert: Certification }) {
  const [open, setOpen] = useState(false);

  const meta = [
    { label: "Issued", value: cert.issued },
    { label: "Cert No.", value: cert.certNo },
    { label: "Valid thru", value: cert.validThrough },
  ];

  return (
    <Card as="article" look="hard" accent={cert.accent} className="flex flex-col p-5 md:p-6">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cert-thumb"
        aria-label={`View certificate: ${cert.title}`}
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
          <Icon name="zoom" size={15} line={2} />
          View certificate
        </span>
      </button>

      <div className="mt-5 flex items-start gap-3">
        <IconTile name={cert.icon} coral={cert.accent === "coral"} />
        <div>
          <Title as="h3" look="certificate">
            {cert.title}
          </Title>
          <p className="mt-1 text-sm text-stone">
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

      <div className="mt-6">
        <Button look="outline" kind="compact" onClick={() => setOpen(true)} aria-label={`View certificate: ${cert.title}`}>
          View certificate
        </Button>
      </div>

      {open && <CertificateViewer cert={cert} onClose={() => setOpen(false)} />}
    </Card>
  );
}

/** A certificate off the wall: the whole scan, over the page. */
export function CertificateViewer({ cert, onClose }: { cert: Certification; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialog(true, onClose, dialogRef);

  return createPortal(
    <div
      ref={dialogRef}
      className="cert-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      onClick={onClose}
    >
      <div className="cert-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <RoundButton look="close" label="Close" onClick={onClose}>
          <Icon name="close" size={20} line={2.2} />
        </RoundButton>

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
          <Button look="blue" kind="tiny" href={cert.image}>
            Open full image
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}
