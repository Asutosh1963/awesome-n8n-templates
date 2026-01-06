import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Building2,
  Receipt,
  FileCheck,
  Award,
  Globe,
  Palette,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Company Registration",
    description: "Private Limited, MSME, Startup India & Startup Odisha registration with complete documentation.",
    href: "/services/company-registration",
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    icon: Receipt,
    title: "GST & Income Tax",
    description: "GST registration, return filing, ITR submission for individuals, firms & companies.",
    href: "/services/taxation",
    color: "from-green-500/20 to-green-600/20",
  },
  {
    icon: FileCheck,
    title: "ROC & Compliance",
    description: "Director KYC, annual filings, AOC-4, MGT-7 and all ROC e-filing services.",
    href: "/services/compliance",
    color: "from-orange-500/20 to-orange-600/20",
  },
  {
    icon: Award,
    title: "Government Licenses",
    description: "DSC, FSSAI, IEC, GEM Registration, ISO Certification & ORERA for your business needs.",
    href: "/services/licenses",
    color: "from-purple-500/20 to-purple-600/20",
  },
  {
    icon: Globe,
    title: "Digital & IT Services",
    description: "Website development, mobile apps, SEO, Google Ads & comprehensive digital solutions.",
    href: "/services/digital",
    color: "from-cyan-500/20 to-cyan-600/20",
  },
  {
    icon: Palette,
    title: "Branding & Marketing",
    description: "Logo design, social media marketing, lead generation & complete branding packages.",
    href: "/services/branding",
    color: "from-pink-500/20 to-pink-600/20",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-secondary/20 rounded-full text-sm font-medium text-secondary mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Business Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From company registration to digital marketing, we provide end-to-end services to help your business thrive.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={service.href}
                className="group block h-full bg-card rounded-2xl p-6 shadow-card hover:shadow-elegant transition-all duration-300 border border-border hover:border-secondary/30"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="hero" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
