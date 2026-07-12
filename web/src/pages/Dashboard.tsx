import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  PackageCheck,
  CalendarCheck,
  ArrowLeftRight,
  Clock,
  AlertTriangle,
  Plus,
  CalendarPlus,
  FileText,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Wrench,
  ChevronRight,
  Activity,
  CheckCircle,
  ClipboardCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { activityLogs, assets } from "@/data/mockData";
import { predictMaintenanceRisk, formatRelativeTime } from "@/lib/ai";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  PackageCheck,
  CalendarCheck,
  Wrench,
  ArrowLeftRight,
  AlertTriangle,
  CheckCircle,
  ClipboardCheck,
  Sparkles,
};

const metrics = [
  { label: "Available", value: 128, icon: Package, color: "text-success", bg: "bg-success/10", trend: "+12", trendUp: true },
  { label: "Allocated", value: 76, icon: PackageCheck, color: "text-primary", bg: "bg-primary/10", trend: "+8", trendUp: true },
  { label: "Active Bookings", value: 9, icon: CalendarCheck, color: "text-warning", bg: "bg-warning/10", trend: "+3", trendUp: true },
  { label: "Pending Transfers", value: 3, icon: ArrowLeftRight, color: "text-destructive", bg: "bg-destructive/10", trend: "-1", trendUp: false },
  { label: "Upcoming Returns", value: 12, icon: Clock, color: "text-purple-600", bg: "bg-purple-500/10", trend: "+5", trendUp: true },
];

const quickActions = [
  { label: "Register Asset", icon: Plus, path: "/assets", color: "bg-primary" },
  { label: "Book Resource", icon: CalendarPlus, path: "/booking", color: "bg-success" },
  { label: "Raise Requests", icon: FileText, path: "/allocation", color: "bg-warning" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [expandedActivity, setExpandedActivity] = useState(3);

  // AI Predictive maintenance - flag high risk assets
  const highRiskAssets = assets
    .map((a) => ({ asset: a, prediction: predictMaintenanceRisk(a) }))
    .filter((item) => item.prediction.risk === "High")
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <div className="flex items-center gap-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4 animate-in-fade">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
          <AlertTriangle className="h-5 w-5 text-destructive" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-destructive">
            3 assets overdue for return — flagged for follow-up
          </p>
          <p className="text-xs text-destructive/70 mt-0.5">
            Immediate action required. Contact assigned employees to schedule returns.
          </p>
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => navigate("/allocation")}
          className="shrink-0"
        >
          Review Now
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {metrics.map((metric, i) => (
          <Card
            key={metric.label}
            className="overflow-hidden border-0 shadow-sm ring-1 ring-border animate-in-fade"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", metric.bg)}>
                  <metric.icon className={cn("h-5 w-5", metric.color)} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  metric.trendUp ? "text-success" : "text-destructive"
                )}>
                  {metric.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {metric.trend}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{metric.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        {quickActions.map((action) => (
          <Button
            key={action.label}
            onClick={() => navigate(action.path)}
            className="gap-2"
            size="lg"
          >
            <div className={cn("flex h-5 w-5 items-center justify-center rounded", action.color)}>
              <action.icon className="h-3.5 w-3.5 text-white" />
            </div>
            {action.label}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity Feed */}
        <Card className="lg:col-span-2 border-0 shadow-sm ring-1 ring-border">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">Latest actions across the organization</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate("/notifications")}>
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-1">
            {activityLogs.slice(0, expandedActivity).map((log) => {
              const IconComp = iconMap[log.icon] || Activity;
              const colorMap: Record<string, string> = {
                allocation: "text-primary bg-primary/10",
                booking: "text-success bg-success/10",
                maintenance: "text-warning bg-warning/10",
                transfer: "text-purple-600 bg-purple-500/10",
                alert: "text-destructive bg-destructive/10",
                approval: "text-success bg-success/10",
                audit: "text-blue-600 bg-blue-500/10",
              };
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-3 rounded-lg p-3 hover:bg-muted/50 transition-colors animate-slide-right"
                >
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", colorMap[log.type])}>
                    <IconComp className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{log.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{log.actor}</span>
                      <span className="text-xs text-muted-foreground/50">•</span>
                      <span className="text-xs text-muted-foreground">{formatRelativeTime(log.timestamp)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            {expandedActivity < activityLogs.length && (
              <Button
                variant="ghost"
                className="w-full mt-2"
                onClick={() => setExpandedActivity(activityLogs.length)}
              >
                Show {activityLogs.length - expandedActivity} more activities
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </CardContent>
        </Card>

        {/* AI Predictive Maintenance */}
        <Card className="border-0 shadow-sm ring-1 ring-border bg-gradient-to-br from-card to-primary/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">AI Predictive Alerts</CardTitle>
                <p className="text-xs text-muted-foreground">Assets predicted to fail soon</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {highRiskAssets.map((item) => (
              <div
                key={item.asset.id}
                className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 cursor-pointer hover:bg-destructive/10 transition-colors"
                onClick={() => navigate("/maintenance")}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-destructive">{item.asset.tag}</span>
                  <Badge variant="destructive" className="text-[10px]">High Risk</Badge>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{item.asset.name}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.prediction.reason}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-destructive">
                  <Wrench className="h-3 w-3" />
                  Predicted failure in ~{item.prediction.daysUntilFailure} days
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/maintenance")}
            >
              View Maintenance Board
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
