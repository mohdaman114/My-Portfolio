import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9 rounded-md",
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

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
      setActiveSection(id);
    }
  };

  const whatsappLink = "https://wa.me/917301627860?text=Hi%20I%20want%20to%20hire%20you";

  const linkClass = (id: string) =>
    cn(
      "transition-colors",
      activeSection === id
        ? "text-primary underline underline-offset-8 decoration-primary decoration-2"
        : "text-foreground hover:text-primary"
    );

  useEffect(() => {
    const ids = ["home", "skills", "projects", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.3, 0.6, 0.9] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-serif text-primary cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            Mohd Aman Alam
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className={linkClass("home")}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className={linkClass("skills")}
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className={linkClass("projects")}
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={linkClass("contact")}
            >
              Contact
            </button>
            <Button
              onClick={() => window.open(whatsappLink, "_blank")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Hire Me
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t border-border"
          >
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("home")}
                className={cn(linkClass("home"), "text-left")}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className={cn(linkClass("skills"), "text-left")}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={cn(linkClass("projects"), "text-left")}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={cn(linkClass("contact"), "text-left")}
              >
                Contact
              </button>
              <Button
                onClick={() => window.open(whatsappLink, "_blank")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground w-full"
              >
                Hire Me
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
