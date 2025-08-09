import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { formatVND } from "../utils/helper";
import type { TOrder } from "../types/TOrder";
import { exportPDF } from "../utils/exportOrderToPDF";

export default function OrderList() {
  const [orders, setOrders] = useState<TOrder[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const querySnapshot = await getDocs(collection(db, "orders"));
      const data: TOrder[] = querySnapshot.docs.map((doc) => {
        const docData = doc.data();
        return {
          id: doc.id,
          name: docData.name || "",
          phone: docData.phone || "",
          address: docData.address || "",
          total: docData.total || 0,
          createdAt: docData.createdAt ? docData.createdAt.toDate().toLocaleString() : "",
          items: Array.isArray(docData.items) ? docData.items : [],
        };
      });
      setOrders(data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="w-full h-full p-5 rounded">
      <div className="container relative mx-auto">
        <h1 className="font-semibold text-xl mb-5 text-primary">
          Danh sách đơn hàng <span className="text-purple">({orders.length})</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {orders.map((order) => (
            <div key={order.id} className="rounded-lg p-4 shadow-sm hover:shadow-md transition">
              <div className="mb-2">
                <strong>Khách hàng:</strong> {order.name}
              </div>
              <div className="mb-2">
                <strong>SĐT:</strong> {order.phone}
              </div>
              <div className="mb-2">
                <strong>Địa chỉ:</strong> {order.address}
              </div>
              <div className="mb-2">
                <strong>Thời gian:</strong> {order.createdAt}
              </div>

              <div className="mt-4">
                {order.items?.map((item, index) => (
                  <div key={index} className="mb-2 flex gap-2 items-center">
                    <div>
                      <span className="font-medium">{item.name}</span> (x
                      {item.quantity})
                    </div>
                  </div>
                ))}
              </div>
              <div className="mb-2 flex justify-between items-center">
                <p className="mt-4">
                  Tổng số món:{" "}
                  <span className="text-purple font-medium">{order.items.length} món</span>
                </p>
                <span className="text-purple font-medium">{formatVND(order.total)}</span>
              </div>
              <div className="flex justify-end items-center">
                <button
                  className="px-5 py-3 bg-green text-white font-medium rounded-xl"
                  onClick={() => exportPDF(order)}
                >
                  Xuất PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
