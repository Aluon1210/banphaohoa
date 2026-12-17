import { after, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { company, products } from "@/data/salagardenData";
import { emailRecipients, sendZaloNotification } from "@/lib/notifications";

type OrderRequest = {
  product?: unknown;
  quantity?: unknown;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Thông tin đặt hàng không hợp lệ." },
      { status: 400 },
    );
  }

  if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
    return NextResponse.json(
      { success: false, message: "Thông tin đặt hàng không hợp lệ." },
      { status: 400 },
    );
  }
  const body = parsedBody as OrderRequest;
  const product =
    typeof body.product === "string"
      ? products.find((item) => item.slug === body.product && item.category !== "service")
      : undefined;
  const quantity = body.quantity;

  if (
    !product ||
    typeof quantity !== "number" ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  ) {
    return NextResponse.json(
      { success: false, message: "Vui lòng chọn sản phẩm và số lượng hợp lệ." },
      { status: 400 },
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } =
    process.env;
  const recipients = emailRecipients();
  const smtpPort = Number(SMTP_PORT);
  if (
    !SMTP_HOST ||
    !SMTP_PORT ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65_535 ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !recipients.length
  ) {
    console.error("Order email SMTP configuration is incomplete.");
    return NextResponse.json(
      { success: false, message: "Hệ thống email chưa được cấu hình đầy đủ." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: smtpPort,
    secure: SMTP_SECURE !== "false",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const orderDetails = [
    "YÊU CẦU ĐẶT HÀNG BQP SALAGARDEN",
    "",
    `Sản phẩm: ${product.name}`,
    `Số lượng: ${quantity}`,
    "Thông tin liên hệ: Khách hàng cần gọi để xác nhận.",
  ].join("\n");

  after(async () => {
    const [emailResult, zaloResult] = await Promise.allSettled([
      transporter.sendMail({
        from: `"Đặt hàng BQP SALAGARDEN" <${SMTP_USER}>`,
        to: recipients,
        subject: `Yêu cầu đặt hàng - ${product.name} x ${quantity}`,
        text: orderDetails,
        html: `
          <h2>Yêu cầu đặt hàng BQP SALAGARDEN</h2>
          <p><strong>Sản phẩm:</strong> ${escapeHtml(product.name)}</p>
          <p><strong>Số lượng:</strong> ${quantity}</p>
          <p><strong>Thông tin liên hệ:</strong> Khách hàng cần gọi để xác nhận.</p>
        `,
      }),
      sendZaloNotification(
        [
          "YÊU CẦU ĐẶT HÀNG BQP SALAGARDEN",
          "",
          `Sản phẩm: ${product.name}`,
          `Số lượng: ${quantity}`,
          `Khách hàng cần được liên hệ xác nhận qua hotline ${company.phone}.`,
        ].join("\n"),
      ),
    ]);

    if (emailResult.status === "rejected") {
      console.error("Failed to send order email:", emailResult.reason);
    } else if (emailResult.value.rejected.length) {
      console.error(`Order email rejected for ${emailResult.value.rejected.length} recipient(s).`);
    }
    if (zaloResult.status === "rejected") {
      console.error("Failed to send Zalo Bot order notification:", zaloResult.reason);
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Yêu cầu đặt hàng đã được tiếp nhận.",
    },
    { status: 202 },
  );
}
