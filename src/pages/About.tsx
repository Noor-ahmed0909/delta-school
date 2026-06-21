import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Sparkles, Globe, Lightbulb } from "lucide-react";
import gallery1 from "@/assets/gallery/gallery1.jpeg";
import directorImg from "@/assets/director.jpeg";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const valueKeys = [
  { icon: Sparkles, key: "joyful" },
  { icon: Globe, key: "global" },
  { icon: Lightbulb, key: "curiosity" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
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
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const About = () => {
  const { t } = useTranslation();

  const missionItems: string[] = t("about.missionItems", {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <SEO keywords="about us, school history, mission, vision, educational excellence, Delta International Language Schools" title="About Us | Delta International Language Schools" description="Delta International Language Schools - Learn about the history, mission, and vision of Delta International Language Schools. Discover our commitment to excellence in education." />
      <Layout>
      <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <PageHeader
          title={t("about.pageTitle")}
          subtitle={t("about.pageSubtitle")}
        />
      </motion.div>

      {/* Director */}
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
                src={directorImg}
                alt="Dr. Galal El-Far, General Director"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[3/4] max-w-md mx-auto"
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
              <motion.span
                variants={fadeUp}
                className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
              >
                {t("about.schoolDirector")}
              </motion.span>

              <motion.h2 variants={fadeUp} className="section-title">
                {t("about.directorName")}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-lg text-primary font-medium mb-4"
              >
                {t("about.directorTitle")}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground leading-relaxed mb-4"
              >
                {t("about.directorBio1")}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground leading-relaxed mb-4"
              >
                {t("about.directorBio2")}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground leading-relaxed"
              >
                {t("about.directorBio3")}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-secondary overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.img
                src={gallery1}
                alt="Students in classroom"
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
              <motion.span
                variants={fadeUp}
                className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
              >
                {t("about.ourMission")}
              </motion.span>

              <motion.h2 variants={fadeUp} className="section-title">
                {t("about.missionTitle")}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground leading-relaxed"
              >
                {t("about.missionIntro")}
              </motion.p>

              <motion.ul
                variants={staggerContainer}
                className="mt-4 space-y-2 text-muted-foreground"
              >
                {missionItems.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={fadeRight}
                    className="flex items-start gap-2"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: i * 0.08 }}
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2 variants={scaleIn} className="section-title">
              {t("about.visionTitle")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle max-w-3xl">
              {t("about.visionText")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <motion.div
            className="grid sm:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {valueKeys.map((v) => (
              <motion.div
                key={v.key}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card text-center"
              >
                <motion.div
                  className="icon-circle mx-auto"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                >
                  <v.icon className="w-6 h-6" />
                </motion.div>

                <h3 className="font-semibold text-lg mb-2">
                  {t(`about.values.${v.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`about.values.${v.key}.desc`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default About;