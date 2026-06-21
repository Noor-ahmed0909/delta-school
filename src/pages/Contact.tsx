import SEO from "../components/SEO";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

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

const Contact = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const contactInfoItems = [
    { icon: MapPin, titleKey: "contact.visitUs", detail: t("footer.address") },
    { icon: Phone, titleKey: "contact.callUs", detail: "+20(050) 2529808" },
    { icon: Mail, titleKey: "contact.emailUs", detail: "IT@Delta-schools.com" },
    { icon: Clock, titleKey: "contact.officeHours", detail: t("contact.officeHoursDetail") },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      toast({
        title: t("contact.toastTitle"),
        description: t("contact.toastDesc"),
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <SEO keywords="contact us, school location, inquiries, map, get in touch, Delta International Language Schools" title="Contact Us | Delta International Language Schools" description="Delta International Language Schools - Get in touch with Delta International Language Schools. Find our contact details, location map, and reach out for any inquiries." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("contact.pageTitle")}
          subtitle={t("contact.pageSubtitle")}
        />
      </motion.div>

      {/* Contact Info Cards */}
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="container">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {contactInfoItems.map((c) => (
              <motion.div
                key={c.titleKey}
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
                  <c.icon className="w-6 h-6" />
                </motion.div>
                <h3 className="font-semibold mb-1">{t(c.titleKey)}</h3>
                <p className="text-sm text-muted-foreground">{c.detail}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h2 variants={fadeUp} className="section-title">
                {t("contact.sendMessage")}
              </motion.h2>

              <motion.form
                onSubmit={handleSubmit}
                className="space-y-4 mt-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
              >
                <motion.div variants={fadeUp}>
                  <label className="text-sm font-medium mb-1 block">
                    {t("contact.fullName")}
                  </label>
                  <Input required placeholder="John Doe" />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="text-sm font-medium mb-1 block">
                    {t("contact.email")}
                  </label>
                  <Input required type="email" placeholder="john@example.com" />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="text-sm font-medium mb-1 block">
                    {t("contact.phone")}
                  </label>
                  <Input placeholder="+1 (555) 123-4567" />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="text-sm font-medium mb-1 block">
                    {t("contact.subject")}
                  </label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder={t("contact.selectSubject")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admissions">
                        {t("contact.subjectAdmissions")}
                      </SelectItem>
                      <SelectItem value="tour">
                        {t("contact.subjectTour")}
                      </SelectItem>
                      <SelectItem value="programs">
                        {t("contact.subjectPrograms")}
                      </SelectItem>
                      <SelectItem value="general">
                        {t("contact.subjectGeneral")}
                      </SelectItem>
                      <SelectItem value="other">
                        {t("contact.subjectOther")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="text-sm font-medium mb-1 block">
                    {t("contact.messageLabel")}
                  </label>
                  <Textarea
                    required
                    placeholder={t("contact.messagePlaceholder")}
                    rows={4}
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? t("contact.sending") : t("contact.send")}
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.form>
            </motion.div>

            {/* Map + Tour CTA */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h2 variants={fadeUp} className="section-title">
                {t("contact.findUs")}
              </motion.h2>

              <motion.div
                variants={scaleIn}
                whileHover={{ y: -4 }}
                className="mt-6 rounded-2xl overflow-hidden aspect-[4/3] bg-muted shadow-sm"
              >
                <iframe
                  title="School location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=31.35%2C31.04%2C31.45%2C31.10&layer=mapnik"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                className="feature-card mt-6"
              >
                <h3 className="font-semibold text-lg mb-2">
                  {t("contact.scheduleVisit")}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t("contact.scheduleDesc")}
                </p>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full">
                    {t("contact.bookTour")}
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default Contact;