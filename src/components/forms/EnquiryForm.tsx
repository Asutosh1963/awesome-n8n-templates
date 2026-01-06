import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";

const services = [
  "Company Registration",
  "MSME/Udyam Registration",
  "Startup India Registration",
  "GST Registration",
  "GST Return Filing",
  "Income Tax Return",
  "TDS Return Filing",
  "Director KYC",
  "ROC E-Filing",
  "Digital Signature Certificate",
  "FSSAI License",
  "IEC Certificate",
  "GEM Registration",
  "ISO Certification",
  "EPF/ESI Registration",
  "Website Development",
  "Mobile App Development",
  "Digital Marketing",
  "Logo Design",
  "Other",
];

const enquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().email("Enter a valid email address").max(255),
  service: z.string().min(1, "Please select a service"),
  message: z.string().max(1000, "Message must be less than 1000 characters").optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  variant?: "default" | "compact" | "card";
}

export function EnquiryForm({ variant = "default" }: EnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("Enquiry submitted successfully! We'll contact you soon.");
    reset();
    setIsSubmitting(false);
  };

  const isCompact = variant === "compact";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={isCompact ? "space-y-4" : "grid md:grid-cols-2 gap-4"}>
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            placeholder="Enter your full name"
            {...register("fullName")}
            className={errors.fullName ? "border-destructive" : ""}
          />
          {errors.fullName && (
            <p className="text-sm text-destructive">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="mobile">Mobile Number *</Label>
          <Input
            id="mobile"
            placeholder="Enter 10-digit mobile number"
            {...register("mobile")}
            className={errors.mobile ? "border-destructive" : ""}
          />
          {errors.mobile && (
            <p className="text-sm text-destructive">{errors.mobile.message}</p>
          )}
        </div>
      </div>

      <div className={isCompact ? "space-y-4" : "grid md:grid-cols-2 gap-4"}>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="service">Service Required *</Label>
          <Select onValueChange={(value) => setValue("service", value)}>
            <SelectTrigger className={errors.service ? "border-destructive" : ""}>
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent className="bg-card z-50">
              {services.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service && (
            <p className="text-sm text-destructive">{errors.service.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message (Optional)</Label>
        <Textarea
          id="message"
          placeholder="Tell us more about your requirements..."
          rows={isCompact ? 3 : 4}
          {...register("message")}
          className={errors.message ? "border-destructive" : ""}
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </Button>
    </form>
  );
}
