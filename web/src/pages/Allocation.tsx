import { useState, useMemo } from "react";
import {
  ArrowLeftRight,
  Search,
  AlertCircle,
  Ban,
  User,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  History,
  Send,
  PackageCheck,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { assets, employees, allocationHistory, transferRequests } from "@/data/mockData";
import type { Asset, TransferRequest as TransferType } from "@/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const Allocation = () => {
  const [selectedAssetTag, setSelectedAssetTag] = useState<string>("");
  const [showResults, setShowResults] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [transferForm, setTransferForm] = useState({
    from: "",
    to: "",
    reason: "",
  });
  const [transferList, setTransferList] = useState<TransferType[]>(transferRequests);

  const selectedAsset = useMemo(
    () => assets.find((a) => a.tag === selectedAssetTag) || null,
    [selectedAssetTag]
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return assets
      .filter(
        (a) =>
          a.tag.toLowerCase().includes(q) ||
          a.name.toLowerCase().includes(q) ||
          `${a.tag} ${a.name}`.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery]);

  const assetHistory = useMemo(
    () => (selectedAsset ? allocationHistory.filter((h) => h.assetTag === selectedAsset.tag) : []),
    [selectedAsset]
  );

  const isAllocated = selectedAsset?.status === "Allocated" && selectedAsset.assignedTo;

  const handleSelectAsset = (asset: Asset) => {
    setSelectedAssetTag(asset.tag);
    setSearchQuery(`${asset.tag} - ${asset.name}`);
    setShowResults(false);
    if (asset.assignedTo) {
      setTransferForm((prev) => ({ ...prev, from: asset.assignedTo || "" }));
    }
  };

  const handleSubmitTransfer = () => {
    if (!selectedAsset || !transferForm.to || !transferForm.reason) {
      toast.error("Please fill in all required fields");
      return;
    }
    const newRequest: TransferType = {
      id: `trf-${Date.now()}`,
      assetTag: selectedAsset.tag,
      assetName: selectedAsset.name,
      fromEmployee: transferForm.from || "Unassigned",
      toEmployee: transferForm.to,
      fromDepartment: selectedAsset.department || "IT",
      toDepartment: employees.find((e) => e.name === transferForm.to)?.department || "IT",
      reason: transferForm.reason,
      status: "Pending",
      requestDate: new Date().toISOString().split("T")[0],
    };
    setTransferList((prev) => [newRequest, ...prev]);
    setTransferForm({ from: "", to: "", reason: "" });
    toast.success("Transfer request submitted successfully");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Asset Allocation & Transfer</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Search for an asset to view allocation status and submit transfer requests.
        </p>
      </div>

      {/* Asset Search */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Search className="h-4 w-4 text-primary" />
            Select Asset
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by tag or name (e.g. AF-0114 - Dell laptop)"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              className="pl-9"
            />
            {showResults && searchResults.length > 0 && (
              <div className="absolute z-20 mt-1 w-full rounded-lg border bg-popover shadow-lg max-h-72 overflow-y-auto">
                {searchResults.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => handleSelectAsset(asset)}
                    className="flex w-full items-center gap-3 p-3 text-left hover:bg-muted transition-colors border-b last:border-0"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                      <PackageCheck className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">
                        <span className="font-mono text-primary">{asset.tag}</span> — {asset.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{asset.make} {asset.model} • {asset.location}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        asset.status === "Available" && "border-success/20 text-success",
                        asset.status === "Allocated" && "border-primary/20 text-primary",
                        asset.status === "Maintenance" && "border-warning/20 text-warning",
                      )}
                    >
                      {asset.status}
                    </Badge>
                  </button>
                ))}
              </div>
            )}
          </div>
          {showResults && (
            <div className="fixed inset-0 z-10" onClick={() => setShowResults(false)} />
          )}
        </CardContent>
      </Card>

      {selectedAsset && (
        <>
          {/* Validation Block */}
          {isAllocated && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 animate-in-fade">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-destructive">
                    Already Allocated to {selectedAsset.assignedTo} ({selectedAsset.department})
                  </p>
                  <p className="text-xs text-destructive/80 mt-1">
                    Direct re-allocation is blocked — submit a transfer request below.
                  </p>
                </div>
                <Ban className="h-5 w-5 text-destructive/30" />
              </div>
            </div>
          )}

          {/* Asset Details + Transfer Form */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Asset Info */}
            <Card className="border-0 shadow-sm ring-1 ring-ring">
              <CardHeader>
                <CardTitle className="text-base">Asset Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">Asset Tag</p>
                    <p className="font-mono text-lg font-bold text-primary">{selectedAsset.tag}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      selectedAsset.status === "Available" && "border-success/20 text-success",
                      selectedAsset.status === "Allocated" && "border-primary/20 text-primary",
                      selectedAsset.status === "Maintenance" && "border-warning/20 text-warning",
                    )}
                  >
                    {selectedAsset.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p className="font-medium mt-0.5">{selectedAsset.name}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Make / Model</p>
                    <p className="font-medium mt-0.5">{selectedAsset.make} {selectedAsset.model}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Serial Number</p>
                    <p className="font-mono text-xs font-medium mt-0.5">{selectedAsset.serialNumber}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium mt-0.5 text-sm">{selectedAsset.location}</p>
                  </div>
                  {selectedAsset.assignedTo && (
                    <div className="rounded-lg border p-3 col-span-2">
                      <p className="text-xs text-muted-foreground">Currently Assigned To</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                          {selectedAsset.assignedTo.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <p className="font-medium">{selectedAsset.assignedTo}</p>
                        <Badge variant="outline">{selectedAsset.department}</Badge>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Transfer Request Form */}
            <Card className="border-0 shadow-sm ring-1 ring-ring">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <ArrowLeftRight className="h-4 w-4 text-primary" />
                  Transfer Request
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>From (Current Holder)</Label>
                  <Input
                    value={transferForm.from || (selectedAsset.assignedTo || "Unassigned")}
                    disabled
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label>To (Select Employee)</Label>
                  <Select value={transferForm.to} onValueChange={(v) => setTransferForm({ ...transferForm, to: v })}>
                    <SelectTrigger><SelectValue placeholder="Select destination employee" /></SelectTrigger>
                    <SelectContent>
                      {employees.filter((e) => e.status === "Active").map((emp) => (
                        <SelectItem key={emp.id} value={emp.name}>
                          {emp.name} — {emp.department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Reason</Label>
                  <Textarea
                    placeholder="Explain the reason for this transfer request..."
                    value={transferForm.reason}
                    onChange={(e) => setTransferForm({ ...transferForm, reason: e.target.value })}
                    rows={3}
                  />
                </div>
                <Button onClick={handleSubmitTransfer} className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Submit Request
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Allocation History Timeline */}
          <Card className="border-0 shadow-sm ring-1 ring-border">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <History className="h-4 w-4 text-primary" />
                Allocation History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {assetHistory.length > 0 ? (
                <div className="space-y-0">
                  {assetHistory.map((record, i) => (
                    <div key={record.id} className="flex gap-4">
                      {/* Timeline line */}
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full border-2 shrink-0",
                          record.returnedDate ? "border-muted bg-muted" : "border-primary bg-primary/10"
                        )}>
                          {record.returnedDate ? (
                            <Clock className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        {i < assetHistory.length - 1 && (
                          <div className="w-0.5 flex-1 bg-border my-1" style={{ minHeight: "32px" }} />
                        )}
                      </div>
                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm">{record.assignedTo}</span>
                          <Badge variant="outline">{record.department}</Badge>
                          {record.returnedDate ? (
                            <Badge variant="secondary" className="text-xs">Returned</Badge>
                          ) : (
                            <Badge className="text-xs bg-primary">Current</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Assigned: {record.assignedDate}
                          </span>
                          {record.returnedDate && (
                            <span className="flex items-center gap-1">
                              <ArrowRight className="h-3 w-3" />
                              Returned: {record.returnedDate}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 italic">{record.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No allocation history for this asset.
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Transfer Requests */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardHeader>
          <CardTitle className="text-base">Recent Transfer Requests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {transferList.map((req) => (
            <div key={req.id} className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/30 transition-colors">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                <ArrowLeftRight className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-mono text-xs font-semibold text-primary">{req.assetTag}</span>
                  {" — "}
                  <span className="font-medium">{req.assetName}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {req.fromEmployee} → {req.toEmployee} ({req.fromDepartment} → {req.toDepartment})
                </p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  req.status === "Pending" && "border-warning/30 text-warning",
                  req.status === "Approved" && "border-success/30 text-success",
                  req.status === "Rejected" && "border-destructive/30 text-destructive",
                )}
              >
                {req.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Allocation;
