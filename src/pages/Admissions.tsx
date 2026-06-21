import SEO from "../components/SEO";
import { useState } from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { FileText, Calendar, Building, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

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

const Admissions = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const enrollSchema = z.object({
    parentName: z
      .string()
      .min(
        3,
        t("admissions.validation.parentNameMin", {
          defaultValue: "Parent name must be at least 3 characters",
        }),
      ),
    email: z
      .string()
      .email(
        t("admissions.validation.emailInvalid", {
          defaultValue: "Invalid email address",
        }),
      ),
    phone: z
      .string()
      .min(
        10,
        t("admissions.validation.phoneMin", {
          defaultValue: "Phone must be at least 10 characters",
        }),
      )
      .max(
        15,
        t("admissions.validation.phoneMax", {
          defaultValue: "Phone must be at most 15 characters",
        }),
      ),
    studentName: z
      .string()
      .min(
        3,
        t("admissions.validation.studentNameMin", {
          defaultValue: "Student name must be at least 3 characters",
        }),
      ),
    gradeLevel: z
      .string()
      .min(
        1,
        t("admissions.validation.gradeRequired", {
          defaultValue: "Please select a grade level",
        }),
      ),
    message: z.string().optional(),
  });

  type EnrollForm = z.infer<typeof enrollSchema>;

  const form = useForm<EnrollForm>({
    resolver: zodResolver(enrollSchema),
    defaultValues: {
      parentName: "",
      email: "",
      phone: "",
      studentName: "",
      gradeLevel: "",
      message: "",
    },
  });

  const documents: string[] = t("admissions.documents", {
    returnObjects: true,
  }) as string[];

  const steps = [
    { icon: FileText, key: "submit" },
    { icon: Calendar, key: "schedule" },
    { icon: Building, key: "campus" },
    { icon: CheckCircle, key: "decision" },
  ];

  const onSubmit = async (data: EnrollForm) => {
    setLoading(true);

    const gradeLevelMap: Record<string, string> = {
      primary: "Primary",
      middle: "Middle",
      high: "High",
      ib: "IBDiloma",
    };

    try {
      const response = await fetch("/api/enroll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ParentName: data.parentName,
          ParentEmail: data.email,
          ParentPhone: data.phone,
          StudentName: data.studentName,
          GradeLevel: gradeLevelMap[data.gradeLevel] || data.gradeLevel,
          Message: data.message || "",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message || t("admissions.errorSubmit");
        throw new Error(errorMessage);
      }

      toast({
        title: t("admissions.toastTitle"),
        description: t("admissions.toastDesc"),
      });
      form.reset();
    } catch (error) {
      toast({
        title: t("admissions.errorTitle") || "Error",
        description:
          error instanceof Error ? error.message : t("admissions.errorMessage"),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO keywords="school admissions, apply, enrollment requirements, admissions process, Delta International Language Schools" title="Admissions | Delta International Language Schools" description="Delta International Language Schools - Find all the information you need about applying to Delta International Language Schools. Learn about our admissions process and requirements." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("admissions.pageTitle")}
          subtitle={t("admissions.pageSubtitle")}
        />
      </motion.div>

      {/* Process */}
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
              {t("admissions.processTitle")}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle">
              {t("admissions.processSubtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.key}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="feature-card text-center relative"
              >
                <motion.div
                  className="icon-circle mx-auto mb-3"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                >
                  <s.icon className="w-6 h-6" />
                </motion.div>

                <motion.span
                  initial={{ scale: 0, rotate: -25 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    delay: i * 0.08,
                  }}
                  className="absolute top-4 left-4 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center"
                >
                  {i + 1}
                </motion.span>

                <h3 className="font-semibold mb-2">
                  {t(`admissions.steps.${s.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`admissions.steps.${s.key}.desc`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Required Docs + Inquiry Form */}
      <section className="py-16 md:py-24 bg-secondary overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Documents */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h2 variants={fadeUp} className="section-title">
                {t("admissions.requiredDocs")}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground mb-6"
              >
                {t("admissions.docsIntro")}
              </motion.p>

              <motion.ul
                className="space-y-3 mb-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                {documents.map((doc, i) => (
                  <motion.li
                    key={doc}
                    variants={fadeRight}
                    className="flex items-center gap-2 text-sm"
                  >
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.25,
                        delay: i * 0.06,
                      }}
                    >
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    </motion.div>
                    {doc}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="grid grid-cols-2 gap-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.div
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="feature-card text-center"
                >
                  <p className="font-semibold text-sm">
                    {t("admissions.rollingAdmissions")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("admissions.rollingDesc")}
                  </p>
                </motion.div>

                <motion.div
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="feature-card text-center"
                >
                  <p className="font-semibold text-sm">
                    {t("admissions.financialAid")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("admissions.financialDesc")}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Form */}
            <Form {...form}>
              <motion.form
                onSubmit={form.handleSubmit(onSubmit)}
                variants={fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border space-y-4"
              >
                <motion.h3 variants={fadeUp} className="text-xl font-semibold">
                  {t("admissions.inquiryForm")}
                </motion.h3>

                <motion.div
                  variants={fadeUp}
                  className="grid grid-cols-2 gap-4"
                >
                  <FormField
                    control={form.control}
                    name="parentName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.parentName")}</FormLabel>
                        <FormControl>
                          <Input
                            id="parentName"
                            placeholder={t("admissions.parentName")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.email")}</FormLabel>
                        <FormControl>
                          <Input
                            id="email"
                            type="email"
                            placeholder={t("admissions.email")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="grid grid-cols-2 gap-4"
                >
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.phone")}</FormLabel>
                        <FormControl>
                          <Input
                            id="phone"
                            placeholder={t("admissions.phone")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="studentName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.studentName")}</FormLabel>
                        <FormControl>
                          <Input
                            id="studentName"
                            placeholder={t("admissions.studentName")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={fadeUp} className="space-y-1">
                  <FormField
                    control={form.control}
                    name="gradeLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.gradeLevel")}</FormLabel>
                        <FormControl>
                          <motion.select
                            whileFocus={{ scale: 1.01 }}
                            id="gradeLevel"
                            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
                            {...field}
                          >
                            <option value="">
                              {t("admissions.selectGrade")}
                            </option>
                            <option value="primary">
                              {t("admissions.gradePrimary")}
                            </option>
                            <option value="middle">
                              {t("admissions.gradeMiddle")}
                            </option>
                            <option value="high">
                              {t("admissions.gradeHigh")}
                            </option>
                            <option value="ib">
                              {t("admissions.gradeIB")}
                            </option>
                          </motion.select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={fadeUp} className="space-y-1">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("admissions.message")}</FormLabel>
                        <FormControl>
                          <Textarea
                            id="message"
                            placeholder={t("admissions.messagePlaceholder")}
                            {...field}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading
                        ? t("admissions.submitting")
                        : t("admissions.submit")}
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.form>
            </Form>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Admissions;
