import { useState, useMemo } from "react";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  CalendarCheck,
  Info,
  ShieldAlert,
  PackageCheck,
  ArrowLeftRight,
  Wrench,
  ClipboardCheck,
  Sparkles,
  Check,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { activityLogs, notifications as initialNotifications } from "@/data/mockData";
import { formatRelativeTime } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Notification } from "@/types";

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  alert: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  approval: { icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
  booking: { icon: CalendarCheck, color: "text-primary", bg: "bg-primary/10" },
  info: { icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  warning: { icon: ShieldAlert, color: "text-warning", bg: "bg-warning/10" },
};

const logIconMap: Record<string, React.ElementType> = {
  PackageCheck,
  CalendarCheck,
  Wrench,
  ArrowLeftRight,
  AlertTriangle,
  CheckCircle,
  ClipboardCheck,
  Sparkles,
};

const logColorMap: Record<string, string> = {
  allocation: "text-primary bg-primary/10",
  booking: "text-success bg-success/10",
  maintenance: "text-warning bg-warning/10",
  transfer: "text-purple-600 bg-purple-500/10",
  alert: "text-destructive bg-destructive/10",
  approval: "text-success bg-success/10",
  audit: "text-blue-600 bg-blue-500/10",
};

const Notifications = () => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [logFilter, setLogFilter] = useState<string>("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = useMemo(() => {
    if (activeTab === "all") return notifications;
    if (activeTab === "alerts") return notifications.filter((n) => n.type === "alert" || n.type === "warning");
    if (activeTab === "approvals") return notifications.filter((n) => n.type === "approval");
    if (activeTab === "bookings") return notifications.filter((n) => n.type === "booking");
    return notifications;
  }, [notifications, activeTab]);

  const filteredLogs = useMemo(() => {
    if (logFilter === "all") return activityLogs;
    return activityLogs.filter((l) => l.type === logFilter);
  }, [logFilter]);

  const handleMarkRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold">Notifications & Activity Logs</h2>
            {unreadCount > 0 && (
              <Badge className="bg-destructive text-destructive-foreground">{unreadCount} new</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Stay updated on alerts, approvals, bookings, and activity across the organization.
          </p>
        </div>
        <Button variant="outline" onClick={handleMarkAllRead} className="gap-2">
          <Check className="h-4 w-4" />
          Mark All Read
        </Button>
      </div>

      <Tabs defaultValue="notifications">
        <TabsList>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="logs" className="gap-2">
            <ClipboardCheck className="h-4 w-4" />
            Activity Logs
          </TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-4 space-y-4">
          {/* Notification Filter Tabs */}
          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All" },
              { key: "alerts", label: "Alerts" },
              { key: "approvals", label: "Approvals" },
              { key: "bookings", label: "Bookings" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Notification List */}
          <div className="space-y-2">
            {filteredNotifications.map((notif) => {
              const config = typeConfig[notif.type];
              const Icon = config.icon;
              return (
                <Card
                  key={notif.id}
                  className={cn(
                    "border-0 shadow-sm ring-1 ring-border transition-all cursor-pointer",
                    !notif.read && "ring-primary/30 bg-primary/[0.02]"
                  )}
                  onClick={() => handleMarkRead(notif.id)}
                >
                  <CardContent className="flex items-start gap-3 p-4">
                    <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.bg)}>
                      <Icon className={cn("h-5 w-5", config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">{notif.title}</p>
                        {!notif.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{notif.message}</p>
                      <p className="text-xs text-muted-foreground/70 mt-1">{formatRelativeTime(notif.timestamp)}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            {filteredNotifications.length === 0 && (
              <Card className="border-0 shadow-sm ring-1 ring-border">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <Bell className="h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm font-medium mt-3">No notifications</p>
                  <p className="text-xs text-muted-foreground mt-1">You're all caught up</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Activity Logs Tab */}
        <TabsContent value="logs" className="mt-4 space-y-4">
          {/* Log Filter Tabs */}
          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All" },
              { key: "alert", label: "Alerts" },
              { key: "approval", label: "Approvals" },
              { key: "booking", label: "Bookings" },
              { key: "allocation", label: "Allocations" },
              { key: "transfer", label: "Transfers" },
              { key: "maintenance", label: "Maintenance" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setLogFilter(tab.key)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                  logFilter === tab.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Log List */}
          <Card className="border-0 shadow-sm ring-1 ring-border">
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredLogs.map((log) => {
                  const Icon = logIconMap[log.icon] || Info;
                  return (
                    <div
                      key={log.id}
                      className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors animate-slide-right"
                    >
                      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", logColorMap[log.type])}>
                        <Icon className="h-4 w-4" />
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Notifications;
