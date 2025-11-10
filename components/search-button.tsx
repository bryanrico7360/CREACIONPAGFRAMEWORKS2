import { Search } from "lucide-react"

export default function SearchButton() {
  return (
    <button className="fixed bottom-4 left-1/2 -translate-x-1/2 p-3 bg-foreground text-background rounded-full hover:bg-foreground/90 transition z-50 shadow-lg">
      <Search size={24} />
    </button>
  )
}
