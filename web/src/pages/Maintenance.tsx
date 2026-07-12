import { useState } from "react";
import {
  Wrench,
  Plus,
  GripVertical,
  AlertCircle,
  Clock,
  User,
  DollarSign,
  CheckCircle2,
  X,
  ArrowRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { maintenanceCards as initialCards, assets } from "@/data/mockData";
import { predictMaintenanceRisk } from "@/lib/ai";
import type { MaintenanceCard } from "@/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const columns: { key: MaintenanceCard["status"]; label: string; color: string }[] = [
  { key: "Pending", label: "Pending", color: "border-t-muted-foreground" },
  { key: "Approved", label: "Approved", color: "border-t-primary" },
  { key: "Technician Assigned", label: "Technician Assigned", color: "border-t-blue-500" },
  { key: "In Progress", label: "In Progress", color: "border-t-warning" },
  { key: "Resolved", label: "Resolved", color: "border-t-success" },
];

const priorityColors: Record<string, string> = {
  Low: "border-l-success",
  Medium: "border-l-warning",
  High: "border-l-orange-500",
  Critical: "border-l-destructive",
};

const priorityBadge: Record<string, string> = {
  Low: "bg-success/10 text-success",
  Medium: "bg-warning/10 text-warning",
  High: "bg-orange-500/10 text-orange-600",
  Critical: "bg-destructive/10 text-destructive",
};

