import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  // ContactSection,
  // FooterSection,
  // PortfolioSection,
  // PricesSection,
  // ServicesSection,
  // WorkProcessSection,
  HeroSection,
} from "./sections";

export const App = () => {
  return (
    <>
      <HeroSection />
      <Container>
        <SectionContainer>
          <AboutUsSection />
          {/* <ServicesSection /> */}
          {/* <WorkProcessSection /> */}
          {/* <PortfolioSection /> */}
          {/* <PricesSection /> */}
        </SectionContainer>
      </Container>
      {/* <ContactSection /> */}
      {/* <FooterSection /> */}
    </>
  );
};
