"use client"

import { useState } from "react"

interface Color {
  name: string
  code: string
}

export default function ColorSelector({ colors }: { colors: Color[] }) {
  const [selectedColor, setSelectedColor] = useState(colors[0])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.code}
            onClick={() => setSelectedColor(color)}
            className={`w-10 h-10 rounded-full border-2 transition-all ${
              selectedColor.code === color.code
                ? "border-foreground scale-110"
                : "border-border hover:border-foreground/50"
            }`}
            style={{ backgroundColor: color.code }}
            title={color.name}
          />
        ))}
      </div>
      <p className="text-sm font-medium text-foreground">
        Color seleccionado: <span className="text-primary">{selectedColor.name}</span>
      </p>
    </div>
  )
}
