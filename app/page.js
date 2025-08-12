"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const [clickedButtons, setClickedButtons] = useState({});
  const { addToCart } = useCart();

  const handleClick = (index, product) => {
    addToCart(product);

    setClickedButtons((prev) => ({
      ...prev,
      [index]: true,
    }));

    setTimeout(() => {
      setClickedButtons((prev) => ({
        ...prev,
        [index]: false,
      }));
    }, 2000);
  };

  const products = [
    {
      id: 1,
      name: "กระบองทอง",
      price: 50,
      image: "/image/กระบองทอง.jpg",
      link: "product-detail.html?id=1",
    },
    {
      id: 2,
      name: "แมมมิลาเรีย คามิเน่ขาว",
      price: 35,
      image: "/image/แมมคามิเน่ขาว.jpg",
      link: "product-detail.html?id=2",
    },
    {
      id: 3,
      name: "แมมมิลาเรีย แลนต้า",
      price: 100,
      image: "/image/แลนต้า.jpg",
      link: "product-detail.html?id=3",
    },
  ];

  return (
    <div>
      <main className="bg-green-50 text-gray-800">
        {/* Hero Section */}
        <section className="bg-green-100 py-12">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold mb-4">ปลูกความสุขในกระถางเล็ก ๆ</h2>
              <p className="mb-6 text-lg">
                แคคตัสจิ๋ว ดูแลง่าย เหมาะสำหรับตกแต่งโต๊ะทำงาน
                หรือมอบเป็นของขวัญให้คนพิเศษ
              </p>
              <a
                href="/shop"
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-200"
              >
                เลือกซื้อเลย
              </a>
            </div>
            <div className="md:w-1/2 mt-8 md:mt-0">
              <img
                src="/image/Cactus.jpg"
                alt="รูปแคคตัสน่ารัก"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* สินค้าขายดี */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-center mb-8">สินค้าขายดี</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <div key={product.id} className="bg-white rounded-lg shadow p-4">
                  <a href={product.link} className="block">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full object-cover rounded-md mb-4"
                    />
                    <h4 className="font-semibold text-lg hover:text-green-700 transition duration-200">
                      {product.name}
                    </h4>
                  </a>
                  <p className="text-green-600 font-bold">฿{product.price}</p>
                  <button
                    onClick={() => handleClick(index, product)}
                    disabled={clickedButtons[index]}
                    className={`mt-4 w-full py-2 rounded font-semibold transition duration-200 ${
                      clickedButtons[index]
                        ? "bg-green-400 text-black"
                        : "bg-green-500 text-white hover:bg-green-400"
                    }`}
                  >
                    {clickedButtons[index] ? "เพิ่มเรียบร้อย!" : "หยิบใส่ตะกร้า"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}