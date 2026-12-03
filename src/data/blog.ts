export type BlogPost = {
  slug: string;
  title: string;
  /** ISO date string for sorting (YYYY-MM-DD) */
  date: string;
  excerpt: string;
  paragraphs: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "slowing-down-before-2027",
    title: "Slowing down before 2027",
    date: "2026-12-03",
    excerpt:
      "As 2026 wraps up, I'm slowing down to look at where my time went, what I want to hand off to AI agents, why I can't fully trust them yet, and why I think we're still very early.",
    paragraphs: [
      "I've been thinking a lot about how fast time is flying by. Ever since I started working with AI, it seems to go by faster, and it's only sped up as 2026 wraps up.",
      "So I'm trying to spend December slowing down and reflecting on this year: all the things I've wasted time on, and how I can improve in 2027 by systematizing my processes and tasks around the outcomes I want.",
      "Take web development for static sites. Once a system is set up with proper templates and themes, styling guides, a brand guide and a brand voice, I think 90% of it should be handled by an AI agent. I haven't quite got this figured out yet, but I'm starting to see everything that needs to be on that checklist, and all the skills that need to be handed off to an agent, with the right evals in place before I can trust it.",
      "This is going to sound contradictory, but I also think a lot about how much we can't trust AI agents quite yet. They drift. They hallucinate. It takes real work to program them and keep them up. That's what's crazy to me: business owners think agents are ready right now, and they're so not.",
      "I've worked for a few companies now, some with strict data privacy policies, like life insurance, and others like roofing. A pattern I've noticed across the board is in the output they get from AI. They've been led to believe it's a brilliant tool, and it is. But AI by itself, without any skills or tools, is almost the equivalent of a college grad generalist. It's not really great at anything yet. Give it the right context, though, and it can be great.",
      "Context seems to be the biggest challenge in the businesses I've worked in. Everyone typically works in their own department, and it's pretty siloed.",
      "So here's my prediction for 2027: businesses stay flat. They stop growing, and if they do grow, it's only to bring in people who know how to work with AI. With AI, one person can effectively do the jobs of three to five people, as long as they have the time to set up the systems and processes.",
      "The problem is that when models degrade, or when updates come out, things break. That person then has to spend time evaluating and fixing it, while the work of five people piles up on them and they try to catch up. So I think business owners need to take a step back and factor in the time it takes to fix these automations. Not that they break all the time, but it's something to consider.",
      "Sometimes the work isn't even in the clicks and the typing in front of the computer. It's sitting back and thinking, engineering the system, drawing it out. I guess some people call it graph engineering, but really I just call it diagramming. Then it's pressure testing the system until it breaks.",
      "Most people think that once you ship something, it's finished. That's actually where it just begins. Shipping kicks off the feedback loop with your users, you start to iterate, and that's really when things start to get better.",
      "All to say, I don't think AI is anywhere near saturated. This is just the very beginning. We're getting a little more sophisticated, but we're still very early on the adoption curve.",
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
