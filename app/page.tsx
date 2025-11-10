"use client"

import { Heart, Star, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductGallery from "@/components/product-gallery"
import ColorSelector from "@/components/color-selector"
import Header from "@/components/header"
import RecentlyViewed from "@/components/recently-viewed"
import ThumbnailGallery from "@/components/thumbnail-gallery"
import SearchButton from "@/components/search-button"
import { useState } from "react"

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState("/modern-green-sofa-in-living-room.jpg")

  const product = {
    name: "Mueble Comfort",
    price: 1199000,
    rating: 4.7,
    reviews: 441,
    description:
      "Un sofá seccional o un sofá en forma de L puede ser una excelente adición a tu sala, basado en tus necesidades.",
    colors: [
      { name: "Verde", code: "#6B8E71" },
      { name: "Gris", code: "#9CA3AF" },
      { name: "Azul", code: "#3B82F6" },
      { name: "Naranja", code: "#F59E0B" },
      { name: "Azul Marino", code: "#0F172A" },
    ],
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      <Header />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
          {/* Left Column - Image Section */}
          <div className="flex-1 flex flex-col gap-3 md:gap-4">
            {/* Main Image + Thumbnails Row */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
              <ProductGallery selectedImage={selectedImage} />
              <ThumbnailGallery onSelectImage={setSelectedImage} />
            </div>
            {/* Recently Viewed */}
            <RecentlyViewed />
          </div>

          <div className="hidden lg:block w-px bg-border"></div>

          {/* Right Column - Product Info */}
          <div className="flex-1 flex flex-col gap-3 md:gap-6 lg:pl-8">
            {/* Header with Wishlist */}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">{product.name}</h1>
              <button className="p-2 hover:bg-secondary rounded-lg transition flex-shrink-0">
                <Heart size={24} className="text-muted-foreground hover:text-destructive" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Price */}
            <div>
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-2 md:mb-3">
                {formatPrice(product.price)}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}
                    />
                  ))}
                </div>
                <span className="text-xs md:text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reseñas)
                </span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-2 md:space-y-3">
              <h3 className="text-xs md:text-sm font-semibold text-foreground">Color</h3>
              <ColorSelector colors={product.colors} />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3 pt-2">
              <Button className="flex-1 h-10 md:h-11 bg-background border-2 border-foreground text-foreground font-semibold rounded hover:bg-secondary transition text-sm md:text-base">
                Comprar Ahora
              </Button>
              <Button className="flex-1 h-10 md:h-11 bg-foreground text-background font-semibold rounded hover:bg-foreground/90 transition text-sm md:text-base">
                Agregar al carrito
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-2 md:space-y-3 border-t border-border pt-3 md:pt-4">
              <div className="flex items-center justify-between text-xs md:text-sm cursor-pointer hover:text-primary transition">
                <span className="text-muted-foreground">Despachado en 5 – 7 semanas</span>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>
              <div className="text-xs text-muted-foreground">¿Por qué el plazo más largo?</div>
              <div className="flex items-center justify-between text-xs md:text-sm cursor-pointer hover:text-primary transition">
                <span className="text-muted-foreground">Entrega a Domicilio • $ 0</span>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <SearchButton />
    </div>
  )
}
