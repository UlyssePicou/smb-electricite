import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev Motion Button (@Shatlyk1011/components/motion-button)
 * Styled to SMB Électricité electric-blue design tokens with accessible link/button support.
 */
export interface MotionButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const MotionButton: React.FC<MotionButtonProps> = ({
  label,
  href,
  onClick,
  className,
}) => {
  const sharedClasses = cn(
    "group relative inline-flex h-[54px] min-w-[268px] cursor-pointer items-center rounded-full border border-primary/20 bg-white p-1.5 pr-6 shadow-sm transition-shadow duration-300 hover:border-primary hover:shadow-md hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    className
  );

  const innerContent = (
    <>
      <span
        className="absolute inset-y-1.5 left-1.5 block w-[42px] rounded-full bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-0.75rem)]"
        aria-hidden="true"
      />
      <span
        className="relative z-10 flex size-[42px] shrink-0 items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        <ArrowRight className="size-5 text-white" />
      </span>
      <span className="relative z-10 flex-1 pl-3 text-center text-sm font-semibold tracking-tight whitespace-nowrap text-foreground transition-colors duration-300 group-hover:text-white">
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={sharedClasses}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {innerContent}
    </button>
  );
};

export default MotionButton;
