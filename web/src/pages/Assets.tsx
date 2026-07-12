import { useState, useMemo, useRef } from "react";
import {
  Package,
  Plus,
  Search,
  Sparkles,
  Upload,
  Loader2,
  ScanLine,
  X,
  Filter,
  QrCode,
  MapPin,
  Building2,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { assets as initialAssets, categories, departments } from "@/data/mockData";
import type { Asset, AssetStatus } from "@/types";
import { parseInvoiceImage, parseNaturalLanguageSearch } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusColors: Record<AssetStatus, string> = {
  Available: "bg-success/10 text-success border-success/20",
  Allocated: "bg-primary/10 text-primary border-primary/20",
  Maintenance: "bg-warning/10 text-warning border-warning/20",
  Retired: "bg-muted text-muted-foreground border-border",
};

const Assets = () => {
  const [assetList, setAssetList] = useState<Asset[]>(initialAssets);
  const [searchQuery, setSearchQuery] = useState("");
  const [isNaturalSearch, setIsNaturalSearch] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterDept, setFilterDept] = useState<string>("all");
  const [registerOpen, setRegisterOpen] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parsedData, setParsedData] = useState<{ make: string; model: string; serialNumber: string; purchaseDate: string; vendor: string; amount: string; confidence: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form fields
  const [formData, setFormData] = useState({
    tag: "",
    name: "",
    category: "",
    make: "",
    model: "",
    serialNumber: "",
    purchaseDate: "",
    location: "",
    condition: "Excellent",
  });

  const filteredAssets = useMemo(() => {
    let result = assetList;

    if (isNaturalSearch && searchQuery.trim()) {
      result = parseNaturalLanguageSearch(searchQuery, result);
    } else if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.tag.toLowerCase().includes(q) ||
          a.name.toLowerCase().includes(q) ||
          a.serialNumber.toLowerCase().includes(q) ||
          a.make.toLowerCase().includes(q)
      );
    }

    if (filterCategory !== "all") result = result.filter((a) => a.category === filterCategory);
    if (filterStatus !== "all") result = result.filter((a) => a.status === filterStatus);
    if (filterDept !== "all") result = result.filter((a) => a.department === filterDept);

    return result;
  }, [assetList, searchQuery, isNaturalSearch, filterCategory, filterStatus, filterDept]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setParsing(true);
    setParsedData(null);
    try {
      const result = await parseInvoiceImage(file.name);
      setParsedData(result);
      setFormData((prev) => ({
        ...prev,
        make: result.make,
        model: result.model,
        serialNumber: result.serialNumber,
        purchaseDate: result.purchaseDate,
      }));
      toast.success(`AI parsed invoice with ${Math.round(result.confidence * 100)}% confidence`);
    } catch {
      toast.error("Failed to parse invoice. Please try again.");
    } finally {
      setParsing(false);
    }
  };

  const handleRegister = () => {
    const newAsset: Asset = {
      id: `ast-${Date.now()}`,
      tag: formData.tag || `AF-${String(assetList.length + 1).padStart(4, "0")}`,
      name: `${formData.make} ${formData.model}`.trim() || "New Asset",
      category: formData.category || "Laptops",
      status: "Available",
      department: null,
      location: formData.location || "Bangalore - Storage A",
      serialNumber: formData.serialNumber,
      make: formData.make,
      model: formData.model,
      purchaseDate: formData.purchaseDate,
      condition: formData.condition as Asset["condition"],
      assignedTo: null,
      lastAuditDate: new Date().toISOString().split("T")[0],
      utilizationDays: 0,
      ageMonths: 0,
      repairCount: 0,
      predictedFailureRisk: "Low",
    };
    setAssetList((prev) => [newAsset, ...prev]);
    setRegisterOpen(false);
    setParsedData(null);
    setFormData({ tag: "", name: "", category: "", make: "", model: "", serialNumber: "", purchaseDate: "", location: "", condition: "Excellent" });
    toast.success(`Asset ${newAsset.tag} registered successfully`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Asset Directory</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Register, search, and manage all organizational assets.
          </p>
        </div>
        <Button onClick={() => setRegisterOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Register Asset
        </Button>
      </div>

      {/* Search & Filters */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardContent className="p-4">
          {/* Search Bar with NL toggle */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              {isNaturalSearch ? (
                <Sparkles className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
              ) : (
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              )}
              <Input
                placeholder={isNaturalSearch ? 'Try: "Show me all available Dell laptops in Bangalore"' : "Search by tag, serial, or QR code..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={isNaturalSearch ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setIsNaturalSearch(!isNaturalSearch);
                  setSearchQuery("");
                }}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                AI Search
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <QrCode className="h-4 w-4" />
                Scan QR
              </Button>
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Filter className="h-3.5 w-3.5" />
              Filters:
            </span>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[120px] h-8 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Allocated">Allocated</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Department" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.filter((d) => d.status === "Active").map((d) => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}
              </SelectContent>
            </Select>
            {(filterCategory !== "all" || filterStatus !== "all" || filterDept !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-xs"
                onClick={() => { setFilterCategory("all"); setFilterStatus("all"); setFilterDept("all"); }}
              >
                Clear filters
              </Button>
            )}
            <span className="ml-auto text-xs text-muted-foreground">
              Showing {filteredAssets.length} of {assetList.length} assets
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tag</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Condition</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id} className="cursor-pointer hover:bg-muted/40">
                  <TableCell>
                    <span className="font-mono text-xs font-semibold text-primary">{asset.tag}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                        <Package className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{asset.name}</p>
                        <p className="text-xs text-muted-foreground">{asset.make} {asset.model}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{asset.category}</Badge></TableCell>
                  <TableCell>
                    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold", statusColors[asset.status])}>
                      {asset.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {asset.department ? (
                      <span className="text-sm">{asset.department}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {asset.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-xs font-medium",
                      asset.condition === "Excellent" && "text-success",
                      asset.condition === "Good" && "text-primary",
                      asset.condition === "Fair" && "text-warning",
                      asset.condition === "Poor" && "text-destructive",
                    )}>
                      {asset.condition}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredAssets.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Package className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="mt-3 text-sm font-medium">No assets found</p>
              <p className="text-xs text-muted-foreground mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Register Asset Modal */}
      <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Register New Asset
            </DialogTitle>
          </DialogHeader>

          {/* AI Receipt Parsing Section */}
          <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">AI Receipt & Invoice Parsing</p>
                <p className="text-xs text-muted-foreground">Upload a photo to auto-extract asset details</p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            {!parsing && !parsedData && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-6 transition-colors hover:border-primary hover:bg-primary/5"
              >
                <Upload className="h-6 w-6 text-muted-foreground" />
                <span className="mt-2 text-sm font-medium">Click to upload receipt/invoice</span>
                <span className="text-xs text-muted-foreground mt-0.5">PNG, JPG up to 10MB</span>
              </button>
            )}

            {parsing && (
              <div className="flex flex-col items-center justify-center py-6">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-3 text-sm font-medium">AI is analyzing the receipt...</p>
                <p className="text-xs text-muted-foreground mt-0.5">Extracting make, model, serial number, and date</p>
              </div>
            )}

            {parsedData && !parsing && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-lg bg-success/10 p-2.5">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-xs font-medium text-success">
                    Parsed with {Math.round(parsedData.confidence * 100)}% confidence
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-auto h-7 text-xs"
                    onClick={() => { setParsedData(null); }}
                  >
                    Re-upload
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-card p-2.5 border">
                    <span className="text-muted-foreground">Vendor</span>
                    <p className="font-medium mt-0.5">{parsedData.vendor}</p>
                  </div>
                  <div className="rounded-lg bg-card p-2.5 border">
                    <span className="text-muted-foreground">Amount</span>
                    <p className="font-medium mt-0.5">{parsedData.amount}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Manual Form Fields */}
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-2">
              <Label>Asset Tag</Label>
              <Input
                placeholder="AF-XXXX (auto-generated if empty)"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Make</Label>
              <Input placeholder="e.g. Dell" value={formData.make} onChange={(e) => setFormData({ ...formData, make: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Model</Label>
              <Input placeholder="e.g. Latitude 5540" value={formData.model} onChange={(e) => setFormData({ ...formData, model: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Serial Number</Label>
              <Input placeholder="Serial number" value={formData.serialNumber} onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Purchase Date</Label>
              <Input type="date" value={formData.purchaseDate} onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Location</Label>
              <Input placeholder="e.g. Bangalore - Storage A" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Condition</Label>
              <Select value={formData.condition} onValueChange={(v) => setFormData({ ...formData, condition: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setRegisterOpen(false); setParsedData(null); }}>Cancel</Button>
            <Button onClick={handleRegister} className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Register Asset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Assets;
