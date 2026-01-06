import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CTASection } from "@/components/sections/CTASection";
import {
  Building2,
  Receipt,
  FileCheck,
  Award,
  Globe,
  Palette,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Company & Business Registration",
    href: "/services/company-registration",
    description: "Complete incorporation and registration services for all types of business entities.",
    features: [
      "Private Limited Company Registration",
      "MSME (Udyam) Registration",
      "Startup India Registration",
      "Startup Odisha Registration",
      "LLP Registration",
      "One Person Company (OPC)",
    ],
    timeline: "7-10 Working Days",
  },
  {
    icon: Receipt,
    title: "Taxation & Financial Services",
    href: "/services/taxation",
    description: "Comprehensive tax planning, registration, and return filing services.",
    features: [
      "GST Registration",
      "GST Return Filing (GSTR-1, 3B, 9)",
      "Income Tax Return Filing",
      "TDS Return Filing",
      "Tax Planning & Advisory",
      "ITC Reconciliation",
    ],
    timeline: "1-7 Working Days",
  },
  {
    icon: FileCheck,
    title: "ROC & Corporate Compliance",
    href: "/services/compliance",
    description: "Annual compliance and ROC filing services for companies and LLPs.",
    features: [
      "Director KYC (DIR-3 KYC)",
      "AOC-4 Annual Filing",
      "MGT-7 / MGT-7A Filing",
      "ADT-1 Auditor Appointment",
      "PAS-3 Allotment Returns",
      "Annual Return Filing",
    ],
    timeline: "3-7 Working Days",
  },
  {
    icon: Award,
    title: "Government Licenses & Certifications",
    href: "/services/licenses",
    description: "Obtain all necessary licenses and certifications for your business.",
    features: [
      "Digital Signature Certificate (DSC)",
      "FSSAI License",
      "IEC Certificate",
      "GEM Registration",
      "ISO Certification",
      "ORERA Registration",
    ],
    timeline: "1-15 Working Days",
  },
  {
    icon: Globe,
    title: "Digital & IT Services",
    href: "/services/digital",
    description: "Transform your business with modern digital solutions and technology.",
    features: [
      "Website Development",
      "E-commerce Solutions",
      "Mobile App Development",
      "SEO & Digital Marketing",
      "Google Ads Management",
      "Google Maps Business Listing",
    ],
    timeline: "7-30 Working Days",
  },
  {
    icon: Palette,
    title: "Branding & Marketing",
    href: "/services/branding",
    description: "Build a strong brand identity and reach your target audience.",
    features: [
      "Logo Designing",
      "Brand Identity Development",
      "Social Media Marketing",
      "Content Marketing",
      "Lead Generation",
      "Video Marketing",
    ],
    timeline: "3-14 Working Days",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1 bg-secondary/20 rounded-full text-sm font-medium text-secondary mb-4">
              Our Services
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprehensive Business Solutions
            </h1>
            <p className="text-lg text-muted-foreground">
              From company registration to digital marketing, we offer end-to-end services to help your business grow and stay compliant.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border hover:border-secondary/30 transition-colors"
              >
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                        <service.icon className="h-7 w-7 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 mt-6">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div className="bg-muted rounded-xl p-4 mb-4">
                      <p className="text-sm text-muted-foreground mb-1">Typical Timeline</p>
                      <p className="font-semibold text-foreground">{service.timeline}</p>
                    </div>
                    <Button variant="hero" size="lg" className="w-full" asChild>
                      <Link to={service.href}>
                        Learn More
                        <ArrowRight className="h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Services;
