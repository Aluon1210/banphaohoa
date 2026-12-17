"use client";

type QuoteButtonProps = {
  slug: string;
  children?: React.ReactNode;
  className?: string;
};

export function QuoteButton({
  slug,
  children = "Nhận Báo Giá",
  className = "product-quote-link",
}: QuoteButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Dispatch event to QuoteForm
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("salagarden-select-product", { detail: { slug, target: "bao-gia-danh-muc" } }),
      );

      const url = new URL(window.location.href);
      url.searchParams.set("san-pham", slug);
      url.hash = "bao-gia-danh-muc";
      window.history.pushState({}, "", url.toString());
    }
  };

  return (
    <a
      className={className}
      href={`/?san-pham=${encodeURIComponent(slug)}#bao-gia-danh-muc`}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
