import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, Clock, ArrowRight, Tag, X, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { blogPosts as staticPosts, BlogPost } from "@/data/blogPosts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { useToast } from "@/hooks/use-toast";

// Placeholder images for generated articles
const placeholderImages = [
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=800&h=400&fit=crop",
  "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=400&fit=crop"
];

const generatedTopics = [
  "Advanced React Patterns and Performance Optimization",
  "Building Microservices with Node.js and Docker",
  "GraphQL vs REST: A Deep Dive Comparison",
  "Machine Learning in JavaScript with TensorFlow.js",
  "WebAssembly: The Future of Web Performance",
  "Serverless Architecture Best Practices",
  "Real-time Applications with WebSockets",
  "Kubernetes for Frontend Developers",
  "Progressive Web Apps: Complete Guide",
  "State Management in Modern React",
  "TypeScript Advanced Types and Patterns",
  "Building Design Systems from Scratch",
  "Database Indexing and Query Optimization",
  "Authentication and Authorization Patterns",
  "Event-Driven Architecture in JavaScript",
  "Monorepos with Nx and Turborepo",
  "Edge Computing and CDN Optimization",
  "Web Vitals and Core Performance Metrics",
  "CSS-in-JS vs Tailwind: When to Use What",
  "Building CLI Tools with Node.js",
  "API Rate Limiting and Throttling Strategies",
  "Browser Storage: IndexedDB, LocalStorage, and Beyond",
  "Micro Frontends Architecture",
  "Server Components and the Future of React",
  "Deno vs Node.js: A Practical Comparison",
  "Building Real-time Collaboration Features",
  "Web Security: OWASP Top 10 Prevention",
  "Automated Testing Strategies for React",
  "CI/CD Pipelines for Modern Web Apps",
  "Caching Strategies for Web Applications"
];

const generatedTagSets = [
  ["React", "JavaScript", "Frontend"],
  ["Node.js", "Backend", "API"],
  ["TypeScript", "JavaScript", "Best Practices"],
  ["DevOps", "Docker", "Kubernetes"],
  ["Performance", "Optimization", "Web"],
  ["Security", "Authentication", "Backend"],
  ["Testing", "Quality", "Best Practices"],
  ["Architecture", "Design Patterns", "Scalability"],
  ["CSS", "Styling", "Frontend"],
  ["Database", "SQL", "Performance"]
];

