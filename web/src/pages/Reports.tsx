import { useMemo } from "react";
import {
  BarChart3,
  TrendingUp,
  Wrench,
  AlertCircle,
  Zap,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type MaintenanceDueAsset = {
  tag: string;
  name: string;
  reason: string;
  daysUntilDue: number;
};

// Minimal, self-contained mock to keep the page buildable.
// (Replace with real API/data later.)
const mockMaintenanceDueAssets: MaintenanceDueAsset[] = [
  { tag: "AST-1042", name: "Laptop - Sales", daysUntilDue: 5, reason: "Battery health check" },
  { tag: "AST-1088", name: "Projector - Room A", daysUntilDue: 18, reason: "Lamp replacement" },
  { tag: "AST-1201", name: "Router - Floor 2", daysUntilDue: 28, reason: "Firmware update" },
];


const Reports = () => {
  const maintenanceDueAssets = useMemo(() => mockMaintenanceDueAssets, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View maintenance status and usage summary.
        </p>
      </div>

      {/* Maintenance Due / Nearing Retirement */}
      <div className="rounded-xl border border-border/60 p-4">
        <Card className="border-0 shadow-sm ring-1 ring-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                <Wrench className="h-4 w-4 text-destructive" />
              </div>
              <CardTitle className="text-base">Due for Maintenance</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {maintenanceDueAssets.map((asset) => (
              <div
                key={asset.tag}
                className="rounded-lg border p-3 bg-card"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {asset.tag}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      asset.daysUntilDue <= 7 && "border-destructive/30 text-destructive",
                      asset.daysUntilDue > 7 && asset.daysUntilDue <= 20 && "border-warning/30 text-warning",
                      asset.daysUntilDue > 20 && "border-muted-foreground/30 text-muted-foreground"
                    )}
                  >
                    {asset.daysUntilDue}d
                  </Badge>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{asset.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Zap className="h-3 w-3" />
                  {asset.reason}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total Assets", value: "204", icon: BarChart3, color: "text-primary bg-primary/10" },
          { label: "Avg Utilization", value: "76%", icon: TrendingUp, color: "text-success bg-success/10" },
          { label: "Pending Maintenance", value: "6", icon: Wrench, color: "text-warning bg-warning/10" },
          { label: "Overdue Returns", value: "3", icon: AlertCircle, color: "text-destructive bg-destructive/10" },
        ].map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm ring-1 ring-border">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;

