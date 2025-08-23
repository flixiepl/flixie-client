import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  HeroSection,
  PortfolioSection,
  ServicesSection,
  WorkProcessSection,
} from "./sections";
import { PricesSection } from "./sections/prices.section";

export const App = () => {
  return (
    <div>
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
    </div>
  );
};
