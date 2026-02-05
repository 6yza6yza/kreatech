"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface FormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}

const projectTypes = [
  { value: "", label: "" },
  { value: "web", label: "Web Development" },
  { value: "mobile", label: "Mobile App" },
  { value: "ai", label: "AI Solution" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "b2b", label: "B2B Platform" },
  { value: "pos", label: "POS System" },
  { value: "ordering", label: "Ordering System" },
  { value: "other", label: "Other" },
];

const budgetRanges = [
  { value: "", label: "" },
  { value: "10k-25k", label: "$10,000 - $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" },
  { value: "100k+", label: "$100,000+" },
  { value: "not-sure", label: "Not sure yet" },
];

function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  options,
  rows,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
  required?: boolean;
  options?: { value: string; label: string }[];
  rows?: number;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;

  const baseInputClass = cn(
    "w-full bg-bg-secondary border rounded-xl px-4 pt-6 pb-2 font-body text-base text-text-primary transition-all duration-300",
    "focus:outline-none focus:border-accent",
    isFocused || hasValue ? "border-accent" : "border-border"
  );

  return (
    <div className="relative">
      <motion.label
        className={cn(
          "absolute left-4 font-body text-text-muted transition-all duration-200 pointer-events-none",
          isFocused || hasValue ? "top-2 text-xs text-accent" : "top-4 text-base"
        )}
        htmlFor={name}
      >
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </motion.label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          className={cn(baseInputClass, "appearance-none cursor-pointer")}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          rows={rows}
          className={cn(baseInputClass, "resize-none")}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          className={baseInputClass}
        />
      )}

      {options && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      )}
    </div>
  );
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real app, you'd send the data to your backend here
    console.log("Form submitted:", formData);

    setStatus("success");

    // Reset form after success
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
      });
      setStatus("idle");
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <FormField
        label="Company"
        name="company"
        value={formData.company}
        onChange={handleChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label="Project Type"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          options={projectTypes}
          required
        />
        <FormField
          label="Budget Range"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          options={budgetRanges}
        />
      </div>

      <FormField
        label="Tell us about your project"
        name="message"
        value={formData.message}
        onChange={handleChange}
        rows={4}
        required
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === "loading" || status === "success"}
      >
        {status === "idle" && "Send Message"}
        {status === "loading" && (
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="32"
                strokeLinecap="round"
              />
            </svg>
            Sending...
          </span>
        )}
        {status === "success" && (
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Message Sent!
          </span>
        )}
        {status === "error" && "Try Again"}
      </Button>
    </form>
  );
}
