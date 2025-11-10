"use client"

import Image from "next/image"
import { useState } from "react"

interface ThumbnailGalleryProps {
  onSelectImage: (image: string) => void
}

export default function ThumbnailGallery({ onSelectImage }: ThumbnailGalleryProps) {
  const [selectedImage, setSelectedImage] = useState("/modern-green-sofa-in-living-room.jpg")

  const thumbnailImages = [
    "/modern-green-sofa-in-living-room.jpg",
    "/greengreen.jpg",
    "/greengreen2.jpg",
    "/greengreen3.jpg",
    "/sofa-side-view.jpg",
  ]

  const handleSelectImage = (image: string) => {
    setSelectedImage(image)
    onSelectImage(image)
  }

  return (
    <div className="flex flex-row sm:flex-col gap-1 md:gap-2">
      {thumbnailImages.map((image, index) => (
        <button
          key={index}
          onClick={() => handleSelectImage(image)}
          className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-md overflow-hidden border-2 transition-all duration-300 flex-shrink-0 ${
            selectedImage === image
              ? "border-primary ring-2 ring-primary scale-105"
              : "border-border hover:border-primary/50"
          }`}
        >
          <Image
            src={image || "/placeholder.svg?height=60&width=60"}
            alt={`Miniatura ${index + 1}`}
            width={60}
            height={60}
            className="object-cover w-full h-full"
          />
        </button>
      ))}
    </div>
  )
}
