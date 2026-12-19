/* ============================================================
   HOW TO WRITE A NEW POST
   ------------------------------------------------------------
   1. Create a file in the posts/ folder named after your slug,
      e.g. posts/on-silence.md. Write the essay in that file.
   2. Add an entry below (newest posts go at the top):
        slug: "on-silence",
        title: "On Silence",
        date: "2026-07-05",
        excerpt: "A short preview of the essay.",
   3. Keep the Markdown filename identical to the slug plus .md.
      The article URL is post.html?slug=on-silence.
   4. Save both files. Preview using a local HTTP server:
      from the blog folder, run python -m http.server 8000 and
      open http://localhost:8000 in the browser.

   Formatting in the Markdown file:
     Blank lines separate paragraphs.
     > A line starting with "> " becomes a quoted line.
     ## A line starting with "## " becomes a subheading.
     *word* becomes italic. **word** becomes bold.
     Image paths are relative to post.html (e.g. images/photo.png).

   CREDITING YOUR DRAFT READERS
   ------------------------------------------------------------
   The default readers are set in app.js (DEFAULT_DRAFT_READERS).
   To override them for one post, add this to its index entry:
     draftReaders: ["Priya", "Arjun"],
   Leave this property out to use the usual default group.
   ============================================================ */

const POSTS = [
  // ---------- NEW POSTS GO HERE ----------
  {
    slug: "the-why-of-my-writing",
    title: "The WHY of MY writing",
    date: "2026-12-02",
    excerpt: "When I sit and think about things that make my life better or make it feel more in control, \"writing\" has always come atop. Having been insisted to write,…",
  },

  {
    slug: "smoke-and-mirrors-of-the-self",
    title: "Smoke & Mirrors of the Self",
    date: "2026-07-28",
    excerpt: "Confession is by far one of the best relievers I've experienced in life. I'd define it as \"an act of relieving yourself from carrying and maintaining a…",
  },
];
