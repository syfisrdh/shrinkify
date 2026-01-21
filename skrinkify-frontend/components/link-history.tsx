"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Copy, Check, Trash2, Download, Search as SearchIcon, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QRCodeDisplay } from "@/components/qr-code-display"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { LinkHistoryItem } from "@/types/link"

interface LinkHistoryProps {
  items: LinkHistoryItem[]
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  onDelete: (shortCode: string) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  sortOrder: string
  setSortOrder: (order: string) => void
}

export function LinkHistory({
  items,
  currentPage,
  totalPages,
  onPageChange,
  onDelete,
  searchQuery,
  setSearchQuery,
  sortOrder,
  setSortOrder
}: LinkHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [animatingOutId, setAnimatingOutId] = useState<string | null>(null)

  /*
   * Toggle expanded state of a history item with animation.
   */
  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setAnimatingOutId(id)
      setTimeout(() => {
        setExpandedId(null)
        setAnimatingOutId(null)
      }, 300)
    } else {
      if (expandedId) {
        setAnimatingOutId(expandedId)
        setTimeout(() => {
          setAnimatingOutId(null)
          setExpandedId(id)
        }, 50)
      } else {
        setExpandedId(id)
      }
    }
  }

  const copyToClipboard = async (e: React.MouseEvent, shortUrl: string, id: string) => {
    e.stopPropagation()
    await navigator.clipboard.writeText(shortUrl)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDelete = async (e: React.MouseEvent, shortCode: string, id: string) => {
    e.stopPropagation()
    setDeletingId(id)
    await onDelete(shortCode)
    setDeletingId(null)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date).replace(/am|pm/gi, (match) => match.toUpperCase())
  }

  /*
   * Generate page numbers array for pagination.
   */
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 3; i++) pages.push(i)
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 2; i <= totalPages; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push('...')
        pages.push(currentPage)
        pages.push('...')
        pages.push(totalPages)
      }
    }
    return pages
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground">Link History</h2>

          {/* Page Counter */}
          {totalPages > 0 && (
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
          )}
        </div>

        {/* Search and Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          {/* Search Input */}
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by original URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-8 bg-card border-border shadow-focus"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sort Controls */}
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-full sm:w-[180px] bg-card border-border shadow-sm shadow-hover">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-300">
          <div className="bg-primary/5 p-4 rounded-full mb-4">
            <SearchIcon className="w-8 h-8 text-primary/40" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-1">No links found</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            We couldn't find any links matching "{searchQuery}".
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-card border border-border overflow-hidden transition-all duration-300 hover:border-primary/30 shadow-hover"
            >
              {/* Card Content */}
              <div
                className={`flex flex-col gap-4 transition-all duration-300 p-4 cursor-pointer`}
                onClick={() => toggleExpand(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleExpand(item.id)}
              >
                {/* Header Row - Link info and controls */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {/* Clickable short URL */}
                      <a
                        href={item.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-primary hover:text-primary/80 hover:underline transition-colors flex items-center gap-1 min-w-0 truncate"
                      >
                        <span className="truncate">{item.shortUrl}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>

                      {/* Copy Button */}
                      <button
                        onClick={(e) => copyToClipboard(e, item.shortUrl, item.id)}
                        className="p-1 rounded hover:bg-secondary transition-colors"
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3 h-3 text-primary" />
                        ) : (
                          <Copy className="w-3 h-3 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.originalUrl}</p>
                    <div className={`text-xs text-muted-foreground transition-all duration-300 overflow-hidden ${expandedId === item.id ? "max-h-10 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                      {formatDate(item.createdAt)}
                    </div>
                  </div>

                  {/* Right side - Date, QR for desktop */}
                  <div className="flex items-center gap-3 shrink-0">
                    {/* Date */}
                    <span className={`text-xs text-muted-foreground hidden sm:block transition-all duration-300 ${expandedId === item.id ? "opacity-0 w-0 overflow-hidden" : "opacity-100"}`}>
                      {formatDate(item.createdAt)}
                    </span>

                    {(expandedId === item.id || animatingOutId === item.id) && (
                      <div
                        className={`hidden md:flex shrink-0 ${animatingOutId === item.id ? 'animate-qr-disappear' : 'animate-qr-appear'}`}
                        data-qr-id={`${item.id}-desktop`}
                      >
                        <div className="flex flex-col items-center gap-2">
                          {/* QR Code */}
                          <div className="p-1 rounded-lg bg-secondary border border-accent shadow-lg shadow-primary/10">
                            <QRCodeDisplay url={item.shortUrl} size={100} hideDownload id={`${item.id}-desktop-canvas`} />
                          </div>

                          {/* QR Download Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              const link = document.createElement('a');
                              const container = document.querySelector(`[data-qr-id="${item.id}-desktop"]`)
                              const canvas = container?.querySelector('canvas') as HTMLCanvasElement;
                              if (canvas) {
                                link.download = `qr-${item.shortCode}.png`;
                                link.href = canvas.toDataURL('image/png');
                                link.click();
                              }
                            }}
                            className="inline-flex items-center gap-1 p-2 text-xs rounded-sm transition-colors w-full justify-center cursor-pointer shadow-hover hover:bg-primary/20"
                          >
                            <Download className="w-3 h-3" />
                            Download
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Delete Button */}
                    <button
                      onClick={(e) => handleDelete(e, item.shortCode, item.id)}
                      disabled={deletingId === item.id}
                      className="p-2 rounded-md hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingId === item.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-destructive" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${expandedId === item.id ? "rotate-180" : ""
                        }`}
                    />
                  </div>
                </div>

                {/* Expanded View for mobile*/}
                {(expandedId === item.id || animatingOutId === item.id) && (
                  <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${animatingOutId === item.id ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100'}`}
                  >
                    <div className="pt-2 border-t border-border/50 flex justify-center">
                      <div
                        className={`flex flex-col items-center gap-2 ${animatingOutId === item.id ? 'animate-qr-disappear' : 'animate-qr-appear'}`}
                        data-qr-id={`${item.id}-mobile`}
                      >
                        {/* QR Code */}
                        <div className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                          <QRCodeDisplay url={item.shortUrl} size={150} hideDownload id={`${item.id}-mobile-canvas`} />
                        </div>

                        {/* QR Download Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const link = document.createElement('a');
                            const container = document.querySelector(`[data-qr-id="${item.id}-mobile"]`)
                            const canvas = container?.querySelector('canvas') as HTMLCanvasElement
                            if (canvas) {
                              link.download = `qr-${item.shortCode}.png`;
                              link.href = canvas.toDataURL('image/png');
                              link.click();
                            }
                          }}
                          className="inline-flex items-center gap-2 px-4 border border-border py-3 text-xs font-medium rounded-md hover:bg-primary/20 hover:border-0 shadow-hover transition-colors cursor-pointer mb-2"
                        >
                          <Download className="w-3 h-3" />
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && items.length > 0 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-9 w-9 border-border hover:bg-primary/90 shadow-hover hover:border-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="flex items-center gap-1">
            {getPageNumbers().map((page, i) => (
              <Button
                key={i}
                variant={currentPage === page ? "default" : "outline"}
                size="icon"
                onClick={() => typeof page === 'number' && onPageChange(page)}
                disabled={typeof page !== 'number'}
                className={`h-9 w-9 border-border hover:bg-primary/90 shadow-hover hover:border-0 ${currentPage === page
                  ? "bg-primary text-primary-foreground"
                  : "border-border hover:bg-primary/90"
                  }`}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-9 w-9 border-border hover:bg-primary/90 text-foreground! shadow-hover hover:border-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  )
}