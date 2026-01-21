"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, ArrowRight, Loader2, Copy, ExternalLink } from "lucide-react"
import { LinkHistory } from "@/components/link-history"
import { QRCodeDisplay } from "@/components/qr-code-display"
import { useLinks } from "@/hooks/use-links"

export function LinkShortener() {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [originalUrl, setOriginalUrl] = useState("")
  const [copied, setCopied] = useState(false)
  const [inputError, setInputError] = useState("")

  const {
    history,
    loading: isLoading,
    currentPage,
    totalPages,
    fetchLinks,
    createLink,
    deleteLink,
    searchQuery,
    setSearchQuery,
    sortOrder,
    setSortOrder
  } = useLinks()


  useEffect(() => {
    fetchLinks(1)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLinks(1, searchQuery, sortOrder)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, sortOrder, fetchLinks])

  /*
   * Validate URL protocol and create a short link.
   */
  const handleGenerate = async () => {
    if (!url) {
      setInputError("Please enter a URL")
      return
    }

    let validatedProtocol: string
    try {
      const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`)
      validatedProtocol = urlObj.href
    } catch {
      setInputError("Please enter a valid URL")
      return
    }

    setInputError("")

    const result = await createLink(validatedProtocol)

    if (result.success && result.shortUrl) {
      setShortUrl(result.shortUrl)
      setOriginalUrl(validatedProtocol)
      setUrl("")
    } else if (result.error) {
      setInputError(result.error)
    }
  }

  /*
   * Delete a link and clear the display if it was the currently shown one.
   */
  const handleDelete = async (shortCode: string) => {
    const success = await deleteLink(shortCode)
    if (success) {
      if (shortUrl.includes(shortCode)) {
        setShortUrl("")
        setOriginalUrl("")
      }
    }
  }

  const copyToClipboard = async (urlToCopy?: string) => {
    const finalUrl = urlToCopy || shortUrl
    await navigator.clipboard.writeText(finalUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleGenerate()
    }
  }

  return (
    <section className="px-6 md:px-12 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          URL Shortener
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6">
          Shorten your links
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty">
          Paste a long URL to get a short link and a QR code.
        </p>

        {/* Input Section */}
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 p-1 rounded-2xl bg-card border border-border focus-within:ring-1 focus-within:ring-primary transition-all ease-in-out duration-200 shadow-focus">
            <Input
              type="text"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 h-12 bg-background border-0 text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button
              onClick={handleGenerate}
              disabled={isLoading}
              className="h-12 px-6 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium transition-all shadow-hover"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Generate
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>

          {inputError && <p className="text-destructive text-sm mt-3">{inputError}</p>}
        </div>

        {/* Result Section */}
        {shortUrl && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-card border border-border shadow-hover">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Link shortened successfully!</span>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* QR Code */}
                <div className="shrink-0">
                  <QRCodeDisplay url={shortUrl} size={140} />
                </div>

                {/* Link Details */}
                <div className="flex-1 text-left space-y-4 w-full min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">Shortened URL</p>
                    <div className="flex items-center gap-2">
                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-primary hover:underline flex items-center gap-2 min-w-0 truncate"
                      >
                        <span className="truncate">{shortUrl}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(shortUrl)}
                        className="h-8 w-8 shrink-0"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-primary" />
                        ) : (
                          <Copy className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">Original URL</p>
                    <a
                      href={originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground truncate block w-full"
                    >
                      {originalUrl}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div >

      {/* History Section */}
      {(history.length > 0 || searchQuery) && (
        <div className="max-w-4xl mx-auto mt-16 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          <LinkHistory
            items={history}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={fetchLinks}
            onDelete={handleDelete}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />
        </div>
      )}
    </section>
  )
}