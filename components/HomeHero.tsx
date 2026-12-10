import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, Phone } from "lucide-react";
import { company, stores } from "@/data/salagardenData";
import productDisplay from "@/public/images/pdf-p1-2.png";
import daNangStorefront from "@/public/media/danang/danang-3.jpg";
import hueStorefront from "@/public/media/hue/hue-2.jpg";
import "./HomeHero.css";

const storefronts: Record<string, { image: StaticImageData; position: string }> = {
  Huế: { image: hueStorefront, position: "50% 57%" },
  "Đà Nẵng": { image: daNangStorefront, position: "68% 50%" },
};

export function HomeHero() {
  return (
    <section id="trang-chu" aria-labelledby="home-hero-title">
      <div className="home-hero-stage">
        <div className="page-wrap home-hero-layout">
          <div className="home-hero-copy">
            <h1 id="home-hero-title" className="home-hero-title">
              Pháo hoa Z121{" "}
              <span>Rực rỡ ngày vui.</span>
            </h1>
            <p className="home-hero-intro">
              Pháo hoa chính hãng Bộ Quốc phòng cho dịp sum họp, khai trương và sự kiện.
              Tư vấn trình diễn tại Huế và Đà Nẵng.
            </p>
            <div className="home-hero-actions">
              <a className="home-hero-primary" href="#san-pham">
                Xem sản phẩm &amp; giá
                <ArrowRight aria-hidden="true" size={18} />
              </a>
              <a className="home-hero-secondary" href="#bao-gia">
                Nhận tư vấn
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="home-hero-details">
              <span>
                <BadgeCheck aria-hidden="true" size={17} />
                Đối chiếu tem QR Z121 tại cửa hàng
              </span>
              <a aria-label={`Gọi hotline ${company.phone}`} href={`tel:${company.phoneLink}`}>
                <Phone aria-hidden="true" size={15} />
                {company.phone}
              </a>
            </div>
          </div>

          <div className="home-hero-store-grid" role="group" aria-label="Cửa hàng tại Huế và Đà Nẵng">
            {stores.map((store) => {
              const storefront = storefronts[store.city];

              return (
                <a className="home-hero-store-link" href={store.mapLink} key={store.number}>
                  <div className="home-hero-store-photo">
                    <Image
                      alt={`Mặt tiền ${store.name} tại ${store.city}`}
                      fill
                      loading="eager"
                      sizes="(max-width: 880px) calc((100vw - 44px) / 2), (max-width: 1290px) 27vw, 330px"
                      src={storefront?.image ?? store.image}
                      style={{ objectPosition: storefront?.position }}
                    />
                  </div>
                  <div className="home-hero-store-copy">
                    <h2>{store.city}</h2>
                    <p className="home-hero-store-name">{store.name}</p>
                    <p className="home-hero-store-address">{store.address}</p>
                    <span className="home-hero-directions">
                      <MapPin aria-hidden="true" size={14} />
                      Chỉ đường
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="home-hero-display">
            <Image
              alt="Các mẫu pháo hoa Z121 được trưng bày trên bục xanh"
              className="home-hero-image"
              fill
              sizes="(max-width: 460px) calc(100vw - 28px), 432px"
              src={productDisplay}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
