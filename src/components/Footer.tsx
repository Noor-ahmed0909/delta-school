import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { labelKey: "footer.links.about", path: "/about" },
    { labelKey: "footer.links.programs", path: "/programs" },
    { labelKey: "footer.links.admissions", path: "/admissions" },
    { labelKey: "footer.links.campusLife", path: "/campus-life" },
    { labelKey: "footer.links.news", path: "/news" },
    { labelKey: "footer.links.contact", path: "/contact" },
    { labelKey: "footer.links.parentResources", path: "/parent-resources" },
    { labelKey: "footer.links.gallery", path: "/gallery" },
    { labelKey: "footer.links.alumni", path: "/alumni" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-display font-bold mb-4">{t("footer.brandName")}</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-background/70 hover:text-background transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.programs")}</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>{t("footer.programList.primary")}</li>
              <li>{t("footer.programList.middle")}</li>
              <li>{t("footer.programList.high")}</li>
              <li>{t("footer.programList.ib")}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.contactInfo")}</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                {t("footer.address")}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                +20(050) 2529808
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                IT@Delta-schools.com
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" />
                {t("footer.hours")}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 text-center text-sm text-background/50">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
