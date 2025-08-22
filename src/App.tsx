import { Container, SectionContainer } from "./components";
import {
  AboutUsSection,
  HeroSection,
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
        </SectionContainer>
      </Container>
    </div>
  );
};
