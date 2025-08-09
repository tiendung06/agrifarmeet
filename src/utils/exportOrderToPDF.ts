import jsPDF from "jspdf";
import type { TOrder } from "../types/TOrder";
import { robotoFont } from "../constants/font";
import { formatVND } from "./helper";

export const exportPDF = (order: TOrder) => {
  const doc = new jsPDF();

  doc.addFileToVFS("Roboto-Regular.ttf", robotoFont);
  doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
  doc.setFont("Roboto");
  let y = 10;

  doc.setFontSize(18);
  doc.text("HÓA ĐƠN MUA HÀNG", 70, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`Mã đơn: ${order.id}`, 10, y);
  y += 6;
  doc.text(`Khách hàng: ${order.name}`, 10, y);
  y += 6;
  doc.text(`SĐT: ${order.phone}`, 10, y);
  y += 6;
  doc.text(`Địa chỉ: ${order.address}`, 10, y);
  y += 6;
  doc.text(`Thời gian: ${order.createdAt}`, 10, y);
  y += 10;

  doc.setFontSize(14);
  doc.text("Danh sách sản phẩm:", 10, y);
  y += 8;

  doc.setFontSize(12);
  order.items.forEach((item, idx) => {
    doc.text(`${idx + 1}. ${item.name} - SL: ${item.quantity}`, 12, y);
    y += 6;
    if (y > 280) {
      doc.addPage();
      y = 10;
    }
  });

  y += 5;
  doc.setFontSize(14);
  doc.text(`Tổng tiền: ${formatVND(order.total)}`, 10, y);

  doc.save(`order_${order.id}.pdf`);
};
