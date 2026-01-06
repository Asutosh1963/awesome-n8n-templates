import { motion } from "framer-motion";
import {
  Layers,
  IndianRupee,
  Zap,
  Users,
  HeadphonesIcon,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Single-Window Solution",
    description: "All your business, legal, and digital needs under one roof. No more running to multiple consultants.",
  },
  {
    icon: IndianRupee,
    title: "Affordable & Transparent",
    description: "Competitive pricing with no hidden charges. Get detailed quotations before you commit.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Quick processing with defined timelines. Most services completed within 7-10 working days.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced CAs, CSs, and lawyers ensuring accurate compliance and documentation.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Personal account manager assigned for each client. Get updates and support whenever you need.",
  },
  {
    icon: CheckCircle2,
    title: "100% Compliance",
    description: "We ensure all your filings and registrations are accurate and compliant with regulations.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1 bg-secondary/20 rounded-full text-sm font-medium text-secondary mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Your Trusted Partner for Business Growth
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              With over 15 years of experience and 5000+ satisfied clients, we understand what businesses need. Our goal is to simplify complex procedures and help you focus on what matters most - growing your business.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {["Hassle-free Process", "Expert Guidance", "On-time Delivery", "Post-service Support"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-secondary" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right content - Features grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-5 shadow-sm hover:shadow-card transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
