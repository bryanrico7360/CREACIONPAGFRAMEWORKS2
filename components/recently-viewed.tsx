"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function RecentlyViewed() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const recentProducts = [
    { name: "Sofá Premium", price: "$1.599.000", image: "/premium.jpg" },
    { name: "Sillón Elegante", price: "$899.000", image: "/compact-modern-sofa.jpg" },
    { name: "Puff Comfort", price: "$449.000", image: "/puff.webp" },
    { name: "Sofá Moderno", price: "$699.000", image: "/beige-recliner-seat.jpg" },
    { name: "Silla Ejecutiva", price: "$749.000", image: "/ejecutiva.jpg" },
  ]

  const handleNext = () => {
    if (currentIndex < recentProducts.length - 3) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <h3 className="text-xs sm:text-sm font-medium text-foreground">Visto Recientemente</h3>
        <div className="flex gap-1 sm:gap-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-1 hover:bg-secondary rounded transition disabled:opacity-50"
          >
            <ChevronLeft size={18} className="sm:size-5 text-foreground" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= recentProducts.length - 3}
            className="p-1 hover:bg-secondary rounded transition disabled:opacity-50"
          >
            <ChevronRight size={18} className="sm:size-5 text-foreground" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 md:gap-4 overflow-hidden">
        {recentProducts.slice(currentIndex, currentIndex + 3).map((product, idx) => (
          <div key={idx} className="text-center transform transition-all duration-500 ease-out">
            <div className="bg-secondary/20 rounded-lg aspect-square mb-1 md:mb-2 overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={112}
                height={112}
                className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
              />
            </div>
            <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
            <p className="text-xs text-muted-foreground">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
