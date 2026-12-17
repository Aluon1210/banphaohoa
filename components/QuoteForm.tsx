"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, Check, Info, MessageSquare, Phone } from "lucide-react";
import { company, products } from "@/data/salagardenData";
import "./QuoteForm.css";

export function QuoteForm({ catalog = false }: { catalog?: boolean }) {
  const instanceId = useId();
  const search = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => (typeof window !== "undefined" ? window.location.search : ""),
    () => "",
  );

  const query = new URLSearchParams(search);
  const querySlug = query.get("san-pham");
  const queryProduct =
    querySlug && products.some((product) => product.slug === querySlug)
      ? querySlug
      : "";

  const [selectedProductOverride, setSelectedProductOverride] = useState<string | null>(null);
  const selectedProduct = selectedProductOverride ?? queryProduct;
  const successDialog = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  // Listen to in-page product selection events
  useEffect(() => {
    const handleSelectProduct = (event: Event) => {
      if (!(event instanceof CustomEvent)) return;
      const slug = typeof event.detail === "string" ? event.detail : event.detail?.slug;
      const target = typeof event.detail === "string" ? "khung-bao-gia" : event.detail?.target;
      if (
        typeof slug === "string" &&
        products.some((product) => product.slug === slug)
      ) {
        setSelectedProductOverride(slug);
        const panelId = catalog ? "bao-gia-danh-muc" : "khung-bao-gia";
        const quotePanel = document.getElementById(panelId);
        if (target === panelId && quotePanel) {
          quotePanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    const handlePopState = () => setSelectedProductOverride(null);

    window.addEventListener("salagarden-select-product", handleSelectProduct);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("salagarden-select-product", handleSelectProduct);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [catalog]);

  const quantity = query.get("so-luong");
  const initialNote =
    quantity && /^\d+$/.test(quantity) ? `Số lượng dự kiến: ${quantity}` : "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    const name = (target.elements.namedItem("name") as HTMLInputElement)?.value || "";
    const phone = (target.elements.namedItem("phone") as HTMLInputElement)?.value || "";
    const product = (target.elements.namedItem("product") as HTMLSelectElement)?.value || "";
    const address = (target.elements.namedItem("address") as HTMLInputElement)?.value || "";
    const note = (target.elements.namedItem("note") as HTMLTextAreaElement)?.value || "";

    if (!product) {
      setSubmitState("idle");
      setSubmitMessage("");
      const productSelect = target.elements.namedItem("product") as HTMLSelectElement | null;
      productSelect?.setCustomValidity("Vui lòng chọn sản phẩm hoặc dịch vụ quan tâm.");
      productSelect?.reportValidity();
      productSelect?.focus();
      return;
    }

    const productSelect = target.elements.namedItem("product") as HTMLSelectElement | null;
    productSelect?.setCustomValidity("");
    setFormData({ name, phone, address, note });
    setSubmitState("sending");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, product, address, note }),
      });
      const result = await response.json() as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Không thể gửi yêu cầu báo giá.");
      }

      setSubmitState("idle");
      successDialog.current?.showModal();
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(
        error instanceof Error ? error.message : "Không thể gửi yêu cầu báo giá."
      );
    }
  }

  const currentProductObj = products.find((p) => p.slug === selectedProduct);

  return (
    <div className={`quote-panel${catalog ? " quote-panel-catalog" : ""}`} id={catalog ? "bao-gia-danh-muc" : "khung-bao-gia"}>
      {submitState === "error" ? (
        <div aria-live="polite" className="quote-response" role="status">
          <span className="response-icon">
            <Info aria-hidden="true" size={24} />
          </span>
          <h3>Gửi Email Chưa Thành Công</h3>
          <p className="response-copy">{submitMessage}</p>
          {currentProductObj && (
            <div className="quote-response-product">
              <span>Sản phẩm quan tâm:</span>
              <strong>{currentProductObj.name}</strong>
            </div>
          )}
          <p className="response-prompt">
            Để gửi yêu cầu và xác nhận thông tin sản phẩm, vui lòng gọi hoặc nhắn Zalo:
          </p>
          <div className="quote-response-actions">
            <a className="button button-accent" href={`tel:${company.phoneLink}`}>
              <Phone aria-hidden="true" size={17} /> Gọi tư vấn: {company.phone}
            </a>
            <a
              className="button button-outline-red"
              href={company.zaloLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageSquare aria-hidden="true" size={17} /> Nhắn Zalo
            </a>
          </div>
          <button
            className="text-button"
            onClick={() => {
              setSubmitState("idle");
              setSubmitMessage("");
            }}
            type="button"
          >
            ← Quay lại biểu mẫu
          </button>
        </div>
      ) : (
        <>
          <div className="quote-heading">
            <h3>Liên hệ báo giá</h3>
          </div>
          <form className="quote-form" onSubmit={handleSubmit}>
            <label>
              <span className="quote-label-text">
                Họ và tên <span aria-hidden="true">*</span>
              </span>
              <input
                autoComplete="name"
                defaultValue={formData.name}
                name="name"
                placeholder="Ví dụ: Anh Hoàng / Chị Thảo"
                required
              />
            </label>

            <label>
              <span className="quote-label-text">
                Số điện thoại / Zalo <span aria-hidden="true">*</span>
              </span>
              <input
                autoComplete="tel"
                defaultValue={formData.phone}
                inputMode="tel"
                name="phone"
                placeholder="Ví dụ: 0395 952 325"
                required
                type="tel"
              />
            </label>

            <label>
              <span className="quote-label-text">
                Sản phẩm hoặc dịch vụ quan tâm <span aria-hidden="true">*</span>
              </span>
              <select
                name="product"
                onChange={(event) => {
                  event.currentTarget.setCustomValidity("");
                  setSelectedProductOverride(event.target.value);
                }}
                required
                value={selectedProduct}
              >
                <option value="">-- Chọn sản phẩm hoặc gói sự kiện --</option>
                {products.map((product) => (
                  <option key={product.slug} value={product.slug}>
                    {product.name} ({product.cardNote})
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="quote-label-text">Địa chỉ giao hàng (tùy chọn)</span>
              <input
                autoComplete="shipping street-address"
                defaultValue={formData.address}
                maxLength={300}
                name="address"
                placeholder="Số nhà, tên đường, phường/xã, tỉnh/thành phố"
              />
            </label>

            <label>
              <span className="quote-label-text">Ghi chú số lượng</span>
              <textarea
                defaultValue={formData.note || initialNote}
                key={search}
                name="note"
                placeholder="Ví dụ: Số lượng 2 giàn"
                rows={3}
              />
            </label>

            <button className="button button-accent quote-submit" disabled={submitState === "sending"} ref={submitButton} type="submit">
              {submitState === "sending" ? "Đang gửi..." : "Gửi Yêu Cầu Báo Giá"}
              {submitState !== "sending" && <ArrowRight aria-hidden="true" size={18} />}
            </button>
          </form>
        </>
      )}
      <dialog
        aria-describedby={`${instanceId}-description`}
        aria-labelledby={`${instanceId}-title`}
        className="quote-success-dialog"
        onClose={() => submitButton.current?.focus({ preventScroll: true })}
        ref={successDialog}
      >
        <span className="response-icon">
          <Check aria-hidden="true" size={24} />
        </span>
        <h3 id={`${instanceId}-title`}>Cảm ơn bạn đã gửi yêu cầu tư vấn!</h3>
        <p className="response-copy" id={`${instanceId}-description`}>
          Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.
        </p>
        <form method="dialog">
          <button className="button button-red" type="submit">Đóng</button>
        </form>
      </dialog>
    </div>
  );
}
