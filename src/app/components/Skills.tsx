import { motion } from "motion/react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { cva, type VariantProps } from "class-variance-authority";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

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

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      className={cn("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />;
}

function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
import {
  Code2,
  Server,
  Database,
  Wrench,
  Layout,
  Layers,
  Palette,
  FileCode,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Layout,
    skills: [
      {
        name: "React.js",
        icon: Code2,
        level: 90,
        desc: "Hooks, performance optimization, component architecture",
      },
      {
        name: "Redux / Context API",
        icon: Layers,
        level: 82,
        desc: "State management patterns, selectors, middleware",
      },
      {
        name: "Tailwind CSS",
        icon: Palette,
        level: 88,
        desc: "Utility-first styling, responsive design, theming",
      },
      {
        name: "HTML5 / CSS3 / ES6+",
        icon: FileCode,
        level: 92,
        desc: "Semantic markup, modern JS features, accessibility",
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        icon: Server,
        level: 85,
        desc: "Async patterns, worker threads, best practices",
      },
      {
        name: "Express.js",
        icon: Code2,
        level: 83,
        desc: "Routing, middlewares, validation, error handling",
      },
      {
        name: "REST APIs",
        icon: Layers,
        level: 88,
        desc: "Design standards, versioning, documentation",
      },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      {
        name: "MongoDB",
        icon: Database,
        level: 80,
        desc: "Schema design, indexing, aggregation pipelines",
      },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      {
        name: "Git & GitHub",
        icon: Code2,
        level: 90,
        desc: "Branching strategies, PR workflows, CI integration",
      },
      {
        name: "Postman",
        icon: Wrench,
        level: 85,
        desc: "API testing, collections, environments",
      },
      {
        name: "JWT Authentication",
        icon: Layers,
        level: 82,
        desc: "Token lifecycles, refresh flows, security",
      },
      {
        name: "Cloud Deployment",
        icon: Server,
        level: 78,
        desc: "Hosting, environments, scaling, monitoring",
      },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-foreground mb-4 font-serif">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expertise in modern web technologies and development tools
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 18, delay: categoryIndex * 0.1 }}
            >
              <Card className="p-6 hover:shadow-xl transition-all duration-300 bg-card border-border">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl text-foreground">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ x: 8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <skill.icon className="w-5 h-5 text-primary" />
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="text-foreground">{skill.name}</span>
                          </TooltipTrigger>
                          <TooltipContent sideOffset={8}>{skill.desc}</TooltipContent>
                        </Tooltip>
                        <Badge variant="secondary" className="ml-auto">{skill.level}%</Badge>
                      </div>
                      <div className="mt-2">
                        <Progress value={skill.level} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
