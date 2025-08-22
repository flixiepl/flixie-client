import { Container, SectionContainer } from "./components";
import { AboutUsSection, HeroSection } from "./sections";

export const App = () => {
  return (
    <div>
      <HeroSection />
      <Container>
        <SectionContainer>
          <AboutUsSection />
        </SectionContainer>
      </Container>
    </div>
  );
};
