import Image from "next/image"
import { Heart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RelatedProducts() {
  const relatedProducts = [
    {
      id: 1,
      name: "Sofá Compacto",
      price: 799.99,
      rating: 4.5,
      reviews: 156,
      image: "/compact-modern-sofa.jpg",
    },
    {
      id: 2,
      name: "Sofá Cama",
      price: 999.99,
      rating: 4.8,
      reviews: 234,
      image: "/sofa-bed.jpg",
    },
    {
      id: 3,
      name: "Sofá Seccional",
      price: 1499.99,
      rating: 4.6,
      reviews: 198,
      image: "/sectional-sofa-living-room.jpg",
    },
    {
      id: 4,
      name: "Sofá Loveseat",
      price: 649.99,
      rating: 4.4,
      reviews: 89,
      image: "/cozy-loveseat.png",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {relatedProducts.map((product) => (
        <div
          key={product.id}
          className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow group"
        >
          {/* Image Container */}
          <div className="relative aspect-square bg-secondary/20 overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              width={300}
              height={300}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute top-3 right-3 p-2 bg-background/80 rounded-full hover:bg-background transition opacity-0 group-hover:opacity-100">
              <Heart size={18} className="text-muted-foreground hover:text-destructive" />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition line-clamp-2">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
            </div>

            {/* Price */}
            <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>

            {/* Button */}
            <Button className="w-full h-10 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition">
              Ver producto
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
