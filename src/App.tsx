import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  ContactSection,
  FooterSection,
  HeroSection,
  PortfolioSection,
  PricesSection,
  ServicesSection,
  WorkProcessSection,
} from "./sections";

export const App = () => {
  return (
    <>
      <HeroSection />
      <Container>
        <SectionContainer>
          <AboutUsSection />
          <ServicesSection />
          <WorkProcessSection />
          <PortfolioSection />
          <PricesSection />
        </SectionContainer>
      </Container>
      <ContactSection />
      <FooterSection />
    </>
  );
};
