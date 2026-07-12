import { useState, useMemo } from "react";
import {
  ClipboardCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ShieldAlert,
  MapPin,
  FileText,
  Lock,
  Calendar,
  Building2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { auditCycle, auditRecords as initialRecords } from "@/data/mockData";
import { detectAuditAnomalies } from "@/lib/ai";
import type { AuditRecord } from "@/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusConfig: Record<string, { icon: React.ElementType; color: string; badge: string }> = {
  Verified: { icon: CheckCircle2, color: "text-success", badge: "bg-success/10 text-success border-success/20" },
  Missing: { icon: XCircle, color: "text-destructive", badge: "bg-destructive/10 text-destructive border-destructive/20" },
  Damaged: { icon: AlertTriangle, color: "text-warning", badge: "bg-warning/10 text-warning border-warning/20" },
  Pending: { icon: Clock, color: "text-muted-foreground", badge: "bg-muted text-muted-foreground border-border" },
};

const Audit = () => {
  const [records, setRecords] = useState<AuditRecord[]>(initialRecords);
  const [closeDialog, setCloseDialog] = useState(false);
  const [cycleClosed, setCycleClosed] = useState(false);

  // AI Anomaly Detection
  const anomalies = useMemo(() => detectAuditAnomalies(records), [records]);
  const flaggedCount = records.filter((r) => r.anomalyFlagged).length;
  const missingCount = records.filter((r) => r.verificationStatus === "Missing").length;
  const damagedCount = records.filter((r) => r.verificationStatus === "Damaged").length;

  const progressPercent = Math.round((auditCycle.verified / auditCycle.totalAssets) * 100);

  const handleCloseCycle = () => {
    setCycleClosed(true);
    setCloseDialog(false);
    toast.success("Audit cycle closed — discrepancy report archived");
  };

  const handleVerify = (id: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              verificationStatus: "Verified",
              verifiedBy: "You",
              verifiedDate: new Date().toISOString().split("T")[0],
              actualLocation: r.expectedLocation,
            }
          : r
      )
    );
    toast.success("Asset verified successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Asset Audit</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Verify asset locations and track discrepancies during audit cycles.
          </p>
        </div>
        <Button
          variant={cycleClosed ? "secondary" : "default"}
          onClick={() => !cycleClosed && setCloseDialog(true)}
          disabled={cycleClosed}
          className="gap-2"
        >
          {cycleClosed ? (
            <>
              <Lock className="h-4 w-4" />
              Cycle Closed
            </>
          ) : (
            <>
              <FileText className="h-4 w-4" />
              Close Audit Cycle
            </>
          )}
        </Button>
      </div>

      {/* Audit Cycle Info */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardContent className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <ClipboardCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{auditCycle.name}</h3>
                  <Badge variant={cycleClosed ? "secondary" : "default"} className={cycleClosed ? "" : "bg-success text-success-foreground"}>
                    {cycleClosed ? "Closed" : auditCycle.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3 w-3" />
                    {auditCycle.department}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {auditCycle.startDate} → {auditCycle.endDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="flex-1 max-w-sm">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium">Verification Progress</span>
                <span className="text-muted-foreground">{progressPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs">
                <span className="text-success">{auditCycle.verified} verified</span>
                <span className="text-destructive">{auditCycle.missing} missing</span>
                <span className="text-warning">{auditCycle.damaged} damaged</span>
                <span className="text-muted-foreground">{auditCycle.pending} pending</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Yellow Warning Banner */}
      {flaggedCount > 0 && !cycleClosed && (
        <div className="flex items-center gap-4 rounded-xl border border-warning/30 bg-warning/5 p-4 animate-in-fade">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-warning/10">
            <AlertTriangle className="h-5 w-5 text-warning" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-warning">
              {flaggedCount} assets flagged — discrepancy report generated automatically
            </p>
            <p className="text-xs text-warning/70 mt-0.5">
              AI anomaly detection identified suspicious asset movements. Review flagged items below.
            </p>
          </div>
          <Button variant="outline" size="sm" className="border-warning/30 text-warning hover:bg-warning/10">
            <FileText className="h-4 w-4" />
            View Report
          </Button>
        </div>
      )}

      {/* AI Anomaly Detection Panel */}
      {anomalies.length > 0 && !cycleClosed && (
        <Card className="border-0 shadow-sm ring-1 ring-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                <Sparkles className="h-4 w-4 text-destructive" />
              </div>
              <div>
                <CardTitle className="text-base">AI Audit Anomaly Detection</CardTitle>
                <p className="text-xs text-muted-foreground">Suspicious asset movements automatically flagged</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {anomalies.map((anomaly, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-card p-3">
                <ShieldAlert className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-destructive">{anomaly.assetTag}</span>
                    <Badge variant="destructive" className="text-[10px]">{anomaly.severity}</Badge>
                  </div>
                  <p className="text-sm text-foreground mt-1">{anomaly.reason}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Audit Table */}
      <Card className="border-0 shadow-sm ring-1 ring-border">
        <CardHeader>
          <CardTitle className="text-base">Audit Verification Table</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Expected Location</TableHead>
                <TableHead>Actual Location</TableHead>
                <TableHead>Verification Status</TableHead>
                <TableHead>Verified By</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => {
                const config = statusConfig[record.verificationStatus];
                const StatusIcon = config.icon;
                return (
                  <TableRow key={record.id} className={cn(record.anomalyFlagged && "bg-destructive/5")}>
                    <TableCell>
                      <div>
                        <p className="font-mono text-xs font-semibold text-primary">{record.assetTag}</p>
                        <p className="text-sm font-medium mt-0.5">{record.assetName}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {record.expectedLocation}
                      </div>
                    </TableCell>
                    <TableCell>
                      {record.actualLocation ? (
                        <div className={cn(
                          "flex items-center gap-1 text-sm",
                          record.actualLocation !== record.expectedLocation && "text-destructive font-medium"
                        )}>
                          <MapPin className="h-3 w-3" />
                          {record.actualLocation}
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">Not checked</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold", config.badge)}>
                          <StatusIcon className="h-3 w-3" />
                          {record.verificationStatus}
                        </span>
                        {record.anomalyFlagged && (
                          <Badge variant="destructive" className="text-[10px] gap-1">
                            <ShieldAlert className="h-2.5 w-2.5" />
                            Anomaly
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {record.verifiedBy ? (
                        <span className="text-sm">{record.verifiedBy}</span>
                      ) : (
                        <span className="text-muted-foreground text-sm">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {record.verificationStatus === "Pending" && !cycleClosed && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => handleVerify(record.id)}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Verify
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Close Cycle Dialog */}
      <Dialog open={closeDialog} onOpenChange={setCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Close Audit Cycle</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-3">
            <div className="rounded-lg border p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Assets</span>
                <span className="font-semibold">{auditCycle.totalAssets}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Verified</span>
                <span className="font-semibold text-success">{auditCycle.verified}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Missing</span>
                <span className="font-semibold text-destructive">{missingCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Damaged</span>
                <span className="font-semibold text-warning">{damagedCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Anomalies Flagged</span>
                <span className="font-semibold text-destructive">{flaggedCount}</span>
              </div>
            </div>
            {flaggedCount > 0 && (
              <div className="flex items-start gap-2 rounded-lg bg-warning/10 p-3">
                <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                <p className="text-xs text-warning">
                  {flaggedCount} anomalies detected. A discrepancy report will be generated and archived.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCloseDialog(false)}>Cancel</Button>
            <Button onClick={handleCloseCycle}>Confirm & Close Cycle</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Audit;