const Blog = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [generatedPosts, setGeneratedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Combine static and generated posts
  const allPosts = useMemo(() => {
    return [...staticPosts, ...generatedPosts];
  }, [generatedPosts]);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    allPosts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [allPosts]);

  // Filter posts based on search and tags
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesSearch =
        searchQuery === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => post.tags.includes(tag));

      return matchesSearch && matchesTags;
    });
  }, [allPosts, searchQuery, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTags([]);
  };

  const loadMoreArticles = useCallback(async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const existingTitles = allPosts.map((p) => p.title);
      const availableTopics = generatedTopics.filter(
        (topic) => !existingTitles.includes(topic)
      );

      const selectedTopics = availableTopics.length > 0
        ? availableTopics.sort(() => Math.random() - 0.5).slice(0, 3)
        : [];

      if (selectedTopics.length === 0) {
        setHasMore(false);
        return;
      }

      const newPosts: BlogPost[] = selectedTopics.map((topic, idx) => {
        const tags = generatedTagSets[
          Math.floor(Math.random() * generatedTagSets.length)
        ];
        const readTime = `${Math.floor(Math.random() * 6) + 5} min read`;
        const content = `# ${topic}\n\n${topic} is a key topic for modern developers. In this article, we explore the main concepts, best practices, and practical examples.\n\n## Overview\n\n${topic} matters because it helps teams build scalable, maintainable applications.\n\n## Key Concepts\n\n- What ${topic.toLowerCase()} is\n- Why it matters\n- How it fits into modern workflows\n\n## Example\n\n\`\`\`js\nconsole.log('Exploring ${topic}');\n\`\`\`\n\n## Best Practices\n\nFocus on clarity, performance, and collaboration.\n\n## Conclusion\n\n${topic} remains a valuable skill for engineers building production systems.`;
        const excerpt = content
          .split("\n\n")
          .find((paragraph) => paragraph.length > 50 && !paragraph.startsWith("#"))
          ?.slice(0, 200)
          .trim() ?? "New technical article generated.";

        const slug = `${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}-${idx}`;
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        const formattedDate = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

        return {
          slug,
          title: topic,
          excerpt,
          date: formattedDate,
          readTime,
          tags,
          content,
          isGenerated: true,
          image: placeholderImages[(generatedPosts.length + idx) % placeholderImages.length],
        } as BlogPost;
      });

      setGeneratedPosts((prev) => [...prev, ...newPosts]);
      toast({
        title: "New articles loaded!",
        description: `${newPosts.length} AI-generated articles have been added.`,
      });
    } catch (error: any) {
      console.error("Error loading articles:", error);
      toast({
        title: "Error loading articles",
        description: error.message || "Failed to generate new articles. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, allPosts, generatedPosts.length, toast]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreArticles();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loadMoreArticles, hasMore, isLoading]);

  // Store generated posts in sessionStorage for viewing
  useEffect(() => {
    if (generatedPosts.length > 0) {
      sessionStorage.setItem('generatedPosts', JSON.stringify(generatedPosts));
    }
  }, [generatedPosts]);

  // Load from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('generatedPosts');
    if (stored) {
      try {
        setGeneratedPosts(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored posts");
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="section-container">
          {/* Header */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Sparkles className="inline-block w-4 h-4 mr-2" />
                AI-Powered Blog
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                Infinite <span className="gradient-text">Articles</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore our curated articles and discover endless AI-generated content.
                Keep scrolling for more fresh tech articles generated just for you!
              </p>
            </div>
          </ScrollReveal>

          {/* Search and Filters */}
          <ScrollReveal delay={0.1}>
            <div className="max-w-4xl mx-auto mb-12 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg rounded-xl border-border bg-card"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Tag className="h-4 w-4" />
                  Filter by tag:
                </span>
                {allTags.slice(0, 15).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
                {(selectedTags.length > 0 || searchQuery) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear all
                  </Button>
                )}
              </div>

              {/* Results count */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredPosts.length} articles
                  {generatedPosts.length > 0 && (
                    <span className="ml-2 text-primary">
                      ({generatedPosts.length} AI-generated)
                    </span>
                  )}
                </p>
                <Button
                  onClick={loadMoreArticles}
                  disabled={isLoading}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  Generate More Articles
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Articles Grid */}
          {filteredPosts.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredPosts.map((post, index) => (
                  <ScrollReveal key={post.slug} delay={Math.min(index * 0.03, 0.3)} direction="up">
                    <article className="group bg-card border border-border rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:border-primary/30 relative">
                      {/* AI Badge for generated posts */}
                      {'isGenerated' in post && post.isGenerated && (
                        <div className="absolute top-3 right-3 z-10 px-2 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full flex items-center gap-1">
                          <Sparkles className="h-3 w-3" />
                          AI Generated
                        </div>
                      )}
                      
                      {/* Article image */}
                      <Link
                        to={`/blog/${post.slug}`}
                        state={{ post: 'isGenerated' in post ? post : undefined }}
                        className="h-48 relative overflow-hidden block"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      </Link>

                      <div className="p-6 flex flex-col flex-1">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.slice(0, 3).map((tag) => (
                            <button
                              key={tag}
                              onClick={() => toggleTag(tag)}
                              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                                selectedTags.includes(tag)
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-primary/10 text-primary hover:bg-primary/20"
                              }`}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>

                        {/* Title */}
                        <Link 
                          to={`/blog/${post.slug}`}
                          state={{ post: 'isGenerated' in post ? post : undefined }}
                        >
                          <h2 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h2>
                        </Link>

                        {/* Excerpt */}
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {post.readTime}
                          </span>
                        </div>

                        {/* Read more */}
                        <Button
                          variant="ghost"
                          className="w-full justify-between group/btn hover:text-primary"
                          asChild
                        >
                          <Link 
                            to={`/blog/${post.slug}`}
                            state={{ post: 'isGenerated' in post ? post : undefined }}
                          >
                            Read Article
                            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              {/* Load More Trigger */}
              <div ref={loadMoreRef} className="mt-12 flex flex-col items-center justify-center py-8">
                {isLoading ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="text-muted-foreground animate-pulse">
                      Generating new articles with AI...
                    </p>
                  </div>
                ) : hasMore ? (
                  <Button
                    onClick={loadMoreArticles}
                    variant="outline"
                    size="lg"
                    className="gap-2"
                  >
                    <Sparkles className="h-5 w-5" />
                    Load More Articles
                  </Button>
                ) : (
                  <p className="text-muted-foreground">
                    Rate limit reached. Please try again later.
                  </p>
                )}
              </div>
            </>
          ) : (
            <ScrollReveal>
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={clearFilters}>Clear filters</Button>
              </div>
            </ScrollReveal>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
