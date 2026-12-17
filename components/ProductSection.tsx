"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ReceiptText, X } from "lucide-react";
import { products, retailPrices, type ProductType } from "@/data/salagardenData";
import { QuoteButton } from "./QuoteButton";
import "./ProductSection.css";

type ProductFilter = "all" | ProductType | "combo" | "service";
type PreviewStatus = "loading" | "playing" | "unavailable" | "manual";

const previewLabels = {
  loading: "Đang tải video…",
  unavailable: "Chưa tải được video xem trước",
  manual: "Nhấn để xem video",
};

const categories: { id: ProductFilter; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "phun-vien", label: "Phun viên" },
  { id: "nhap-nhay", label: "Nhấp nháy" },
  { id: "phun-hoa", label: "Phun hoa" },
  { id: "combo", label: "Combo ưu đãi" },
  { id: "service", label: "Trình diễn sự kiện" },
];

export function ProductSection() {
  const [activeCategory, setActiveCategory] = useState<ProductFilter>("all");
  const [showPrices, setShowPrices] = useState(false);
  const [preview, setPreview] = useState<{ slug: string; status: PreviewStatus } | null>(null);
  const [videoProduct, setVideoProduct] = useState<(typeof products)[number] | null>(null);
  const videoDialog = useRef<HTMLDialogElement>(null);
  const previewVideos = useRef(new Map<string, HTMLVideoElement>());
  const preloadStarted = useRef(false);
  const visibleProducts = products.filter(
    (product) =>
      activeCategory === "all" || (product.productType ?? product.category) === activeCategory,
  );

  useEffect(() => {
    function preloadProductVideos() {
      if (preloadStarted.current) return;
      preloadStarted.current = true;

      for (const product of products) {
        const video = previewVideos.current.get(product.slug);
        if (!video) continue;

        video.preload = "auto";
        video.load();
      }
    }

    if (document.readyState === "complete") {
      preloadProductVideos();
      return;
    }

    window.addEventListener("load", preloadProductVideos, { once: true });
    return () => window.removeEventListener("load", preloadProductVideos);
  }, []);

  function updatePreview(slug: string, status: PreviewStatus) {
    setPreview((current) => current?.slug === slug ? { slug, status } : current);
  }

  function startPreview(slug: string) {
    const video = previewVideos.current.get(slug);
    if (!video) return;

    const ready = video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
    setPreview({ slug, status: ready ? "playing" : "loading" });
    void video.play().catch(() => updatePreview(slug, "unavailable"));
  }

  return (
    <section className="catalog-section" id="san-pham" aria-labelledby="catalog-title">
      <div className="page-wrap">
        <header className="catalog-heading">
          <h2 id="catalog-title">Danh mục pháo hoa Z121</h2>
          <p>Giá bán tại cửa hàng Huế và Đà Nẵng</p>
        </header>

        <div className="catalog-toolbar">
          <div className="catalog-filters" role="group" aria-label="Lọc theo danh mục">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category.id}
                className="catalog-filter"
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                type="button"
              >
                {category.label}
              </button>
            ))}
          </div>
          <button
            aria-controls="catalog-price-list"
            aria-expanded={showPrices}
            className="catalog-price-toggle"
            onClick={() => setShowPrices((isOpen) => !isOpen)}
            type="button"
          >
            <ReceiptText aria-hidden="true" size={17} />
            Bảng giá tham khảo
            <ChevronDown aria-hidden="true" className="catalog-chevron" size={15} />
          </button>
        </div>

        <dl className="catalog-price-list" id="catalog-price-list" hidden={!showPrices}>
          {retailPrices.map((item) => (
            <div className="catalog-price-entry" key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.price}</dd>
            </div>
          ))}
        </dl>

        <p className="catalog-visually-hidden" role="status">
          Hiển thị {visibleProducts.length} mục
        </p>
        <div className="catalog-grid">
          {products.map((product) => {
            const titleId = `catalog-${product.slug}`;
            const previewStatus = preview?.slug === product.slug ? preview.status : null;
            const photo = (
              <Image
                alt={product.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 600px) 35vw, (max-width: 960px) 45vw, (max-width: 1120px) 31vw, (max-width: 1304px) 23vw, 292px"
                src={product.image}
              />
            );

            return (
              <article
                className="catalog-card"
                data-category={product.category}
                hidden={!visibleProducts.includes(product)}
                key={product.slug}
              >
                <div className="catalog-card-link-wrap">
                  <Link
                    aria-label={`Xem chi tiết ${product.name}`}
                    className="catalog-photo"
                    href={`/san-pham/${product.slug}`}
                    onPointerEnter={(event) => {
                      if (!product.video) return;
                      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

                      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      if (reducedMotion) {
                        setPreview({ slug: product.slug, status: "manual" });
                        return;
                      }

                      startPreview(product.slug);
                    }}
                    onPointerLeave={() => {
                      previewVideos.current.get(product.slug)?.pause();
                      setPreview(null);
                    }}
                  >
                    {photo}
                    {product.video && (
                      <video
                        aria-hidden="true"
                        className="catalog-product-video"
                        data-playing={previewStatus === "playing"}
                        loop
                        muted
                        onError={() => updatePreview(product.slug, "unavailable")}
                        onPlaying={() => updatePreview(product.slug, "playing")}
                        playsInline
                        preload="none"
                        ref={(video) => {
                          if (video) {
                            previewVideos.current.set(product.slug, video);
                          } else {
                            previewVideos.current.delete(product.slug);
                          }
                        }}
                        src={product.video}
                      />
                    )}
                    {product.video && previewStatus && previewStatus !== "playing" && (
                      <span aria-hidden="true" className="catalog-preview-status">
                        {previewLabels[previewStatus]}
                      </span>
                    )}
                  </Link>
                  {product.video && (
                    <button
                      aria-haspopup="dialog"
                      aria-label={`Mở video ${product.name}`}
                      className="catalog-video-button"
                      onClick={() => {
                        previewVideos.current.get(product.slug)?.pause();
                        setPreview(null);
                        setVideoProduct(product);
                        videoDialog.current?.showModal();
                      }}
                      type="button"
                    >
                      Xem video
                    </button>
                  )}
                  <Link
                    aria-labelledby={titleId}
                    className="catalog-card-title-link"
                    href={`/san-pham/${product.slug}`}
                  >
                    <div className="catalog-card-title">
                      <h3 id={titleId}>{product.name}</h3>
                    </div>
                  </Link>
                </div>
                <div className="catalog-card-footer">
                  <div className="catalog-prices">
                    <strong className="catalog-price">
                      {product.salePrice && <span className="catalog-visually-hidden">Giá khuyến mãi </span>}
                      {product.salePrice ?? product.price ?? "Liên hệ"}
                    </strong>
                    {product.originalPrice && product.salePrice && (
                      <>
                        <span className="catalog-visually-hidden">Giá niêm yết </span>
                        <del>{product.originalPrice}</del>
                      </>
                    )}
                  </div>
                  <QuoteButton className="catalog-quote" slug={product.slug}>
                    Nhận báo giá
                    <span className="catalog-visually-hidden"> {product.name}</span>
                  </QuoteButton>
                </div>
              </article>
            );
          })}
        </div>
        {visibleProducts.length === 0 && (
          <p className="catalog-empty">Danh mục này chưa có sản phẩm.</p>
        )}
      </div>
      <dialog
        aria-labelledby="catalog-video-title"
        className="catalog-video-dialog"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setVideoProduct(null)}
        ref={videoDialog}
      >
        <div className="catalog-video-content">
          <header className="catalog-video-header">
            <h3 id="catalog-video-title">{videoProduct?.name}</h3>
            <button aria-label="Đóng video" onClick={() => videoDialog.current?.close()} type="button">
              <X aria-hidden="true" size={22} />
            </button>
          </header>
          {videoProduct?.video && (
            <video autoPlay controls playsInline poster={videoProduct.image} src={videoProduct.video}>
              Trình duyệt của quý khách không hỗ trợ phát video.
            </video>
          )}
        </div>
      </dialog>
    </section>
  );
}
