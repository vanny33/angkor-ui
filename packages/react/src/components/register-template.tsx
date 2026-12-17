"use client";

import * as React from "react";
import { User, Mail, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "./button";
import { Input } from "./input";
import { Select } from "./select";
import { Checkbox } from "./checkbox";
import { Badge } from "./badge";
import { Alert } from "./alert";

export interface RegisterFormData {
  fullName: string;
  username: string;
  email: string;
  province: string;
  password: string;
}

export interface RegisterTemplateProps {
  locale?: "km" | "en";
  brandName?: string;
  onSubmit?: (data: RegisterFormData) => void | Promise<void>;
  onSwitchToLogin?: () => void;
  className?: string;
}

export function RegisterTemplate({
  locale = "km",
  brandName = "Angkor UI",
  onSubmit,
  onSwitchToLogin,
  className,
}: RegisterTemplateProps) {
  const isKm = locale === "km";

  const [fullName, setFullName] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [province, setProvince] = React.useState("phnom-penh");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [acceptTerms, setAcceptTerms] = React.useState<boolean | "indeterminate">(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [created, setCreated] = React.useState(false);

  const provinceOptions = [
    { value: "phnom-penh", label: isKm ? "ភ្នំពេញ (Phnom Penh)" : "Phnom Penh" },
    { value: "siem-reap", label: isKm ? "សៀមរាប (Siem Reap)" : "Siem Reap" },
    { value: "battambang", label: isKm ? "បាត់ដំបង (Battambang)" : "Battambang" },
    { value: "kampot", label: isKm ? "កំពត (Kampot)" : "Kampot" },
    { value: "preah-sihanouk", label: isKm ? "ព្រះសីហនុ (Sihanoukville)" : "Preah Sihanouk" },
  ];

  // Simple password strength score (0-3)
  const passwordStrength = React.useMemo(() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
    if (password.length >= 10 || /[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const strengthLabel =
    passwordStrength <= 1
      ? isKm
        ? "ខ្សោយ"
        : "Weak"
      : passwordStrength === 2
      ? isKm
        ? "មធ្យម"
        : "Medium"
      : isKm
      ? "រឹងមាំ"
      : "Strong";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setCreated(false);

    if (!fullName.trim() || !username.trim() || !email.trim()) {
      setError(isKm ? "សូមបំពេញព័ត៌មានចាំបាច់ទាំងអស់។" : "Please fill in all required fields.");
      return;
    }
    if (password.length < 6) {
      setError(isKm ? "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ។" : "Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError(isKm ? "ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ។" : "Passwords do not match.");
      return;
    }
    if (!acceptTerms) {
      setError(isKm ? "សូមយល់ព្រមតាមលក្ខខណ្ឌប្រើប្រាស់ជាមុនសិន។" : "Please accept the Terms & Conditions.");
      return;
    }

    setLoading(true);
    try {
      if (onSubmit) {
        await onSubmit({
          fullName: fullName.trim(),
          username: username.trim(),
          email: email.trim(),
          province,
          password,
        });
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }
      setCreated(true);
    } catch (err: any) {
      setError(err?.message || (isKm ? "ការចុះឈ្មោះបរាជ័យ។" : "Registration failed."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-lg space-y-6",
        className
      )}
    >
      {/* Header */}
      <div className="space-y-2 text-center">
        <div className="inline-flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
            A
          </span>
          <span className="text-base font-bold text-foreground">{brandName}</span>
          <Badge variant="secondary">{isKm ? "ឥតគិតថ្លៃ" : "Free"}</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-foreground">
          {isKm ? "បង្កើតគណនីថ្មី" : "Create your account"}
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {isKm
            ? "ចាប់ផ្តើមប្រើប្រាស់កម្មវិធីរបស់អ្នកក្នុងរយៈពេលមិនដល់ ១ នាទី។"
            : "Get started with your bilingual workspace in less than a minute."}
        </p>
      </div>

      {error && <Alert variant="destructive" description={error} />}
      {created && (
        <Alert
          variant="success"
          title={isKm ? "បង្កើតគណនីជោគជ័យ!" : "Account Created!"}
          description={
            isKm
              ? `សូមស្វាគមន៍ ${fullName} (@${username}) មកកាន់ ${brandName}។`
              : `Welcome ${fullName} (@${username}) to ${brandName}.`
          }
          icon={<CheckCircle2 className="h-5 w-5 text-success" />}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={isKm ? "ឈ្មោះពេញ" : "Full Name"}
            placeholder={isKm ? "ឧ. នីនី សុខា" : "e.g. Nyny Sokha"}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            leftIcon={<User className="h-4 w-4" />}
            required
            requiredIndicator
          />
          <Input
            label={isKm ? "ឈ្មោះអ្នកប្រើប្រាស់" : "Username"}
            placeholder="nyny168"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            maxLength={20}
            required
            requiredIndicator
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            type="email"
            label={isKm ? "អ៊ីមែល" : "Email Address"}
            placeholder="nyny168@angkor.dev"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail className="h-4 w-4" />}
            required
            requiredIndicator
          />
          <Select
            label={isKm ? "ខេត្ត / រាជធានី" : "Province / City"}
            options={provinceOptions}
            value={province}
            onChange={setProvince}
            searchable
            locale={locale}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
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
            />
            {password && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <span
                      key={level}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors",
                        passwordStrength >= level
                          ? passwordStrength === 1
                            ? "bg-destructive"
                            : passwordStrength === 2
                            ? "bg-amber-500"
                            : "bg-success"
                          : "bg-muted"
                      )}
                    />
                  ))}
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {isKm ? "កម្រិតសុវត្ថិភាព៖" : "Strength:"} <strong>{strengthLabel}</strong>
                </span>
              </div>
            )}
          </div>

          <Input
            type="password"
            label={isKm ? "បញ្ជាក់ពាក្យសម្ងាត់" : "Confirm Password"}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            leftIcon={<Lock className="h-4 w-4" />}
            error={
              confirmPassword && confirmPassword !== password
                ? isKm
                  ? "ពាក្យសម្ងាត់មិនដូចគ្នា"
                  : "Passwords do not match"
                : undefined
            }
            showPasswordToggle
            required
            requiredIndicator
          />
        </div>

        <Checkbox
          id="register-terms"
          checked={acceptTerms}
          onCheckedChange={setAcceptTerms}
          label={isKm ? "ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌប្រើប្រាស់ និងគោលការណ៍ឯកជនភាព" : "I agree to the Terms of Service and Privacy Policy"}
          required
        />

        <Button
          type="submit"
          className="w-full"
          loading={loading}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {isKm ? "ចុះឈ្មោះគណនី" : "Create Account"}
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground">
        {isKm ? "មានគណនីរួចហើយមែនទេ? " : "Already have an account? "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-semibold text-primary hover:underline cursor-pointer"
        >
          {isKm ? "ចូលគណនី" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
