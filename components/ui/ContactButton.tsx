interface ContactButtonProps {
  label: string;
  url: string;
  id: string;
  isPrimary?: boolean;
}

export default function ContactButton({ label, url, id, isPrimary }: ContactButtonProps) {
  const isExternal = id !== "email";

  return (
    <a
      href={url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-sm border px-5 py-2.5 text-sm font-semibold transition-colors ${
        isPrimary
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
          : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"
      }`}
    >
      {label}
    </a>
  );
}
