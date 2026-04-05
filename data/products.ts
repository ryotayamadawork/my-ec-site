export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
};

export const products: Product[] = [
  // 1枚売り
  {
    id: 1,
    name: "ピカチュウ（ホロレア）",
    price: 850,
    description:
      "人気No.1のピカチュウがホログラムレアで登場。キラキラと輝く表面加工が施された1枚。状態はNM（ほぼ新品）。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=600&q=80",
  },
  {
    id: 2,
    name: "リザードン（スーパーレア）",
    price: 3200,
    description:
      "ポケモンカード最人気のリザードンSR仕様。コレクター垂涎の1枚。状態はEX（美品）。スリーブ付きでお届けします。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1634700651316-f6c68eed45cf?w=600&q=80",
  },
  {
    id: 3,
    name: "ミュウツー（ウルトラレア）",
    price: 5500,
    description:
      "伝説のポケモン、ミュウツーのURカード。フルアート仕様で存在感抜群。状態はMINT（未使用同等）。プロテクターケース付き。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1605979399824-6f682ca77c49?w=600&q=80",
  },
  {
    id: 4,
    name: "イーブイ（コモン）",
    price: 120,
    description:
      "進化の可能性を秘めたイーブイのコモンカード。デッキ構築の定番。状態はGD（良品）。まとめ買い歓迎。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    id: 5,
    name: "ゲンガー（レア）",
    price: 680,
    description:
      "ゴーストタイプの人気ポケモン、ゲンガーのレアカード。暗闇にキラリと光るホイル加工。状態はNM（ほぼ新品）。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=600&q=80",
  },
  {
    id: 6,
    name: "カビゴン（アンコモン）",
    price: 250,
    description:
      "みんな大好きカビゴンのアンコモンカード。HPが高くデッキに入れたい1枚。状態はNM（ほぼ新品）。",
    category: "1枚売り",
    imageUrl: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600&q=80",
  },
  // 束売り
  {
    id: 7,
    name: "ポケモンカード 50枚セット",
    price: 4500,
    description:
      "ランダム50枚の大容量セット。コモン・アンコモン中心にレアが数枚混入。デッキ強化やコレクションのスタートに最適。重複あり。",
    category: "束売り",
    imageUrl: "https://images.unsplash.com/photo-1628359355624-855775b5c9c4?w=600&q=80",
  },
  {
    id: 8,
    name: "ポケモンカード 100枚セット",
    price: 8200,
    description:
      "ランダム100枚セット。レアカード5枚以上確定入り。新旧シリーズ混在でコレクションの幅が一気に広がります。",
    category: "束売り",
    imageUrl: "https://images.unsplash.com/photo-1628359355624-855775b5c9c4?w=600&q=80",
  },
  {
    id: 9,
    name: "ポケモンカード 200枚セット",
    price: 15000,
    description:
      "ランダム200枚の大ボリュームセット。レアカード10枚以上・ホロレア2枚以上確定。ガチコレクターにも満足の内容。",
    category: "束売り",
    imageUrl: "https://images.unsplash.com/photo-1628359355624-855775b5c9c4?w=600&q=80",
  },
  {
    id: 10,
    name: "ポケモンカード 500枚セット",
    price: 34000,
    description:
      "究極の500枚セット！レアカード25枚以上・ホロレア5枚以上・スーパーレア1枚以上確定。圧倒的なボリュームで楽しさ無限大。",
    category: "束売り",
    imageUrl: "https://images.unsplash.com/photo-1628359355624-855775b5c9c4?w=600&q=80",
  },
];

export const categories = ["すべて", ...Array.from(new Set(products.map((p) => p.category)))];
