import { motion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useState, useEffect } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline:
          "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function cn(...inputs: Array<string | undefined>) {
  return twMerge(clsx(inputs));
}

function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export function Hero() {
    const whatsappLink = "https://wa.me/917301627860?text=Hi%20I%20want%20to%20hire%20you";
  
    const scrollToSection = (id: string) => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    };
  
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05 }
      }
    };
  
    const wordVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    };
  
    const roles = [
      "Full Stack Developer",
      "DevOps Developer",
      "Backend Developer",
      "UI/UX Designer"
    ];
  
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [scrollX, setScrollX] = useState(0);
    const typingSpeed = 150;
    const deletingSpeed = 100;
    const delayBeforeDeleting = 1000;
  
    useEffect(() => {
      const handleTyping = () => {
        const fullText = roles[currentRoleIndex];
        if (isDeleting) {
          setCurrentText(fullText.substring(0, currentText.length - 1));
          if (currentText.length === 0) {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          }
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1));
          if (currentText.length === fullText.length) {
            setTimeout(() => setIsDeleting(true), delayBeforeDeleting);
          }
        }
      };
  
      const timer = setTimeout(
        handleTyping,
        isDeleting ? deletingSpeed : typingSpeed
      );
  
      return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentRoleIndex, roles]);
  
    useEffect(() => {
      const handleScroll = () => {
        setScrollX(window.scrollY);
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
    return (
      <section id="home" className="min-h-screen flex items-center pt-16 md:pt-20 relative overflow-hidden">
        {/* Background Image - Using img tag for better debugging */}
        <img 
          src="/bg.png" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover z-[-1]"
          style={{ opacity: 1 }}
          onError={(e) => console.error('Background image failed to load:', e)}
        />
        {/* Overlay Image (Animated on Scroll - moves right to left when scrolling down) */}
        <motion.div
          className="absolute bottom-0 right-0 max-w-sm opacity-100 z-0"
          style={{ x: -scrollX * 0.1 }}
          initial={{ x: 0 }}
        >
          <img 
            src="/ob.png" 
            alt="Decorative overlay" 
            className="w-full h-auto"
            style={{ filter: 'brightness(1)' }}
            onError={(e) => console.error('Overlay image failed to load:', e)}
          />
        </motion.div>
        {/* Foreground Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20" style={{ background: 'transparent' }}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight font-serif"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.6 }}
              >
                {["I", "build", "scalable,"].map((w, i) => (
                  <motion.span
                    key={`t1-${i}`}
                    variants={wordVariants}
                    className="inline-block mr-2"
                  >
                    {w}
                  </motion.span>
                ))}
                <motion.span
                  variants={wordVariants}
                  className="inline-block mr-2 text-primary"
                >
                  high-performance
                </motion.span>
                {["web", "applications."].map((w, i) => (
                  <motion.span
                    key={`t2-${i}`}
                    variants={wordVariants}
                    className="inline-block mr-2"
                  >
                    {w}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl text-muted-foreground h-8" // Added h-8 to prevent layout shift
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {currentText}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block ml-1"
                >
                  |
                </motion.span>
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  onClick={() => scrollToSection("projects")}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6"
                >
                  View Projects
                </Button>
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6"
                >
                  Hire Me
                </Button>
              </motion.div>
            </motion.div>

            {/* Removed Unsplash image */}
          </div>
        </div>
      </section>
    );
  }
