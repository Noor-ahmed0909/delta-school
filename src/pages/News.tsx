import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useTranslation } from "react-i18next";
import scienceImg from "@/assets/science-lab.jpeg";
import heroImg from "@/assets/hero-school.jpeg";
import gallery1 from "@/assets/gallery/gallery1.jpeg";
import gallery14 from "@/assets/gallery/gallery14.jpeg";
import gallery3 from "@/assets/gallery/gallery3.jpeg";
import gallery7 from "@/assets/gallery/gallery7.jpeg";
import gallery23 from "@/assets/gallery/gallery23.jpeg";
import gallery10 from "@/assets/gallery/gallery10.jpeg";
import gallery22 from "@/assets/gallery/gallery22.jpeg";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const newsImgs = [
  gallery1,
  gallery3,
  gallery10,
  gallery23,
  scienceImg,
  heroImg,
  gallery14,
  gallery22,
  gallery7,
];

const newsColors = [
  "bg-accent",
  "bg-primary",
  "bg-accent",
  "bg-primary",
  "bg-accent",
  "bg-primary",
  "bg-accent",
  "bg-primary",
  "bg-accent",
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

type NewsArticle = {
  title: string;
  category: string;
  date: string;
  desc: string;
  img: string;
  color: string;
};

const News = () => {
  const { t } = useTranslation();

  const articlesData = t("news.articles", { returnObjects: true }) as Omit<
    NewsArticle,
    "img" | "color"
  >[];

  const articles: NewsArticle[] = articlesData.map((a, i) => ({
    ...a,
    img: newsImgs[i],
    color: newsColors[i],
  }));

  return (
    <>
      <SEO keywords="school news, announcements, upcoming events, academic updates, Delta International Language Schools" title="News & Events | Delta International Language Schools" description="Delta International Language Schools - Stay updated with the latest news, announcements, and upcoming events at Delta International Language Schools." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("news.pageTitle")}
          subtitle={t("news.pageSubtitle")}
        />
      </motion.div>

      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {articles.map((a, i) => (
              <motion.article
                key={a.title}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card overflow-hidden p-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={a.img}
                    alt={a.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.45 }}
                    loading="lazy"
                  />

                  <motion.span
                    initial={{ opacity: 0, scale: 0.8, y: -8 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-primary-foreground ${a.color}`}
                  >
                    {a.category}
                  </motion.span>
                </div>

                <motion.div
                  className="p-6"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.p
                    variants={fadeUp}
                    className="text-xs text-muted-foreground mb-2"
                  >
                    {a.date}
                  </motion.p>

                  <motion.h3
                    variants={fadeUp}
                    className="font-semibold text-lg mb-2"
                  >
                    {a.title}
                  </motion.h3>

                  <motion.p
                    variants={fadeUp}
                    className="text-sm text-muted-foreground mb-4 line-clamp-3"
                  >
                    {a.desc}
                  </motion.p>

                  <motion.button
                    variants={fadeUp}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    {t("news.readMore")}
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </motion.button>
                </motion.div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default News;