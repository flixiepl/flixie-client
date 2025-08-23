import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  HeroSection,
  PortfolioSection,
  ServicesSection,
  WorkProcessSection,
} from "./sections";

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
        </SectionContainer>
      </Container>
    </div>
  );
};
