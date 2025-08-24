import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  HeroSection,
  ServicesSection,
  // ContactSection,
  // FooterSection,
  // PortfolioSection,
  // PricesSection,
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
          {/* <PortfolioSection /> */}
          {/* <PricesSection /> */}
        </SectionContainer>
      </Container>
      {/* <ContactSection /> */}
      {/* <FooterSection /> */}
    </>
  );
};
