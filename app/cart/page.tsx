"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { TrashIcon, ChevronLeftIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
  const { state, dispatch, totalPrice } = useCart();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    setOrdered(true);
    dispatch({ type: "CLEAR_CART" });
  };

  if (ordered) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ご注文ありがとうございます！</h1>
        <p className="text-gray-500 mb-8">
          ご注文を受け付けました。確認メールをお送りします。
        </p>
        <Link
          href="/"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-8 py-3 rounded-xl transition-colors"
        >
          ショッピングを続ける
        </Link>
      </div>
    );
  }

  if (state.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-4xl mb-4">🛒</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">カートは空です</h1>
        <p className="text-gray-500 mb-8">商品をカートに追加してください</p>
        <Link
          href="/"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-8 py-3 rounded-xl transition-colors"
        >
          商品一覧を見る
        </Link>
      </div>
    );
  }

  const taxAmount = Math.floor(totalPrice * 0.1);
  const totalWithTax = totalPrice + taxAmount;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-6"
      >
        <ChevronLeftIcon className="w-4 h-4 mr-1" />
        ショッピングを続ける
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">カート</h1>

      <div className="md:flex md:gap-6">
        {/* カートアイテム */}
        <div className="flex-1 space-y-3 mb-6 md:mb-0">
          {state.items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center"
            >
              <Link href={`/products/${product.id}`} className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <span className="text-xs text-indigo-500 font-medium">{product.category}</span>
                <Link href={`/products/${product.id}`}>
                  <p className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors truncate">
                    {product.name}
                  </p>
                </Link>
                <p className="text-sm font-bold text-gray-900 mt-1">
                  PKR {(product.price * quantity).toLocaleString()}
                </p>
              </div>

              {/* 数量変更 */}
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() =>
                    dispatch({ type: "UPDATE_QUANTITY", productId: product.id, quantity: quantity - 1 })
                  }
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-sm"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-semibold text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    dispatch({ type: "UPDATE_QUANTITY", productId: product.id, quantity: quantity + 1 })
                  }
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-sm"
                >
                  ＋
                </button>
              </div>

              <button
                onClick={() => dispatch({ type: "REMOVE_ITEM", productId: product.id })}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                aria-label="削除"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* 注文サマリー */}
        <div className="md:w-72 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-20">
            <h2 className="text-base font-bold text-gray-900 mb-4">注文サマリー</h2>
            <div className="space-y-3 text-sm mb-4">
              <div className="flex justify-between text-gray-600">
                <span>小計</span>
                <span>PKR {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>消費税（10%）</span>
                <span>PKR {taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>送料</span>
                <span className="text-green-600 font-medium">無料</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
                <span>合計</span>
                <span>PKR {totalWithTax.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={handleOrder}
              className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium text-sm py-3 rounded-xl transition-colors"
            >
              購入する
            </button>
            <p className="text-xs text-gray-400 text-center mt-3">
              安全な決済処理で保護されています
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
