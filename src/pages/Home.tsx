import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { data } from "../constants/data";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { formatVND } from "../utils/helper";
import { useForm } from "react-hook-form";

import "../App.css";
import type { TProduct } from "../types/TProduct";
import type { TCustomer } from "../types/TCustomer";

type CartItem = TProduct & {
  quantity: number;
};

const Home: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [qrValue, setQrValue] = useState("");

  const [showOverlay, setShowOverlay] = useState(false);
  const [orderInfo, setOrderInfo] = useState<TCustomer | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TCustomer>();

  const handleAddToCart = (item: TProduct) => {
    const exists = cart.find((i) => i.id === item.id);
    if (exists) {
      setCart((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const handleIncrease = (id: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const handleDecrease = (id: string) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onSubmit = async (formData: TCustomer) => {
    const order = {
      ...formData,
      items: cart,
      total,
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, "orders"), order);
      setQrValue(`${formData.name}-${formData.phone}-${formData.address}`);
      setOrderInfo(formData);
      setShowOverlay(true);
    } catch (e) {
      alert("Lỗi khi lưu đơn hàng");
      console.error(e);
    }
  };

  return (
    <div className="w-full h-full p-5 rounded">
      <div className="wrap-content relative lg:flex justify-start container mx-auto">
        <div className="mb-5">
          <h1 className="font-semibold text-xl mb-5 text-primary">
            Danh sách sản phẩm <span className="text-purple">({data.length})</span>
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 rounded-lg">
            {data.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow-md rounded item cursor-pointer hover:shadow-lg"
                onClick={() => handleAddToCart({ ...item, id: String(item.id) })}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover w-full h-40 rounded-md"
                />
                <div className="px-3 pb-3">
                  <h2 className="font-semibold mb-2">{item.name}</h2>
                  <div className="flex items-center justify-between">
                    <p className="text-sm line-through text-gray">{formatVND(item.oldPrice)}</p>
                    <p className="text-purple font-medium">{formatVND(item.price)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Thông tin đơn hàng */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-5 rounded w-full mb-5 order-info mx-auto sticky top-5 h-fit lg:max-w-sm"
        >
          <h2 className="text-xl text-center font-semibold mb-5 text-primary">
            Thông tin khách hàng
          </h2>

          <input
            {...register("name", { required: "Nhập tên khách hàng" })}
            placeholder="Tên khách hàng"
            className={`${errors.name && "input-required"}`}
          />
          {errors.name && <p className="text-xs mb-2 error">{errors.name.message}</p>}

          <input
            {...register("phone", { required: "Nhập số điện thoại" })}
            placeholder="Số điện thoại"
            className={`${errors.phone && "input-required"}`}
          />
          {errors.phone && <p className="text-xs mb-2 error">{errors.phone.message}</p>}

          <input
            {...register("address", { required: "Nhập địa chỉ" })}
            placeholder="Địa chỉ nhận hàng"
            className={`${errors.address && "input-required"}`}
          />
          {errors.address && <p className="text-xs mb-2 error">{errors.address.message}</p>}

          {cart.length > 0 && (
            <div>
              <ul className="order-list">
                {cart.map((item) => (
                  <li key={item.id} className="flex justify-between py-3 gap-3 mb-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-full block"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <span className="text-sm text-gray">
                        {formatVND(item.price * item.quantity)}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => handleDecrease(item.id)}
                        className="w-5 h-5 text-green border border-green rounded"
                      >
                        -
                      </button>

                      <span className="text-center">{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => handleIncrease(item.id)}
                        className="w-5 h-5 bg-green text-white rounded"
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 font-bold text-right">
                Tổng: <span className="text-purple">{formatVND(total)}</span>
              </div>
            </div>
          )}
          <button
            type="submit"
            className="mt-4 w-full font-semibold bg-green text-white py-2 rounded-xl submit"
            disabled={cart.length === 0}
          >
            Xác nhận đặt đơn
          </button>
        </form>
      </div>
      {showOverlay && orderInfo && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <h2 className="text-lg font-semibold text-center mb-4">Đơn hàng đã đặt</h2>

            <div className="text-sm mb-3">
              <p>
                <strong>Khách hàng:</strong> {orderInfo.name}
              </p>
              <p>
                <strong>SĐT:</strong> {orderInfo.phone}
              </p>
              <p>
                <strong>Địa chỉ:</strong> {orderInfo.address}
              </p>
            </div>

            <ul className="text-sm divide-y max-h-40 overflow-y-auto mb-4">
              {cart.map((item) => (
                <li key={item.id} className="py-2 flex justify-between items-center">
                  <span>
                    {item.name} ({item.quantity})
                  </span>
                  <span>{formatVND(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="text-right font-bold mb-4">Tổng: {formatVND(total)}</div>

            <div className="flex justify-center mb-5">
              <QRCodeCanvas value={qrValue} size={180} />
            </div>
            <button
              onClick={() => {
                setShowOverlay(false);
                setCart([]);
                setQrValue("");
                setOrderInfo(null);
                reset();
              }}
              className="w-full h-[52px] text-purple"
            >
              Về trang chủ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
