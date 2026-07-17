import blogReactArchitecture from "@/assets/blog-react-architecture.png";
import blogTypescript from "@/assets/blog-typescript.png";
import blogNodejsDatabase from "@/assets/blog-nodejs-database.png";
import blogCssLayouts from "@/assets/blog-css-layouts.png";
import blogApiDesign from "@/assets/blog-api-design.png";
import blogDevops from "@/assets/blog-devops.png";
import blogSecurity from "@/assets/blog-security.png";
import blogTesting from "@/assets/blog-testing.png";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-scalable-react-applications",
    title: "Building Scalable React Applications with Modern Architecture",
    excerpt: "Learn how to structure your React projects for maintainability and scale using modern patterns like feature-based architecture and custom hooks.",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    tags: ["React", "Architecture"],
    image: blogReactArchitecture,
    content: `
## Introduction

Building scalable React applications requires more than just understanding React's API. It demands a thoughtful approach to code organization, state management, and component design that can evolve with your project's needs.

In this comprehensive guide, we'll explore modern architectural patterns that have proven effective in production environments, handling everything from small startups to enterprise-level applications.

## The Problem with Traditional Folder Structures

Many React projects start with a structure like this:

\`\`\`
src/
  components/
  pages/
  hooks/
  utils/
  services/
\`\`\`

While this works for small projects, it quickly becomes unwieldy as your application grows. Related files end up scattered across multiple directories, making it difficult to understand feature boundaries and manage dependencies.

## Feature-Based Architecture

A better approach is to organize code by feature rather than by type:

\`\`\`
src/
  features/
    auth/
      components/
      hooks/
      services/
      types/
      index.ts
    dashboard/
      components/
      hooks/
      services/
      types/
      index.ts
  shared/
    components/
    hooks/
    utils/
\`\`\`

### Benefits of Feature-Based Architecture

1. **Colocation**: Related code lives together, making it easier to understand and modify features
2. **Clear boundaries**: Each feature has explicit exports, creating natural API boundaries
3. **Scalability**: Adding new features doesn't pollute existing code
4. **Team collaboration**: Different teams can work on different features with minimal conflicts

## Custom Hooks for Business Logic

One of the most powerful patterns in React is extracting business logic into custom hooks:

\`\`\`typescript
// features/auth/hooks/useAuth.ts
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials: Credentials) => {
    setLoading(true);
    try {
      const user = await authService.login(credentials);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return { user, loading, login, logout };
}
\`\`\`

This pattern:
- Separates concerns between UI and logic
- Makes testing easier
- Enables reuse across components
- Keeps components focused on rendering

## Component Composition

Prefer composition over configuration. Instead of creating components with many props:

\`\`\`typescript
// Instead of this
<Modal 
  title="Delete Item"
  body="Are you sure?"
  confirmText="Delete"
  cancelText="Cancel"
  onConfirm={handleDelete}
  onCancel={handleCancel}
  variant="danger"
/>

// Prefer this
<Modal>
  <Modal.Header>Delete Item</Modal.Header>
  <Modal.Body>Are you sure?</Modal.Body>
  <Modal.Footer>
    <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
    <Button variant="destructive" onClick={handleDelete}>Delete</Button>
  </Modal.Footer>
</Modal>
\`\`\`

## State Management Strategies

Choose your state management approach based on complexity:

1. **Local state**: Use \`useState\` for component-specific state
2. **Lifted state**: Share state between siblings via common parent
3. **Context**: For widely-shared state (theme, auth, locale)
4. **External stores**: React Query for server state, Zustand for complex client state

## Conclusion

Building scalable React applications is about making thoughtful decisions early that pay dividends as your project grows. Feature-based architecture, custom hooks, component composition, and appropriate state management create a foundation that can evolve with your needs.

Start with these patterns in your next project, and you'll find that scaling becomes a natural extension of your development workflow rather than a painful refactoring exercise.
    `,
  },
  {
    slug: "typescript-best-practices",
    title: "The Complete Guide to TypeScript Best Practices",
    excerpt: "Discover advanced TypeScript techniques that will make your code more type-safe, readable, and maintainable in production environments.",
    date: "Dec 8, 2024",
    readTime: "12 min read",
    tags: ["TypeScript", "Best Practices"],
    image: blogTypescript,
    content: `
## Introduction

TypeScript has become the de facto standard for large-scale JavaScript applications. However, simply adding types to your code isn't enough to reap its full benefits. This guide covers advanced techniques that will elevate your TypeScript skills.

## Strict Mode is Non-Negotiable

Always enable strict mode in your \`tsconfig.json\`:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
\`\`\`

Strict mode catches entire categories of bugs at compile time that would otherwise surface in production.

## Prefer Types Over Enums

While enums are a TypeScript feature, they come with runtime overhead and unexpected behaviors:

\`\`\`typescript
// Instead of enums
enum Status {
  Pending,
  Active,
  Completed
}

// Prefer const objects with as const
const Status = {
  Pending: 'pending',
  Active: 'active',
  Completed: 'completed'
} as const;

type Status = typeof Status[keyof typeof Status];
\`\`\`

## Discriminated Unions for Complex State

Model complex state with discriminated unions:

\`\`\`typescript
type RequestState<T> = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function handleRequest<T>(state: RequestState<T>) {
  switch (state.status) {
    case 'idle':
      return 'Ready to fetch';
    case 'loading':
      return 'Loading...';
    case 'success':
      return \`Data: \${state.data}\`; // TypeScript knows data exists
    case 'error':
      return \`Error: \${state.error.message}\`; // TypeScript knows error exists
  }
}
\`\`\`

## Generic Constraints

Use constraints to make generics more useful:

\`\`\`typescript
// Too permissive
function getProperty<T>(obj: T, key: string) {
  return obj[key]; // Error: can't index T with string
}

// Better: constrain the key
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]; // Works and return type is inferred
}
\`\`\`

## Utility Types

Master the built-in utility types:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// Make all properties optional
type PartialUser = Partial<User>;

// Make all properties required
type RequiredUser = Required<User>;

// Pick specific properties
type UserPreview = Pick<User, 'id' | 'name'>;

// Omit specific properties
type UserWithoutId = Omit<User, 'id'>;

// Make properties readonly
type ReadonlyUser = Readonly<User>;
\`\`\`

## Template Literal Types

Create precise string types:

\`\`\`typescript
type EventName = 'click' | 'focus' | 'blur';
type EventHandler = \`on\${Capitalize<EventName>}\`;
// Result: 'onClick' | 'onFocus' | 'onBlur'

type CSSUnit = 'px' | 'em' | 'rem' | '%';
type CSSValue = \`\${number}\${CSSUnit}\`;
// Matches: '16px', '1.5em', '100%', etc.
\`\`\`

## Branded Types

Prevent mixing up similar types:

\`\`\`typescript
type UserId = string & { readonly brand: unique symbol };
type OrderId = string & { readonly brand: unique symbol };

function createUserId(id: string): UserId {
  return id as UserId;
}

function createOrderId(id: string): OrderId {
  return id as OrderId;
}

function getUser(id: UserId) { /* ... */ }
function getOrder(id: OrderId) { /* ... */ }

const userId = createUserId('user-123');
const orderId = createOrderId('order-456');

getUser(userId); // OK
getUser(orderId); // Error: can't pass OrderId as UserId
\`\`\`

## Type Guards

Create reusable type narrowing functions:

\`\`\`typescript
function isNonNullable<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined;
}

const items = [1, null, 2, undefined, 3];
const filtered = items.filter(isNonNullable);
// Type: number[]
\`\`\`

## Conclusion

TypeScript is a powerful tool when used correctly. These patterns will help you write more robust, maintainable code that catches bugs before they reach production. Start incorporating these techniques gradually, and you'll see immediate improvements in your code quality.
    `,
  },
  {
    slug: "optimizing-database-performance-nodejs",
    title: "Optimizing Database Performance in Node.js Applications",
    excerpt: "Practical tips and strategies for improving database query performance, connection pooling, and caching in your Node.js backend.",
    date: "Nov 28, 2024",
    readTime: "10 min read",
    tags: ["Node.js", "Database"],
    image: blogNodejsDatabase,
    content: `
## Introduction

Database performance is often the bottleneck in Node.js applications. As your user base grows, inefficient queries and poor connection management can bring your application to its knees. This guide covers practical strategies to optimize database performance.

## Connection Pooling

Never create a new database connection for each request. Use connection pools:

\`\`\`typescript
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20, // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Reuse the pool across requests
export async function query<T>(text: string, params?: any[]): Promise<T[]> {
  const result = await pool.query(text, params);
  return result.rows;
}
\`\`\`

## Query Optimization

### Use Indexes Strategically

Indexes dramatically speed up reads but slow down writes:

\`\`\`sql
-- Create indexes on frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- Composite indexes for multi-column queries
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
\`\`\`

### Avoid SELECT *

Only fetch the columns you need:

\`\`\`typescript
// Bad: fetches unnecessary data
const users = await query('SELECT * FROM users WHERE active = true');

// Good: explicit column selection
const users = await query(
  'SELECT id, name, email FROM users WHERE active = true'
);
\`\`\`

### Use EXPLAIN ANALYZE

Understand how your queries execute:

\`\`\`sql
EXPLAIN ANALYZE
SELECT u.name, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.created_at > '2024-01-01'
GROUP BY u.id;
\`\`\`

## Pagination

Never fetch unlimited results. Implement cursor-based pagination:

\`\`\`typescript
interface PaginatedResult<T> {
  data: T[];
  nextCursor: string | null;
}

async function getOrders(
  userId: string, 
  cursor?: string, 
  limit = 20
): Promise<PaginatedResult<Order>> {
  const query = cursor
    ? \`SELECT * FROM orders 
       WHERE user_id = $1 AND id < $2 
       ORDER BY id DESC LIMIT $3\`
    : \`SELECT * FROM orders 
       WHERE user_id = $1 
       ORDER BY id DESC LIMIT $2\`;
  
  const params = cursor 
    ? [userId, cursor, limit + 1] 
    : [userId, limit + 1];
  
  const orders = await pool.query(query, params);
  const hasMore = orders.rows.length > limit;
  
  return {
    data: orders.rows.slice(0, limit),
    nextCursor: hasMore ? orders.rows[limit - 1].id : null
  };
}
\`\`\`

## Caching Strategies

### In-Memory Caching

Use Redis for frequently accessed data:

\`\`\`typescript
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

async function getCachedUser(userId: string): Promise<User | null> {
  const cacheKey = \`user:\${userId}\`;
  
  // Try cache first
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Fetch from database
  const user = await query<User>(
    'SELECT * FROM users WHERE id = $1',
    [userId]
  );
  
  if (user[0]) {
    // Cache for 5 minutes
    await redis.setex(cacheKey, 300, JSON.stringify(user[0]));
  }
  
  return user[0] || null;
}
\`\`\`

### Cache Invalidation

Invalidate cache when data changes:

\`\`\`typescript
async function updateUser(userId: string, data: Partial<User>) {
  await query(
    'UPDATE users SET name = $2, email = $3 WHERE id = $1',
    [userId, data.name, data.email]
  );
  
  // Invalidate cache
  await redis.del(\`user:\${userId}\`);
}
\`\`\`

## Batch Operations

Reduce round trips with batch inserts:

\`\`\`typescript
// Bad: N separate queries
for (const item of items) {
  await query('INSERT INTO items (name, price) VALUES ($1, $2)', 
    [item.name, item.price]);
}

// Good: Single batch query
const values = items.map((item, i) => 
  \`($\${i * 2 + 1}, $\${i * 2 + 2})\`
).join(', ');

const params = items.flatMap(item => [item.name, item.price]);

await query(
  \`INSERT INTO items (name, price) VALUES \${values}\`,
  params
);
\`\`\`

## Monitoring and Profiling

Implement query logging to identify slow queries:

\`\`\`typescript
async function query<T>(text: string, params?: any[]): Promise<T[]> {
  const start = performance.now();
  
  try {
    const result = await pool.query(text, params);
    return result.rows;
  } finally {
    const duration = performance.now() - start;
    
    if (duration > 100) {
      console.warn(\`Slow query (\${duration.toFixed(2)}ms): \${text}\`);
    }
  }
}
\`\`\`

## Conclusion

Database optimization is an ongoing process. Start with proper connection pooling and indexing, then add caching as needed. Monitor query performance continuously and address slow queries before they become critical issues.

Remember: premature optimization is the root of all evil, but ignoring performance until it's a crisis is equally problematic. Find the balance that works for your application's scale and growth trajectory.
    `,
  },
  {
    slug: "mastering-css-grid-flexbox",
    title: "Mastering CSS Grid and Flexbox for Modern Layouts",
    excerpt: "A comprehensive guide to creating responsive, complex layouts using CSS Grid and Flexbox. Learn when to use each and how to combine them effectively.",
    date: "Dec 10, 2024",
    readTime: "10 min read",
    tags: ["CSS", "Frontend"],
    image: blogCssLayouts,
    content: `
## Introduction

CSS Grid and Flexbox have revolutionized how we build web layouts. While both are powerful layout systems, understanding when to use each—and how to combine them—is key to creating maintainable, responsive designs.

## Flexbox: One-Dimensional Layouts

Flexbox excels at distributing space along a single axis. It's perfect for navigation menus, card layouts with equal heights, centering content, and spacing items evenly.

### Key Flexbox Properties

1. **justify-content**: Aligns items along the main axis
2. **align-items**: Aligns items along the cross axis
3. **flex-wrap**: Controls whether items wrap to new lines
4. **gap**: Adds spacing between flex items

## CSS Grid: Two-Dimensional Layouts

Grid shines when you need control over both rows and columns simultaneously. It's ideal for page layouts, dashboards, and complex grid-based designs.

### Responsive Grids Without Media Queries

Using \`grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))\` creates responsive grids that automatically adjust based on available space.

## Combining Grid and Flexbox

The real power comes from using both together. Use Grid for overall page layout and Flexbox for component-level layouts within grid cells.

## Conclusion

Master both Grid and Flexbox, and you'll have the tools to build any layout imaginable. Use Grid for page-level structures and Flexbox for component internals.
    `,
  },
  {
    slug: "designing-restful-apis",
    title: "Designing RESTful APIs That Developers Love",
    excerpt: "Best practices for designing intuitive, consistent, and well-documented REST APIs. From URL structure to error handling and versioning strategies.",
    date: "Dec 5, 2024",
    readTime: "12 min read",
    tags: ["API", "Backend"],
    image: blogApiDesign,
    content: `
## Introduction

A well-designed API is a joy to work with. It's intuitive, consistent, and self-documenting. Let's explore how to create APIs that developers actually enjoy using.

## RESTful URL Design

### Use Nouns, Not Verbs

Use GET /users instead of GET /getUsers. Use POST /users instead of POST /createUser. The HTTP method already describes the action.

### Nest Resources Logically

For related resources, nest them: GET /users/123/orders to get orders for a specific user.

## HTTP Methods and Status Codes

Use methods correctly: GET for retrieval, POST for creation, PUT for replacement, PATCH for partial updates, DELETE for removal.

Return appropriate status codes: 200 for success, 201 for created, 400 for bad requests, 401 for unauthorized, 404 for not found.

## Error Handling

Provide consistent, helpful error responses with error codes, messages, and field-level details when applicable.

## Pagination

Always paginate list endpoints. Include metadata like page number, total items, and links to next/previous pages.

## Conclusion

Great APIs are designed with empathy for the developers who will use them. Consistency and clear documentation are key.
    `,
  },
  {
    slug: "cicd-pipeline-best-practices",
    title: "CI/CD Pipeline Best Practices for Modern Development",
    excerpt: "Learn how to set up efficient CI/CD pipelines that catch bugs early, run tests automatically, and deploy with confidence.",
    date: "Nov 28, 2024",
    readTime: "9 min read",
    tags: ["DevOps", "Automation"],
    image: blogDevops,
    content: `
## Introduction

Continuous Integration and Continuous Deployment (CI/CD) are fundamental to modern software development. A well-designed pipeline catches bugs early, ensures code quality, and enables rapid, reliable deployments.

## Pipeline Stages

### 1. Build Stage

Install dependencies and build your application. Store artifacts for use in later stages.

### 2. Test Stage

Run unit tests, integration tests, and end-to-end tests in parallel when possible.

### 3. Deploy Stage

Deploy to staging first, then production after approval or automatically based on branch.

## Best Practices

### Fail Fast

Order your pipeline stages from fastest to slowest. Run linting and unit tests before slower integration tests.

### Cache Dependencies

Cache node_modules or other dependency directories to speed up builds.

### Use Environment Variables

Keep secrets and configuration in environment variables, not in code.

## Deployment Strategies

- **Blue-Green**: Maintain two identical environments for zero-downtime deployments
- **Canary**: Gradually roll out changes to a subset of users
- **Rolling**: Update instances incrementally

## Conclusion

A robust CI/CD pipeline is an investment that pays dividends in developer productivity and deployment confidence.
    `,
  },
  {
    slug: "web-application-security",
    title: "Essential Web Application Security Practices",
    excerpt: "Protect your applications from common vulnerabilities. Learn about XSS, CSRF, SQL injection, and how to implement security best practices.",
    date: "Nov 20, 2024",
    readTime: "11 min read",
    tags: ["Security", "Backend"],
    image: blogSecurity,
    content: `
## Introduction

Security is not optional. Every web application is a potential target, and the cost of a breach can be devastating. Understanding common vulnerabilities and how to prevent them is essential.

## Common Vulnerabilities

### Cross-Site Scripting (XSS)

XSS occurs when attackers inject malicious scripts into your pages. Always sanitize user input and use textContent instead of innerHTML when displaying user-provided text.

### SQL Injection

Never concatenate user input into SQL queries. Always use parameterized queries or prepared statements.

### Cross-Site Request Forgery (CSRF)

Protect state-changing operations with CSRF tokens. Validate tokens on every request that modifies data.

## Security Headers

Configure essential HTTP headers: X-Frame-Options to prevent clickjacking, X-Content-Type-Options to prevent MIME sniffing, and Content-Security-Policy to control resource loading.

## Authentication Best Practices

Hash passwords with bcrypt or Argon2. Use secure, HttpOnly cookies for session management. Implement rate limiting on login endpoints.

## Input Validation

Validate all input on the server using schemas. Never trust client-side validation alone.

## Conclusion

Security is a continuous process. Stay informed about new vulnerabilities and regularly audit your dependencies.
    `,
  },
  {
    slug: "testing-strategies-frontend",
    title: "Comprehensive Testing Strategies for Frontend Applications",
    excerpt: "From unit tests to end-to-end testing, learn how to build a robust testing strategy that gives you confidence in your code.",
    date: "Nov 15, 2024",
    readTime: "10 min read",
    tags: ["Testing", "Frontend"],
    image: blogTesting,
    content: `
## Introduction

Testing is your safety net. It catches bugs before they reach production, enables fearless refactoring, and documents how your code should behave.

## The Testing Pyramid

### Unit Tests (70%)

Fast, isolated tests for individual functions and components. Test pure functions, utility methods, and component rendering.

### Integration Tests (20%)

Test how components work together. Verify form submissions, API interactions, and component communication.

### End-to-End Tests (10%)

Test complete user flows from start to finish. These are slower but catch issues that unit tests miss.

## Testing Best Practices

### Test Behavior, Not Implementation

Test what users see and experience, not internal component state. If you refactor without changing behavior, tests should still pass.

### Use Testing Library Queries Properly

Prefer accessible queries like getByRole and getByLabelText over test IDs when possible.

### Mock Strategically

Mock external dependencies like API calls, but avoid mocking too much. Over-mocking can hide real bugs.

## Coverage Goals

Aim for meaningful coverage: 100% on critical paths, 90%+ on business logic, and 70%+ on UI components.

## Conclusion

Good tests give you confidence to move fast without breaking things. Start with unit tests and add integration tests for critical paths.
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}
