import TestimonialSlider from "../cards/TestimonialSlider";
import AnimatedSection from "../common/AnimatedSection";
import { usePublicData } from "../../hooks/usePublicData";
import { publicTestimonialService } from "../../admin/services/adminDataService";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const testimonials = usePublicData(() => publicTestimonialService.getAll());

  return (
    <section className={styles.testimonials} id="testimonials">
      <div className="container">
        <AnimatedSection className={styles.header}>
          <h2 className={styles.title}>
            Kind Words From People I've Worked With
          </h2>
        </AnimatedSection>

        <TestimonialSlider testimonials={testimonials} />
      </div>
    </section>
  );
}
