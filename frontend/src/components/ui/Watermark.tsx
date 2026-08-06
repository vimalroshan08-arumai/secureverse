export function Watermark({ text }: { text: string }) {
  return (
    <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold border border-yellow-300 opacity-80 pointer-events-none">
      {text}
    </div>
  )
}
