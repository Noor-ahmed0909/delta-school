import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const categoryKeys = ["family", "development", "expectations", "values"];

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
  hidden: { opacity: 0, x: -32 },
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
  hidden: { opacity: 0, scale: 0.95 },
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

const ParentResources = () => {
  const { t } = useTranslation();

  const faqs = t("parentResources.faqs", {
    returnObjects: true,
  }) as { q: string; a: string }[];

  return (
    <>
      <SEO keywords="parent resources, student portal, parent guides, school information for parents, Delta International Language Schools" title="Parent Resources | Delta International Language Schools" description="Delta International Language Schools - Access important resources, portals, and guides for parents of students at Delta International Language Schools." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("parentResources.pageTitle")}
          subtitle={t("parentResources.pageSubtitle")}
        />
      </motion.div>

      {/* Interview Questions Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-4xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <motion.div
                className="icon-circle shrink-0"
                whileHover={{ rotate: 8, scale: 1.08 }}
                transition={{ duration: 0.25 }}
              >
                <Users className="w-6 h-6" />
              </motion.div>

              <h2 className="section-title mb-0">
                {t("parentResources.interviewTitle")}
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-muted-foreground mb-10 max-w-2xl"
            >
              {t("parentResources.interviewDesc")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {categoryKeys.map((key) => {
              const questions = t(
                `parentResources.categories.${key}.questions`,
                { returnObjects: true }
              ) as string[];

              return (
                <motion.div
                  key={key}
                  variants={scaleIn}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <Card className="border-border/60 h-full">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg font-display">
                        {t(`parentResources.categories.${key}.title`)}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <motion.ul
                        className="space-y-3"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                      >
                        {questions.map((q, i) => (
                          <motion.li
                            key={i}
                            variants={fadeLeft}
                            className="flex gap-2 text-sm text-muted-foreground leading-relaxed"
                          >
                            <motion.span
                              className="text-primary font-bold mt-0.5 shrink-0"
                              initial={{ scale: 0.8, opacity: 0 }}
                              whileInView={{ scale: 1, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.25, delay: i * 0.04 }}
                            >
                              {i + 1}.
                            </motion.span>
                            {q}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <motion.div
                className="icon-circle shrink-0"
                whileHover={{ rotate: 8, scale: 1.08 }}
                transition={{ duration: 0.25 }}
              >
                <HelpCircle className="w-6 h-6" />
              </motion.div>

              <h2 className="section-title mb-0">
                {t("parentResources.faqTitle")}
              </h2>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <AccordionItem value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-base">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default ParentResources;