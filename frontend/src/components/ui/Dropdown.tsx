import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface DropdownContextType {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  contentRef: React.RefObject<HTMLDivElement>;
}

const DropdownContext = createContext<DropdownContextType | null>(null);

export function Dropdown({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        contentRef.current &&
        !contentRef.current.contains(event.target as Node)
      ) {
        close();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") close();
      };
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  return (
    <DropdownContext.Provider
      value={{ isOpen, toggle, close, triggerRef, contentRef }}
    >
      <div className="relative inline-block">{children}</div>
    </DropdownContext.Provider>
  );
}

export function DropdownTrigger({
  children,
  className,
  asChild,
  ...props
}: {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
}) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error("DropdownTrigger must be used within Dropdown");

  const { isOpen, toggle, triggerRef } = context;

  const Comp = asChild ? "span" : "button";

  return (
    <Comp
      ref={triggerRef}
      type={asChild ? undefined : "button"}
      onClick={toggle}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
        "hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-haspopup="true"
      aria-expanded={isOpen}
      {...props}
    >
      {children}
      <ChevronDown
        className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
      />
    </Comp>
  );
}

export function DropdownContent({
  children,
  className,
  align,
  ...props
}: {
  children: ReactNode;
  className?: string;
  align?: "start" | "end";
}) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error("DropdownContent must be used within Dropdown");

  const { isOpen, contentRef } = context;

  if (!isOpen) return null;

  return (
    <div
      ref={contentRef}
      className={cn(
        "fixed z-50 min-w-[160px] rounded-lg border border-border bg-popover p-1 shadow-lg",
        "animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2",
        align === "end" && "right-0",
        className,
      )}
      role="menu"
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownItem({
  children,
  className,
  onClick,
  disabled,
  destructive,
  ...props
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  destructive?: boolean;
}) {
  const context = useContext(DropdownContext);
  const close = context?.close;

  const handleClick = () => {
    if (!disabled && onClick) onClick();
    close?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-center rounded-sm px-2 py-1.5 text-sm transition-colors",
        "focus-visible:outline-none focus-visible:bg-accent focus-visible:text-accent-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        destructive
          ? "text-destructive focus-visible:text-destructive"
          : "text-popover-foreground",
        className,
      )}
      role="menuitem"
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownSeparator({ className }: { className?: string }) {
  return (
    <div
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      role="separator"
    />
  );
}
