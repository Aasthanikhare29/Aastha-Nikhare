import { useState, useMemo } from "react";
import { publicBlogService } from "../services/publicBlogService";
import { usePublicData } from "../hooks/usePublicData";
import FeaturedChallenge from "../components/challenges/FeaturedChallenge";
import ChallengeSearch from "../components/challenges/ChallengeSearch";
import ChallengeCategories from "../components/challenges/ChallengeCategories";
import ChallengeCard from "../components/challenges/ChallengeCard";
import EmptyState from "../components/challenges/EmptyState";
import Pagination from "../components/challenges/Pagination";
import Newsletter from "../components/challenges/Newsletter";
import AnimatedSection from "../components/common/AnimatedSection";
import styles from "./Challenges.module.css";

const POSTS_PER_PAGE = 6;

export default function Challenges() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const posts = usePublicData(() => publicBlogService.getAll());

  const featured = useMemo(
    () => posts.find((p) => p.featured) || posts[0] || null,
    [posts]
  );

  const categories = useMemo(() => {
    const cats = [...new Set(posts.map((p) => p.category).filter(Boolean))].sort();
    return ["All", ...cats];
  }, [posts]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return posts.filter((c) => {
      const matchesSearch =
        !query ||
        (c.title || "").toLowerCase().includes(query) ||
        (c.excerpt || "").toLowerCase().includes(query) ||
        (c.tags || []).some((t) => String(t).toLowerCase().includes(query));
      const matchesCategory =
        activeCategory === "All" || c.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [posts, search, activeCategory]);

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    setCurrentPage(1);
  };

  return (
    <div className={styles.page}>
      <h1 className="visually-hidden">Blog &amp; Writeups</h1>

      <FeaturedChallenge challenge={featured} />

      <section className={styles.content}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.searchSection}>
              <ChallengeSearch value={search} onChange={handleSearchChange} />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className={styles.categoriesSection}>
              <ChallengeCategories
                categories={categories}
                activeCategory={activeCategory}
                onSelect={handleCategoryChange}
              />
            </div>
          </AnimatedSection>

          {paginated.length > 0 ? (
            <>
              <div className={styles.grid}>
                {paginated.map((challenge, index) => (
                  <AnimatedSection key={challenge.id} delay={index * 0.08}>
                    <ChallengeCard challenge={challenge} index={index} />
                  </AnimatedSection>
                ))}
              </div>
              <AnimatedSection delay={0.1}>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </AnimatedSection>
            </>
          ) : (
            <EmptyState message="No posts match your search. Try different keywords or browse all categories." />
          )}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
