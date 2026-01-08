import { motion } from "motion/react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: Array<string | undefined>) {
  return twMerge(clsx(inputs));
}
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",
        className
      )}
      {...props}
    />
  );
}
import { CheckCircle2, Code2, Zap, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: CheckCircle2,
    title: "5+ Live Projects",
    description: "Production-ready applications",
  },
  {
    icon: Code2,
    title: "MERN Stack Expert",
    description: "Full-stack development",
  },
  {
    icon: Zap,
    title: "Clean & Scalable Code",
    description: "Best practices & patterns",
  },
  {
    icon: TrendingUp,
    title: "Performance-Focused",
    description: "Optimized user experience",
  },
];

export function Highlights() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-block p-3 bg-primary/10 rounded-lg mb-4"
                >
                  <highlight.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="text-foreground mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {highlight.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
