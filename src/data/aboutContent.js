/* About page – saara text yahin se aata hai.
   tone: "bright" = bada safed headline, "dim" = peeche ki dhundhli line (click par ye bhi letters ban kar bikhar jaati hain) */
export const ABOUT_HERO = {
  lines: [
    { text: "Design by instinct.", tone: "dim" },
    { text: "The smartest digital", tone: "bright" },
    { text: "expertise, serving you.", tone: "bright" },
    { text: "Growth by data.", tone: "dim" },
    { text: "Adborn Solutions", tone: "dim" },
  ],
  // hari sticker: ring pe likha text (idle / letters bikhre hone par) aur beech ka text
  sticker: { idle: "It's time to play", broken: "Back to your seat, NOW!", center: "Click me" },
  // neeche-left ka chhota paper note (hover karne par bahar aata hai)
  note: { time: "4 PM", lines: ["Your idea", "is in good", "hands."] },
  scroll: "Scroll",
};

/* ---------- Section 2: Services (6 cards) ----------
   marquee = bada scroll-wala headline ("+" tumhari reference jaisa separator).
   items: n = number, title, tag = chhoti line (hover par), to = click par kaunsa page khule,
          img = image path (public/about/services/ mein rakho), color = jab tak image nahi hai tab card ka rang */
export const ABOUT_SERVICES = {
  marquee: "Six services + One team +",
  hint: "Scroll to explore",
  button: { label: "View our work", to: "/work" },
  items: [
    { n: "01", title: "UI/UX Design", tag: "Interfaces people enjoy using", to: "/ui-ux-design", img: "/images/about/ui-ux-design.jpg", color: "#f6b5d6" },
    { n: "02", title: "Video Editing", tag: "Edits that hold attention", to: "/video-editing", img: "/images/about/video-editing.jpg", color: "#7aa2f7" },
    { n: "03", title: "Graphic Design", tag: "Brands people remember", to: "/graphic-design", img: "/images/about/graphic-design.jpg", color: "#cbaef5" },
    { n: "04", title: "Meta Ads", tag: "Ads that pay for themselves", to: "/meta-ads", img: "/images/about/meta-ads.jpg", color: "#e8402a" },
    { n: "05", title: "SEO", tag: "Found on page one", to: "/seo", img: "/images/about/seo.jpg", color: "#2f6b4a" },
    { n: "06", title: "Web Development", tag: "Websites that sell", to: "/work", img: "/images/about/web-development.jpg", color: "#f7b27a" },
  ],
};

/* ---------- Section 3: FAQ ----------
   items: q = sawaal, a = jawab (apne hisaab se edit karo).  button.href = mail (siteConfig.email se bhi ban sakta hai, FAQ.jsx dekho) */
export const ABOUT_FAQ = {
  heading: ["Things you", "might ask"],
  illustration: "/images/about/faq-illustration.png",
  more: { label: "Still curious? Reach us" },
  items: [
    { q: "What does Adborn Solutions do?", a: "We are a digital studio. We design interfaces (UI/UX), edit videos, create graphics, run Meta ads, do SEO and build websites, everything a brand needs to look good and grow online." },
    { q: "Can I hire you for just one service?", a: "Yes. Pick a single service or combine a few. Many clients start with a website and add ads or SEO later." },
    { q: "How does a project start?", a: "Tell us about your business by email or the contact form. We understand your goals first, then share a clear plan and timeline before any work begins." },
    { q: "Do you work with small businesses?", a: "Yes, from local shops to growing companies in e-commerce, services, healthcare and more. A few of them are on our Work page." },
    { q: "What if I don't like the first design?", a: "Tell us what is not working. Revisions are part of the process, and we keep refining until it feels right." },
    { q: "Will I see progress while you work?", a: "Yes. We share work in stages so you can give feedback early, and revisions are part of the process, not an extra surprise." },
    { q: "Where are you based?", a: "We are based in Nagpur, and we are happy to work with clients remotely too." },
    { q: "Do you help after launch?", a: "Yes. We can look after updates, fixes, ads and SEO once you are live, so your website keeps performing." },
  ],
};

/* ---------- Section 4: Process / "The Way" (white section) ----------
   steps: n, title, text, time (time sirf ek chhota tag hai – apne hisaab se badlo ya khaali chhod do) */
