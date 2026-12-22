import { Link } from './Link';

interface CookieBannerProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export function CookieBanner({ visible, onAccept, onDecline }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="cookie-banner no-print fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 py-4 shadow-[0_-6px_24px_rgba(17,24,39,0.08)] backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm leading-relaxed text-ink-muted">
          We use essential local storage to remember your cookie preference. No ring measurements leave your device, and no ad scripts are active. Read our{' '}
          <Link to="/privacy" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onDecline}
            className="min-h-[44px] cursor-pointer rounded-md border border-line-strong bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="min-h-[44px] cursor-pointer rounded-md bg-brand px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
