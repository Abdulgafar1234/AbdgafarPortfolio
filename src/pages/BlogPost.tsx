import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBlogPost, blogPosts, BlogPost as BlogPostType } from "@/data/blogPosts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { useEffect, useState } from "react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check for AI-generated post passed via location state
  const passedPost = location.state?.post as (BlogPostType & { isGenerated?: boolean }) | undefined;
  
  // Try to get from static posts first, then check sessionStorage for generated posts
  const [post, setPost] = useState<(BlogPostType & { isGenerated?: boolean }) | undefined>(() => {
    if (passedPost) return passedPost;
    
    const staticPost = slug ? getBlogPost(slug) : undefined;
    if (staticPost) return staticPost;
    
    // Check sessionStorage for generated posts
    try {
      const stored = sessionStorage.getItem('generatedPosts');
      if (stored) {
        const generatedPosts = JSON.parse(stored) as (BlogPostType & { isGenerated?: boolean })[];
        return generatedPosts.find(p => p.slug === slug);
      }
    } catch (e) {
      console.error("Failed to parse stored posts");
    }
    
    return undefined;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Update post when location state changes
  useEffect(() => {
    if (passedPost) {
      setPost(passedPost);
    }
  }, [passedPost]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist or has expired.
            </p>
            <Button asChild>
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="section-container relative">
            <ScrollReveal>
              <Button
                variant="ghost"
                asChild
                className="mb-8 hover:text-primary"
              >
                <Link to="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>

              {post.isGenerated && (
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  <Sparkles className="h-4 w-4" />
                  AI-Generated Article
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 max-w-4xl">
                {post.title}
              </h1>

              <div className="flex items-center gap-6 text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Image */}
        <section className="pb-12">
          <div className="section-container">
            <ScrollReveal delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-border">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="section-container">
            <ScrollReveal delay={0.2}>
              <article className="max-w-3xl mx-auto prose prose-lg dark:prose-invert prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-muted-foreground prose-p:leading-relaxed prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-xl prose-a:text-primary prose-strong:text-foreground prose-li:text-muted-foreground">
                <div
                  dangerouslySetInnerHTML={{
                    __html: post.content
                      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                      .replace(/`([^`]+)`/g, '<code>$1</code>')
                      .replace(
                        /```(\w+)?\n([\s\S]*?)```/g,
                        '<pre><code>$2</code></pre>'
                      )
                      .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
                      .replace(/^- (.+)$/gm, '<li>$1</li>')
                      .replace(/\n\n/g, '</p><p>')
                      .replace(/^(?!<[hplu])/gm, '<p>')
                      .replace(/(?<![>])$/gm, '</p>')
                  }}
                />
              </article>
            </ScrollReveal>
          </div>
        </section>

        {/* Related Posts */}
        {(() => {
          const relatedPosts = blogPosts
            .filter(
              (p) =>
                p.slug !== slug &&
                p.tags.some((tag) => post.tags.includes(tag))
            )
            .slice(0, 3);

          if (relatedPosts.length === 0) return null;

          return (
            <section className="pb-20 border-t border-border pt-12">
              <div className="section-container">
                <ScrollReveal>
                  <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
                </ScrollReveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost, index) => (
                    <ScrollReveal key={relatedPost.slug} delay={index * 0.1}>
                      <Link
                        to={`/blog/${relatedPost.slug}`}
                        className="group block rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all"
                      >
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-5">
                          <div className="flex flex-wrap gap-2 mb-3">
                            {relatedPost.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2 mb-2">
                            {relatedPost.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {relatedPost.excerpt}
                          </p>
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Navigation - Only show for static posts */}
        {!post.isGenerated && (prevPost || nextPost) && (
          <section className="pb-20 border-t border-border pt-12">
            <div className="section-container">
              <div className="grid md:grid-cols-2 gap-6">
                {prevPost && (
                  <ScrollReveal direction="left">
                    <Link
                      to={`/blog/${prevPost.slug}`}
                      className="group block p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all"
                    >
                      <span className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                        <ArrowLeft className="h-4 w-4" />
                        Previous Article
                      </span>
                      <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {prevPost.title}
                      </h3>
                    </Link>
                  </ScrollReveal>
                )}
                {nextPost && (
                  <ScrollReveal direction="right">
                    <Link
                      to={`/blog/${nextPost.slug}`}
                      className="group block p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all md:text-right md:ml-auto"
                    >
                      <span className="text-sm text-muted-foreground flex items-center gap-2 mb-2 md:justify-end">
                        Next Article
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {nextPost.title}
                      </h3>
                    </Link>
                  </ScrollReveal>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Back to blog button for generated posts */}
        {post.isGenerated && (
          <section className="pb-20 border-t border-border pt-12">
            <div className="section-container text-center">
              <ScrollReveal>
                <Button asChild size="lg" className="gap-2">
                  <Link to="/blog">
                    <Sparkles className="h-5 w-5" />
                    Discover More AI Articles
                  </Link>
                </Button>
              </ScrollReveal>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
