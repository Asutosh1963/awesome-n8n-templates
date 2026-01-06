import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Target, Eye, Users, Award, CheckCircle2 } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "To deliver reliable, affordable, and timely professional services with a personal approach.",
  },
  {
    icon: Eye,
    title: "Vision-Focused",
    description: "To become a trusted partner for startups, SMEs, and enterprises across India.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Every decision we make is guided by what's best for our clients' success.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards of quality and compliance in all our services.",
  },
];

const About = () => {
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
              About Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Your Trusted Partner for Business Success
            </h1>
            <p className="text-lg text-muted-foreground">
              We are a professional services firm providing business registration, taxation, legal compliance, government licensing, and digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Who We Are
              </h2>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                With over 15 years of experience, BizServices has established itself as a leading professional services firm in India. We specialize in simplifying complex business procedures and helping entrepreneurs focus on what matters most - growing their business.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our team comprises experienced Chartered Accountants, Company Secretaries, lawyers, and digital marketing experts who work together to provide comprehensive solutions for all your business needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "5000+", label: "Happy Clients" },
                  { value: "15+", label: "Years Experience" },
                  { value: "50+", label: "Expert Team" },
                  { value: "100+", label: "Services Offered" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-muted rounded-xl p-4 text-center">
                    <p className="font-display text-2xl font-bold text-secondary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary rounded-2xl p-8 text-primary-foreground"
            >
              <h3 className="font-display text-2xl font-bold mb-6">Our Core Values</h3>
              <div className="space-y-6">
                {values.map((value) => (
                  <div key={value.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <value.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{value.title}</h4>
                      <p className="text-primary-foreground/80 text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We go beyond just providing services - we build lasting relationships with our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Single-window solution for all business needs",
              "Experienced team of CAs, CSs & lawyers",
              "Transparent and competitive pricing",
              "Fast turnaround with defined timelines",
              "Dedicated personal account manager",
              "Post-service support and guidance",
              "Regular compliance reminders",
              "Secure document handling",
              "24/7 customer support",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3 bg-card rounded-xl p-4 shadow-sm"
              >
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
