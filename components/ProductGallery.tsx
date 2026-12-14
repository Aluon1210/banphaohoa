"use client";

import { useState } from "react";
import Image from "next/image";
import { BadgeCheck, CirclePlay } from "lucide-react";
import type { CatalogItem } from "@/data/salagardenData";

type ProductGalleryProps = {
  item: CatalogItem;
  service: boolean;
};

export function ProductGallery({ item, service }: ProductGalleryProps) {
  const [activeMedia, setActiveMedia] = useState<number | "video">(0);
  const images = [item.image, ...(item.gallery ?? [])];
  const isVideoActive = activeMedia === "video" && Boolean(item.video);
  const galleryStyle = service ? "service" : "product";

  return (
    <>
      <div className="product-display-image" data-gallery={galleryStyle}>
        <div className="product-display-media">
          {isVideoActive && item.video ? (
            <video
              aria-label={`Video giới thiệu ${item.name}`}
              autoPlay
              className="detail-video"
              controls
              key={item.video}
              playsInline
              poster={item.image}
              preload="none"
            >
              <source src={item.video} type="video/mp4" />
              Trình duyệt của quý khách không hỗ trợ phát video.
            </video>
          ) : (
            <>
              <Image
                alt={
                  activeMedia === 0
                    ? item.imageAlt
                    : `Ảnh ${Number(activeMedia) + 1} của ${item.name}`
                }
                className="detail-image"
                fill
                loading="eager"
                sizes="(max-width: 760px) 100vw, 42vw"
                src={images[typeof activeMedia === "number" ? activeMedia : 0]}
              />
              {service && (
                <>
                  <div className="product-display-overlay" />
                  <span aria-hidden="true" className="image-corner-label">
                    BQP SALAGARDEN · Z121
                  </span>
                </>
              )}
            </>
          )}
        </div>
        {service && (
          <div className="genuine-badge">
            <BadgeCheck aria-hidden="true" size={17} />
            <span>DỊCH VỤ SỰ KIỆN CHUYÊN NGHIỆP</span>
          </div>
        )}
      </div>

      {(images.length > 1 || item.video) && (
        <div className="product-gallery" data-gallery={galleryStyle}>
          <h2 className="product-gallery-title">Album ảnh sản phẩm</h2>
          <div
            aria-label={`Album ảnh ${item.name}`}
            className="product-gallery-thumbnails"
            role="group"
          >
            {images.map((image, index) => (
              <button
                aria-label={`Xem ảnh ${index + 1} của ${item.name}`}
                aria-pressed={activeMedia === index}
                className="product-gallery-thumbnail"
                key={image}
                onClick={() => setActiveMedia(index)}
                type="button"
              >
                <Image
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(max-width: 600px) 24vw, 112px"
                  src={image}
                />
              </button>
            ))}
            {item.video && (
              <button
                aria-label={`Phát video giới thiệu ${item.name}`}
                aria-pressed={isVideoActive}
                className={`product-gallery-thumbnail product-gallery-video${isVideoActive ? " is-active" : ""}`}
                onClick={() => setActiveMedia("video")}
                type="button"
              >
                <Image
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(max-width: 600px) 24vw, 112px"
                  src={item.image}
                />
                <span aria-hidden="true">
                  <CirclePlay size={27} />
                </span>
              </button>
            )}
          </div>
        </div>
      )}

    </>
  );
}
