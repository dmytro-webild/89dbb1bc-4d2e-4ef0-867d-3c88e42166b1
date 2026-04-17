"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroOverlay from "@/components/sections/hero/HeroOverlay";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Coffee, Sparkles, Heart, Star, MapPin, Clock, Phone } from "lucide-react";

export default function CafeElPasoPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline
            brandName="Cafe El Paso"
            navItems={[
              { name: "Experience", id: "about" },
              { name: "Menu", id: "services" },
              { name: "Testimonials", id: "testimonials" },
              { name: "Contact", id: "contact" },
            ]}
            button={{ text: "Reserve Now", href: "#contact" }}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroOverlay
            title="More Than Coffee. An Experience."
            description="Where every cup tells a story of craft, comfort, and class."
            buttons={[
              { text: "Reserve Your Table", href: "#contact" },
              { text: "Explore Menu", href: "#services" },
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-coffee-shop-cafe-interior_74190-6312.jpg"
            imageAlt="Cinematic café interior with soft golden lighting"
            showDimOverlay={true}
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            tag="Our Philosophy"
            title="Designed for Moments That Matter"
            description="Cafe El Paso blends Paris café elegance with modern coffee culture. We believe that exceptional coffee is not just a drink; it is an atmosphere of refinement."
            metrics={[
              { value: "100%", title: "Artisan Roasted Beans" },
              { value: "24/7", title: "Luxury Ambiance" },
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/close-up-barista-pouring-coffee-into-cup_23-2148420316.jpg"
            imageAlt="Close up of a latte art heart"
          />
        </div>

        <div id="services" data-section="services">
          <FeatureCardOne
            title="A Taste of Excellence"
            description="Curated flavors, masterful technique, and an atmosphere like no other."
            features={[
              { title: "Premium Craft Coffee", description: "Single-origin beans, roasted to perfection by masters.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-white-coffee-cup-wooden-table_53876-31719.jpg" },
              { title: "Artisan Pastries", description: "Freshly baked daily, pairing perfectly with your pour.", imageSrc: "http://img.b2bpic.net/free-photo/still-life-cup-brazilian-acai-dessert_23-2150168889.jpg" },
              { title: "Luxury Ambiance", description: "Sophisticated design, soft lighting, and serene corners.", imageSrc: "http://img.b2bpic.net/free-photo/side-view-people-sitting-restaurant_23-2149930183.jpg" }
            ]}
            gridVariant="three-columns-all-equal-width"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardThirteen
            title="Why Everyone Falls in Love With El Paso"
            description="Don't just take our word for it—join the culture of elegance."
            showRating={true}
            animationType="slide-up"
            textboxLayout="default"
            testimonials={[
              { id: "1", name: "Elena S.", handle: "Affluent Coffee Connoisseur", testimonial: "The atmosphere alone is worth the visit — pure elegance.", rating: 5 },
              { id: "2", name: "Marcus V.", handle: "Young Professional", testimonial: "Best coffee experience I’ve had in the city. Truly unforgettable.", rating: 5 },
              { id: "3", name: "Sarah & Julian", handle: "Local Regulars", testimonial: "You don’t just drink coffee here, you feel it. Pure magic.", rating: 5 }
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSplitText
            sideTitle="Frequently Asked Questions"
            sideDescription="Everything you need to know about our luxury café experience."
            faqsAnimation="slide-up"
            faqs={[
              { id: "1", title: "Do I need a reservation?", content: "While walk-ins are welcome, we recommend reservations for weekends to ensure you get the best seating." },
              { id: "2", title: "Do you offer catering?", content: "Yes, we bring the El Paso experience to private and corporate events." }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Visit Us"
            title="Your Table is Waiting"
            description="Step into a space where taste meets atmosphere."
            buttons={[
              { text: "Book Now", href: "#" },
              { text: "Visit Us Today", href: "#" }
            ]}
            background={{ variant: "sparkles-gradient" }}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterMedia
            logoText="CAFE EL PASO"
            imageSrc="http://img.b2bpic.net/free-photo/coffee-beans-wooden-old-background-top-view-coffee-concept_1220-7647.jpg"
            columns={[
              { title: "Menu", items: [{ label: "Coffee", href: "#" }, { label: "Pastries", href: "#" }] },
              { title: "Brand", items: [{ label: "Our Story", href: "#" }, { label: "Careers", href: "#" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
