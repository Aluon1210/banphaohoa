import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, BadgeCheck, MapPin, Phone } from "lucide-react";
import { company, stores, vipProductImages } from "@/data/salagardenData";
import daNangStorefront from "@/public/media/danang/danang-3.jpg";
import hueStorefront from "@/public/media/hue/hue-2.jpg";
import "./HomeHero.css";
import { FireworksLayer } from "./FireworksLayer";

const storefronts: Record<string, { image: StaticImageData; position: string }> = {
  "Thành phố Huế": { image: hueStorefront, position: "50% 57%" },
  "Thành phố Đà Nẵng": { image: daNangStorefront, position: "68% 50%" },
};

const featuredVipProducts = [100, 75, 50] as const;

export function HomeHero() {
  return (
    <section id="trang-chu" aria-labelledby="home-hero-title">
      <div className="home-hero-stage">
        <FireworksLayer />
        <div className="page-wrap home-hero-layout">
          <div className="home-hero-copy">
            <div className="home-hero-badge">★ &nbsp; Pháo hoa Bộ Quốc Phòng <span>│ Z121</span></div>
            <h1 id="home-hero-title" className="home-hero-title">
              PHÁO HOA BQP Z121 CHÍNH HÃNG
              <span>RỰC RỠ SẮC XUÂN</span>
            </h1>
            <p className="home-hero-intro">
              Đầy đủ hóa đơn, chứng từ. Đồng hành cùng bạn thắp sáng những khoảnh khắc sum vầy và đón Tết trọn niềm vui.
            </p>
            <div className="home-hero-benefits"><span>✦ Chính hãng Z121</span><span>✦ An toàn sử dụng</span><span>✦ Tư vấn tận nơi</span></div>
            <div className="home-hero-actions">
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
                <a className="home-hero-store-link" data-store={store.slug} href={store.mapLink} key={store.number}>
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
            {featuredVipProducts.map((size) => (
              <figure className="home-hero-product" key={size}>
                <div className="home-hero-product-image">
                  <Image
                    alt={`Bao bì đỏ của Giàn Phun Viên VIP ${size}`}
                    fill
                    sizes="(max-width: 460px) calc((100vw - 62px) / 3), 134px"
                    src={vipProductImages[size]}
                  />
                </div>
                <figcaption>VIP {size}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

