import SEO from "../components/SEO";
import {  useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import gallery1 from "@/assets/gallery/gallery1.jpeg";
import gallery2 from "@/assets/gallery/gallery2.jpeg";
import gallery3 from "@/assets/gallery/gallery3.jpeg";
import gallery4 from "@/assets/gallery/gallery4.jpeg";
import gallery5 from "@/assets/gallery/gallery5.jpeg";
import gallery6 from "@/assets/gallery/gallery6.jpeg";
import gallery7 from "@/assets/gallery/gallery7.jpeg";
import gallery8 from "@/assets/gallery/gallery8.jpeg";
import gallery9 from "@/assets/gallery/gallery9.jpeg";
import gallery10 from "@/assets/gallery/gallery10.jpeg";
import gallery11 from "@/assets/gallery/gallery11.jpeg";
import gallery12 from "@/assets/gallery/gallery12.jpeg";
import gallery13 from "@/assets/gallery/gallery13.jpeg";
import gallery14 from "@/assets/gallery/gallery14.jpeg";
import gallery15 from "@/assets/gallery/gallery15.jpeg";
import gallery16 from "@/assets/gallery/gallery16.jpeg";
import gallery17 from "@/assets/gallery/gallery17.jpeg";
import gallery18 from "@/assets/gallery/gallery18.jpeg";
import gallery19 from "@/assets/gallery/gallery19.jpeg";
import gallery20 from "@/assets/gallery/gallery20.jpeg";
import gallery21 from "@/assets/gallery/gallery21.jpeg";
import gallery22 from "@/assets/gallery/gallery22.jpeg";
import gallery23 from "@/assets/gallery/gallery23.jpeg";
import gallery24 from "@/assets/gallery/gallery24.jpeg";
import gallery25 from "@/assets/gallery/gallery25.jpeg";

const photoImgs = [
gallery1,
gallery2,
gallery3,
gallery4,
gallery5,
gallery6,
gallery7,
gallery8,
gallery9,
gallery10,
gallery11,
gallery12,
gallery13,
gallery14,
gallery15,
gallery16,
gallery17,
gallery18,
gallery19,
gallery20,
gallery21,
gallery22,
gallery23,
gallery24,
gallery25,
];

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};


type GalleryPhoto = {
  title: string;
  category: string;
  src: string;
};

const Gallery = () => {
  const { t } = useTranslation();

  const photosData = t("gallery.photos", { returnObjects: true }) as Omit<GalleryPhoto, "src">[];
  const photos: GalleryPhoto[] = photosData.map((p, i) => ({
    ...p,
    src: photoImgs[i],
  }));


  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <SEO keywords="photo gallery, school events, student activities pictures, campus photos, Delta International Language Schools" title="Gallery | Delta International Language Schools" description="Delta International Language Schools - View our photo gallery to see the exciting events, activities, and facilities at Delta International Language Schools." />
      <Layout>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <PageHeader
          title={t("gallery.pageTitle")}
          subtitle={t("gallery.pageSubtitle")}
        />
      </motion.div>

      <section className="py-16 md:py-24">
        <div className="container">

          {/* Photo grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {photos.map((photo, i) => (
                <motion.div
                  layout
                  key={photo.title}
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -12 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.03,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => setLightbox(i)}
                >
                  <motion.img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />

                  <motion.div
                    className="absolute inset-0 bg-foreground/0"
                    whileHover={{ backgroundColor: "rgba(0,0,0,0.4)" }}
                    transition={{ duration: 0.25 }}
                  />

                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-3"
                    initial={{ opacity: 0, y: 24 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-primary-foreground text-sm font-medium">
                      {photo.title}
                    </p>
                    <p className="text-primary-foreground/70 text-xs">
                      {photo.category}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && photos[lightbox] && (
          <motion.div
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.button
              className="absolute top-4 right-4 text-primary-foreground hover:text-accent transition-colors"
              onClick={() => setLightbox(null)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ rotate: 90, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <X className="w-8 h-8" />
            </motion.button>

            <motion.img
              src={photos[lightbox].src}
              alt={photos[lightbox].title}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              loading="lazy"
            />

            <motion.div
              className="absolute bottom-8 text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ delay: 0.08, duration: 0.25 }}
            >
              <p className="text-primary-foreground font-semibold">
                {photos[lightbox].title}
              </p>
              <p className="text-primary-foreground/70 text-sm">
                {photos[lightbox].category}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
    </>
  );
};

export default Gallery;