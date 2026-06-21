import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, DollarSign, CalendarCheck, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { useState } from "react";

const grades = [
  {
    id: "kg",
    labelKey: "enroll.grades.kg.label",
    fullNameKey: "enroll.grades.kg.fullName",
    schedule: [{ day: "Sunday – Thursday", time: "7:30 AM – 1:00 PM" }],
    subjects: [
      { subject: "Arabic Language", periods: 5 },
      { subject: "English Language", periods: 6 },
      { subject: "French / German", periods: 4 },
      { subject: "Mathematics", periods: 4 },
      { subject: "Arts & Crafts", periods: 3 },
      { subject: "Physical Education", periods: 2 },
      { subject: "Music & Movement", periods: 2 },
      { subject: "Free Play / Discovery", periods: 4 },
    ],
    fees: {
      tuition: "25,000 EGP",
      registration: "3,000 EGP",
      books: "2,500 EGP",
      uniform: "1,500 EGP",
      bus: "5,000 EGP",
    },
    deadlines: [
      { labelKey: "enroll.deadlines.earlyBird.label", dateKey: "enroll.dates.march31", noteKey: "enroll.deadlines.earlyBird.note" },
      { labelKey: "enroll.deadlines.regular.label", dateKey: "enroll.dates.june15", noteKey: "enroll.deadlines.regular.note" },
      { labelKey: "enroll.deadlines.firstInstallment.label", dateKey: "enroll.dates.august1", noteKey: "enroll.deadlines.firstInstallment.note" },
      { labelKey: "enroll.deadlines.secondInstallment.label", dateKey: "enroll.dates.december1", noteKey: "enroll.deadlines.secondInstallment.note" },
    ],
  },
  {
    id: "primary",
    labelKey: "enroll.grades.primary.label",
    fullNameKey: "enroll.grades.primary.fullName",
    schedule: [{ day: "Sunday – Thursday", time: "7:30 AM – 2:30 PM" }],
    subjects: [
      { subject: "Arabic Language", periods: 6 },
      { subject: "English Language", periods: 7 },
      { subject: "French / German", periods: 5 },
      { subject: "Mathematics", periods: 6 },
      { subject: "Science", periods: 4 },
      { subject: "Social Studies", periods: 3 },
      { subject: "ICT", periods: 2 },
      { subject: "Physical Education", periods: 2 },
      { subject: "Art & Music", periods: 2 },
    ],
    fees: {
      tuition: "32,000 EGP",
      registration: "3,500 EGP",
      books: "3,000 EGP",
      uniform: "1,500 EGP",
      bus: "5,500 EGP",
    },
    deadlines: [
      { labelKey: "enroll.deadlines.earlyBird.label", dateKey: "enroll.dates.march31", noteKey: "enroll.deadlines.earlyBird.note" },
      { labelKey: "enroll.deadlines.regular.label", dateKey: "enroll.dates.june15", noteKey: "enroll.deadlines.regular.note" },
      { labelKey: "enroll.deadlines.firstInstallment.label", dateKey: "enroll.dates.august1", noteKey: "enroll.deadlines.firstInstallment.note" },
      { labelKey: "enroll.deadlines.secondInstallment.label", dateKey: "enroll.dates.december1", noteKey: "enroll.deadlines.secondInstallment.note" },
    ],
  },
  {
    id: "preparatory",
    labelKey: "enroll.grades.preparatory.label",
    fullNameKey: "enroll.grades.preparatory.fullName",
    schedule: [{ day: "Sunday – Thursday", time: "7:15 AM – 3:00 PM" }],
    subjects: [
      { subject: "Arabic Language", periods: 5 },
      { subject: "English Language", periods: 7 },
      { subject: "French / German", periods: 5 },
      { subject: "Mathematics", periods: 7 },
      { subject: "Science (Physics, Chemistry, Biology)", periods: 6 },
      { subject: "Social Studies", periods: 3 },
      { subject: "ICT", periods: 2 },
      { subject: "Physical Education", periods: 2 },
    ],
    fees: {
      tuition: "38,000 EGP",
      registration: "4,000 EGP",
      books: "3,500 EGP",
      uniform: "1,500 EGP",
      bus: "6,000 EGP",
    },
    deadlines: [
      { labelKey: "enroll.deadlines.earlyBird.label", dateKey: "enroll.dates.march31", noteKey: "enroll.deadlines.earlyBird.note" },
      { labelKey: "enroll.deadlines.regular.label", dateKey: "enroll.dates.june15", noteKey: "enroll.deadlines.regular.note" },
      { labelKey: "enroll.deadlines.firstInstallment.label", dateKey: "enroll.dates.august1", noteKey: "enroll.deadlines.firstInstallment.note" },
      { labelKey: "enroll.deadlines.secondInstallment.label", dateKey: "enroll.dates.december1", noteKey: "enroll.deadlines.secondInstallment.note" },
    ],
  },
  {
    id: "secondary",
    labelKey: "enroll.grades.secondary.label",
    fullNameKey: "enroll.grades.secondary.fullName",
    schedule: [{ day: "Sunday – Thursday", time: "7:15 AM – 3:30 PM" }],
    subjects: [
      { subject: "Arabic Language", periods: 5 },
      { subject: "English Language", periods: 7 },
      { subject: "French / German", periods: 5 },
      { subject: "Mathematics", periods: 7 },
      { subject: "Physics", periods: 4 },
      { subject: "Chemistry", periods: 4 },
      { subject: "Biology", periods: 3 },
      { subject: "Social Studies / Philosophy", periods: 2 },
      { subject: "ICT", periods: 2 },
    ],
    fees: {
      tuition: "45,000 EGP",
      registration: "5,000 EGP",
      books: "4,000 EGP",
      uniform: "1,500 EGP",
      bus: "6,500 EGP",
    },
    deadlines: [
      { labelKey: "enroll.deadlines.earlyBird.label", dateKey: "enroll.dates.march31", noteKey: "enroll.deadlines.earlyBird.note" },
      { labelKey: "enroll.deadlines.regular.label", dateKey: "enroll.dates.june15", noteKey: "enroll.deadlines.regular.note" },
      { labelKey: "enroll.deadlines.firstInstallment.label", dateKey: "enroll.dates.august1", noteKey: "enroll.deadlines.firstInstallment.note" },
      { labelKey: "enroll.deadlines.secondInstallment.label", dateKey: "enroll.dates.december1", noteKey: "enroll.deadlines.secondInstallment.note" },
    ],
  },
];