const Maintenance = () => {
  const [cards, setCards] = useState<MaintenanceCard[]>(initialCards);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newCard, setNewCard] = useState({ assetTag: "", issue: "", priority: "Medium" });

  // AI Predictive - find assets with high failure risk not yet in maintenance
  const predictiveAlerts = assets
    .filter((a) => a.status !== "Maintenance")
    .map((a) => ({ asset: a, prediction: predictMaintenanceRisk(a) }))
    .filter((item) => item.prediction.risk === "High" || item.prediction.risk === "Medium")
    .filter((item) => !cards.some((c) => c.assetTag === item.asset.tag))
    .slice(0, 3);

  const handleDragStart = (cardId: string) => {
    setDraggedCard(cardId);
  };

  const handleDragOver = (e: React.DragEvent, column: string) => {
    e.preventDefault();
    setDragOverColumn(column);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: MaintenanceCard["status"]) => {
    e.preventDefault();
    if (!draggedCard) return;

    setCards((prev) =>
      prev.map((card) => {
        if (card.id === draggedCard) {
          const updated = { ...card, status: targetStatus };
          // Logic: Approving moves asset to "Under Maintenance", Resolving returns to "Available"
          if (targetStatus === "Approved") {
            toast.info(`Asset ${card.assetTag} status → Under Maintenance`);
          } else if (targetStatus === "Resolved") {
            toast.success(`Asset ${card.assetTag} returned to Available`);
          } else {
            toast.success(`Card moved to ${targetStatus}`);
          }
          return updated;
        }
        return card;
      })
    );

    setDraggedCard(null);
    setDragOverColumn(null);
  };

  const moveCard = (cardId: string, direction: "left" | "right") => {
    const card = cards.find((c) => c.id === cardId);
    if (!card) return;
    const currentIdx = columns.findIndex((c) => c.key === card.status);
    const newIdx = direction === "left" ? currentIdx - 1 : currentIdx + 1;
    if (newIdx < 0 || newIdx >= columns.length) return;
    const newStatus = columns[newIdx].key;
    setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, status: newStatus } : c)));
    if (newStatus === "Resolved") toast.success(`Asset ${card.assetTag} returned to Available`);
    else toast.success(`Moved to ${newStatus}`);
  };

  const handleAddCard = () => {
    if (!newCard.assetTag || !newCard.issue) {
      toast.error("Please fill all fields");
      return;
    }
    const card: MaintenanceCard = {
      id: `mnt-${Date.now()}`,
      assetTag: newCard.assetTag,
      assetName: assets.find((a) => a.tag === newCard.assetTag)?.name || "Unknown Asset",
      issue: newCard.issue,
      status: "Pending",
      priority: newCard.priority as MaintenanceCard["priority"],
      reportedDate: new Date().toISOString().split("T")[0],
      reportedBy: "You",
      technician: null,
      estimatedCost: 0,
      category: assets.find((a) => a.tag === newCard.assetTag)?.category || "General",
    };
    setCards((prev) => [card, ...prev]);
    setAddOpen(false);
    setNewCard({ assetTag: "", issue: "", priority: "Medium" });
    toast.success("Maintenance request created");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Maintenance Management</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Kanban board for tracking maintenance requests. Drag cards between columns.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Report Issue
        </Button>
      </div>

      {/* AI Predictive Maintenance Banner */}
      {predictiveAlerts.length > 0 && (
        <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">AI Predictive Maintenance Alerts</p>
              <p className="text-xs text-muted-foreground">Assets flagged before breakdown based on age & repair history</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {predictiveAlerts.map((item) => (
              <div key={item.asset.id} className="rounded-lg border bg-card p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary">{item.asset.tag}</span>
                  <Badge className={cn("text-[10px]", item.prediction.risk === "High" ? "bg-destructive text-destructive-foreground" : "bg-warning text-warning-foreground")}>
                    {item.prediction.risk} Risk
                  </Badge>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{item.asset.name}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.prediction.reason}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-primary">
                  <TrendingUp className="h-3 w-3" />
                  ~{item.prediction.daysUntilFailure} days to failure
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-2 h-7 text-xs"
                  onClick={() => {
                    setNewCard({ assetTag: item.asset.tag, issue: item.prediction.reason, priority: item.prediction.risk === "High" ? "High" : "Medium" });
                    setAddOpen(true);
                  }}
                >
                  Create Maintenance Request
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5 overflow-x-auto">
        {columns.map((column) => {
          const columnCards = cards.filter((c) => c.status === column.key);
          return (
            <div
              key={column.key}
              onDragOver={(e) => handleDragOver(e, column.key)}
              onDrop={(e) => handleDrop(e, column.key)}
              className={cn(
                "flex flex-col rounded-xl border-t-4 bg-muted/30 min-h-[200px] transition-colors",
                column.color,
                dragOverColumn === column.key && "ring-2 ring-primary/40 bg-primary/5"
              )}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-3 py-2.5 border-b">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{column.label}</span>
                  <Badge variant="secondary" className="text-[10px]">{columnCards.length}</Badge>
                </div>
              </div>

              {/* Cards */}
              <div className="flex-1 space-y-2 p-2 overflow-y-auto scrollbar-thin">
                {columnCards.map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={() => handleDragStart(card.id)}
                    onDragEnd={() => { setDraggedCard(null); setDragOverColumn(null); }}
                    className={cn(
                      "group rounded-lg border border-l-4 bg-card p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-all",
                      priorityColors[card.priority],
                      draggedCard === card.id && "opacity-50"
                    )}
                  >
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-semibold text-primary">{card.assetTag}</span>
                      <Badge className={cn("text-[10px]", priorityBadge[card.priority])}>{card.priority}</Badge>
                    </div>

                    {/* Card Body */}
                    <p className="text-sm font-medium line-clamp-2">{card.assetName}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2 flex items gap-1">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      {card.issue}
                    </p>

                    {/* Card Footer */}
                    <div className="flex items-center gap-2 mt-2.5 pt-2.5 border-t text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {card.reportedDate}
                      </span>
                      {card.technician && (
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {card.technician.split(" ")[0]}
                        </span>
                      )}
                      {card.estimatedCost > 0 && (
                        <span className="flex items-center gap-1 ml-auto">
                          <DollarSign className="h-3 w-3" />
                          {card.estimatedCost}
                        </span>
                      )}
                    </div>

                    {/* Move buttons (visible on hover) */}
                    <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-[10px] px-2"
                        disabled={columns.findIndex((c) => c.key === card.status) === 0}
                        onClick={() => moveCard(card.id, "left")}
                      >
                        <ArrowRight className="h-3 w-3 rotate-180" />
                        Back
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-[10px] px-2 ml-auto"
                        disabled={columns.findIndex((c) => c.key === card.status) === columns.length - 1}
                        onClick={() => moveCard(card.id, "right")}
                      >
                        Advance
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
                {columnCards.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Wrench className="h-6 w-6 text-muted-foreground/40" />
                    <p className="text-xs text-muted-foreground mt-2">Drop cards here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Maintenance Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Report Maintenance Issue
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Asset</Label>
              <Select value={newCard.assetTag} onValueChange={(v) => setNewCard({ ...newCard, assetTag: v })}>
                <SelectTrigger><SelectValue placeholder="Choose asset" /></SelectTrigger>
                <SelectContent>
                  {assets.map((a) => (
                    <SelectItem key={a.id} value={a.tag}>{a.tag} — {a.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Issue Description</Label>
              <Textarea
                placeholder="Describe the issue..."
                value={newCard.issue}
                onChange={(e) => setNewCard({ ...newCard, issue: e.target.value })}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select value={newCard.priority} onValueChange={(v) => setNewCard({ ...newCard, priority: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAddCard}>Create Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Maintenance;
