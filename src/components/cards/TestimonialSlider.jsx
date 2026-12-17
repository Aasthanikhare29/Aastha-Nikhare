import TagButton from "../ui/TagButton";
import { useState } from "react";
import { ArrowRight, Star } from "../icons/GeometricIcons";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./TestimonialSlider.module.css";

export default function TestimonialSlider({ testimonials }) {
  const [activeId, setActiveId] = useState(null);
  const reducedMotion = useReducedMotion();

  if (!testimonials.length) return <p className={styles.empty}>No testimonials to show yet.</p>;

  const index = Math.max(testimonials.findIndex((item) => item.id === activeId), 0);
  const testimonial = testimonials[index];
  const count = testimonials.length;
  const rating = Math.max(0, Math.min(5, Math.round(Number(testimonial.rating) || 0)));
  const show = (next) => setActiveId(testimonials[next].id);
  const enter = reducedMotion ? false : { opacity: 0, y: 6 };

  return (
    <section className={styles.slider} aria-label="Testimonials" aria-roledescription="carousel">
      <div aria-live="polite" aria-atomic="true">
        <motion.div
          key={testimonial.id}
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <figure className={styles.testimonial}>
            {testimonial.company && testimonial.company !== "[Company]" && <p className={styles.company}>{testimonial.company}</p>}
            <blockquote>{testimonial.quote}</blockquote>
            {rating > 0 && (
              <div className={styles.rating} role="img" aria-label={`${rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} size={17} fill={star < rating ? "currentColor" : "none"} aria-hidden="true" />
                ))}
              </div>
            )}
            <figcaption>
              {testimonial.name !== "[Name]" && <span className={styles.name}>{testimonial.name}</span>}
              {testimonial.role && testimonial.role !== "[Role]" && <span className={styles.details}>{testimonial.role}</span>}
            </figcaption>
          </figure>
        </motion.div>
      </div>
      {count > 1 && (
        <div className={styles.controls}>
          <TagButton
            tone="quiet"
            className={styles.next}
            onClick={() => show((index + 1) % count)}
          >
            Next testimonial <ArrowRight size={16} aria-hidden="true" />
          </TagButton>
          <div className={styles.dots} role="group" aria-label="Choose a testimonial">
            {testimonials.map((item, position) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${position + 1} of ${count}`}
                aria-current={position === index ? "true" : undefined}
                onClick={() => show(position)}
              />
            ))}
          </div>
        </div>
      )}
      {testimonial.name === "[Name]" && <p className={styles.note}>Sample testimonial</p>}
    </section>
  );
}