const feeLabels: Record<string, string> = {
  tuition: "enroll.feeLabels.tuition",
  registration: "enroll.feeLabels.registration",
  books: "enroll.feeLabels.books",
  uniform: "enroll.feeLabels.uniform",
  bus: "enroll.feeLabels.bus",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const tabPanel: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.22,
      ease: "easeIn",
    },
  },
};

const Enroll = () => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState("kg");

  return (
    <>
      <SEO keywords="enroll now, student registration, school application, join us, Delta International Language Schools" title="Enroll Now | Delta International Language Schools" description="Delta International Language Schools - Start your journey with Delta International Language Schools. Complete the enrollment process for your child today." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("enroll.pageTitle")}
          subtitle={t("enroll.pageSubtitle")}
        />
      </motion.div>

      <section className="py-16 md:py-24">
        <div className="container">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto gap-1 bg-secondary p-1 rounded-xl">
                {grades.map((g) => (
                  <motion.div
                    key={g.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <TabsTrigger
                      value={g.id}
                      className="py-3 text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
                    >
                      {t(g.labelKey)}
                    </TabsTrigger>
                  </motion.div>
                ))}
              </TabsList>
            </motion.div>

            <AnimatePresence mode="wait">
              {grades.map((grade) =>
                grade.id === activeTab ? (
                  <TabsContent key={grade.id} value={grade.id} forceMount className="mt-8">
                    <motion.div
                      variants={tabPanel}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      className="space-y-8"
                    >
                      {/* Grade Header */}
                      <motion.div variants={fadeUp} className="text-center">
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                          {t(grade.fullNameKey)}
                        </h2>
                        <p className="text-muted-foreground mt-2">
                          {t("enroll.days." + grade.schedule[0].day)} • {grade.schedule[0].time}
                        </p>
                      </motion.div>

                      <div className="grid lg:grid-cols-3 gap-6">
                        {/* Schedule / Subjects */}
                        <motion.div variants={fadeLeft} className="lg:col-span-2">
                          <Card>
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-2 text-lg">
                                <motion.div whileHover={{ rotate: 8, scale: 1.08 }}>
                                  <Clock className="w-5 h-5 text-primary" />
                                </motion.div>
                                {t("enroll.weeklySchedule")}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>{t("enroll.subject")}</TableHead>
                                    <TableHead className="text-right">
                                      {t("enroll.periodsPerWeek")}
                                    </TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {grade.subjects.map((s, index) => (
                                    <motion.tr
                                      key={s.subject}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: 0.08 + index * 0.04, duration: 0.28 }}
                                      className="border-b border-border transition-colors hover:bg-secondary/40"
                                    >
                                      <TableCell className="font-medium">
                                        {t("enroll.subjects." + s.subject)}
                                      </TableCell>
                                      <TableCell className="text-right">
                                        <motion.div
                                          whileHover={{ scale: 1.06 }}
                                          className="inline-block"
                                        >
                                          <Badge variant="secondary">{s.periods}</Badge>
                                        </motion.div>
                                      </TableCell>
                                    </motion.tr>
                                  ))}
                                  <motion.tr
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      delay: 0.08 + grade.subjects.length * 0.04,
                                      duration: 0.28,
                                    }}
                                    className="bg-secondary/50 font-semibold border-b border-border"
                                  >
                                    <TableCell>{t("enroll.total")}</TableCell>
                                    <TableCell className="text-right">
                                      <Badge>
                                        {grade.subjects.reduce((a, b) => a + b.periods, 0)}
                                      </Badge>
                                    </TableCell>
                                  </motion.tr>
                                </TableBody>
                              </Table>
                            </CardContent>
                          </Card>
                        </motion.div>

                        {/* Fees */}
                        <motion.div variants={fadeRight}>
                          <Card>
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-2 text-lg">
                                <motion.div whileHover={{ rotate: 8, scale: 1.08 }}>
                                  <DollarSign className="w-5 h-5 text-accent" />
                                </motion.div>
                                {t("enroll.tuitionFees")}
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {Object.entries(grade.fees).map(([key, value], index) => (
                                <motion.div
                                  key={key}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.12 + index * 0.05, duration: 0.28 }}
                                  className="flex justify-between items-center py-2 border-b border-border last:border-0"
                                >
                                  <span className="text-sm text-muted-foreground">
                                    {t(feeLabels[key] || key)}
                                  </span>
                                  <span className="font-semibold text-sm">
                                    {value} {key === "bus" && t("enroll.optional")}
                                  </span>
                                </motion.div>
                              ))}
                            </CardContent>
                          </Card>
                        </motion.div>
                      </div>

                      {/* Payment Deadlines */}
                      <motion.div variants={fadeUp}>
                        <Card>
                          <CardHeader className="pb-4">
                            <CardTitle className="flex items-center gap-2 text-lg">
                              <motion.div whileHover={{ rotate: 8, scale: 1.08 }}>
                                <CalendarCheck className="w-5 h-5 text-primary" />
                              </motion.div>
                              {t("enroll.paymentDeadlines")}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                              {grade.deadlines.map((d, i) => (
                                <motion.div
                                  key={d.labelKey}
                                  variants={scaleIn}
                                  whileHover={{ y: -6, scale: 1.02 }}
                                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                                  className="relative p-4 rounded-xl bg-secondary border border-border hover:border-primary/30"
                                >
                                  <motion.span
                                    initial={{ scale: 0, rotate: -20 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 260,
                                      damping: 16,
                                      delay: 0.18 + i * 0.06,
                                    }}
                                    className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center"
                                  >
                                    {i + 1}
                                  </motion.span>
                                  <h4 className="font-semibold text-sm mb-1">{t(d.labelKey)}</h4>
                                  <p className="text-primary font-bold text-sm mb-1">
                                    {i18n.language === "ar" ? "\u200F" : ""}
                                    {t(d.dateKey)}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {i18n.language === "ar" ? "\u200F" : ""}
                                    {t(d.noteKey)}
                                  </p>
                                </motion.div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>

                      {/* CTA */}
                      <motion.div variants={fadeUp} className="text-center pt-4">
                        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            asChild
                            size="lg"
                            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                          >
                            <Link to="/admissions">
                              {t("enroll.applyNow")} {t(grade.labelKey)}
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                          </Button>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </TabsContent>
                ) : null
              )}
            </AnimatePresence>
          </Tabs>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Enroll;