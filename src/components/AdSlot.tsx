interface AdSlotProps {
  slotId: string;
  format?: 'horizontal' | 'rectangle' | 'in-article';
  className?: string;
}

/**
 * Reserved AdSense slot placeholder.
 * Intentionally renders collapsed/empty until an approved publisher ID is added
 * and the user grants cookie consent. No ad scripts or fake units are loaded.
 */
export function AdSlot({ slotId, format = 'horizontal', className = '' }: AdSlotProps) {
  return (
    <div
      data-ad-slot-placeholder={slotId}
      data-ad-format={format}
      aria-hidden="true"
      className={`no-print hidden ${className}`.trim()}
    >
      {/*
        AdSense unit placeholder (${slotId}, format: ${format}).
        Uncomment and supply data-ad-client + data-ad-slot only after AdSense approval and consent.
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="YOUR_PUBLISHER_ID"
             data-ad-slot="YOUR_SLOT_ID"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      */}
    </div>
  );
}