export const ABOUT_PROCESS = {
  label: "// From idea to launch",
  heading: "The Way.",
  steps: [
    { n: "01", title: "Discovery", text: "We listen first. What does your brand need, and who should it reach?", time: "1 day" },
    { n: "02", title: "Strategy", text: "One clear direction and plan, not three generic options to pick from.", time: "2–3 days" },
    { n: "03", title: "Create", text: "Designs, edits and creatives made with you and shared in stages.", time: "1–2 weeks" },
    { n: "04", title: "Build", text: "Built with care: fast, responsive and clean on every screen.", time: "2–4 weeks" },
    { n: "05", title: "Grow", text: "Launch, then ads and SEO that bring the right customers, tracked and reported.", time: "Ongoing" },
  ],
};

/* ---------- Section 5: Client reviews ----------
   Har review: tag (chhoti line), lead (pehla bada sentence), text (baaki review), name, role (optional), company (optional, background mein dikhta hai),
   img = avatar (optional) – public/about/clients/ mein rakho; na ho to naam ke initials dikhte hain.
   (Typos sirf thode theek kiye hain: marekting → marketing, nagpur → Nagpur, "leadership.Recently" ke beech space.) */
export const ABOUT_REVIEWS = {
  label: "// Client words",
  heading: ["What clients", "say."],
  hint: "Scroll or tap the arrows",
  items: [
    {
      tag: "Digital Marketing · Software company",
      company: "Shree Vishwamrut",
      lead: "Best digital marketing company in Nagpur.",
      text: "I've been with Adborn Solutions for 5 months, and it has been a great experience. Their expertise in digital marketing and personalized approach sets them apart in Nagpur. The team is professional, responsive, and delivers impressive results across SEO, social media, and more. Highly recommend them for anyone seeking reliable marketing solutions.",
      name: "Shree Vishwamrut",
      role: "Chief Marketing Officer",
      img: "/about/clients/shree-vishwamrut.jpg",
    },
    {
      tag: "Digital Marketing · Software company",
      company: "ABCO Computers",
      lead: "ABCO Computers Inc. and ABCO Computers Pvt. Ltd. are more than just software service providers; they are pioneers in building careers and driving innovation.",
      text: "With strong leadership. Recently given project to this company they are a growth hacker, seriously the best Digital Marketing and SEO company in Nagpur.",
      name: "Ashritha Narla",
      role: "Marketing Officer",
      img: "/about/clients/ashritha-narla.jpg",
    },
    {
      tag: "Ex-team member",
      lead: "I had the opportunity to work at AdBorn Solutions Pvt. Ltd. as an Angular Developer.",
      text: "The company provides a supportive environment, opportunities to learn, and exposure to challenging projects. The team is professional, approachable, and always encourages growth. Overall, a great place to enhance skills and build a career in IT.",
      name: "Akshay Thorat",
      role: "Ex-Employee",
      img: "/about/clients/akshay-thorat.jpg",
    },
    {
      tag: "Digital Marketing · IT services company",
      company: "Sanskruti Digimarketing",
      lead: "Adborn Solutions transformed our online presence!",
      text: "Exceptional digital marketing expertise that delivers real results. Highly recommended for businesses seeking a boost in visibility and engagement.",
      name: "Sanskruti Digimarketing",
    },
    {
      tag: "Performance Marketing & SEO",
      lead: "I hired Adborn Solutions to handle my social media accounts and the results were impressive, from higher engagement to a noticeable boost in followers.",
      text: "Their team was responsive, explained every step of their strategy, and delivered content that truly reflected my brand’s voice. If you need reliable digital marketing services in Nagpur, I highly recommend Adborn Solutions.",
      name: "Mrunal Khedkar",
    },
    {
      tag: "SEO · Website · Podcast",
      lead: "I worked with Adborn Solutions for SEO, a website build, and even a podcast shoot, and I was genuinely impressed by how smoothly everything went.",
      text: "Their team listened to my ideas, delivered solid results on the site and rankings, and made the podcast feel professional without any hassle. Communication was clear and they stuck pretty close to the timeline, which is refreshing. I’d definitely recommend them for digital marketing services in Nagpur.",
      name: "Komal Shrawankar",
    },
  ],
};

 