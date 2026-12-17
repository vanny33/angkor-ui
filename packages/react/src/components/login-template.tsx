"use client";

import * as React from "react";
import { Mail, Lock, ArrowRight, Sparkles, ShieldCheck, Globe } from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "./button";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { Badge } from "./badge";
import { Alert } from "./alert";

export interface LoginTemplateProps {
  locale?: "km" | "en";
  brandName?: string;
  onSubmit?: (data: { email: string; password: string; remember: boolean }) => void | Promise<void>;
  onSwitchToRegister?: () => void;
  onForgotPassword?: () => void;
  className?: string;
}

export function LoginTemplate({
  locale = "km",
  brandName = "Angkor UI",
  onSubmit,
  onSwitchToRegister,
  onForgotPassword,
  className,
}: LoginTemplateProps) {
  const isKm = locale === "km";

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState<boolean | "indeterminate">(true);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!email.trim()) {
      setError(isKm ? "សូមបញ្ចូលអ៊ីមែល ឬឈ្មោះអ្នកប្រើប្រាស់។" : "Please enter your email or username.");
      return;
    }
    if (password.length < 6) {
      setError(isKm ? "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ។" : "Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (onSubmit) {
        await onSubmit({ email: email.trim(), password, remember: Boolean(remember) });
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }
      setSuccessMsg(
        isKm
          ? `សូមស្វាគមន៍ការត្រឡប់មកវិញ, ${email.trim()}!`
          : `Welcome back, ${email.trim()}!`
      );
    } catch (err: any) {
      setError(err?.message || (isKm ? "ការចូលគណនីបរាជ័យ។" : "Sign in failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "grid w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg lg:grid-cols-2",
        className
      )}
    >
      {/* Left Brand Showcase Panel (Desktop) */}
      <div className="relative hidden lg:flex flex-col justify-between bg-primary/5 p-10 border-r border-border">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-base shadow-sm">
            A
          </span>
          <span className="text-lg font-bold tracking-tight text-foreground">{brandName}</span>
        </div>

        <div className="space-y-5 my-auto py-8">
          <Badge variant="info" dot pulse>
            {isKm ? "ប្រព័ន្ធចូលគណនីសុវត្ថិភាព" : "Secure Workspace Access"}
          </Badge>
          <h2 className="text-3xl font-black tracking-tight leading-snug text-foreground">
            {isKm
              ? "គ្រប់គ្រងគម្រោង និងអាជីវកម្មរបស់អ្នកនៅកន្លែងតែមួយ"
              : "Manage your bilingual apps and teams in one place"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isKm
              ? "រចនាឡើងជាមួយសមាសភាគ Angkor UI ដែលគាំទ្រអក្សរខ្មែរឥតខ្ចោះ មានសុវត្ថិភាពខ្ពស់ និងដំណើរការលឿនលើគ្រប់ឧបករណ៍។"
              : "Built with Angkor UI components for crisp Khmer & English typography, accessible forms, and responsive layouts."}
          </p>

          <div className="grid gap-3 pt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>{isKm ? "ការផ្ទៀងផ្ទាត់សុវត្ថិភាព និងកាត់បន្ថយកំហុសភ្លាមៗ" : "Instant client-side validation & password toggle"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-primary shrink-0" />
              <span>{isKm ? "គាំទ្រភាសាខ្មែរ និងអង់គ្លេសពេញលេញ" : "Native Khmer & English bilingual experience"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-primary shrink-0" />
              <span>{isKm ? "ប្តូរស្បែកពណ៌ និងមុខងារងងឹតដោយស្វ័យប្រវត្តិ" : "Adapts automatically to all 5 Angkor UI themes & Dark Mode"}</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {brandName}
        </p>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <div className="mx-auto w-full max-w-sm space-y-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex lg:hidden items-center gap-2 mb-1">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
                A
              </span>
              <span className="text-base font-bold">{brandName}</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight leading-snug text-foreground">
              {isKm ? "ចូលគណនីរបស់អ្នក" : "Sign in to your account"}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isKm
                ? "បញ្ចូលអ៊ីមែល ឬឈ្មោះអ្នកប្រើប្រាស់ និងពាក្យសម្ងាត់ដើម្បីបន្ត។"
                : "Enter your credentials below to access your workspace."}
            </p>
          </div>

          {error && <Alert variant="destructive" description={error} />}
          {successMsg && <Alert variant="success" description={successMsg} />}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <Input
              label={isKm ? "អ៊ីមែល ឬ ឈ្មោះអ្នកប្រើប្រាស់" : "Email or Username"}
              placeholder="nyny168@angkor.dev"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-4 w-4" />}
              required
              requiredIndicator
              autoComplete="username"
            />

            <div className="space-y-1.5">
              <Input
                type="password"
                label={isKm ? "ពាក្យសម្ងាត់" : "Password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                showPasswordToggle
                required
                requiredIndicator
                autoComplete="current-password"
              />
              <div className="flex items-center justify-between pt-1">
                <Checkbox
                  id="login-remember"
                  checked={remember}
                  onCheckedChange={setRemember}
                  label={isKm ? "ចងចាំខ្ញុំ" : "Remember me"}
                />
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-xs font-medium text-primary hover:underline cursor-pointer"
                >
                  {isKm ? "ភ្លេចពាក្យសម្ងាត់?" : "Forgot password?"}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              loading={loading}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {isKm ? "ចូលគណនី" : "Sign In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                {isKm ? "ឬបន្តជាមួយ" : "Or continue with"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSuccessMsg(isKm ? "បានជ្រើសរើសការចូលតាម Google" : "Google OAuth selected")}
            >
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSuccessMsg(isKm ? "បានជ្រើសរើសការចូលតាម GitHub" : "GitHub OAuth selected")}
            >
              GitHub
            </Button>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            {isKm ? "មិនទាន់មានគណនីមែនទេ? " : "Don't have an account? "}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="font-semibold text-primary hover:underline cursor-pointer"
            >
              {isKm ? "ចុះឈ្មោះឥឡូវនេះ" : "Create an account"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
