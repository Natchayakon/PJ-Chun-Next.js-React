"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductDetail({ product }) {
  const [clicked, setClicked] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const handleClick = () => {
    addToCart(product);
    setClicked(true);
    setTimeout(() => {
      setClicked(false);
      router.push("/cart");
    }, 1000);
  };

  return (
    <section className="min-h-screen flex flex-col py-12">
      <div className="container mx-auto px-4 max-w-5xl flex-grow">
        {/* Breadcrumb */}
        <nav className="text-sm text-green-700 mb-6">
          {/* ...breadcrumb codeเหมือนเดิม... */}
        </nav>

        <Link href="/shop" className="inline-block mb-6 px-6 py-3 text-green-600 font-semibold rounded-lg border-2 border-green-600 hover:bg-green-600 hover:text-white">
          &larr; กลับไปหน้าร้าน
        </Link>

        <div className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <Image src={product.image} alt={product.name} width={500} height={500} className="w-full rounded-md object-cover max-h-96" />
          </div>
          <div className="md:w-1/2 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-1">{product.name}</h2>
              <p className="text-green-700 italic mb-4">{product.name_en}</p>
              <p className="text-green-600 font-bold text-2xl mb-6">฿{product.price}</p>
              <p className="mb-8 text-gray-700 leading-relaxed">{product.description}</p>
            </div>
            <button
              onClick={handleClick}
              disabled={clicked}
              className={`py-3 rounded-lg transition duration-200 font-semibold ${
                clicked
                  ? "bg-green-400 text-black cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700 cursor-pointer"
              }`}
            >
              {clicked ? "เพิ่มเรียบร้อย!" : "หยิบใส่ตะกร้า"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}