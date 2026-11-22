import { cn } from "@/lib/utils";

type Props = {
  url: string;
  name: string;
  className?: string;
};

/** Mini live viewport of a deployed site (hero/banner area) inside the bento phone frame. */
export function BentoLiveSitePreview({ url, name, className }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "bento-pattern-device mx-auto block w-full max-w-[15rem] rounded-[1.75rem] border border-white/20 bg-black/35 p-3 shadow-[0_24px_60px_-20px_oklch(0.4_0.2_252_/_55%)] backdrop-blur transition-transform hover:scale-[1.02]",
        className,
      )}
      aria-label={`Open ${name} live website`}
    >
      <div className="bento-pattern-device-screen">
        <iframe
          src={url}
          title={`${name} website preview`}
          className="bento-pattern-device-iframe"
          loading="lazy"
          tabIndex={-1}
        />
        <div className="bento-pattern-device-overlay" aria-hidden />
      </div>
      <p className="label-mono mt-2.5 text-center text-[0.58rem] text-primary-foreground/65">Live · {name}</p>
    </a>
  );
}