"use client";

import React, { useState } from "react";
import { LogIn, UserPlus, LayoutDashboard, Terminal, Code2, Eye, Sparkles } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CodeBlock } from "@/components/code-block";
import { useTranslation } from "@/components/translation-provider";
import {
  LoginTemplate,
  RegisterTemplate,
  DashboardTemplate,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  toast,
} from "@angkor-ui/react";

export default function TemplatesPage() {
  const { locale } = useTranslation();
  const isKm = locale === "km";

  const [activeTab, setActiveTab] = useState("login");
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");

  const templatesMeta: Record<
    string,
    {
      title: string;
      desc: string;
      cli: string;
      usage: string;
    }
  > = {
    login: {
      title: isKm ? "គំរូទំព័រចូលគណនី (Login)" : "Login Page Template",
      desc: isKm
        ? "ទំព័រចូលគណនីបែប Split-Screen ពីរភាសា ជាមួយការផ្ទៀងផ្ទាត់ ប៊ូតុងបង្ហាញពាក្យសម្ងាត់ និងចូលតាមបណ្តាញសង្គម។"
        : "Responsive bilingual split-screen login page with validation, password toggle, remember-me, and OAuth buttons.",
      cli: "npx angkor-ui@latest add login-template",
      usage: `import { LoginTemplate } from "@/components/ui/login-template";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-4xl">
        <LoginTemplate
          locale="${locale}"
          brandName="Angkor App"
          onSubmit={async ({ email, password }) => {
            console.log("Signing in:", email);
          }}
        />
      </div>
    </div>
  );
}`,
    },
    register: {
      title: isKm ? "គំរូទំព័រចុះឈ្មោះ (Register)" : "Register Page Template",
      desc: isKm
        ? "ទម្រង់ចុះឈ្មោះគណនីថ្មី ជាមួយជម្រើសខេត្តក្រុងកម្ពុជា រង្វាស់កម្រិតសុវត្ថិភាពពាក្យសម្ងាត់ និងលក្ខខណ្ឌប្រើប្រាស់។"
        : "Complete bilingual registration form with Cambodia province selector, live password strength meter, and terms consent.",
      cli: "npx angkor-ui@latest add register-template",
      usage: `import { RegisterTemplate } from "@/components/ui/register-template";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <RegisterTemplate
        locale="${locale}"
        brandName="Angkor App"
        onSubmit={async (formData) => {
          console.log("Registered:", formData);
        }}
      />
    </div>
  );
}`,
    },
    dashboard: {
      title: isKm ? "គំរូផ្ទាំងគ្រប់គ្រង (Admin Dashboard)" : "Admin Dashboard Template",
      desc: isKm
        ? "ផ្ទាំងគ្រប់គ្រងពេញលេញជាមួយ Sidebar បត់បែន កាតស្ថិតិ ៤ ក្រាហ្វចំណូលប្រចាំខែ តារាងការបញ្ជាទិញ និងប្រអប់បន្ថែមទិន្នន័យ។"
        : "Full responsive SaaS admin dashboard with mobile drawer sidebar, 4 KPI cards, revenue bar chart, DataTable, and modal.",
      cli: "npx angkor-ui@latest add dashboard-template",
      usage: `import { DashboardTemplate } from "@/components/ui/dashboard-template";

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 bg-background min-h-screen">
      <DashboardTemplate
        locale="${locale}"
        brandName="Angkor Admin"
        userName="nyny168"
      />
    </div>
  );
}`,
    },
  };

  const currentMeta = templatesMeta[activeTab] || templatesMeta.login;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="info" dot pulse>
              <Sparkles className="h-3 w-3" />
              {isKm ? "គំរូពេញលេញអាចដំឡើងប្រើភ្លាមៗ" : "Copy-Owned Installable Templates"}
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-snug">
              {isKm ? "គំរូ Login, Register & Dashboard" : "Login, Register & Dashboard Templates"}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {isKm
                ? "ដំឡើងគំរូទំព័រពេញលេញដោយប្រើពាក្យបញ្ជា CLI តែមួយបន្ទាត់។ គាំទ្រពីរភាសា ខ្មែរ/អង់គ្លេស និងគ្រប់ឧបករណ៍។"
                : "Install full, responsive, bilingual Login, Register, and Admin Dashboard pages into your project with one CLI command."}
            </p>
          </div>

          <div className="inline-flex items-center rounded-lg border border-border bg-card p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "preview"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {isKm ? "មើលផ្ទាល់" : "Live Preview"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("code")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "code"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              {isKm ? "កូដប្រើប្រាស់" : "Usage Code"}
            </button>
          </div>
        </div>

        {/* Template Selector Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} variant="pill" className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <TabsList className="bg-muted p-1 border border-border rounded-lg inline-flex w-full sm:w-auto overflow-x-auto justify-start">
              <TabsTrigger value="login">
                <span className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  {isKm ? "ចូលគណនី (Login)" : "Login"}
                </span>
              </TabsTrigger>
              <TabsTrigger value="register">
                <span className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  {isKm ? "ចុះឈ្មោះ (Register)" : "Register"}
                </span>
              </TabsTrigger>
              <TabsTrigger value="dashboard">
                <span className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  {isKm ? "ផ្ទាំងគ្រប់គ្រង (Dashboard)" : "Dashboard"}
                </span>
              </TabsTrigger>
            </TabsList>

            {/* Quick CLI Install Bar */}
            <div className="w-full lg:max-w-md">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                <Terminal className="h-3.5 w-3.5 text-primary" />
                {isKm ? "ដំឡើងតាម CLI" : "Install via CLI"}
              </div>
              <CodeBlock code={currentMeta.cli} />
            </div>
          </div>

          {/* Description Banner */}
          <div className="pt-2">
            <h2 className="text-lg font-bold text-foreground">{currentMeta.title}</h2>
            <p className="text-sm text-muted-foreground">{currentMeta.desc}</p>
          </div>

          {viewMode === "code" ? (
            <div className="pt-2">
              <CodeBlock code={currentMeta.usage} />
            </div>
          ) : (
            <>
              <TabsContent value="login" className="pt-2">
                <div className="rounded-2xl border border-border bg-dot-grid p-4 sm:p-8 lg:p-10">
                  <div className="mx-auto max-w-4xl">
                    <LoginTemplate
                      locale={locale}
                      onSwitchToRegister={() => setActiveTab("register")}
                      onForgotPassword={() =>
                        toast.info(
                          isKm
                            ? "តំណកំណត់ពាក្យសម្ងាត់ឡើងវិញត្រូវបានផ្ញើទៅអ៊ីមែល!"
                            : "Password reset link sent to your email!"
                        )
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="register" className="pt-2">
                <div className="rounded-2xl border border-border bg-dot-grid p-4 sm:p-8 lg:p-10">
                  <RegisterTemplate
                    locale={locale}
                    onSwitchToLogin={() => setActiveTab("login")}
                  />
                </div>
              </TabsContent>

              <TabsContent value="dashboard" className="pt-2">
                <DashboardTemplate locale={locale} userName="nyny168" />
              </TabsContent>
            </>
          )}
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
