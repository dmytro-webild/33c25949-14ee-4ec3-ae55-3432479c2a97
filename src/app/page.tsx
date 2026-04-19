"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menù",
          id: "menu",
        },
        {
          name: "Recensioni",
          id: "testimonials",
        },
        {
          name: "Contatti",
          id: "contact",
        },
      ]}
      brandName="Zenzero"
      button={{
        text: "Prenota",
        href: "https://www.thefork.it",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Il Sapore del Mare di Anzio"
      description="Zenzero è un'esperienza culinaria dedicata alla freschezza del pescato locale. Eleganza e tradizione mediterranea a pochi passi dal porto."
      buttons={[
        {
          text: "Prenota con TheFork",
          href: "https://www.thefork.it",
        },
        {
          text: "Scopri il Menù",
          href: "#menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-embankment-walking-sport-amara-dolce-vita-luxury-hotel-alanya-turkey_146671-18737.jpg"
      imageAlt="Atmosfera e piatti iconici Ristorante Zenzero"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/floating-breakfast-amazing-hotel-villa-blue-swimming-pool_343596-1138.jpg",
          alt: "Diners enjoying fresh seafood at Zenzero",
        },
        {
          src: "http://img.b2bpic.net/free-photo/empty-restaurants-with-terrace-street-afytos-greece_1268-15716.jpg",
          alt: "Elegant dining room setup at Zenzero",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cozy-corner-seashore-perfect-relaxing-middle-day_181624-8985.jpg",
          alt: "Seaside view from the restaurant terrace",
        },
        {
          src: "http://img.b2bpic.net/free-photo/floating-breakfast-amazing-hotel-villa-blue-swimming-pool_343596-1029.jpg",
          alt: "Professional culinary presentation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081868.jpg",
          alt: "Happy guests enjoying dinner",
        },
      ]}
      avatarText="Oltre 500 clienti felici"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Tradizione e Freschezza"
      description="Situato in Via Molo Innocenziano, Zenzero offre un ambiente raffinato dove la cucina di pesce trova la sua massima espressione. Dai classici spaghetti alle vongole ai tonnarelli all'astice, ogni piatto è un viaggio sensoriale."
      bulletPoints={[
        {
          title: "Pescato Fresco",
          description: "Selezioniamo solo il meglio dal mare di Anzio ogni giorno.",
        },
        {
          title: "Ambiente Curato",
          description: "Sala interna elegante e area esterna vista mare.",
        },
        {
          title: "Servizio Professionale",
          description: "Accoglienza cordiale per rendere speciale ogni momento.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/table-setting-with-decorated-newlyweds-chairs-wedding-reception-hall_637285-989.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Risotto Crema di Scampi",
          price: "18€",
          variant: "Primo Piatto",
          imageSrc: "http://img.b2bpic.net/free-photo/bowls-with-pasta-tasty-mussels_23-2148375703.jpg",
        },
        {
          id: "2",
          name: "Tonnarelli all'Astice",
          price: "24€",
          variant: "Primo Piatto",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-mussel-with-french-fries_23-2148375622.jpg",
        },
        {
          id: "3",
          name: "Frittura di Calamari",
          price: "16€",
          variant: "Secondo Piatto",
          imageSrc: "http://img.b2bpic.net/free-photo/salmon-with-orange-slices-plate_140725-836.jpg",
        },
        {
          id: "4",
          name: "Spaghetti alle Vongole",
          price: "16€",
          variant: "Primo Piatto",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-spaghetti-with-shrimps_23-2148393726.jpg",
        },
        {
          id: "5",
          name: "Souté di Cozze",
          price: "14€",
          variant: "Antipasto",
          imageSrc: "http://img.b2bpic.net/free-photo/lobster-set-served-desk_140725-44214.jpg",
        },
        {
          id: "6",
          name: "Ravioli di Spigola",
          price: "19€",
          variant: "Primo Piatto",
          imageSrc: "http://img.b2bpic.net/free-photo/stir-fried-spaghetti-seafood_1339-3426.jpg",
        },
      ]}
      title="Le Nostre Specialità"
      description="Esplora i piatti più amati dai nostri ospiti, preparati con maestria e passione."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Marco Rossi",
          role: "Cliente",
          company: "Anzio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/drunk-girl-having-fun-party_52683-92751.jpg",
        },
        {
          id: "2",
          name: "Elena Bianchi",
          role: "Cliente",
          company: "Roma",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-pretty-stylish-smiling-woman-colorful-retro-vintage-american-50s-cafe-sitting-table-drinking-milk-shake-cocktail-wearing-pink-sunglasses-having-fun_285396-10740.jpg",
        },
        {
          id: "3",
          name: "Luca Verdi",
          role: "Cliente",
          company: "Latina",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-presents-girl-ring_1398-4220.jpg",
        },
        {
          id: "4",
          name: "Giulia Neri",
          role: "Cliente",
          company: "Anzio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-holds-plate-with-shrimps-lettuce-lemon-side-view_141793-3230.jpg",
        },
        {
          id: "5",
          name: "Stefano R.",
          role: "Cliente",
          company: "Roma",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-friends-enjoying-dinner-party_52683-132626.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9/5",
          label: "Media recensioni",
        },
        {
          value: "500+",
          label: "Clienti soddisfatti",
        },
        {
          value: "10+",
          label: "Anni di eccellenza",
        },
      ]}
      title="Cosa dicono i nostri clienti"
      description="La qualità e la cura di Zenzero raccontate da chi ha vissuto l'esperienza."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TheFork",
        "TripAdvisor",
        "Gambero Rosso",
        "Slow Food",
        "Guida Michelin",
        "Anzio Tourism",
        "Local Producers",
      ]}
      title="Partner e Certificazioni"
      description="La fiducia dei migliori enti enogastronomici del panorama italiano."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Zenzero in numeri"
      tag="Eccellenza"
      metrics={[
        {
          id: "m1",
          value: "00:00",
          description: "Orario chiusura ogni giorno",
        },
        {
          id: "m2",
          value: "35€",
          description: "Prezzo medio a persona",
        },
        {
          id: "m3",
          value: "7",
          description: "Giorni aperto a settimana",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Come posso prenotare?",
          content: "Puoi prenotare facilmente il tuo tavolo tramite il link a TheFork sul sito o chiamandoci direttamente allo 06 987 0867.",
        },
        {
          id: "f2",
          title: "Fate asporto?",
          content: "Sì, offriamo servizio di asporto per tutti i nostri piatti, così puoi portare il gusto di Zenzero a casa tua.",
        },
        {
          id: "f3",
          title: "Quali sono gli orari?",
          content: "Siamo aperti tutti i giorni fino a mezzanotte per accogliervi al meglio.",
        },
      ]}
      sideTitle="Informazioni utili"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contatti"
      title="Vieni a trovarci a Anzio"
      description="Via Molo Innocenziano 29/30. Ti aspettiamo per un'esperienza indimenticabile vista mare."
      buttons={[
        {
          text: "Chiama ora",
          href: "tel:069870867",
        },
        {
          text: "Prenota",
          href: "https://www.thefork.it",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Zenzero"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "TheFork",
        href: "https://www.thefork.it",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
