import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import {
  BookOpen,
  GraduationCap,
  Award,
  Trophy,
  Languages,
  Calculator,
  FlaskConical,
  Palette,
  Music,
  Globe,
} from "lucide-react";
import scienceImg from "@/assets/science-lab.jpeg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const programKeys = [
  { icon: BookOpen, key: "primary" },
  { icon: GraduationCap, key: "middle" },
  { icon: Award, key: "high" },
  { icon: Trophy, key: "ib" },
];

const subjectKeys = [
  { icon: Languages, key: "languages" },
  { icon: Calculator, key: "math" },
  { icon: FlaskConical, key: "sciences" },
  { icon: Palette, key: "arts" },
  { icon: Music, key: "music" },
  { icon: Globe, key: "social" },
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
      duration: 0.6,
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
      duration: 0.6,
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

const Programs = () => {
  const { t } = useTranslation();
  const facilitiesList: string[] = t("programs.facilitiesList", {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <SEO keywords="academic programs, curriculum, KG to secondary, educational programs, Delta International Language Schools" title="Academic Programs | Delta International Language Schools" description="Delta International Language Schools - Discover the diverse and comprehensive academic programs offered at Delta International Language Schools from KG to Secondary." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("programs.pageTitle")}
          subtitle={t("programs.pageSubtitle")}
        />
      </motion.div>

      {/* Programs Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {programKeys.map((p) => {
              const features: string[] = t(
                `programs.programs.${p.key}.features`,
                { returnObjects: true }
              ) as string[];

              return (
                <motion.div
                  key={p.key}
                  variants={scaleIn}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="feature-card"
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className="icon-circle"
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p.icon className="w-6 h-6" />
                    </motion.div>

                    <motion.span
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3 }}
                      className="px-3 py-1 rounded-full border border-border text-xs font-medium text-muted-foreground"
                    >
                      {t(`programs.programs.${p.key}.age`)}
                    </motion.span>
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {t(`programs.programs.${p.key}.title`)}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {t(`programs.programs.${p.key}.desc`)}
                  </p>

                  <motion.ul
                    className="space-y-2 mb-6"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    {features.map((f, i) => (
                      <motion.li
                        key={f}
                        variants={fadeRight}
                        className="flex items-center gap-2 text-sm"
                      >
                        <motion.span
                          className="w-1.5 h-1.5 rounded-full bg-primary"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.2, delay: i * 0.04 }}
                        />
                        {f}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Button variant="default" className="w-full">
                      {t("programs.learnMore")}
                    </Button>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Subject Areas */}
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
              {t("programs.subjectAreas")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("programs.subjectSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {subjectKeys.map((s) => (
              <motion.div
                key={s.key}
                variants={scaleIn}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card text-center py-6"
              >
                <motion.div
                  className="icon-circle mx-auto mb-3"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                >
                  <s.icon className="w-5 h-5" />
                </motion.div>

                <h4 className="font-semibold text-sm mb-1">
                  {t(`programs.subjects.${s.key}.label`)}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {t(`programs.subjects.${s.key}.stat`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.img
                src={scienceImg}
                alt="Students in science laboratory"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ duration: 0.35 }}
                loading="lazy"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h2 variants={fadeRight} className="section-title">
                {t("programs.facilitiesTitle")}
              </motion.h2>

              <motion.p
                variants={fadeRight}
                className="text-muted-foreground mb-6"
              >
                {t("programs.facilitiesDesc")}
              </motion.p>

              <motion.ul
                className="space-y-3"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                {facilitiesList.map((item, i) => (
                  <motion.li
                    key={item}
                    variants={fadeRight}
                    className="flex items-center gap-3 text-sm"
                  >
                    <motion.span
                      className="w-2 h-2 rounded-full bg-accent shrink-0"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: i * 0.04 }}
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={fadeRight}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6"
              >
                <Button asChild>
                  <Link to="/campus-life">{t("programs.campusTour")}</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Programs;