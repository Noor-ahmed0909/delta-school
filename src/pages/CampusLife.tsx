import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import {
  Music,
  Palette,
  Globe,
  Cpu,
  HeartHandshake,
  Dumbbell,
  BookOpen,
  Camera,
  Leaf,
} from "lucide-react";
import scienceImg from "@/assets/science-lab.jpeg";
import heroImg from "@/assets/hero-school.jpeg";
import gallery20 from "@/assets/gallery/gallery20.jpeg";
import gallery11 from "@/assets/gallery/gallery11.jpeg";
import gallery24 from "@/assets/gallery/gallery24.jpeg";
import gallery3 from "@/assets/gallery/gallery3.jpeg";
import gallery15 from "@/assets/gallery/gallery15.jpeg";
import gallery25 from "@/assets/gallery/gallery25.jpeg";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const activityIcons = [
  Music,
  Palette,
  Globe,
  Cpu,
  HeartHandshake,
  Dumbbell,
  BookOpen,
  Camera,
  Leaf,
];

const activityKeys = [
  "performingArts",
  "visualArts",
  "cultural",
  "stem",
  "community",
  "sportsAthletics",
  "reading",
  "media",
  "environment",
];

const albumImgs = [
  gallery20,
  gallery25,
  gallery11,
  gallery24,
  gallery3,
  heroImg,
  gallery15,
  scienceImg,
];

const albumPhotoCounts = [19, 12, 11, 25, 23, 15, 18, 14, 10];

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

const CampusLife = () => {
  const { t } = useTranslation();
  const albumTitleKeys = t("campusLife.albums", { returnObjects: true }) as string[];

  return (
    <>
      <SEO keywords="campus life, student activities, extracurricular clubs, school facilities, Delta International Language Schools" title="Campus Life | Delta International Language Schools" description="Delta International Language Schools - Explore the vibrant campus life at Delta International Language Schools. Discover our facilities, clubs, and extracurricular activities." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("campusLife.pageTitle")}
          subtitle={t("campusLife.pageSubtitle")}
        />
      </motion.div>

      {/* Photo Album */}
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
              {t("campusLife.photoAlbum")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("campusLife.photoSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {albumImgs.map((img, i) => (
              <motion.div
                key={albumTitleKeys[i]}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <motion.img
                  src={img}
                  alt={albumTitleKeys[i]}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  loading="lazy"
                />

                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"
                  initial={{ opacity: 0.9 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div
                  className="absolute bottom-4 left-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                >
                  <p className="text-primary-foreground/70 text-sm">
                    {albumPhotoCounts[i]} {t("campusLife.photos")}
                  </p>
                  <h3 className="text-primary-foreground font-semibold text-lg">
                    {albumTitleKeys[i]}
                  </h3>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={fadeUp}
              className="text-primary font-semibold text-sm mb-2"
            >
              {t("campusLife.activitiesBadge")}
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-title">
              {t("campusLife.activitiesTitle")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("campusLife.activitiesSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {activityKeys.map((key, i) => {
              const Icon = activityIcons[i];

              return (
                <motion.div
                  key={key}
                  variants={scaleIn}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="feature-card"
                >
                  <motion.div
                    className="icon-circle"
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>

                  <h3 className="font-semibold text-lg mb-2">
                    {t(`campusLife.activities.${key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`campusLife.activities.${key}.desc`)}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default CampusLife;