"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="medium"
      background="gradientBars"
      cardStyle="glass-flat"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Brew Haven"
          button={{
            text: "Reserve Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Artisan Coffee, Crafted Daily"
          description="Experience the perfect blend of premium beans, expert roasting, and passionate baristas. Your daily ritual starts here."
          tag="Specialty Coffee"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095860637-dnvh15mi.jpg"
          imageAlt="Freshly brewed espresso with rich crema"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            {
              text: "Explore Menu",
              href: "products"
            },
            {
              text: "Visit Us",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We believe great coffee brings people together. Since 2015, Brew Haven has been sourcing the finest single-origin beans and crafting each cup with care and precision."
          buttons={[
            {
              text: "Our Story",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Coffee Collection"
          description="Hand-selected beans and expertly crafted drinks to elevate your coffee experience"
          tag="Best Sellers"
          products={[
            {
              id: "1",
              name: "Ethiopian Yirgacheffe",
              price: "$18",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095861135-pgiybzrx.jpg",
              imageAlt: "Ethiopian Yirgacheffe coffee"
            },
            {
              id: "2",
              name: "Cold Brew Concentrate",
              price: "$14",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095861965-pzloxs6v.jpg",
              imageAlt: "Cold brew coffee in glass"
            },
            {
              id: "3",
              name: "House Blend Espresso",
              price: "$16",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095862729-vaoed4g3.jpg",
              imageAlt: "House blend espresso with latte art"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="What Coffee Lovers Say"
          description="Join our community of passionate coffee enthusiasts who visit us daily"
          tag="Reviews"
          textboxLayout="default"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Coffee Enthusiast",
              company: "Local Resident",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095864413-91zd7pjq.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",
              name: "James Chen",
              role: "Barista Competitor",
              company: "Coffee Culture Mag",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095865110-8511neqe.jpg",
              imageAlt: "James Chen"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Food Blogger",
              company: "Taste & Brew",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095865879-ze46ilz8.jpg",
              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",
              name: "Michael Torres",
              role: "Regular Customer",
              company: "Downtown Community",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095866674-jzgki8ze.jpg",
              imageAlt: "Michael Torres"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our coffee, brewing methods, and cafe experience"
          tag="Help & Support"
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What is your coffee sourcing philosophy?",
              content: "We work directly with sustainable farms and cooperatives worldwide. Every bean is hand-selected, tested, and roasted in small batches to ensure peak freshness and flavor. We prioritize fair-trade practices and environmental responsibility."
            },
            {
              id: "2",
              title: "Do you offer single-origin or blends?",
              content: "We offer both. Our single-origin coffees highlight unique regional flavors, while our carefully crafted blends combine the best characteristics of multiple origins. Try our seasonal selections for the latest discoveries."
            },
            {
              id: "3",
              title: "Can I buy whole beans or ground coffee?",
              content: "Yes. We grind to order for the best flavor, but we also offer whole beans. We can customize grind size for espresso machines, pour-overs, French press, or Turkish coffee."
            },
            {
              id: "4",
              title: "What are your store hours?",
              content: "We're open Monday to Friday 6am - 8pm, Saturday 7am - 9pm, and Sunday 8am - 7pm. We're closed on major holidays. Check our website for holiday hours."
            },
            {
              id: "5",
              title: "Do you offer WiFi and a workspace?",
              content: "Yes. We provide free high-speed WiFi and comfortable seating perfect for working or studying. We ask that customers purchase drinks or food every 2-3 hours."
            },
            {
              id: "6",
              title: "Can I order for events or catering?",
              content: "Absolutely. We offer espresso machine catering, coffee bar setups, and bulk bean orders for events. Contact our events coordinator for custom packages and pricing."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get in Touch"
          description="Questions about our coffee, interested in catering, or just want to say hello? We'd love to hear from you."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us what's on your mind...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764095867465-wiemtky4.jpg"
          imageAlt="Premium coffee beans"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Brew Haven"
          copyrightText="© 2025 Brew Haven Coffee. All rights reserved."
          columns={[
            {
              title: "Menu",
              items: [
                {
                  label: "Coffee",
                  href: "#"
                },
                {
                  label: "Pastries",
                  href: "#"
                },
                {
                  label: "Merchandise",
                  href: "#"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  label: "Facebook",
                  href: "https://facebook.com"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "Mon - Fri: 6am - 8pm",
                  href: "#"
                },
                {
                  label: "Sat: 7am - 9pm",
                  href: "#"
                },
                {
                  label: "Sun: 8am - 7pm",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}