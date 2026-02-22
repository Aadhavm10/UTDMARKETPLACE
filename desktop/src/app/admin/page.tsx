"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { EmptyState } from "@/components/EmptyState";
import { formatRelativeDate } from "@backend/utils";
import { REPORT_REASONS } from "@backend/constants";
import type { AdminStats, Report } from "@backend/types";
import { Users, Package, MessageSquare, AlertTriangle, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export default function AdminPage() {
  const queryClient = useQueryClient();

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["admin-stats"],
    queryFn: () => fetch("/api/admin/stats").then((r) => r.json()),
  });

  const { data: reports, isLoading: reportsLoading } = useQuery<Report[]>({
    queryKey: ["admin-reports"],
    queryFn: () => fetch("/api/admin/reports").then((r) => r.json()),
  });

  const resolveMutation = useMutation({
    mutationFn: async ({
      id,
      status,
      action,
    }: {
      id: string;
      status: string;
      action?: string;
    }) => {
      const res = await fetch(`/api/admin/reports/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, action }),
      });
      if (!res.ok) throw new Error();
    },
    onSuccess: () => {
      toast.success("Report resolved");
      queryClient.invalidateQueries({ queryKey: ["admin-reports"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: () => toast.error("Failed to resolve report"),
  });

  if (statsLoading || reportsLoading) return <LoadingSpinner className="min-h-screen" />;

  const statCards = [
    { label: "Total Users", value: stats?.total_users, icon: Users },
    { label: "Active Listings", value: stats?.active_listings, icon: Package },
    { label: "Listings Today", value: stats?.listings_today, icon: Package },
    { label: "Total Messages", value: stats?.total_messages, icon: MessageSquare },
    { label: "Pending Reports", value: stats?.pending_reports, icon: AlertTriangle },
    { label: "Total Sold", value: stats?.total_sold, icon: ShoppingBag },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {statCards.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <s.icon className="mx-auto mb-1 h-5 w-5 text-muted-foreground" />
              <p className="text-2xl font-bold">{s.value ?? 0}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Reports</CardTitle>
        </CardHeader>
        <CardContent>
          {!reports?.length ? (
            <EmptyState title="No pending reports" />
          ) : (
            <div className="divide-y">
              {reports.map((report) => (
                <div key={report.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">
                        {report.target_type}
                      </Badge>
                      <Badge variant="outline">
                        {REPORT_REASONS.find((r) => r.value === report.reason)?.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeDate(report.created_at)}
                      </span>
                    </div>
                    {report.details && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {report.details}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        resolveMutation.mutate({ id: report.id, status: "dismissed" })
                      }
                    >
                      Dismiss
                    </Button>
                    {report.target_type === "listing" && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() =>
                          resolveMutation.mutate({
                            id: report.id,
                            status: "action_taken",
                            action: "remove_listing",
                          })
                        }
                      >
                        Remove
                      </Button>
                    )}
                    {report.target_type === "user" && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() =>
                          resolveMutation.mutate({
                            id: report.id,
                            status: "action_taken",
                            action: "ban_user",
                          })
                        }
                      >
                        Ban User
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
