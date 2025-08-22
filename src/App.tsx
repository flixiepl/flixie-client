import { Container, SectionContainer } from "./components";
import { AboutUsSection, HeroSection, ServicesSection } from "./sections";

export const App = () => {
  return (
    <div>
      <HeroSection />
      <Container>
        <SectionContainer>
          <AboutUsSection />
          <ServicesSection />
        </SectionContainer>
      </Container>
    </div>
  );
};
