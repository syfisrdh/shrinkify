"use client"

import { useEffect, useRef } from "react"
import { Download } from "lucide-react"
import QRCode from "qrcode"

interface QRCodeDisplayProps {
  url: string
  size?: number
  hideDownload?: boolean
  id?: string
}

export function QRCodeDisplay({ url, size = 160, hideDownload = false, id }: QRCodeDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    generateQRCode()
  }, [url, size])

  const generateQRCode = () => {
    const canvas = canvasRef.current
    if (!canvas || !url) return

    const qr = QRCode.create(url, {
      errorCorrectionLevel: 'M',
    })

    const modules = qr.modules
    const moduleCount = modules.size
    const margin = 1
    const totalSize = moduleCount + (margin * 2)
    const scale = size / totalSize

    canvas.width = size
    canvas.height = size

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Draw background
    ctx.fillStyle = "#0a0a0a"
    ctx.fillRect(0, 0, size, size)

    // Draw modules
    ctx.fillStyle = "#4ade80"

    // Offset for margin
    const offset = margin * scale

    for (let r = 0; r < moduleCount; r++) {
      for (let c = 0; c < moduleCount; c++) {
        if (modules.data[r * moduleCount + c]) {
          const x = c * scale + offset
          const y = r * scale + offset
          const w = scale
          const h = scale

          ctx.beginPath()
          const radius = w * 0.4
          ctx.roundRect(x, y, w, h, radius)
          ctx.fill()
        }
      }
    }
  }

  const downloadQRCode = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const image = canvas.toDataURL("image/png")
    const link = document.createElement("a")
    link.download = `qr-code-${shortuuid()}.png`
    link.href = image
    link.click()
  }

  const shortuuid = () => Math.random().toString(36).substring(2, 8)

  return (
    <div className="flex flex-col items-center gap-3" data-qr-id={id}>
      <canvas ref={canvasRef} className="rounded-lg" />
      {!hideDownload && (
        <button
          onClick={downloadQRCode}
          className="flex flex-row items-center justify-center p-2 rounded-sm gap-2 text-xs hover:bg-primary/20 shadow-hover hover:text-foreground cursor-pointer!"
        >
          <Download className="w-3 h-3" />
          Download QR
        </button>
      )}
    </div>
  )
}