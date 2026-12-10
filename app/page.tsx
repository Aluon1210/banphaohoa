import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Flame,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Warehouse,
} from "lucide-react";
import { EventsSection } from "@/components/EventsSection";
import { FloatingContact } from "@/components/FloatingContact";
import { HomeHero } from "@/components/HomeHero";
import { ProductSection } from "@/components/ProductSection";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter, SiteHeader } from "@/components/SiteShell";
import { company, coreValues, events, stores } from "@/data/salagardenData";
import danangPhoto1 from "@/public/media/danang/danang-1.jpg";
import danangPhoto2 from "@/public/media/danang/danang-2.jpg";
import danangPhoto3 from "@/public/media/danang/danang-3.jpg";
import danangPhoto4 from "@/public/media/danang/danang-4.jpg";
import danangPhoto5 from "@/public/media/danang/danang-5.jpg";
import danangPhoto6 from "@/public/media/danang/danang-6.jpg";

const danangWarehousePhotos = [
  danangPhoto1,
  danangPhoto2,
  danangPhoto3,
  danangPhoto4,
  danangPhoto5,
  danangPhoto6,
];

const eventYears = events.flatMap((event) => event.years);

export default function Home() {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck size={26} />,
    Award: <Award size={26} />,
    HeartHandshake: <HeartHandshake size={26} />,
    Flame: <Flame size={26} />,
  };

  return (
    <>
      <SiteHeader />
      <main>
        <HomeHero />

        <ProductSection />

        <section className="intro-section section-pad" id="gioi-thieu">
          <div className="page-wrap intro-layout px-3 px-md-0">
            {/* Cột trái (7 cột): Triết lý kinh doanh, năng lực kho bãi 500m2, 4 Giá trị cốt lõi */}
            <div className="intro-copy" data-scroll-reveal="left">
              <h2 className="section-title">Chất lượng tạo nên thương hiệu.<br />Uy tín tạo nên thành công.</h2>

              <p className="lead-copy">
                Hệ thống Cửa hàng Pháo hoa Số 50 tại TP. Đà Nẵng và Cửa hàng Pháo hoa Số 3 tại TP. Huế chuyên phân phối pháo hoa chính hãng Bộ Quốc phòng từ Nhà máy Z121 – GAET.
              </p>

              <p>
                Với kho lưu trữ diện tích <strong>{company.warehouseArea}</strong> và phương tiện vận chuyển chuyên dụng, hai cửa hàng tuân thủ các quy định an toàn phòng cháy chữa cháy và hỗ trợ giao hàng tại TP. Huế, TP. Đà Nẵng cũng như các địa phương khác theo thỏa thuận.
              </p>

              {/* 4 Thẻ Giá Trị Cốt Lõi: UY TÍN, CHẤT LƯỢNG, TẬN TÂM, AN TOÀN */}
              <div className="values-grid">
                {coreValues.map((value, idx) => (
                  <div
                    className="value-card"
                    data-scroll-reveal={idx % 2 === 0 ? "diagonal-left" : "diagonal-right"}
                    key={value.title}
                  >
                    <div className="value-icon-header">
                      <div className="value-icon">
                        {iconMap[value.icon] || <ShieldCheck size={26} />}
                      </div>
                      <span className="value-subtitle">{value.subtitle}</span>
                    </div>
                    <strong>{value.title}</strong>
                    <p>{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cột phải (5 cột): Card Hồ Sơ Pháp Lý nền Đỏ đô #970019 viền Gold #D9B45B */}
            <aside aria-label="Hồ sơ pháp lý doanh nghiệp" className="legal-card" data-scroll-reveal="right">
              <div className="legal-card-header">
                <div className="legal-seal-badge">
                  <ShieldCheck aria-hidden="true" size={20} />
                  <span>HỒ SƠ PHÁP LÝ DOANH NGHIỆP</span>
                </div>
                <span className="legal-number">01 — 06</span>
              </div>

              <div className="legal-representative">
                <Image
                  alt={`Chân dung ${company.representative}, đại diện pháp luật`}
                  fill
                  sizes="124px"
                  src="/media/info/representative.jpg"
                />
              </div>

              <h3>{company.name}</h3>

              <dl className="legal-list">
                <div className="legal-row highlight">
                  <dt>Mã số doanh nghiệp / MST</dt>
                  <dd className="legal-mst-pill">
                    <span>{company.taxCode}</span>
                    <BadgeCheck size={16} />
                  </dd>
                </div>
                <div className="legal-row">
                  <dt>Cơ quan cấp phép</dt>
                  <dd>{company.registration}</dd>
                </div>
                <div className="legal-row">
                  <dt>Vốn điều lệ</dt>
                  <dd className="legal-capital">{company.capital}</dd>
                </div>
                <div className="legal-row">
                  <dt>Trụ sở chính</dt>
                  <dd>{company.headOffice}</dd>
                </div>
                <div className="legal-row">
                  <dt>Người đại diện pháp luật</dt>
                  <dd>
                    <strong>{company.representative}</strong> — {company.role}
                  </dd>
                </div>
                <div className="legal-row">
                  <dt>Tổ chức thành viên</dt>
                  <dd className="legal-affiliation">{company.roleAffiliation}</dd>
                </div>
              </dl>

              <div className="legal-card-footer">
                <div className="legal-seal">
                  <Award aria-hidden="true" size={18} />
                  <span>Kinh doanh pháo hoa hợp pháp theo Nghị định 137/2020/NĐ-CP của Chính phủ</span>
                </div>
                <a className="button button-gold legal-cta" href="#bao-gia">
                  <span>Liên Hệ Nhận Báo Giá Ngay</span>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* TRUST STRIP — after hero */}
        <div className="trust-strip">
          <div className="trust-strip-inner page-wrap">
            <div className="trust-item" data-scroll-reveal="up">
              <span className="trust-item-icon"><ShieldCheck size={20} /></span>
              <span className="trust-item-copy">
                <strong>Nhà máy Z121 – BQP</strong>
                <small>Phân phối chính hãng</small>
              </span>
            </div>
            <div className="trust-item" data-scroll-reveal="up">
              <span className="trust-item-icon"><BadgeCheck size={20} /></span>
              <span className="trust-item-copy">
                <strong>MST 0402356447</strong>
                <small>Hợp pháp theo NĐ 137/2020/NĐ-CP</small>
              </span>
            </div>
            <div className="trust-item" data-scroll-reveal="up">
              <span className="trust-item-icon"><PackageCheck size={20} /></span>
              <span className="trust-item-copy">
                <strong>Kho 500 m²</strong>
                <small>Chuẩn PCCC · Giao toàn quốc</small>
              </span>
            </div>
            <div className="trust-item" data-scroll-reveal="up">
              <span className="trust-item-icon"><Star size={20} /></span>
              <span className="trust-item-copy">
                <strong>Dự án tại {events.length} trường</strong>
                <small>Đại học Huế · {Math.min(...eventYears)}–{Math.max(...eventYears)}</small>
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 3: DANH MỤC SẢN PHẨM PHÁO HOA Z121 & DỊCH VỤ (Nền Trắng kem #FFFAF1) */}
        {/* SECTION 4: CÁC DỰ ÁN & SỰ KIỆN ĐÃ THỰC HIỆN (Nền Đỏ đô #970019 chữ Trắng kem #FFFAF1) */}
        <EventsSection />

        {/* GALLERY STRIP — real-event photo mosaic */}
        <section className="gallery-strip-section" aria-label="Thư viện ảnh sự kiện">
          <div className="gallery-strip-header page-wrap" data-scroll-reveal="up">
            <div className="section-label" style={{ justifyContent: "center" }}>
              <Sparkles size={15} aria-hidden="true" />
              <span>THƯ VIỆN HÌNH ẢNH THỰC TẾ</span>
            </div>
            <h2 className="section-title section-title-centered">Khoảnh Khắc Rực Rỡ Từ Các Sự Kiện</h2>
            <p>Hình ảnh chụp thực tế tại các chương trình đã triển khai — cam kết chất lượng bằng bằng chứng thực tế.</p>
          </div>
          <div className="gallery-scroll-track">
            {events.map((item, i) => (
              <div
                className="gallery-scroll-item"
                data-scroll-reveal={i % 2 === 0 ? "scale" : "diagonal-right"}
                data-reveal-sequence="image"
                key={item.venue}
              >
                <div className="gallery-scroll-image">
                  <Image
                    src={item.gallery[0]}
                    alt={item.galleryLabel ?? item.title}
                    fill
                    className="gallery-scroll-img"
                    sizes="280px"
                  />
                </div>
                <div className="gallery-scroll-caption">
                  <strong>{item.galleryLabel ?? item.title}</strong>
                  <span>{item.venue}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4B: MEDIA HỒ SƠ — chứng nhận, kho hàng và video thực tế */}
        <section className="media-proof-section section-pad" aria-label="Hồ sơ minh bạch và kho hàng">
          <div className="page-wrap">
            <div className="media-proof-heading">
              <div>
                <h2 className="section-title">Hồ Sơ Minh Bạch.<br />Kho Hàng Tại Thực Địa.</h2>
              </div>
              <p>Thông tin pháp lý, chứng nhận đồng hành và hình ảnh kho hàng được sử dụng trực tiếp trên website.</p>
            </div>

            <div className="credibility-proof">
              <figure className="credibility-event">
                <a href="/media/info/yba-danang.jpg" target="_blank" rel="noreferrer" aria-label="Xem ảnh buổi gặp mặt hội viên doanh nhân trẻ Đà Nẵng">
                  <Image
                    alt="Buổi gặp mặt hội viên doanh nhân trẻ tại Đà Nẵng"
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 60vw"
                    src="/media/info/yba-danang.jpg"
                  />
                </a>
                <figcaption>
                  <strong>Gắn kết cùng cộng đồng doanh nhân</strong>
                  <span>Hình ảnh buổi gặp mặt hội viên doanh nhân trẻ Đà Nẵng</span>
                </figcaption>
              </figure>
              <div className="credibility-documents">
                <h3>Hồ sơ &amp; dấu ấn thực tế</h3>
                <p>Hình ảnh và giấy tờ pháp lý của CÔNG TY TNHH TỔ CHỨC SỰ KIỆN PHÁO HOA BQP SALAGARDEN.</p>
                <a href="/media/info/business-registration.pdf" target="_blank" rel="noreferrer">
                  <span><strong>Đăng ký doanh nghiệp</strong><small>Xem hồ sơ pháp lý của công ty</small></span>
                  <ArrowUpRight aria-hidden="true" size={20} />
                </a>
                <a href="/media/info/foreign-language-certificate.jpg" target="_blank" rel="noreferrer">
                  <span><strong>Chứng nhận sự kiện</strong><small>Hình ảnh tại Đại học Ngoại ngữ, Đại học Huế</small></span>
                  <ArrowUpRight aria-hidden="true" size={20} />
                </a>
              </div>
            </div>

            <div className="media-proof-grid">
              <figure className="media-video">
                <video
                  aria-label="Video quay cảnh bốc hàng tại kho"
                  controls
                  width={1280}
                  height={720}
                  playsInline
                  preload="metadata"
                >
                  <source src="/media/video/warehouse-loading.mp4" type="video/mp4" />
                  Trình duyệt của quý khách không hỗ trợ phát video.
                </video>
                <figcaption className="media-video-caption">
                  <strong>Cảnh bốc xếp hàng tại kho</strong>
                  <span>Hình ảnh thực tế tại kho hàng</span>
                </figcaption>
              </figure>

              <figure className="media-video">
                <video
                  controls
                  width={1280}
                  height={720}
                  playsInline
                  poster="/media/video/show-cover.jpg"
                  preload="metadata"
                >
                  <source src="/media/video/showreel.mp4" type="video/mp4" />
                  Trình duyệt của quý khách không hỗ trợ phát video.
                </video>
                <figcaption className="media-video-caption">
                  <strong>Màn trình diễn pháo hoa thực tế</strong>
                  <span>Khoảnh khắc nghệ thuật tại sự kiện</span>
                </figcaption>
              </figure>
            </div>

            <div className="warehouse-grid" aria-label="Hình ảnh kho hàng tại Huế và Đà Nẵng">
              <div className="warehouse-location-column">
                {[1, 2, 3, 4, 5, 6].map((index) => (
                  <figure className="warehouse-shot" key={`hue-${index}`}>
                    <Image
                      alt={`Kho hàng cơ sở Huế - hình ${index}`}
                      fill
                      sizes="(max-width: 760px) 50vw, 180px"
                      src={`/media/hue/hue-${index}.jpg`}
                    />
                    {index === 1 && <figcaption>Kho Huế</figcaption>}
                  </figure>
                ))}
              </div>
              <div className="warehouse-location-column">
                {danangWarehousePhotos.map((photo, index) => (
                  <figure className="warehouse-shot" key={photo.src}>
                    <Image
                      alt={`Kho hàng cơ sở Đà Nẵng - hình ${index + 1}`}
                      fill
                      sizes="(max-width: 760px) 50vw, 180px"
                      src={photo}
                    />
                    {index === 0 && <figcaption>Kho Đà Nẵng</figcaption>}
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: HỆ THỐNG CỬA HÀNG & FORM ĐẶT HÀNG NHANH */}
        <section className="contact-section section-pad" id="bao-gia">
          <div className="page-wrap contact-layout px-3 px-md-0">
            <header className="contact-heading" data-scroll-reveal="up">
              <h2 className="section-title section-title-centered">Cửa hàng tại Huế &amp; Đà Nẵng</h2>
            </header>

            <div className="contact-copy">
              <ul aria-label="Địa chỉ cửa hàng" className="store-cards-grid">
                {stores.map((store) => (
                  <li className="store-card" key={store.number}>
                    <div className="store-card-info">
                      <h3>{store.city}</h3>
                      <p className="store-name">{store.name}</p>
                      <p className="store-address">
                        <MapPin aria-hidden="true" size={17} />
                        <span>{store.address}</span>
                      </p>
                      <a
                        aria-label={`Chỉ đường đến ${store.name} tại ${store.city} trên Google Maps`}
                        className="store-map-link"
                        href={store.mapLink}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        Chỉ đường <ArrowUpRight aria-hidden="true" size={16} />
                      </a>
                    </div>
                    <div className="store-card-image">
                      <Image
                        alt=""
                        fill
                        sizes="(max-width: 600px) 30vw, 220px"
                        src={store.image}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <section aria-labelledby="contact-support-title" className="contact-support">
                <div className="contact-support-main">
                  <div>
                    <h3 id="contact-support-title">Hotline tư vấn</h3>
                    <a className="contact-support-phone" href={`tel:${company.phoneLink}`}>
                      <Phone aria-hidden="true" size={18} /> {company.phone}
                    </a>
                  </div>
                  <a className="contact-support-zalo" href={company.zaloLink} rel="noopener noreferrer" target="_blank">
                    <MessageCircle aria-hidden="true" size={17} /> Nhắn Zalo
                  </a>
                </div>
                <div className="contact-support-email">
                  <span><Mail aria-hidden="true" size={16} /> Email báo giá dự án và đơn số lượng lớn</span>
                  <a href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </div>
              </section>

              <ul aria-label="Thông tin mua hàng" className="contact-store-facts">
                <li><BadgeCheck aria-hidden="true" size={16} /> Chính hãng Z121, có hóa đơn VAT</li>
                <li><Warehouse aria-hidden="true" size={16} /> Kho 500 m² đạt chuẩn PCCC tại Huế và Đà Nẵng</li>
              </ul>
            </div>

            {/* Cột phải: Form Đặt Hàng & Báo Giá Trực Tuyến */}
            <QuoteForm />
          </div>
        </section>

      </main>

      <SiteFooter />
      <FloatingContact />
    </>
  );
}
