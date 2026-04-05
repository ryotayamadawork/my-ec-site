"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ChevronLeftIcon, CheckIcon } from "@heroicons/react/24/outline";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number(params.id));
  if (!product) notFound();

  const { dispatch } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch({ type: "ADD_ITEM", product, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-6"
      >
        <ChevronLeftIcon className="w-4 h-4 mr-1" />
        商品一覧に戻る
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden md:flex">
        {/* 画像 */}
        <div className="relative w-full md:w-1/2 aspect-square bg-gray-50">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* 詳細 */}
        <div className="p-6 md:p-8 flex flex-col md:w-1/2">
          <span className="text-xs text-indigo-500 font-medium mb-2">{product.category}</span>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">
            PKR {product.price.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {/* 数量選択 */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium text-gray-700">数量</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-semibold text-gray-900">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg"
              >
                ＋
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`mt-auto w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
              added
                ? "bg-green-500 text-white"
                : "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white"
            }`}
          >
            {added ? (
              <>
                <CheckIcon className="w-4 h-4" />
                カートに追加しました
              </>
            ) : (
              "カートに追加"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
