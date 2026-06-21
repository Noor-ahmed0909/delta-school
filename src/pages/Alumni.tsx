import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useTranslation } from "react-i18next";
import {
  Award,
  GraduationCap,
  Star,
  Trophy,
  Medal,
  Lightbulb,
  Globe,
  Music,
  Cpu,
  BookOpen,
  Heart,
  Palette,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import alumni1 from "@/assets/alumni1.jpeg";
import alumni2 from "@/assets/alumni2.jpeg";
import alumni3 from "@/assets/alumni3.jpeg";
import alumni4 from "@/assets/alumni4.jpeg";
import alumni5 from "@/assets/alumni5.jpeg";
import alumni6 from "@/assets/alumni6.jpeg";
import graduationImg from "@/assets/gallery/graduation.jpg";
import assemblyImg from "@/assets/gallery/assembly.jpg";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const alumniImgs = [
  alumni1,
  alumni2,
  alumni3,
  alumni4,
  alumni5,
  alumni6,
];

const outstandingIcons = [
  Trophy,
  Star,
  Award,
  GraduationCap,
  Medal,
  Lightbulb,
  Globe,
  Music,
  Cpu,
  BookOpen,
  Heart,
  Palette,
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const Alumni = () => {
  const { t } = useTranslation();

  const alumniData = t("alumni.students", { returnObjects: true }) as any[];
  const alumni = alumniData.map((a: any, i: number) => ({ ...a, img: alumniImgs[i] }));

  const outstandingData = t("alumni.outstanding", { returnObjects: true }) as any[];
  const outstanding = outstandingData.map((o: any, i: number) => ({
    ...o,
    icon: outstandingIcons[i],
  }));

  return (
    <>
      <SEO keywords="alumni network, school graduates, alumni events, inspiring stories, Delta International Language Schools" title="Alumni | Delta International Language Schools" description="Delta International Language Schools - Stay connected with the Delta International Language Schools alumni network. Read inspiring stories and join alumni events." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("alumni.pageTitle")}
          subtitle={t("alumni.pageSubtitle")}
        />
      </motion.div>

      {/* Alumni Section */}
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
              {t("alumni.alumniTitle")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("alumni.alumniSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {alumni.map((a) => (
              <motion.div
                key={a.name}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <Card className="overflow-hidden border-border/60 h-full">
                  <div className="aspect-[3/4] overflow-hidden">
                    <motion.img
                      src={a.img}
                      alt={a.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.45 }}
                      loading="lazy"
                    />
                  </div>

                  <CardContent className="pt-4">
                    <h3 className="font-semibold text-lg text-foreground">
                      {a.name}
                    </h3>
                    <p className="text-xs text-primary font-medium mb-1">
                      {a.graduation}
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">
                      {a.current}
                    </p>
                    <motion.p
                      initial={{ opacity: 0.85 }}
                      whileHover={{ opacity: 1 }}
                      className="text-sm text-muted-foreground italic"
                    >
                      "{a.quote}"
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Photo Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <motion.img
          src={graduationImg}
          alt="Graduation ceremony"
          className="w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          loading="lazy"
        />

        <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.p
              className="text-primary-foreground text-4xl md:text-5xl font-display font-bold"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            >
              500+
            </motion.p>
            <p className="text-primary-foreground/80 text-lg">
              {t("alumni.graduatesSince")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Outstanding Students */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.h2 variants={fadeUp} className="section-title">
              {t("alumni.outstandingTitle")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("alumni.outstandingSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {outstanding.map((s) => (
              <motion.div
                key={s.name}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card flex gap-4"
              >
                <motion.div
                  className="icon-circle shrink-0"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                >
                  <s.icon className="w-6 h-6" />
                </motion.div>

                <div>
                  <h3 className="font-semibold text-lg text-foreground">
                    {s.name}
                  </h3>
                  <p className="text-xs text-primary font-medium">{s.grade}</p>
                  <p className="text-sm font-medium text-foreground mt-1">
                    {s.achievement}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Community */}
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.img
                src={assemblyImg}
                alt="School community"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ duration: 0.35 }}
                loading="lazy"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.h2 variants={fadeRight} className="section-title">
                {t("alumni.communityTitle")}
              </motion.h2>

              <motion.p
                variants={fadeRight}
                className="text-muted-foreground leading-relaxed mb-4"
              >
                {t("alumni.communityText1")}
              </motion.p>

              <motion.p
                variants={fadeRight}
                className="text-muted-foreground leading-relaxed"
              >
                {t("alumni.communityText2")}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Alumni;