"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, changeQuantity, removeFromCart } = useCart();

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="bg-green-50 text-gray-800 min-h-screen flex flex-col">
      <section className="py-12 flex-1">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6 text-green-700">ตะกร้าสินค้าของคุณ</h2>

          <Link
            href="/shop"
            className="inline-block mb-6 px-5 py-3 text-green-600 font-semibold rounded-lg border-2 border-green-600 hover:bg-green-600 hover:text-white transition duration-300"
          >
            &larr; กลับไปเลือกซื้อสินค้า
          </Link>

          <div className="bg-white rounded-lg shadow p-6">
            {cart.length === 0 ? (
              <p className="text-center text-gray-500 py-6">ตะกร้าสินค้าว่างเปล่า</p>
            ) : (
              <>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="py-3">สินค้า</th>
                      <th className="py-3">ราคา/หน่วย</th>
                      <th className="py-3">จำนวน</th>
                      <th className="py-3">รวมย่อย</th>
                      <th className="py-3">ลบ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <tr key={item.id} className="border-b border-gray-300">
                        <td className="py-4 flex items-center space-x-4">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={64}
                              height={64}
                              className="w-16 h-16 rounded-md object-cover"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center text-gray-400 text-xs">
                              No Image
                            </div>
                          )}
                          <div>
                            <div className="font-semibold">{item.name}</div>
                          </div>
                        </td>
                        <td className="py-4">฿{item.price}</td>
                        <td className="py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              className="px-2 py-1 bg-green-200 text-green-700 rounded"
                              onClick={() => changeQuantity(item.id, -1)}
                            >
                              -
                            </button>
                            <span className="px-3">{item.quantity}</span>
                            <button
                              className="px-2 py-1 bg-green-200 text-green-700 rounded"
                              onClick={() => changeQuantity(item.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4">฿{item.price * item.quantity}</td>
                        <td className="py-4">
                          <button
                            className="text-red-600 font-semibold hover:underline"
                            onClick={() => removeFromCart(item.id)}
                          >
                            ลบ
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="flex justify-end mt-6 items-center space-x-6">
                  <div className="text-xl font-semibold">
                    ราคารวม: <span>฿{totalPrice}</span>
                  </div>
                  <button
                    onClick={() => alert("ไปยังหน้าชำระเงิน (ยังไม่พัฒนาระบบจริง)")}
                    className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-200 font-semibold"
                  >
                    ไปชำระเงิน
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}