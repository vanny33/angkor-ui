// Export utility functions
export { cn } from "./utils/cn";
export {
  usePrefersReducedMotion,
  getTransition,
  fadeVariants,
  fadeUpVariants,
  scaleInVariants,
  slideDownVariants,
  shakeVariants,
  springPressProps,
} from "./utils/animations";

// Export components
export { Button, buttonVariants } from "./components/button";
export type { ButtonProps } from "./components/button";

export { Input } from "./components/input";
export type { InputProps } from "./components/input";

export { Select } from "./components/select";
export type { SelectProps, SelectOption } from "./components/select";

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./components/dialog";

export { Toaster } from "./components/toast";
export type { ToasterProps } from "./components/toast";
export { useToast, toast } from "./hooks/use-toast";
export type { ToastItem, ToastVariant } from "./hooks/use-toast";

export { DataTable } from "./components/data-table";
export type { DataTableProps } from "./components/data-table";

export { KhmerDatePicker, toKhmerNumerals } from "./components/date-picker";
export type { KhmerDatePickerProps } from "./components/date-picker";

export { Checkbox } from "./components/checkbox";
export type { CheckboxProps } from "./components/checkbox";

export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/tabs";
export type { TabsProps, TabsTriggerProps } from "./components/tabs";

export { RadioGroup, RadioGroupItem } from "./components/radio-group";
export type { RadioGroupProps, RadioGroupOption } from "./components/radio-group";

export { Switch } from "./components/switch";
export type { SwitchProps } from "./components/switch";

export { Badge, badgeVariants } from "./components/badge";
export type { BadgeProps } from "./components/badge";

export { Alert, alertVariants } from "./components/alert";
export type { AlertProps } from "./components/alert";

// Export installable full-page templates
export { LoginTemplate } from "./components/login-template";
export type { LoginTemplateProps } from "./components/login-template";

export { RegisterTemplate } from "./components/register-template";
export type { RegisterTemplateProps, RegisterFormData } from "./components/register-template";

export { DashboardTemplate } from "./components/dashboard-template";
export type { DashboardTemplateProps } from "./components/dashboard-template";
