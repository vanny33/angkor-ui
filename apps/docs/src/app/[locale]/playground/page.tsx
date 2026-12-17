"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useTranslation } from "@/components/translation-provider";
import { useTheme } from "@/components/theme-provider";
import {
  Button,
  Input,
  Select,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  toast,
  DataTable,
  KhmerDatePicker,
  toKhmerNumerals,
  Checkbox,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  RadioGroup,
  Switch,
  Badge,
  Alert
} from "@angkor-ui/react";
import {
  LayoutDashboard,
  User,
  Settings,
  Bell,
  Trash,
  HelpCircle,
  Plus,
  Calendar,
  MapPin,
  Layers,
  Palette
} from "lucide-react";

export default function PlaygroundPage() {
  const { locale } = useTranslation();
  const { theme } = useTheme();
  const isKm = locale === "km";

  // Tab 1 States: Data Table, Select Filter, Khmer Date Picker, Add Booking Modal
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [bookings, setBookings] = useState([
    { id: "B-101", customer: "Sophal Keo", provinceKey: "phnom-penh", province: "ភ្នំពេញ (Phnom Penh)", status: "confirmed" as const, date: "២០២៦-០៨-២៩" },
    { id: "B-102", customer: "Dara Oum", provinceKey: "siem-reap", province: "សៀមរាប (Siem Reap)", status: "pending" as const, date: "២០២៦-០៨-៣០" },
    { id: "B-103", customer: "Bory Sok", provinceKey: "battambang", province: "បាត់ដំបង (Battambang)", status: "confirmed" as const, date: "២០២៦-០៩-០១" },
    { id: "B-104", customer: "Channary Meas", provinceKey: "phnom-penh", province: "ភ្នំពេញ (Phnom Penh)", status: "completed" as const, date: "២០២៦-០៩-០៣" },
    { id: "B-105", customer: "Vannak Chea", provinceKey: "siem-reap", province: "សៀមរាប (Siem Reap)", status: "pending" as const, date: "២០២៦-០៩-០៥" },
  ]);
  const [addOpen, setAddOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState("");
  const [newProvince, setNewProvince] = useState("phnom-penh");
  
  // Tab 2 States: User settings form
  const [username, setUsername] = useState("");
  const [acceptMarketing, setAcceptMarketing] = useState<boolean | "indeterminate">(false);
  const [planType, setPlanType] = useState("free");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [khmerNumeralsPref, setKhmerNumeralsPref] = useState(true);

  // Tab 3 States: Dialog and Toast buttons
  const [customToastText, setCustomToastText] = useState("");

  const provinceLabelsMap: Record<string, string> = {
    "phnom-penh": "ភ្នំពេញ (Phnom Penh)",
    "siem-reap": "សៀមរាប (Siem Reap)",
    "battambang": "បាត់ដំបង (Battambang)",
  };

  const filteredBookings = React.useMemo(() => {
    if (!selectedProvince) return bookings;
    return bookings.filter((row) => row.provinceKey === selectedProvince);
  }, [bookings, selectedProvince]);

  const handleAddBooking = () => {
    if (!newCustomer.trim()) {
      toast.error(isKm ? "សូមបញ្ចូលឈ្មោះអតិថិជន" : "Please enter a customer name");
      return;
    }
    const nextNum = 101 + bookings.length;
    const todayIso = new Date().toISOString().slice(0, 10);
    const created = {
      id: `B-${nextNum}`,
      customer: newCustomer.trim(),
      provinceKey: newProvince || "phnom-penh",
      province: provinceLabelsMap[newProvince || "phnom-penh"],
      status: "confirmed" as const,
      date: toKhmerNumerals(todayIso),
    };
    setBookings((prev) => [created, ...prev]);
    setNewCustomer("");
    setAddOpen(false);
    toast.success(
      isKm
        ? `បានបន្ថែមការកក់ ${created.id} សម្រាប់ ${created.customer}`
        : `Added booking ${created.id} for ${created.customer}`
    );
  };

  const formattedSelectedDate = selectedDate
    ? isKm
      ? toKhmerNumerals(selectedDate.toISOString().slice(0, 10))
      : selectedDate.toISOString().slice(0, 10)
    : isKm
    ? "មិនបានជ្រើសរើស"
    : "Any date";

  const columns = [
    { accessorKey: "id", header: locale === "km" ? "លេខកូដ" : "Booking ID" },
    { accessorKey: "customer", header: locale === "km" ? "អតិថិជន" : "Customer" },
    { accessorKey: "province", header: locale === "km" ? "ខេត្តក្រុង" : "Province" },
    {
      accessorKey: "status",
      header: locale === "km" ? "ស្ថានភាព" : "Status",
      cell: ({ row }: any) => {
        const status = row.original.status as "confirmed" | "pending" | "completed";
        if (status === "confirmed") {
          return (
            <Badge variant="success" dot pulse>
              {isKm ? "បានបញ្ជាក់" : "Confirmed"}
            </Badge>
          );
        }
        if (status === "pending") {
          return (
            <Badge variant="warning" dot>
              {isKm ? "កំពុងរង់ចាំ" : "Pending"}
            </Badge>
          );
        }
        return (
          <Badge variant="info" dot>
            {isKm ? "បានបញ្ចប់" : "Completed"}
          </Badge>
        );
      },
    },
    { accessorKey: "date", header: locale === "km" ? "កាលបរិច្ឆេទ" : "Date" },
  ];

  const provinceOptions = [
    { value: "phnom-penh", label: locale === "km" ? "ភ្នំពេញ (Phnom Penh)" : "Phnom Penh" },
    { value: "siem-reap", label: locale === "km" ? "សៀមរាប (Siem Reap)" : "Siem Reap" },
    { value: "battambang", label: locale === "km" ? "បាត់ដំបង (Battambang)" : "Battambang" },
  ];

  const planOptions = [
    { value: "free", label: locale === "km" ? "ឥតគិតថ្លៃ (Free Plan)" : "Free Plan", description: locale === "km" ? "ចូលប្រើប្រាស់សមាសភាគមូលដ្ឋាន" : "Basic layout features only" },
    { value: "pro", label: locale === "km" ? "គម្រោងប្រូ (Pro Plan)" : "Pro Plan", description: locale === "km" ? "ចូលប្រើប្រាស់សមាសភាគនិងគំរូទាំងអស់" : "Get custom styling templates" },
  ];

  const triggerToastAlert = (type: "success" | "error" | "warning") => {
    const text = customToastText || (locale === "km" ? "សកម្មភាពបានជោគជ័យ!" : "Action triggered successfully!");
    if (type === "success") {
      toast.success(text);
    } else if (type === "error") {
      toast.error(text);
    } else {
      toast({
        title: locale === "km" ? "ដំណឹងព្រមាន" : "Warning Alert",
        description: text,
        variant: "warning",
      });
    }
  };

  const triggerPromiseToast = () => {
    const savePromise = new Promise((resolve) => setTimeout(resolve, 2000));
    toast.promise(savePromise, {
      loading: locale === "km" ? "កំពុងរក្សាទុកការកំណត់..." : "Saving preferences...",
      success: locale === "km" ? "រក្សាទុកទទួលបានជោគជ័យ! 🇰🇭" : "Preferences saved successfully!",
      error: locale === "km" ? "រក្សាទុកបរាជ័យ" : "Failed to save configuration."
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Page title */}
        <div className="space-y-2 border-b border-border pb-4">
          <h1 className="text-3xl font-black tracking-tight leading-snug">
            {locale === "km" ? "កន្លែងសាកល្បង Angkor UI" : "Angkor UI Workspace Playground"}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {locale === "km" 
              ? "សាកល្បងនិងវាយតម្លៃសមាសភាគទាំង ១០ របស់ Angkor UI រួមបញ្ចូលគ្នាក្នុងផ្ទាំងបញ្ជាដ៏ស្រស់ស្អាតតែមួយ។"
              : "Interact with all 10 Angkor UI components side-by-side in this comprehensive sandbox app."}
          </p>
        </div>

        {/* Compound Tabs Component containing Showcase Dashboard */}
        <Tabs defaultValue="overview" variant="pill" className="w-full">
          <TabsList className="bg-muted p-1 border border-border rounded-lg inline-flex w-full sm:w-auto overflow-x-auto justify-start mb-6">
            <TabsTrigger value="overview">
              <span className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" />
                {locale === "km" ? "ផ្ទាំងសរុប (Overview)" : "Overview Dashboard"}
              </span>
            </TabsTrigger>
            <TabsTrigger value="profile">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {locale === "km" ? "ការកំណត់គណនី" : "User Preferences"}
              </span>
            </TabsTrigger>
            <TabsTrigger value="alerts">
              <span className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                {locale === "km" ? "ដំណឹងនិងផ្ទាំងសារ" : "Modals & Toasts"}
              </span>
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: OVERVIEW DASHBOARD */}
          <TabsContent value="overview" className="space-y-6">
            {/* KPI Stats Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{isKm ? "ការកក់សរុប" : "Total Bookings"}</span>
                  <Layers className="h-4 w-4 text-primary" />
                </div>
                <div className="text-2xl font-extrabold text-foreground">
                  {isKm ? toKhmerNumerals(bookings.length) : bookings.length}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{isKm ? "លទ្ធផលតម្រង" : "Matching Rows"}</span>
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div className="text-2xl font-extrabold text-foreground">
                  {isKm ? toKhmerNumerals(filteredBookings.length) : filteredBookings.length}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{isKm ? "កាលបរិច្ឆេទជ្រើសរើស" : "Selected Date"}</span>
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div className="text-base sm:text-lg font-bold text-foreground truncate">
                  {formattedSelectedDate}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{isKm ? "ស្បែកពណ៌សកម្ម" : "Active Theme"}</span>
                  <Palette className="h-4 w-4 text-primary" />
                </div>
                <div className="text-base sm:text-lg font-bold text-primary capitalize truncate">
                  {theme.replace("-", " ")}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              
              {/* Left Control Panel */}
              <div className="bg-card border border-border p-6 rounded-xl space-y-6 shadow-sm">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Settings className="h-4.5 w-4.5 text-primary" />
                  {locale === "km" ? "តម្រងស្វែងរក" : "Filter Settings"}
                </h3>
                
                {/* Select Component */}
                <Select
                  label={locale === "km" ? "ជ្រើសរើសខេត្តក្រុង" : "Filter by Province"}
                  options={provinceOptions}
                  value={selectedProvince}
                  onChange={setSelectedProvince}
                  searchable
                  clearable
                  locale={locale}
                />

                {/* Date Picker Component */}
                <KhmerDatePicker
                  label={locale === "km" ? "ជ្រើសរើសកាលបរិច្ឆេទ" : "Filter by Date"}
                  mode="single"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  locale={locale}
                  useKhmerNumerals={locale === "km"}
                />

                <div className="pt-2 flex flex-col gap-2">
                  <Button 
                    className="w-full"
                    onClick={() => {
                      toast.success(
                        locale === "km"
                          ? `បានអនុវត្តតម្រងស្វែងរក (${filteredBookings.length} ធាតុ)`
                          : `Filter applied (${filteredBookings.length} entries)`
                      );
                    }}
                  >
                    {locale === "km" ? "អនុវត្ត" : "Apply Filters"}
                  </Button>
                  {selectedProvince && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setSelectedProvince("")}
                    >
                      {locale === "km" ? "សម្អាតតម្រង" : "Reset Filters"}
                    </Button>
                  )}
                </div>
              </div>

              {/* Data Table Panel */}
              <div className="lg:col-span-2 bg-card border border-border p-6 rounded-xl shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-bold">
                      {locale === "km" ? "បញ្ជីកក់កន្លែង (Active Bookings)" : "Active Bookings Table"}
                    </h3>
                    <span className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-semibold">
                      {filteredBookings.length} {locale === "km" ? "ធាតុ" : "entries"}
                    </span>
                  </div>

                  {/* Quick Add Booking Dialog */}
                  <Dialog open={addOpen} onOpenChange={setAddOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                        {isKm ? "បន្ថែមការកក់" : "New Booking"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent size="sm">
                      <DialogHeader>
                        <DialogTitle>{isKm ? "បង្កើតការកក់ថ្មី" : "Create New Booking"}</DialogTitle>
                        <DialogDescription>
                          {isKm
                            ? "បំពេញព័ត៌មានអតិថិជន ដើម្បីបន្ថែមជួរថ្មីទៅក្នុងតារាងភ្លាមៗ។"
                            : "Add a customer record directly into the live DataTable."}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-2">
                        <Input
                          label={isKm ? "ឈ្មោះអតិថិជន" : "Customer Name"}
                          placeholder={isKm ? "ឧ. សុខា វណ្ណា" : "e.g. Sokha Vanna"}
                          value={newCustomer}
                          onChange={(e) => setNewCustomer(e.target.value)}
                          required
                          requiredIndicator
                        />
                        <Select
                          label={isKm ? "ខេត្តក្រុង" : "Province"}
                          options={provinceOptions}
                          value={newProvince}
                          onChange={setNewProvince}
                          locale={locale}
                        />
                      </div>
                      <DialogFooter className="gap-2">
                        <DialogClose asChild>
                          <Button variant="outline">{isKm ? "បោះបង់" : "Cancel"}</Button>
                        </DialogClose>
                        <Button onClick={handleAddBooking}>
                          {isKm ? "រក្សាទុក" : "Add Booking"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                
                {/* Data Table Component */}
                <DataTable
                  columns={columns}
                  data={filteredBookings}
                  locale={locale}
                />
              </div>

            </div>
          </TabsContent>

          {/* TAB 2: USER PREFERENCES */}
          <TabsContent value="profile" className="max-w-2xl mx-auto bg-card border border-border p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
            <div className="border-b border-border pb-4">
              <h3 className="text-lg font-bold">
                {locale === "km" ? "គណនីនិងការជាវ" : "Account Configuration"}
              </h3>
              <p className="text-muted-foreground text-xs">
                {locale === "km" ? "បញ្ចូលព័ត៌មាននិងជ្រើសរើសប្រភេទគម្រោងជាវរបស់អ្នក។" : "Manage billing plans and details."}
              </p>
            </div>

            {/* Input Component */}
            <Input
              label={locale === "km" ? "ឈ្មោះអ្នកប្រើប្រាស់" : "Username"}
              placeholder="nyny168"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              requiredIndicator
              maxLength={20}
              required
            />

            {/* Radio Group Component */}
            <RadioGroup
              label={locale === "km" ? "ជ្រើសរើសប្រភេទគម្រោងជាវ" : "Select Subscription Plan"}
              options={planOptions}
              value={planType}
              onValueChange={setPlanType}
              cardStyle
            />

            {/* Switch Toggles */}
            <div className="space-y-4 rounded-lg border border-border bg-muted/20 p-4">
              <Switch
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
                label={isKm ? "ការផ្ទៀងផ្ទាត់ ២ ជំហាន (2FA)" : "Two-Factor Authentication (2FA)"}
                description={isKm ? "បន្ថែមស្រទាប់សុវត្ថិភាពបន្ថែមសម្រាប់គណនីរបស់អ្នក។" : "Add an extra layer of security to your workspace."}
              />
              <Switch
                size="sm"
                checked={khmerNumeralsPref}
                onCheckedChange={setKhmerNumeralsPref}
                label={isKm ? "បង្ហាញលេខខ្មែរដោយស្វ័យប្រវត្តិ (០-៩)" : "Prefer Khmer Numerals (០-៩)"}
                description={isKm ? "បំប្លែងលេខកាលបរិច្ឆេទ និងតួលេខស្ថិតិទៅជាលេខខ្មែរ។" : "Format dates and dashboard counters with Khmer digits."}
              />
            </div>

            {/* Checkbox Component */}
            <Checkbox
              id="marketing-check"
              checked={acceptMarketing}
              onCheckedChange={setAcceptMarketing}
              label={locale === "km" ? "ខ្ញុំយល់ព្រមទទួលបានសារព័ត៌មានថ្មីៗ" : "Receive product updates & marketing newsletters"}
              description={locale === "km" ? "ទទួលបានអ៊ីមែលដំណឹងប្រូម៉ូសិនពីក្រុមការងារ" : "We will only send high-quality updates."}
            />

            <div className="pt-4 flex flex-wrap gap-3 justify-end border-t border-border">
              <Button variant="outline" onClick={() => {
                setUsername("");
                setAcceptMarketing(false);
                setPlanType("free");
              }}>
                {locale === "km" ? "កំណត់ឡើងវិញ" : "Reset"}
              </Button>
              <Button onClick={triggerPromiseToast}>
                {locale === "km" ? "រក្សាទុកការផ្លាស់ប្តូរ" : "Save Changes"}
              </Button>
            </div>
          </TabsContent>

          {/* TAB 3: MODALS & TOAST ALERTS */}
          <TabsContent value="alerts" className="max-w-2xl mx-auto bg-card border border-border p-6 sm:p-8 rounded-xl shadow-sm space-y-8">
            <div className="border-b border-border pb-4 space-y-1">
              <h3 className="text-lg font-bold">
                {locale === "km" ? "សាកល្បងប្រព័ន្ធដំណឹងនិងប្រអប់សារលេចឡើង" : "Modals, Alerts & Toast Sandbox"}
              </h3>
              <p className="text-muted-foreground text-xs">
                {locale === "km" ? "ចុចប៊ូតុងខាងក្រោមដើម្បីសាកល្បងចលនា និងលក្ខណៈរបស់ Alert, Dialog និង Toast។" : "Trigger notifications, dismissible callout alerts, and modal overlays."}
              </p>
            </div>

            {/* Dismissible Inline Alerts */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">
                0. {isKm ? "ផ្ទាំងជូនដំណឹងក្នុងទំព័រ (Inline Alerts)" : "Inline Semantic Alerts"}
              </h4>
              <Alert
                variant="info"
                title={isKm ? "សាកល្បងប្តូរស្បែកពណ៌ និងគែមកោង" : "Try the Live Theme Customizer"}
                description={
                  isKm
                    ? "ចុចប៊ូតុង 'កែស្បែកពណ៌' នៅជ្រុងខាងក្រោមខាងស្តាំ ដើម្បីផ្លាស់ប្តូរពណ៌ និងកម្រិតកោងជ្រុងភ្លាមៗ។"
                    : "Click the Customize button at the bottom-right to live-edit color palettes and border radius."
                }
                dismissible
              />
              <Alert
                variant="warning"
                title={isKm ? "ការព្រមានប្រព័ន្ធ" : "Scheduled Maintenance"}
                description={
                  isKm
                    ? "ប្រព័ន្ធនឹងធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិនៅម៉ោង ០២:០០ ទៀបភ្លឺ។"
                    : "Automated registry sync runs nightly at 02:00 ICT."
                }
                dismissible
              />
            </div>

            {/* Toast Configuration */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">
                1. {locale === "km" ? "ប្រព័ន្ធកាតដំណឹង (Toast Queue)" : "Toast Notification Queue"}
              </h4>
              <Input
                placeholder={locale === "km" ? "សរសេរអត្ថបទដំណឹងនៅទីនេះ..." : "Enter custom toast alert text..."}
                value={customToastText}
                onChange={(e) => setCustomToastText(e.target.value)}
              />
              <div className="flex flex-wrap gap-2.5">
                <Button variant="success" size="sm" onClick={() => triggerToastAlert("success")}>
                  {locale === "km" ? "ដំណឹងជោគជ័យ (Success)" : "Success"}
                </Button>
                <Button variant="destructive" size="sm" onClick={() => triggerToastAlert("error")}>
                  {locale === "km" ? "ដំណឹងកំហុស (Error)" : "Error"}
                </Button>
                <Button variant="outline" size="sm" onClick={() => triggerToastAlert("warning")}>
                  {locale === "km" ? "ដំណឹងព្រមាន (Warning)" : "Warning"}
                </Button>
              </div>
            </div>

            {/* Dialog Component Integration */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground">
                2. {locale === "km" ? "ប្រអប់សារលេចឡើង (Dialog Overlay)" : "Dialog Modals Overlay"}
              </h4>
              <div className="flex flex-wrap gap-3">
                
                {/* Dialog with Confirmation action */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive" leftIcon={<Trash className="h-4 w-4" />}>
                      {locale === "km" ? "លុបគណនីអ្នកប្រើប្រាស់" : "Delete User Instance"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent mobileBottomSheet size="md">
                    <DialogHeader>
                      <DialogTitle>
                        {locale === "km" ? "តើអ្នកពិតជាចង់លុបគណនីអ្នកប្រើប្រាស់នេះមែនទេ?" : "Delete User permanently?"}
                      </DialogTitle>
                      <DialogDescription>
                        {locale === "km" 
                          ? "សកម្មភាពនេះមិនអាចត្រឡប់ថយក្រោយវិញបានទេ។ គណនីនិងការកំណត់ទាំងអស់នឹងត្រូវលុបចោលពីម៉ាស៊ីនមេ។"
                          : "This action is permanent and cannot be rolled back. The database node instance will be deleted."}
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-4 gap-2">
                      <DialogClose asChild>
                        <Button variant="outline">{locale === "km" ? "បោះបង់" : "Cancel"}</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button variant="destructive" onClick={() => toast.error(locale === "km" ? "បានលុបចោល" : "Account wiped successfully!")}>
                          {locale === "km" ? "យល់ព្រមលុប" : "Confirm Delete"}
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                {/* Dialog with Standard Info */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" leftIcon={<HelpCircle className="h-4 w-4" />}>
                      {locale === "km" ? "ជំនួយនិងឯកសារ" : "Quick Help Reference"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent size="sm">
                    <DialogHeader>
                      <DialogTitle>Angkor UI Docs</DialogTitle>
                      <DialogDescription>
                        {locale === "km" 
                          ? "សូមមើលឯកសារណែនាំដំឡើងសមាសភាគនីមួយៗនៅលើគេហទំព័រមេរបស់យើង។"
                          : "Explore installation details for each components directly inside the guides sidebar."}
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-4">
                      <DialogClose asChild>
                        <Button className="w-full">{locale === "km" ? "យល់ព្រម" : "Dismiss"}</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

              </div>
            </div>

          </TabsContent>
        </Tabs>

      </main>

      <Footer />
    </div>
  );
}
