// how to use the button 
{/*
     <Button href="#contact" label="Get Free Website Audit" variant="primary" />

// Dark → yellow hover
<Button href="#portfolio" label="View Projects" variant="secondary" />

// Border style
<Button href="#services" label="See Services" variant="outline" />

// Text link style, no bg
<Button href="#faq" label="Learn More" variant="ghost" />

// Different sizes
<Button label="Small" size="sm" variant="primary" />
<Button label="Large" size="lg" variant="primary" />

// No arrow
<Button label="Submit" type="submit" arrow={false} variant="primary" />

// onClick (no href)
<Button label="Open Modal" onClick={() => setOpen(true)} variant="secondary" />
 */}



import Link from "next/link";

type ButtonProps = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "small";
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  target?: "_blank" | "_self";
};

export default function Button({
  label,
  href,
  onClick,
  variant = "primary",
  arrow = true,
  className = "",
  type = "button",
  target,
}: ButtonProps) {
  // ── Arrow Icon ──
  const ArrowIcon = (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        width: "20px",
        height: "20px",
        flexShrink: 0,
        transform: "rotate(-45deg)",
        overflow: "hidden",
      }}
    >
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
        className="transition-all duration-300 group-hover:translate-x-4 group-hover:opacity-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>

      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
        className="-translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 7l5 5m0 0l-5 5m5-5H6"
        />
      </svg>
    </span>
  );

  // ── Button Variants ──
  const variants = {
    primary: {
      wrapper: "bg-[#131929] text-white",
      overlay: "bg-[#F5C200]",
      text: "group-hover:text-[#131929]",
    },

    secondary: {
      wrapper: "bg-[#ffffff] text-[#131929]",
      overlay: "bg-[#F5C200]",
      text: "group-hover:text-[#131929]",
    },

    outline: {
      wrapper: "border-2 border-[#F5C200]/25 bg-transparent text-[#131929]",
      overlay: "bg-[#131929]",
      text: "group-hover:text-white",
    },

    ghost: {
      wrapper: "bg-transparent text-[#131929]/60",
      overlay: "bg-[#131929]/10",
      text: "group-hover:text-[#131929]",
    },

    small: {
      wrapper: "bg-[#131929] text-white text-[13px] px-4 py-2",
      overlay: "bg-[#F5C200]",
      text: "group-hover:text-[#131929]",
    },
  };

  const v = variants[variant];

  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]";

  const classes = `
    ${base}
    px-7 py-3.5 text-[15px] w-fit
    ${v.wrapper}
    ${className}
  `;

  const content = (
    <>
      {/* Background Overlay */}
      <span
        className={`absolute -inset-px ${v.overlay} -translate-x-full rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0`}
      />

      {/* Label */}
      <span
        className={`relative z-10 transition-colors duration-300 ${v.text}`}
      >
        {label}
      </span>

      {/* Arrow */}
      {arrow && variant !== "ghost" && (
        <span
          className={`relative z-10 h-5 w-5 transition-colors duration-300 ${v.text}`}
        >
          {ArrowIcon}
        </span>
      )}
    </>
  );

  // External Links
  if (href) {
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className={classes}
        >
          {content}
        </a>
      );
    }

    // Internal Links
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  // Normal Button
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}