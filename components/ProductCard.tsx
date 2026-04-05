"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart();

  const handleAdd = () => {
    dispatch({ type: "ADD_ITEM", product });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-gray-50">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-indigo-500 font-medium mb-1">{product.category}</span>
        <Link href={`/products/${product.id}`}>
          <h2 className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
            {product.name}
          </h2>
        </Link>
        <p className="text-lg font-bold text-gray-900 mt-auto mb-3">
          PKR {product.price.toLocaleString()}
        </p>
        <button
          onClick={handleAdd}
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-medium py-2 rounded-xl transition-colors"
        >
          カートに追加
        </button>
      </div>
    </div>
  );
}
