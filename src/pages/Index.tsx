import SEO from "../components/SEO";
import { useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Languages,
  Gamepad2,
  Heart,
  BookOpen,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  Camera,
  GraduationCap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-school.jpeg";
import { useTranslation } from "react-i18next";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

const stats = [
  { value: "3", labelKey: "index.stats.coreLanguages" },
  { value: "10+", labelKey: "index.stats.nationalities" },
  { value: "1:6", labelKey: "index.stats.teacherRatio" },
  { value: "100%", labelKey: "index.stats.funGuaranteed" },
];

const featureKeys = [
  { icon: Languages, key: "multilingual" },
  { icon: Gamepad2, key: "playBased" },
  { icon: Heart, key: "nurturing" },
  { icon: BookOpen, key: "literacy" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const},
  },
};

const TestimonialsCarousel = () => {
  const { t } = useTranslation();
  const testimonials = t("index.testimonialsList", { returnObjects: true }) as any[];
  const [current, setCurrent] = useState(0);

  const itemsPerView =
    typeof window !== "undefined" && window.innerWidth >= 1024
      ? 3
      : window.innerWidth >= 640
        ? 2
        : 1;

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const next = useCallback(
    () => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)),
    [maxIndex],
  );

  const prev = useCallback(
    () => setCurrent((c) => (c <= 0 ? maxIndex : c - 1)),
    [maxIndex],
  );

  return (
    <section className="py-16 md:py-24 bg-secondary overflow-hidden">
      <div className="container">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.h2 variants={fadeUp} className="section-title">
            {t("index.testimonials.title")}
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            {t("index.testimonials.subtitle")}
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: `-${current * (100 / itemsPerView)}%`,
              }}
              transition={{ type: "spring", stiffness: 90, damping: 18 }}
            >
              {testimonials.map((t_item, index) => (
                <motion.div
                  key={t_item.name}
                  className="shrink-0"
                  style={{
                    width: `calc(${100 / itemsPerView}% - ${((itemsPerView - 1) * 24) / itemsPerView}px)`,
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <Card className="border-border/60 h-full">
                    <CardContent className="pt-6">
                      <motion.div
                        initial={{ rotate: -8, opacity: 0 }}
                        whileInView={{ rotate: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                      >
                        <Quote className="w-8 h-8 text-primary/30 mb-3" />
                      </motion.div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        "{t_item.text}"
                      </p>

                      <div>
                        <p className="font-semibold text-foreground">{t_item.name}</p>
                        <p className="text-xs text-muted-foreground">{t_item.grade}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.button
            onClick={prev}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </motion.button>

          <motion.button
            onClick={next}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </motion.button>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setCurrent(i)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{ scale: i === current ? 1.2 : 1 }}
                className={`w-2.5 h-2.5 rounded-full ${i === current ? "bg-primary" : "bg-border"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <Button asChild size="lg" variant="outline">
            <Link to="/parent-resources">
              {t("index.testimonials.faqsLink")} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const Index = () => {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <>
      <SEO keywords="international language school, multilingual education, kindergarten, secondary school, Delta International Language Schools" title="Delta International Language Schools" description="Delta International Language Schools - offers world-class multilingual education from KG through Secondary. Enroll your child today!" />
      <Layout>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative overflow-hidden"
        style={{ background: "var(--hero-gradient)" }}
      >
        <div className="container py-16 md:py-24 lg:py-32">
          <motion.div
            className="grid lg:grid-cols-2 gap-10 items-center"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={staggerContainer}>
              <motion.span
                variants={fadeUp}
                className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6"
              >
                {t("index.heroBadge")}
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6"
              >
                {t("index.heroTitle")}{" "}
                <motion.span
                  className="text-accent inline-block"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity }}
                >
                  {t("index.heroTitleHighlight")}
                </motion.span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg text-primary-foreground/80 mb-8 max-w-lg"
              >
                {t("index.heroDesc")}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  >
                    <Link to="/enroll">
                      {t("index.enrollToday")} <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </motion.div>

                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground/30 text-secondary-text font-semibold hover:bg-primary-foreground/10"
                  >
                    <Link to="/programs">{t("index.ourPrograms")}</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div variants={scaleIn} style={{ y: imageY, scale: imageScale }}>
              <motion.img
                src={heroImg}
                alt="Delta International Language Schools campus"
                className="rounded-2xl shadow-2xl w-full object-contain "
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary">
        <div className="container">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((s) => (
              <motion.div
                key={s.labelKey}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.03 }}
                className="stat-item"
              >
                <div className="stat-number">{s.value}</div>
                <div className="stat-label">{t(s.labelKey)}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why DILS */}
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.h2 variants={fadeUp} className="section-title">
              {t("index.whyDILS")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("index.whySubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {featureKeys.map((f) => (
              <motion.div
                key={f.key}
                variants={scaleIn}
                whileHover={{ y: -10, rotateX: 4 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card text-center"
              >
                <motion.div
                  className="icon-circle mx-auto"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                >
                  <f.icon className="w-6 h-6" />
                </motion.div>

                <h3 className="font-semibold text-lg mb-2">
                  {t(`index.features.${f.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`index.features.${f.key}.desc`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <TestimonialsCarousel />

      {/* Explore More */}
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h2 variants={fadeUp} className="section-title">
              {t("index.exploreMore")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("index.exploreSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-2xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
              <Link to="/gallery" className="feature-card text-center group block">
                <div className="icon-circle mx-auto">
                  <Camera className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {t("index.photoGallery")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("index.photoGalleryDesc")}
                </p>
              </Link>

              <Link to="/alumni" className="feature-card text-center group block">
                <div className="icon-circle mx-auto">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {t("index.alumniTitle")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("index.alumniDesc")}
                </p>
              </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 md:py-24"
        style={{ background: "var(--page-header-gradient)" }}
      >
        <div className="container text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4"
            >
              {t("index.ctaTitle")}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto"
            >
              {t("index.ctaDesc")}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                >
                  <Link to="/enroll">{t("index.enrollNow")}</Link>
                </Button>
              </motion.div>

              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-secondary-text font-semibold hover:bg-primary-foreground/10"
                >
                  <Link to="/contact">{t("index.scheduleATour")}</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Index;