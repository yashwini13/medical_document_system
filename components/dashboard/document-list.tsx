"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import {
  FileText, Download, Eye, MoreHorizontal, Upload,
  Search, Filter, Stethoscope, Syringe, TestTube, ScanHeart, X, CheckCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { toast } from "sonner"
import type { Document } from "@/data/profiles"

const iconMap: Record<string, React.ElementType> = {
  TestTube, Stethoscope, Syringe, ScanHeart, FileText,
}
const ALL_CATEGORIES = ["Lab Results", "Visit Summary", "Immunizations", "Imaging", "Prescriptions"]

interface DocumentListProps {
  documents: Document[]
  profileName: string
  fullPage?: boolean
}

export function DocumentList({ documents: initialDocs, profileName, fullPage = false }: DocumentListProps) {
  const [docs, setDocs] = useState<Document[]>(initialDocs)
  const [search, setSearch] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [documentType, setDocumentType] = useState<string>("")
  const [doctorName, setDoctorName] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setDocs(initialDocs) }, [initialDocs])

  const filtered = useMemo(() => docs.filter((doc) => {
    const q = search.toLowerCase()
    const matchSearch = doc.name.toLowerCase().includes(q) || doc.provider.toLowerCase().includes(q) || doc.category.toLowerCase().includes(q)
    const matchCat = selectedCategories.length === 0 || selectedCategories.includes(doc.category)
    return matchSearch && matchCat
  }), [docs, search, selectedCategories])

  const handleUpload = async () => {
    if (!documentType || !doctorName || uploadedFiles.length === 0) {
      toast.error("Please fill in all fields and select files")
      return
    }
    setUploading(true)
    await new Promise((r) => setTimeout(r, 1200))
    const newDocs: Document[] = uploadedFiles.map((file, i) => ({
      id: Date.now() + i,
      name: file.name.replace(/\.[^/.]+$/, ""),
      category: documentType,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      provider: doctorName,
      iconName: "FileText",
      status: "new" as const,
      size: file.size > 1_000_000 ? `${(file.size / 1_000_000).toFixed(1)} MB` : `${Math.round(file.size / 1000)} KB`,
    }))
    setDocs((prev) => [...newDocs, ...prev])
    setUploading(false)
    setUploadOpen(false)
    setUploadedFiles([])
    setDocumentType("")
    setDoctorName("")
    toast.success(`${newDocs.length} document${newDocs.length > 1 ? "s" : ""} uploaded`, {
      description: newDocs.map((d) => d.name).join(", "),
    })
  }

  return (
    <>
      <Card className="flex-1">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold font-serif">
              Health Documents
              {selectedCategories.length > 0 && (
                <span className="ml-2 text-xs font-normal text-muted-foreground">— {selectedCategories.join(", ")}</span>
              )}
            </CardTitle>
            <Button size="sm" className="gap-1.5" onClick={() => setUploadOpen(true)}>
              <Upload className="size-3.5" /> Upload
            </Button>
          </div>
          <div className="flex gap-2 pt-1">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search documents..." className="pl-8 h-8 text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
              {search && <button className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setSearch("")}><X className="size-3.5" /></button>}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className={`gap-1.5 shrink-0 ${selectedCategories.length > 0 ? "border-primary text-primary" : ""}`}>
                  <Filter className="size-3.5" />
                  <span className="hidden sm:inline">Filter</span>
                  {selectedCategories.length > 0 && <Badge className="ml-1 h-4 w-4 rounded-full p-0 text-[10px] flex items-center justify-center">{selectedCategories.length}</Badge>}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {ALL_CATEGORIES.map((cat) => (
                  <DropdownMenuCheckboxItem key={cat} checked={selectedCategories.includes(cat)} onCheckedChange={() => setSelectedCategories((p) => p.includes(cat) ? p.filter((c) => c !== cat) : [...p, cat])}>
                    {cat}
                  </DropdownMenuCheckboxItem>
                ))}
                {selectedCategories.length > 0 && (<><DropdownMenuSeparator /><DropdownMenuItem onClick={() => setSelectedCategories([])}>Clear filters</DropdownMenuItem></>)}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">No documents match your search.</div>
          ) : (
            <div className="flex flex-col gap-1">
              {filtered.map((doc) => {
                const Icon = iconMap[doc.iconName] ?? FileText
                return (
                  <div key={doc.id} className="group flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/40">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <Icon className="size-4 text-primary" />
                    </div>
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground truncate">{doc.name}</span>
                        {doc.status === "new" && <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] px-1.5 py-0">New</Badge>}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{doc.category}</span><span className="text-border">/</span>
                        <span>{doc.provider}</span><span className="text-border">/</span>
                        <span>{doc.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="size-7" onClick={() => toast.info(`Opening ${doc.name}...`)}><Eye className="size-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="size-7" onClick={() => toast.success(`Downloading ${doc.name}`)}><Download className="size-3.5" /></Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-7"><MoreHorizontal className="size-3.5" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {doc.status === "new" && (
                            <DropdownMenuItem onClick={() => { setDocs((p) => p.map((d) => d.id === doc.id ? { ...d, status: "reviewed" as const } : d)); toast.success("Marked as reviewed") }}>
                              <CheckCircle className="size-3.5 mr-2" /> Mark as reviewed
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => toast.success("Share link copied to clipboard")}>Share with doctor</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.success("Added to folder")}>Add to folder</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.success("Sent to printer")}>Print</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" onClick={() => { setDocs((p) => p.filter((d) => d.id !== doc.id)); toast.success("Document deleted") }}>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <span className="text-xs text-muted-foreground hidden sm:block">{doc.size}</span>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={uploadOpen} onOpenChange={(o) => { if (!uploading) { setUploadOpen(o); if (!o) { setUploadedFiles([]); setDocumentType(""); setDoctorName("") } } }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Upload Document</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="doc-type" className="text-sm font-medium">Document Type</Label>
              <Select value={documentType} onValueChange={setDocumentType}>
                <SelectTrigger id="doc-type" className="w-full">
                  <SelectValue placeholder="Select document type..." />
                </SelectTrigger>
                <SelectContent>
                  {ALL_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor-name" className="text-sm font-medium">Doctor Name</Label>
              <Input
                id="doctor-name"
                placeholder="Enter doctor name..."
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
              />
            </div>
          </div>
          <div
            className={`mt-4 flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 transition-colors cursor-pointer ${dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); setUploadedFiles((p) => [...p, ...Array.from(e.dataTransfer.files)]) }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="size-8 text-muted-foreground" />
            <div className="text-center">
              <p className="text-sm font-medium">Drop files here or click to browse</p>
              <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 25MB</p>
            </div>
            <input ref={fileInputRef} type="file" className="hidden" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => { if (e.target.files) setUploadedFiles((p) => [...p, ...Array.from(e.target.files!)]) }} />
          </div>
          {uploadedFiles.length > 0 && (
            <div className="mt-2 flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground">Selected ({uploadedFiles.length}):</p>
              {uploadedFiles.map((f, i) => (
                <div key={i} className="flex items-center justify-between rounded-md bg-secondary px-3 py-2">
                  <span className="text-sm truncate">{f.name}</span>
                  <button className="ml-2 text-muted-foreground hover:text-destructive" onClick={(e) => { e.stopPropagation(); setUploadedFiles((p) => p.filter((_, j) => j !== i)) }}><X className="size-3.5" /></button>
                </div>
              ))}
            </div>
          )}
          <DialogFooter className="mt-2">
            <Button variant="outline" onClick={() => { setUploadOpen(false); setUploadedFiles([]); setDocumentType(""); setDoctorName("") }} disabled={uploading}>Cancel</Button>
            <Button disabled={uploadedFiles.length === 0 || uploading || !documentType || !doctorName} onClick={handleUpload}>
              {uploading ? "Uploading..." : `Upload${uploadedFiles.length > 0 ? ` (${uploadedFiles.length})` : ""}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
