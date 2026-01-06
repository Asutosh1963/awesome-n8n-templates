import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Complete Guide to Private Limited Company Registration in India",
    excerpt: "Learn about the step-by-step process, documents required, and benefits of registering a private limited company in India.",
    category: "Business & Startup",
    author: "Rajesh Kumar",
    date: "Dec 28, 2025",
    readTime: "8 min read",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "GST Return Filing: Everything You Need to Know for 2026",
    excerpt: "A comprehensive guide to GST returns including GSTR-1, GSTR-3B, and annual returns with due dates and penalties.",
    category: "GST & Taxation",
    author: "Priya Sharma",
    date: "Dec 25, 2025",
    readTime: "10 min read",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "MSME Registration: Benefits and How to Apply Online",
    excerpt: "Discover the advantages of MSME/Udyam registration and the simple online process to register your business.",
    category: "Business & Startup",
    author: "Amit Patel",
    date: "Dec 22, 2025",
    readTime: "6 min read",
    image: "/placeholder.svg",
  },
  {
    id: 4,
    title: "Director KYC: Annual Compliance Guide for Company Directors",
    excerpt: "Understanding the mandatory DIR-3 KYC compliance for directors - deadlines, process, and penalties.",
    category: "Legal & Compliance",
    author: "Sneha Reddy",
    date: "Dec 20, 2025",
    readTime: "5 min read",
    image: "/placeholder.svg",
  },
  {
    id: 5,
    title: "Top Digital Marketing Strategies for Small Businesses in 2026",
    excerpt: "Effective and affordable digital marketing tactics to grow your business online and reach more customers.",
    category: "Technology & Digital Marketing",
    author: "Vikram Singh",
    date: "Dec 18, 2025",
    readTime: "7 min read",
    image: "/placeholder.svg",
  },
  {
    id: 6,
    title: "FSSAI License: Types, Requirements, and Application Process",
    excerpt: "Everything you need to know about food business licensing in India - from basic to state and central licenses.",
    category: "Legal & Compliance",
    author: "Neha Gupta",
    date: "Dec 15, 2025",
    readTime: "9 min read",
    image: "/placeholder.svg",
  },
];

const categories = [
  "All",
  "Business & Startup",
  "GST & Taxation",
  "Legal & Compliance",
  "Technology & Digital Marketing",
];

const Blog = () => {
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
              Our Blog
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Insights & Resources
            </h1>
            <p className="text-lg text-muted-foreground">
              Stay updated with the latest business tips, compliance updates, and industry insights from our experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-background">
        <div className="container">
          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-12 justify-center"
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-secondary/20 hover:text-secondary"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elegant transition-shadow group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      {post.author}
                    </span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-secondary hover:underline"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
