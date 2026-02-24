import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface SizingChartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SizingChartModal({ isOpen, onClose }: SizingChartModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg bg-warm-white">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-light text-charcoal">Chain Length Guide</DialogTitle>
          <DialogDescription className="font-body text-sm text-muted-foreground">
            Find your perfect fit with our sizing guide.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <img
            src="/assets/generated/sizing-chart-guide.dim_600x400.png"
            alt="Chain length sizing guide showing necklace lengths from 14 to 24 inches on a neck silhouette"
            className="w-full rounded-sm"
          />

          <div className="mt-6 space-y-3">
            {[
              { length: '14"', desc: 'Choker — sits at the base of the neck' },
              { length: '16"', desc: 'Collarbone — most popular length' },
              { length: '18"', desc: 'Standard — just below the collarbone' },
              { length: '20"', desc: 'Below collarbone — relaxed drape' },
              { length: '24"', desc: 'Long — elegant layering length' },
            ].map(item => (
              <div key={item.length} className="flex gap-4 items-start">
                <span className="font-heading text-lg font-light text-gold w-10 shrink-0">{item.length}</span>
                <span className="font-body text-sm text-charcoal">{item.desc}</span>
              </div>
            ))}
          </div>

          <p className="font-body text-xs text-muted-foreground mt-4 pt-4 border-t border-border-subtle">
            Tip: If you're between sizes, we recommend sizing up for a more relaxed look.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
