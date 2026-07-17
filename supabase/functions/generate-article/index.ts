import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const techTopics = [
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

const tagOptions = [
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

const articleTemplates = [
  (topic: string) => `# ${topic}\n\n${topic} is an essential topic for modern developers. In this article, we explore the core concepts, best practices, and practical usage patterns.\n\n## Why ${topic} Matters\n\nUnderstanding ${topic.toLowerCase()} helps teams build scalable solutions that are easier to maintain and extend.\n\n## Key Concepts\n\n- What ${topic.toLowerCase()} means\n- Common patterns and tradeoffs\n- Implementation details and examples\n\n## Example\n\n\`\`\`js\nconsole.log('Learning ${topic}');\n\`\`\`\n\n## Best Practices\n\nUse consistent conventions, measure performance, and keep code readable.\n\n## Common Pitfalls\n\nAvoid over-engineering, ignore edge cases, and skip testing.\n\n## Conclusion\n\n${topic} is a critical skill set for developers who want to build reliable applications.`,
  (topic: string) => `# ${topic}\n\nStart with a strong understanding of ${topic.toLowerCase()} and how it fits into your application architecture.\n\n## Key Benefits\n\n- Improved performance\n- Easier maintenance\n- Stronger developer collaboration\n\n## Practical Example\n\n\`\`\`ts\nfunction example() {\n  return '${topic} example';\n}\n\`\`\`\n\n## Challenges\n\nBe mindful of complexity, tooling requirements, and compatibility.\n\n## Final Thoughts\n\nWhen applied correctly, ${topic.toLowerCase()} helps teams build robust systems that scale.`
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { count = 3, existingTitles = [] } = await req.json();

    console.log(`Generating ${count} new articles...`);

    const availableTopics = techTopics.filter((topic) => !existingTitles.includes(topic));
    const selectedTopics = availableTopics.length > 0
      ? availableTopics.sort(() => Math.random() - 0.5).slice(0, Math.min(count, availableTopics.length))
      : [techTopics[Math.floor(Math.random() * techTopics.length)]];

    const articles = selectedTopics.map((topic, idx) => {
      const tags = tagOptions[Math.floor(Math.random() * tagOptions.length)];
      const readTime = `${Math.floor(Math.random() * 10) + 5} min read`;
      const template = articleTemplates[idx % articleTemplates.length];
      const content = template(topic);
      const firstParagraph = content.split('\n\n').find((paragraph) => paragraph.length > 50 && !paragraph.startsWith('#')) || "";
      const excerpt = firstParagraph.slice(0, 200).trim() + (firstParagraph.length > 200 ? "..." : "");
      const slug = `${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}-${idx}`;
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30));
      const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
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
      };
    });

    return new Response(JSON.stringify({ articles }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error generating articles:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Failed to generate articles' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
