"use client";

import { useRef, useState } from "react";
import {
  Check,
  Info,
  LoaderCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { company, products } from "@/data/salagardenData";

type ProductControlsProps = {
  slug: string;
  service?: boolean;
};

export function ProductControls({ slug, service = false }: ProductControlsProps) {
  const [quantity, setQuantity] = useState(1);
  const [orderStatus, setOrderStatus] = useState<
    "idle" | "sending" | "accepted" | "error"
  >("idle");
  const [orderError, setOrderError] = useState("");
  const orderDialog = useRef<HTMLDialogElement>(null);
  const orderButton = useRef<HTMLButtonElement>(null);
  const orderSubmitting = useRef(false);
  const purchaseLink = `/?san-pham=${encodeURIComponent(slug)}&so-luong=${quantity}#bao-gia`;
  const product = products.find((item) => item.slug === slug);

  const handleConsultClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("salagarden-select-product", { detail: slug }));
      document.getElementById("bao-gia")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  async function handlePurchase() {
    if (orderSubmitting.current) return;

    orderSubmitting.current = true;
    setOrderStatus("sending");
    setOrderError("");
    orderDialog.current?.showModal();

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: slug, quantity }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Chưa gửi được yêu cầu đặt hàng.");
      }
      setOrderStatus("accepted");
    } catch (error) {
      setOrderStatus("error");
      setOrderError(
        error instanceof Error ? error.message : "Chưa gửi được yêu cầu đặt hàng.",
      );
    } finally {
      orderSubmitting.current = false;
    }
  }

  return (
    <div className="purchase-controls">
      {!service && (
        <div aria-label="Chọn số lượng" className="quantity-control">
          <button
            aria-label="Giảm số lượng"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            type="button"
          >
            <Minus aria-hidden="true" size={16} />
          </button>
          <output aria-live="polite">{quantity}</output>
          <button
            aria-label="Tăng số lượng"
            onClick={() => setQuantity((current) => current + 1)}
            type="button"
          >
            <Plus aria-hidden="true" size={16} />
          </button>
        </div>
      )}
      <div className="purchase-buttons">
        {service ? (
          <a
            className="button button-red"
            href={purchaseLink}
            onClick={handleConsultClick}
          >
            <ShoppingBag aria-hidden="true" size={17} />
            Nhận Tư Vấn Phương Án
          </a>
        ) : (
          <button
            className="button button-red"
            disabled={orderStatus === "sending"}
            onClick={handlePurchase}
            ref={orderButton}
            type="button"
          >
            <ShoppingBag aria-hidden="true" size={17} />
            Đặt Mua Ngay
          </button>
        )}
        <a className="button button-accent" href={`tel:${company.phoneLink}`}>
          <Phone aria-hidden="true" size={17} />
          Gọi Tư Vấn: {company.phone}
        </a>
      </div>
      {!service && (
        <dialog
          aria-describedby="order-success-description"
          aria-labelledby="order-success-title"
          className="order-success-dialog"
          onClose={() => orderButton.current?.focus({ preventScroll: true })}
          ref={orderDialog}
        >
          <span
            className={[
              "order-success-icon",
              orderStatus === "sending" && "is-loading",
              orderStatus === "error" && "is-error",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {orderStatus === "error" ? (
              <Info aria-hidden="true" size={24} />
            ) : orderStatus === "sending" ? (
              <LoaderCircle aria-hidden="true" size={24} />
            ) : (
              <Check aria-hidden="true" size={24} />
            )}
          </span>
          <h3 id="order-success-title">Cảm ơn bạn đã đặt hàng!</h3>
          <p
            aria-live="polite"
            className={`order-success-copy${orderStatus === "error" ? " is-error" : ""}`}
            id="order-success-description"
            role="status"
          >
            {orderStatus === "idle" && "Đang chuẩn bị gửi thông tin đặt hàng..."}
            {orderStatus === "sending" && "Đang gửi thông tin đặt hàng..."}
            {orderStatus === "accepted" &&
              `Đã tiếp nhận ${quantity} × ${product?.name ?? "sản phẩm"}. Vui lòng gọi hotline để xác nhận thông tin giao hàng.`}
            {orderStatus === "error" &&
              `${orderError} Vui lòng gọi hotline để được hỗ trợ đặt hàng.`}
          </p>
          <div className="order-success-actions">
            {orderStatus === "error" && (
              <a className="button button-accent" href={`tel:${company.phoneLink}`}>
                <Phone aria-hidden="true" size={17} />
                Gọi {company.phone}
              </a>
            )}
            <form method="dialog">
              <button className="button button-red" type="submit">Đóng</button>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
}
