import Link from 'next/link';

interface ProductCardProps {
  product: {
    id: string;
    sku: string;
    name: string;
    price: number;
    imageUrls: string[];
    stockLevel: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.imageUrls[0] || '/placeholder-part.jpg';
  
  return (
    <div className="group flex flex-col bg-white border border-gray-200 p-4 transition-all hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden bg-white mb-4">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-contain object-center"
        />
      </div>
      <div className="flex-1 flex flex-col items-center text-center">
        <h3 className="text-sm font-bold text-gray-900 mb-3 min-h-[40px] line-clamp-2">
          {product.name}
        </h3>
        
        <div className="mb-4">
          <span className="text-sm text-gray-600">Цена: </span>
          <span className="text-lg font-bold text-[#A12020]">
            {product.price.toLocaleString()} ₸
          </span>
        </div>

        <Link 
          href={`/products/${product.id}`}
          className="w-full bg-[#A12020] py-3 text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors text-center"
        >
          подробнее
        </Link>
      </div>
    </div>
  );
}
