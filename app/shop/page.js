"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Shop() {
  const products = [
    { id: 1, name: "กระบองทอง", price: 50, image: "/image/กระบองทอง.jpg" },
    { id: 2, name: "แมมมิลาเรีย คามิเน่ขาว", price: 35, image: "/image/แมมคามิเน่ขาว.jpg" },
    { id: 3, name: "แมมมิลาเรีย แลนต้า", price: 100, image: "/image/แลนต้า.jpg" },
    { id: 4, name: "แมมมิลาเรีย ขนนกขาว", price: 50, image: "/image/แมมขนนกขาว.jpg" },
    { id: 5, name: "แมมมิลาเรีย ขนนกเหลือง", price: 50, image: "/image/แมมขนนกเหลือง.jpg" },
    { id: 6, name: "แมมมิลาเรีย ลูกกอล์ฟ", price: 150, image: "/image/แมมลูกกอล์ฟ.jpg" },
    { id: 7, name: "แมมมิลาเรีย มาโคซิไอ", price: 35, image: "/image/แมมมาโคซิไอ.jpg" },
    { id: 8, name: "แมมมิลาเรีย คามิเน่แดง", price: 25, image: "/image/แมมคามิเน่แดง.jpg" },
    { id: 9, name: "แอสโตรไฟตัม", price: 150, image: "/image/แอสโตรไฟตัม.jpg" },
  ];

  const [added, setAdded] = useState({});
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    setAdded((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAdded((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="bg-green-50 text-gray-800">
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-green-700">สินค้าทั้งหมด</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow p-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full object-cover rounded-md mb-4 hover:scale-105 transition-transform duration-300"
                />
                <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-green-600 font-bold mb-4">฿{product.price}</p>
                <div className="flex space-x-2">
                  <Link
                    href={`/product-detail/${product.id}`}
                    className="flex-1 text-center bg-green-600 text-white py-2 rounded hover:bg-green-700 transition duration-200"
                  >
                    ดูรายละเอียด
                  </Link>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`flex-1 py-2 rounded font-semibold transition duration-200 ${
                      added[product.id]
                        ? "bg-green-400 text-black"
                        : "bg-green-100 text-green-700 hover:bg-green-300"
                    }`}
                    disabled={added[product.id]}
                  >
                    {added[product.id] ? "เพิ่มเรียบร้อย!" : "หยิบใส่ตะกร้า"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}