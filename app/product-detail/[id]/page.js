import ProductDetail from '@/components/ProductDetail';
import { products } from '@/lib/products';

export default async function ProductPage({ params }) {
  const product = products[params.id];

  if (!product) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-4">ไม่พบสินค้า</h2>
          <Link href="/shop" className="px-6 py-3 text-green-600 font-semibold rounded-lg border-2 border-green-600 hover:bg-green-600 hover:text-white">
            &larr; กลับไปหน้าร้าน
          </Link>
        </div>
      </section>
    );
  }

  return <ProductDetail product={product} />;
}