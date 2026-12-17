"use client";

import * as React from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Settings,
  Plus,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle2,
  Bell,
} from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "./button";
import { Input } from "./input";
import { Select } from "./select";
import { Badge } from "./badge";
import { Alert } from "./alert";
import { Switch } from "./switch";
import { DataTable } from "./data-table";
import { toKhmerNumerals } from "./date-picker";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./dialog";
import { toast } from "../hooks/use-toast";

export interface DashboardTemplateProps {
  locale?: "km" | "en";
  brandName?: string;
  userName?: string;
  className?: string;
}

type NavSection = "overview" | "orders" | "customers" | "settings";

export function DashboardTemplate({
  locale = "km",
  brandName = "Angkor Admin",
  userName = "nyny168",
  className,
}: DashboardTemplateProps) {
  const isKm = locale === "km";
  const [activeNav, setActiveNav] = React.useState<NavSection>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  // Orders state
  const [orders, setOrders] = React.useState([
    { id: "ORD-201", customer: "Sokha Meas", province: isKm ? "ភ្នំពេញ" : "Phnom Penh", amount: "$240", status: "paid" as const },
    { id: "ORD-202", customer: "Dara Chhim", province: isKm ? "សៀមរាប" : "Siem Reap", amount: "$185", status: "pending" as const },
    { id: "ORD-203", customer: "Bory Keo", province: isKm ? "បាត់ដំបង" : "Battambang", amount: "$420", status: "paid" as const },
    { id: "ORD-204", customer: "Vannak Oum", province: isKm ? "កំពត" : "Kampot", amount: "$95", status: "processing" as const },
  ]);

  const [createOpen, setCreateOpen] = React.useState(false);
  const [newCustomer, setNewCustomer] = React.useState("");
  const [newProvince, setNewProvince] = React.useState("Phnom Penh");
  const [newAmount, setNewAmount] = React.useState("150");

  // Settings switches
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [emailAlerts, setEmailAlerts] = React.useState(true);

  const navItems: Array<{ id: NavSection; label: string; icon: React.ReactNode }> = [
    { id: "overview", label: isKm ? "ទិដ្ឋភាពទូទៅ" : "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "orders", label: isKm ? "ការបញ្ជាទិញ" : "Orders", icon: <ShoppingBag className="h-4 w-4" /> },
    { id: "customers", label: isKm ? "អតិថិជន" : "Customers", icon: <Users className="h-4 w-4" /> },
    { id: "settings", label: isKm ? "ការកំណត់" : "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  const monthlyRevenue = [
    { month: isKm ? "មករា" : "Jan", value: 45 },
    { month: isKm ? "កុម្ភៈ" : "Feb", value: 62 },
    { month: isKm ? "មីនា" : "Mar", value: 54 },
    { month: isKm ? "មេសា" : "Apr", value: 78 },
    { month: isKm ? "ឧសភា" : "May", value: 88 },
    { month: isKm ? "មិថុនា" : "Jun", value: 96 },
  ];

  const columns = [
    { accessorKey: "id", header: isKm ? "លេខកូដ" : "Order ID" },
    { accessorKey: "customer", header: isKm ? "អតិថិជន" : "Customer" },
    { accessorKey: "province", header: isKm ? "ខេត្តក្រុង" : "Province" },
    { accessorKey: "amount", header: isKm ? "ទឹកប្រាក់" : "Amount" },
    {
      accessorKey: "status",
      header: isKm ? "ស្ថានភាព" : "Status",
      cell: ({ row }: any) => {
        const s = row.original.status as "paid" | "pending" | "processing";
        if (s === "paid") {
          return <Badge variant="success" dot>{isKm ? "បានទូទាត់" : "Paid"}</Badge>;
        }
        if (s === "pending") {
          return <Badge variant="warning" dot>{isKm ? "រង់ចាំ" : "Pending"}</Badge>;
        }
        return <Badge variant="info" dot pulse>{isKm ? "កំពុងដំណើរការ" : "Processing"}</Badge>;
      },
    },
  ];

  const handleCreateOrder = () => {
    if (!newCustomer.trim()) {
      toast.error(isKm ? "សូមបញ្ចូលឈ្មោះអតិថិជន" : "Please enter customer name");
      return;
    }
    const nextId = `ORD-${201 + orders.length}`;
    setOrders((prev) => [
      {
        id: nextId,
        customer: newCustomer.trim(),
        province: newProvince,
        amount: `$${newAmount || "100"}`,
        status: "paid" as const,
      },
      ...prev,
    ]);
    setNewCustomer("");
    setCreateOpen(false);
    toast.success(isKm ? `បានបង្កើតការបញ្ជាទិញ ${nextId}` : `Created order ${nextId}`);
  };

  const fmtNum = (val: string | number) => (isKm ? toKhmerNumerals(val) : String(val));

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
            A
          </span>
          <span className="font-bold text-sm tracking-tight text-foreground">{brandName}</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-xl border border-border bg-muted/40 p-3 flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary uppercase">
          {userName.slice(0, 2)}
        </span>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-foreground truncate">@{userName}</div>
          <div className="text-[11px] text-muted-foreground truncate">
            {isKm ? "អ្នកគ្រប់គ្រង" : "Workspace Admin"}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "relative flex min-h-[640px] w-full overflow-hidden rounded-2xl border border-border bg-background shadow-lg",
        className
      )}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 border-r border-border bg-card/60">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="absolute inset-0 z-40 flex bg-black/40 lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setMobileSidebarOpen(false);
          }}
        >
          <div className="relative w-64 max-w-[80%] bg-card border-r border-border h-full shadow-xl">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card/40 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-8 w-8"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open navigation"
              animated={false}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-base sm:text-lg font-bold leading-snug text-foreground">
                {navItems.find((n) => n.id === activeNav)?.label}
              </h2>
              <p className="text-xs text-muted-foreground hidden sm:block">
                {isKm ? `សូមស្វាគមន៍, @${userName}` : `Welcome back, @${userName}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              animated={false}
              aria-label="Notifications"
              onClick={() =>
                toast.info(isKm ? "គ្មានដំណឹងថ្មីទេ" : "You're all caught up!")
              }
            >
              <Bell className="h-4 w-4" />
            </Button>

            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                  {isKm ? "ការបញ្ជាទិញថ្មី" : "New Order"}
                </Button>
              </DialogTrigger>
              <DialogContent size="sm">
                <DialogHeader>
                  <DialogTitle>{isKm ? "បង្កើតការបញ្ជាទិញថ្មី" : "Create New Order"}</DialogTitle>
                  <DialogDescription>
                    {isKm
                      ? "បញ្ចូលព័ត៌មានអតិថិជនដើម្បីបន្ថែមក្នុងតារាង។"
                      : "Enter customer details to add a live order row."}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <Input
                    label={isKm ? "ឈ្មោះអតិថិជន" : "Customer Name"}
                    placeholder="nyny168"
                    value={newCustomer}
                    onChange={(e) => setNewCustomer(e.target.value)}
                    required
                    requiredIndicator
                  />
                  <Select
                    label={isKm ? "ខេត្តក្រុង" : "Province"}
                    value={newProvince}
                    onChange={setNewProvince}
                    locale={locale}
                    options={[
                      { value: "Phnom Penh", label: isKm ? "ភ្នំពេញ" : "Phnom Penh" },
                      { value: "Siem Reap", label: isKm ? "សៀមរាប" : "Siem Reap" },
                      { value: "Battambang", label: isKm ? "បាត់ដំបង" : "Battambang" },
                    ]}
                  />
                  <Input
                    label={isKm ? "ទឹកប្រាក់ ($)" : "Amount ($)"}
                    type="number"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                  />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">{isKm ? "បោះបង់" : "Cancel"}</Button>
                  </DialogClose>
                  <Button onClick={handleCreateOrder}>{isKm ? "រក្សាទុក" : "Create"}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Main Workspace Body */}
        <div className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto">
          {activeNav === "settings" ? (
            <div className="max-w-lg space-y-5">
              <Alert
                variant="info"
                title={isKm ? "ការកំណត់ផ្ទាំងគ្រប់គ្រង" : "Workspace Settings"}
                description={
                  isKm
                    ? "ការផ្លាស់ប្តូរទាំងនេះអនុវត្តភ្លាមៗនៅក្នុងគម្រោងរបស់អ្នក។"
                    : "Changes apply immediately to your active workspace."
                }
              />
              <div className="rounded-xl border border-border bg-card p-5 space-y-4">
                <Switch
                  checked={autoBackup}
                  onCheckedChange={setAutoBackup}
                  label={isKm ? "បម្រុងទុកទិន្នន័យស្វ័យប្រវត្តិ" : "Automated Daily Backups"}
                  description={isKm ? "រក្សាទុកទិន្នន័យប្រចាំថ្ងៃនៅម៉ោង ០២:០០។" : "Snapshot database daily at 02:00 ICT."}
                />
                <Switch
                  checked={emailAlerts}
                  onCheckedChange={setEmailAlerts}
                  label={isKm ? "ជូនដំណឹងតាមអ៊ីមែល" : "Order Email Alerts"}
                  description={isKm ? "ទទួលដំណឹងពេលមានការបញ្ជាទិញថ្មី។" : "Receive email alerts when new orders arrive."}
                />
                <div className="pt-2">
                  <Button
                    size="sm"
                    onClick={() => toast.success(isKm ? "រក្សាទុកការកំណត់ជោគជ័យ" : "Settings saved!")}
                  >
                    {isKm ? "រក្សាទុក" : "Save Preferences"}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{isKm ? "ចំណូលសរុប" : "Total Revenue"}</span>
                    <DollarSign className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-2xl font-extrabold">${fmtNum("12,480")}</div>
                  <Badge variant="success">+{fmtNum("14.2")}%</Badge>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{isKm ? "ការបញ្ជាទិញសរុប" : "Total Orders"}</span>
                    <ShoppingBag className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-2xl font-extrabold">{fmtNum(orders.length)}</div>
                  <Badge variant="info">{isKm ? "កំពុងសកម្ម" : "Live"}</Badge>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{isKm ? "កំពុងរង់ចាំ" : "Pending"}</span>
                    <Clock className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="text-2xl font-extrabold">
                    {fmtNum(orders.filter((o) => o.status === "pending").length)}
                  </div>
                  <Badge variant="warning">{isKm ? "ត្រូវពិនិត្យ" : "Needs review"}</Badge>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{isKm ? "អត្រាសម្រេច" : "Completion"}</span>
                    <TrendingUp className="h-4 w-4 text-success" />
                  </div>
                  <div className="text-2xl font-extrabold">{fmtNum("98.4")}%</div>
                  <Badge variant="success" dot>{isKm ? "ល្អប្រសើរ" : "Healthy"}</Badge>
                </div>
              </div>

              {/* Revenue Bar Chart + Recent Highlights */}
              {activeNav === "overview" && (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                  <div className="xl:col-span-2 rounded-xl border border-border bg-card p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold">{isKm ? "ចំណូលប្រចាំខែ" : "Monthly Revenue"}</h3>
                      <Badge variant="secondary">{fmtNum("2026")}</Badge>
                    </div>
                    <div className="flex items-end justify-between gap-2 h-36 pt-4">
                      {monthlyRevenue.map((bar) => (
                        <div key={bar.month} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                          <div
                            className="w-full max-w-[40px] rounded-t-md bg-primary/85 hover:bg-primary transition-colors"
                            style={{ height: `${bar.value}%` }}
                            title={`${bar.month}: ${bar.value}%`}
                          />
                          <span className="text-[11px] text-muted-foreground">{bar.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                    <h3 className="text-sm font-bold">{isKm ? "សកម្មភាពថ្មីៗ" : "Recent Activity"}</h3>
                    <div className="space-y-3 text-xs">
                      {orders.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-start gap-2.5 border-b border-border/60 pb-2.5 last:border-0 last:pb-0">
                          <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate">{item.customer}</p>
                            <p className="text-muted-foreground truncate">
                              {item.id} · {item.province} · {item.amount}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Live Orders DataTable */}
              <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-3">
                <h3 className="text-sm font-bold">
                  {isKm ? "តារាងការបញ្ជាទិញថ្មីៗ" : "Recent Orders"}
                </h3>
                <DataTable columns={columns} data={orders} locale={locale} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
