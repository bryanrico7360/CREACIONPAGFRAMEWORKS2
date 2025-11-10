"use client"

import Image from "next/image"

interface ProductGalleryProps {
  selectedImage?: string
}

export default function ProductGallery({
  selectedImage = "/modern-green-sofa-in-living-room.jpg",
}: ProductGalleryProps) {
  return (
    <div className="relative bg-secondary/20 rounded-lg overflow-hidden flex-1 aspect-square flex items-center justify-center min-h-48 sm:min-h-72 md:min-h-96">
      <Image
        src={selectedImage || "/placeholder.svg"}
        alt="Producto"
        width={400}
        height={400}
        className="object-cover w-full h-full"
        priority
        key={selectedImage}
      />
    </div>
  )
}
