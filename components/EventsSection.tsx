"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, CheckCircle, MapPin, Sparkles, X } from "lucide-react";
import { events } from "@/data/salagardenData";

export function EventsSection() {
  const [selectedEventIndex, setSelectedEventIndex] = useState(0);
  const [expandedEventIndex, setExpandedEventIndex] = useState<number | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [photoDirection, setPhotoDirection] = useState<"left" | "right" | "up">("up");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const didSwipe = useRef(false);
  const currentEvent = events[selectedEventIndex];
  const gallery = currentEvent.gallery;
  const currentImage = gallery[galleryIndex] ?? gallery[0];
  const photoLabel = currentEvent.galleryLabel ?? currentEvent.title;

  useEffect(() => {
    if (!lightboxImage) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [lightboxImage]);

  function selectEvent(idx: number) {
    setSelectedEventIndex(idx);
    setGalleryIndex(0);
    setPhotoDirection("up");
    setExpandedEventIndex((current) => (current === idx ? null : idx));
  }

  function renderPhotoShowcase(className: string) {
    return (
      <div className={`event-photo-showcase ${className}`}>
        <figure
          className={`event-photo event-photo-enter event-photo-from-${photoDirection}`}
          key={`${selectedEventIndex}-${galleryIndex}`}
          role="button"
          tabIndex={0}
          aria-label={`Xem ảnh lớn: ${photoLabel}`}
          onClick={() => {
            if (didSwipe.current) {
              didSwipe.current = false;
              return;
            }
            setLightboxImage({ src: currentImage, alt: photoLabel });
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setLightboxImage({ src: currentImage, alt: photoLabel });
            }
          }}
          onTouchStart={(event) => {
            touchStart.current = {
              x: event.changedTouches[0].clientX,
              y: event.changedTouches[0].clientY,
            };
          }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const deltaX = event.changedTouches[0].clientX - touchStart.current.x;
            const deltaY = event.changedTouches[0].clientY - touchStart.current.y;
            touchStart.current = null;

            if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

            didSwipe.current = true;
            setGalleryIndex((index) => (index + (deltaX < 0 ? 1 : -1) + gallery.length) % gallery.length);
            setPhotoDirection(deltaX < 0 ? "right" : "left");
          }}
        >
          <Image
            alt={photoLabel}
            className="event-photo-image"
            fill
            key={currentImage}
            sizes="(max-width: 760px) 100vw, 45vw"
            src={currentImage}
          />
          <div className="event-photo-overlay" />
          {gallery.length > 1 && (
            <div className="event-photo-counter">
              {galleryIndex + 1} / {gallery.length}
            </div>
          )}
          <div className="event-photo-tag">
            <Sparkles size={14} />
            <span>{currentEvent.galleryLabel ?? "HÌNH ẢNH THỰC TẾ TỪ HỒ SƠ NĂNG LỰC"}</span>
          </div>
          <figcaption>
            <span className="event-venue-tag">{currentEvent.venue}</span>
            <strong>{currentEvent.title}</strong>
            {currentEvent.highlight && <p>{currentEvent.highlight}</p>}
          </figcaption>
        </figure>
      </div>
    );
  }

  return (
    <>
      <section className="events-section section-pad" id="du-an">
        <div className="page-wrap">
        {/* Section heading */}
        <div className="events-top-row" data-scroll-reveal="up">
          <div>
            <h2 className="section-title">Dấu Ấn Nghệ Thuật Ánh Sáng<br />Tại Các Sự Kiện Tiêu Biểu</h2>
          </div>
          <a className="button button-gold events-top-cta" href="#bao-gia">
            Tư Vấn Kịch Bản Sự Kiện <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>

        <p className="events-intro" data-scroll-reveal="up">
          Dịch vụ tư vấn, thiết kế kịch bản ánh sáng và phối hợp trình diễn pháo hoa an toàn tại các sự kiện tiêu biểu của <strong>Đại học Huế</strong>.
        </p>

        <div className="events-layout">
          {/* Left column: Event list */}
          <div className="events-copy" data-scroll-reveal="left">
            <ol className="event-list">
              {events.map((event, idx) => {
                const isSelected = selectedEventIndex === idx;
                const isExpanded = expandedEventIndex === idx;
                return (
                  <li className="event-list-entry" key={event.venue}>
                    <button
                      className={`event-item-interactive ${isSelected ? "selected" : ""} ${isExpanded ? "expanded" : ""}`}
                      onClick={() => selectEvent(idx)}
                      type="button"
                      aria-pressed={isSelected}
                      aria-expanded={isExpanded}
                    >
                      <div className="event-item-left">
                        <div className="event-years d-flex align-items-start gap-1">
                          <Calendar aria-hidden="true" className="flex-shrink-0 mt-1" color="var(--royal-blue)" size={13} />
                          <div className="d-flex flex-wrap column-gap-1">
                            {event.years.map((year, yearIndex) => (
                              <time dateTime={String(year)} key={year}>
                                {`${year}${yearIndex < event.years.length - 1 ? "," : ""}`}
                              </time>
                            ))}
                          </div>
                        </div>
                        <div className="event-info">
                          <strong>
                            <span>{event.title}</span>
                          </strong>
                          <span>
                            <MapPin aria-hidden="true" size={12} />
                            <span className="event-info-desktop">{event.venue}</span>
                            <span className="event-info-mobile">{event.mobileVenue}</span>
                          </span>
                        </div>
                      </div>
                      <span className="event-badge-check">
                        <CheckCircle aria-hidden="true" size={16} />
                      </span>
                    </button>
                    {isExpanded && renderPhotoShowcase("event-photo-showcase-inline")}
                  </li>
                );
              })}
            </ol>

            {/* Mini photo strip thumbnails */}
            <div
              className="event-thumbs-row"
              key={`thumbs-${selectedEventIndex}`}
              aria-label="Ảnh minh họa sự kiện"
            >
              {gallery.map((src, i) => (
                <button
                  key={src}
                  className={`event-thumb-btn ${galleryIndex === i ? "active" : ""}`}
                  onClick={() => setGalleryIndex(i)}
                  type="button"
                  aria-label={`Ảnh ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`Ảnh sự kiện ${i + 1}`}
                    fill
                    sizes="80px"
                    className="event-thumb-img"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right column: Active Event Showcase Photo with gallery nav */}
          {renderPhotoShowcase("event-photo-showcase-desktop")}
        </div>
        </div>
      </section>
      {lightboxImage && (
        <div
          className="event-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh sự kiện"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="event-lightbox-close"
            type="button"
            aria-label="Đóng ảnh lớn"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxImage(null);
            }}
          >
            <X aria-hidden="true" size={22} />
          </button>
          <div className="event-lightbox-image" onClick={(event) => event.stopPropagation()}>
            <Image alt={lightboxImage.alt} fill priority sizes="100vw" src={lightboxImage.src} />
          </div>
        </div>
      )}
    </>
  );
}
