import { cn } from "@/lib/utils";

type GradientBackgroundsProps = {
  className?: string;
};

export const Component = ({ className }: GradientBackgroundsProps) => {
  return (
    <div
      aria-hidden="true"
      data-gradient-backgrounds
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="footer-gradient-breathe absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 82% at 50% 112%, rgba(255,255,255,0.48) 0%, rgba(220,220,230,0.24) 34%, rgba(145,145,154,0.12) 54%, rgba(0,0,0,0) 78%)",
        }}
      />
    </div>
  );
};

export const GradientBackgrounds = Component;
