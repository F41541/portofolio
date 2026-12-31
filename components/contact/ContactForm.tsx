"use client";

import * as React from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  RefreshCcw,
  MessageSquare,
  Layers,
  Mail,
  User,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormField } from "@/components/ui/FormField";

export type ProjectScope =
  | "modern-landing-page"
  | "erp-system-umkm"
  | "ecommerce-cms-store"
  | "custom-web-application";

interface FormData {
  name: string;
  email: string;
  scope: ProjectScope;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SCOPE_OPTIONS: { id: ProjectScope; label: string; desc: string; price: string }[] = [
  {
    id: "modern-landing-page",
    label: "Landing page & profil bisnis",
    desc: "Astro atau Next.js, Tailwind CSS, SEO dan responsif",
    price: "Mulai Rp 1.250.000",
  },
  {
    id: "erp-system-umkm",
    label: "Sistem ERP & manajemen UMKM",
    desc: "Laravel dan Vue 3 / Inertia.js, stok gudang, POS kasir, laporan keuangan",
    price: "Mulai Rp 3.850.000",
  },
  {
    id: "ecommerce-cms-store",
    label: "Toko online & CMS",
    desc: "Katalog produk, keranjang belanja, dashboard admin, gateway Duitku",
    price: "Mulai Rp 2.750.000",
  },
  {
    id: "custom-web-application",
    label: "Aplikasi web kustom & SaaS",
    desc: "Aplikasi sesuai alur bisnis, modular, dengan tipe data yang aman",
    price: "Mulai Rp 5.000.000",
  },
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = React.useState<FormData>({
    name: "",
    email: "",
    scope: "erp-system-umkm",
    message: "",
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [submissionError, setSubmissionError] = React.useState<string | null>(
    null
  );

  const getFormattedMessage = React.useCallback((data: FormData) => {
    const scopeLabel = SCOPE_OPTIONS.find((s) => s.id === data.scope)?.label || data.scope;

    return (
      `Halo Laxstudio Dev,\n\n` +
      `Saya ingin mendiskusikan kebutuhan proyek:\n\n` +
      `- Nama: ${data.name}\n` +
      `- Email: ${data.email}\n` +
      `- Kebutuhan: ${scopeLabel}\n\n` +
      `Rincian kebutuhan:\n${data.message}`
    );
  }, []);

  const handleCopySummary = async () => {
    const text = getFormattedMessage(formData);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Nama lengkap wajib diisi";
        if (value.trim().length < 2) return "Nama minimal 2 karakter";
        return undefined;
      case "email":
        if (!value.trim()) return "Alamat email wajib diisi";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Format email tidak valid (contoh: nama@domain.com)";
        return undefined;
      case "message":
        if (!value.trim()) return "Deskripsi proyek wajib diisi";
        if (value.trim().length < 15)
          return `Berikan deskripsi lebih detail (${value.trim().length}/15 karakter min)`;
        return undefined;
      default:
        return undefined;
    }
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (
    field: keyof FormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nameErr = validateField("name", formData.name);
    const emailErr = validateField("email", formData.email);
    const messageErr = validateField("message", formData.message);

    const newErrors = {
      name: nameErr,
      email: emailErr,
      message: messageErr,
    };

    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });

    if (nameErr || emailErr || messageErr) {
      const firstInvalidId = nameErr
        ? "contact-name"
        : emailErr
        ? "contact-email"
        : "contact-message";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const text = getFormattedMessage(formData);
      const waUrl = `https://wa.me/6287894380774?text=${encodeURIComponent(text)}`;
      if (typeof window !== "undefined") {
        try {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        } catch {
          // If popup is blocked, the success screen has a direct button.
        }
      }
      setIsSuccess(true);
    } catch {
      setSubmissionError(
        "Gagal menyiapkan pesan. Silakan coba lagi atau hubungi via WhatsApp langsung di +62 878-9438-0774"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      scope: "erp-system-umkm",
      message: "",
    });
    setErrors({});
    setTouched({});
    setIsSuccess(false);
    setCopied(false);
    setSubmissionError(null);
  };

  if (isSuccess) {
    return (
      <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 md:p-10">
        <div className="py-6 space-y-6 text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center text-text-muted">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-xl font-medium text-text-primary tracking-tight">
              Pesan siap dikirim
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Terima kasih, <span className="font-medium text-text-primary">{formData.name}</span>. Jika jendela WhatsApp tidak terbuka otomatis, klik tombol di bawah untuk melanjutkan chat atau kirim lewat email.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2">
            <Button
              href={`https://wa.me/6287894380774?text=${encodeURIComponent(getFormattedMessage(formData))}`}
              variant="primary"
              size="md"
              className="w-full sm:w-auto gap-2 text-xs"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Buka WhatsApp</span>
            </Button>
            <Button
              href={`mailto:laxstudiodev@gmail.com?subject=${encodeURIComponent(`Diskusi proyek: ${formData.name} - ${formData.scope}`)}&body=${encodeURIComponent(getFormattedMessage(formData))}`}
              variant="secondary"
              size="md"
              className="w-full sm:w-auto gap-2 text-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Kirim lewat email</span>
            </Button>
          </div>

          <div className="p-4 rounded-xl bg-surface-ground border border-border-subtle text-left max-w-md mx-auto space-y-2.5 text-xs text-text-muted">
            <div className="flex justify-between gap-4">
              <span>Pengirim</span>
              <span className="text-text-primary font-medium text-right">{formData.name} &lt;{formData.email}&gt;</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Kebutuhan</span>
              <span className="text-text-primary font-medium text-right">
                {SCOPE_OPTIONS.find((s) => s.id === formData.scope)?.label || formData.scope}
              </span>
            </div>
            <div className="pt-2 border-t border-border-subtle">
              <span className="block text-xs text-text-muted mb-1">Pesan</span>
              <p className="text-text-secondary whitespace-pre-line leading-relaxed text-xs">
                {formData.message}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={handleCopySummary} className="text-xs gap-1.5">
              {copied ? <Check className="w-3.5 h-3.5 text-text-muted" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Tersalin" : "Salin rincian"}</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={resetForm} className="text-xs gap-1.5">
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>Isi form baru</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 md:p-10">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="space-y-1.5">
          <div className="text-xs text-text-muted">Formulir kontak</div>
          <h2 className="text-xl sm:text-2xl font-medium text-text-primary tracking-tight">
            Ceritakan kebutuhan proyek Anda
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Isi form ini untuk mengirim ringkasan proyek lewat WhatsApp atau email.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            id="contact-name"
            label="Nama lengkap"
            icon={<User className="w-3.5 h-3.5 text-text-muted" />}
            required
            error={touched.name ? errors.name : undefined}
          >
            <Input
              type="text"
              placeholder="Nama Anda"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              className={
                touched.name && errors.name
                  ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/30"
                  : ""
              }
            />
          </FormField>

          <FormField
            id="contact-email"
            label="Alamat email"
            icon={<Mail className="w-3.5 h-3.5 text-text-muted" />}
            required
            error={touched.email ? errors.email : undefined}
          >
            <Input
              type="email"
              placeholder="nama@domain.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              className={
                touched.email && errors.email
                  ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/30"
                  : ""
              }
            />
          </FormField>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-text-muted" />
            Lingkup proyek
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SCOPE_OPTIONS.map((opt) => {
              const isSelected = formData.scope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormData((p) => ({ ...p, scope: opt.id }))}
                  className={`p-3.5 rounded-xl border text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald active:scale-[0.98] ${
                    isSelected
                      ? "bg-surface-elevated border-text-muted/50 text-text-primary"
                      : "bg-surface-ground border-border-subtle hover:border-text-muted/40 text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <div className="text-sm font-medium flex items-center justify-between gap-2">
                    <span>{opt.label}</span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? "bg-accent-emerald" : "bg-border-subtle"
                      }`}
                    />
                  </div>
                  <p className="text-xs text-text-muted mt-1 leading-snug">
                    {opt.desc}
                  </p>
                  <div className="mt-2 text-xs font-mono text-text-muted">
                    {opt.price}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <FormField
          id="contact-message"
          label="Rincian dan tujuan proyek"
          icon={<MessageSquare className="w-3.5 h-3.5 text-text-muted" />}
          required
          hint={`${formData.message.length} karakter`}
          error={touched.message ? errors.message : undefined}
        >
          <Textarea
            rows={4}
            placeholder="Gambaran sistem yang ingin dibangun, fitur utama, target waktu, atau kendala saat ini"
            value={formData.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            className={
              touched.message && errors.message
                ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/30"
                : ""
            }
          />
        </FormField>

        {submissionError && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{submissionError}</span>
          </div>
        )}

        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            variant="primary"
            isLoading={isSubmitting}
            className="w-full text-sm font-medium gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Kirim pesan</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
