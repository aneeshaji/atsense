<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;
use App\Models\User;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('is_admin', true)->first();
        $adminId = $admin ? $admin->id : null;
        $now = now();

        $posts = [
            [
                'title' => 'How to Pass Naukri, Workday & Greenhouse ATS Filters in 2026',
                'slug' => 'how-to-pass-naukri-workday-greenhouse-ats-2026',
                'category' => 'ATS Tips',
                'cover_image' => 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80',
                'excerpt' => 'Most resumes fail before a recruiter even opens them. Learn exactly how Naukri RMS, Workday, and Greenhouse rank candidates—and the 7-point checklist to score 85%+.',
                'meta_title' => 'How to Pass Naukri, Workday & Greenhouse ATS Filters (2026 Guide)',
                'meta_description' => 'Beat Naukri, Workday, and Greenhouse Applicant Tracking Systems in 2026 with exact keyword matching, clean single-column formatting, and a free ATS check.',
                'content' => <<<'HTML'
<p>If you are applying to software, finance, marketing, or operations roles on Naukri, LinkedIn, or company career portals, your resume is evaluated by software long before a recruiter sees it. Whether the company uses <strong>Workday</strong>, <strong>Greenhouse</strong>, <strong>Lever</strong>, or <strong>Naukri RMS</strong>, the filtering mechanics follow strict parsing rules.</p>

<h2>How Modern ATS Ranking Actually Works</h2>
<p>Contrary to the myth that ATS bots "auto-reject" resumes randomly, modern platforms parse your PDF into structured fields—<em>Job Title, Skills, Years of Experience, Education, and Tools</em>—and calculate a relevance score against the recruiter's Boolean search and job description.</p>
<ul>
  <li><strong>Parsing failures drop your rank to zero:</strong> Two-column tables, skill progress bars, and Canva icons scramble text order when extracted by a parser.</li>
  <li><strong>Exact term matching still matters:</strong> Searching for <code>React.js</code> or <code>Financial Modeling</code> won't always match generic phrasing unless both the full term and acronym appear naturally.</li>
  <li><strong>Recency weights keywords:</strong> Skills mentioned inside your most recent 2 roles carry significantly more ranking weight than a bare keyword dump at the bottom.</li>
</ul>

<h2>The 7-Point 2026 ATS Compliance Checklist</h2>
<ol>
  <li><strong>Use a single-column layout:</strong> Keep sections flowing top-to-bottom with clear typography and zero text boxes.</li>
  <li><strong>Standard section headings only:</strong> Stick to <em>Professional Summary, Work Experience, Skills, Education, Certifications</em>.</li>
  <li><strong>Put contact details in the main body:</strong> Never hide your phone number, email, or LinkedIn URL inside a Word/Docs header or footer.</li>
  <li><strong>Mirror exact job description phrases:</strong> If the JD asks for "Stakeholder Management" and "CI/CD Pipelines," use those exact phrases in your bullets.</li>
  <li><strong>Export as a text-selectable PDF:</strong> Highlight a line in your PDF viewer—if you can't copy the text, the ATS reads a blank page.</li>
  <li><strong>Match your target job title:</strong> Include your target title cleanly in your summary headline (e.g., <em>Full-Stack Developer — React, Node.js, AWS</em>).</li>
  <li><strong>Verify with an ATS Scanner first:</strong> Never send a blind application when you can test your score in 10 seconds.</li>
</ol>

<blockquote>Want to see what a recruiter's ATS extracts from your current PDF? Run a free diagnostic scan in our <a href="/resume-grader">ATS Resume Grader</a> or compare your resume directly against a job description in <a href="/job-matcher">AI Job Matcher</a>.</blockquote>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subHours(2),
                'updated_at' => $now,
            ],
            [
                'title' => 'Fresher & Software Engineer Resume Format (India & Global 2026)',
                'slug' => 'fresher-software-engineer-resume-format-2026',
                'category' => 'Resume Writing',
                'cover_image' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
                'excerpt' => 'Recruiters spend 6 seconds scanning your resume. See real Before vs. After bullet transformations that turn campus projects and internships into interview callbacks.',
                'meta_title' => 'Software Engineer & Fresher Resume Format 2026 (With Examples)',
                'meta_description' => 'Learn the winning 1-page resume structure for freshers and software engineers in India and globally, with Before vs. After impact bullet examples.',
                'content' => <<<'HTML'
<p>Freshers and early-career engineers rarely get rejected for lack of effort—they get rejected because their resumes list responsibilities instead of <strong>verifiable engineering impact</strong>. Even with zero full-time experience, your internships, capstones, and open-source contributions can read like production engineering work.</p>

<h2>The Ideal 1-Page Structure for 0–3 Years Experience</h2>
<ol>
  <li><strong>Header:</strong> Name, City/State (e.g., <em>Kochi, Kerala</em> or <em>Bengaluru, India</em>), Phone, Email, GitHub, LinkedIn, Portfolio.</li>
  <li><strong>Technical Skills (Grouped):</strong> Languages, Frameworks, Databases, Cloud/DevOps — scannable in 2 seconds.</li>
  <li><strong>Experience / Internships:</strong> Reverse chronological order with metric-backed bullets.</li>
  <li><strong>Key Projects (2–3 max):</strong> Live links, stack used, scale/latency/users impacted.</li>
  <li><strong>Education & Certifications:</strong> Degree, university, CGPA (if ≥ 7.5), graduation year.</li>
</ol>

<h2>Before vs. After: Rewriting Weak Bullets</h2>
<h3>Example 1 — Backend / API Project</h3>
<p><strong>Before (Weak):</strong> "Built an e-commerce website backend using Node.js and MongoDB and tested APIs."</p>
<p><strong>After (High-Converting):</strong> "Engineered a RESTful e-commerce API using Node.js, Express, and MongoDB with JWT auth and Redis caching, cutting product search latency by 42% across 5,000+ test records."</p>

<h3>Example 2 — Frontend Internship</h3>
<p><strong>Before (Weak):</strong> "Worked on React components and fixed UI bugs for the admin dashboard."</p>
<p><strong>After (High-Converting):</strong> "Developed 12 reusable React + TypeScript dashboard components with lazy-loaded routes, reducing initial bundle size by 35% and improving Lighthouse performance from 68 to 94."</p>

<h2>3 Mistakes Costing Freshers Interviews</h2>
<ul>
  <li>Including a photo, date of birth, father's name, or marital status (unnecessary for modern tech hiring and wastes space).</li>
  <li>Using a 2-page format with generic objectives like <em>"Seeking a challenging role in a reputed organization."</em></li>
  <li>Listing 30+ skills you only touched once instead of focusing on your core stack.</li>
</ul>

<p>Ready to upgrade yours? Pick a clean single-column layout in our <a href="/builder">Free AI Resume Builder</a> and let AI rewrite your project bullets into measurable impact statements.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subHours(6),
                'updated_at' => $now,
            ],
            [
                'title' => 'LinkedIn Profile Optimization for 3x More Recruiter InMails',
                'slug' => 'linkedin-profile-optimization-recruiter-inmails-2026',
                'category' => 'LinkedIn',
                'cover_image' => 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&q=80',
                'excerpt' => 'Recruiters use LinkedIn Recruiter search filters just like Google. Optimize your Headline, About hook, and Skills to appear on page 1 of talent searches.',
                'meta_title' => 'LinkedIn Profile Optimization Guide 2026 | Get More Recruiter InMails',
                'meta_description' => 'Turn your LinkedIn profile into a recruiter magnet with proven Headline formulas, keyword-rich About sections, and skills ranking tips.',
                'content' => <<<'HTML'
<p>More than 85% of tech and corporate recruiters source candidates on <strong>LinkedIn Recruiter</strong> before ever posting a public job link. If your profile isn't structured for LinkedIn's search algorithm, you are invisible to inbound hiring managers.</p>

<h2>1. Fix Your Headline (Your #1 Search Weight)</h2>
<p>Never leave your headline as just <em>"Software Engineer at XYZ"</em> or <em>"Actively looking for opportunities."</em> LinkedIn weights words in your headline higher than almost any other field.</p>
<p><strong>Winning Formula:</strong> <code>[Target Role] | [Core Skill 1] · [Core Skill 2] · [Core Skill 3] | [Key Outcome or Domain]</code></p>
<p><em>Example:</em> <strong>Senior Full-Stack Engineer | React, TypeScript, Laravel &amp; AWS | Building Scalable FinTech &amp; SaaS Products</strong></p>

<h2>2. Write an About Section Recruiters Actually Finish</h2>
<p>LinkedIn truncates your About section after the first 3 lines. Lead with a strong hook summarizing your years of experience, core domain, and biggest measurable win—then use short bullet points for core specialties.</p>

<h2>3. Align Skills With Target Roles (Top 3 Pin Rule)</h2>
<ul>
  <li>Add up to 50 skills, but make sure your <strong>top 3 pinned skills</strong> match the exact job titles you want next.</li>
  <li>Attach skills directly to your Experience entries—LinkedIn uses verified skill-to-role links for search ranking.</li>
  <li>Turn on <strong>Open to Work (Recruiters Only)</strong> with exact target titles and cities (e.g., <em>Kochi, Bengaluru, Remote</em>).</li>
</ul>

<p>Want your headline and About summary rewritten for your exact resume in 15 seconds? Try the free <a href="/linkedin-optimizer">ATSense LinkedIn Optimizer</a>.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subDay(),
                'updated_at' => $now,
            ],
            [
                'title' => 'Do Cover Letters Still Matter in 2026? The 3-Paragraph Formula That Works',
                'slug' => 'cover-letter-formula-that-gets-replies-2026',
                'category' => 'Cover Letters',
                'cover_image' => 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
                'excerpt' => 'Skip robotic templates like "I am writing to apply for the position of...". Use this crisp 180-word cover letter structure hiring managers actually read.',
                'meta_title' => 'The 3-Paragraph Cover Letter Formula That Gets Replies (2026)',
                'meta_description' => 'Learn whether cover letters still matter in 2026 and use a concise 3-paragraph cover letter structure tailored to high-growth companies.',
                'content' => <<<'HTML'
<p>Hiring managers don't ignore cover letters because they dislike context—they ignore them because 90% of cover letters repeat the first paragraph of a resume in stiff, generic prose. When written concisely, a targeted cover letter breaks ties between equally qualified resumes.</p>

<h2>When a Cover Letter Gives You an Unfair Edge</h2>
<ul>
  <li>Switching industries or domains (explains <em>why</em> your transferable skills fit).</li>
  <li>Applying to startups, product teams, or remote roles with small hiring teams.</li>
  <li>Explaining a career break cleanly in one confident sentence.</li>
</ul>

<h2>The High-Converting 3-Paragraph Formula (Under 200 Words)</h2>
<h3>Paragraph 1 — The Hook (Why Them + Your Fit)</h3>
<p>Skip <em>"I am writing to express my interest."</em> Open with a specific detail about the company's product, growth stage, or challenge, paired with your core qualification.</p>

<h3>Paragraph 2 — The Proof (1–2 Quantified Wins)</h3>
<p>Connect your proudest relevant achievement directly to the role's primary KPI (revenue, conversion, latency reduction, delivery speed, or customer retention).</p>

<h3>Paragraph 3 — The Close (Confident Next Step)</h3>
<p>Keep it brief: express enthusiasm for discussing how you can help solve their upcoming roadmap priorities and link your portfolio or LinkedIn.</p>

<p>Don't start from a blank page—paste the job description into our free <a href="/cover-letters">AI Cover Letter Generator</a> to create a tailored, ready-to-send letter in seconds.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subDays(2),
                'updated_at' => $now,
            ],
            [
                'title' => "Why You're Getting Ghosted After Applying (And How to Fix It Fast)",
                'slug' => 'why-you-get-ghosted-how-to-tailor-resume',
                'category' => 'Job Search',
                'cover_image' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
                'excerpt' => 'Sending the same generic PDF to 100 jobs leads to silence. Learn how a 60-second tailoring workflow boosts interview callback rates from 2% to 18%+.',
                'meta_title' => 'Why Your Resume Gets Ghosted & How to Tailor It in 60 Seconds',
                'meta_description' => 'Stop sending 100 generic applications with zero callbacks. Use this 60-second ATS tailoring workflow to double or triple your interview invites.',
                'content' => <<<'HTML'
<p>If you've applied to 50 jobs this month and heard back from two, the issue usually isn't your capability—it's <strong>application dilution</strong>. A single master resume can't simultaneously match a Product-focused Frontend Engineer JD, a Platform Engineer JD, and a UI Lead JD.</p>

<h2>Why Batch Applying Fails in 2026</h2>
<p>Every popular job listing receives 300–1,000+ applicants within 48 hours. Recruiters review candidates sorted by <strong>relevance match score</strong> from top to bottom—often stopping after the first 25 strong matches.</p>

<h2>The 60-Second Tailoring Workflow</h2>
<ol>
  <li><strong>Extract the top 8–10 keywords from the JD:</strong> Look at required tools, domain phrases, and soft skills repeated in the Responsibilities and Requirements sections.</li>
  <li><strong>Run an instant gap check:</strong> Paste your resume and the JD into <a href="/job-matcher">ATSense Job Matcher</a> to uncover missing terms immediately.</li>
  <li><strong>Update your Summary + Top 3 Bullets:</strong> Naturally weave those exact missing keywords into your headline summary and most recent experience bullets.</li>
  <li><strong>Apply within the first 24–48 hours:</strong> Early + high-match applicants sit at the very top of the recruiter's queue.</li>
</ol>

<p>Tailoring 10 quality applications beats spamming 100 generic ones every time. Start checking your match score free on <a href="/job-matcher">Job Matcher</a> or tailor directly in the <a href="/builder">Resume Builder</a>.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subDays(3),
                'updated_at' => $now,
            ],
            [
                'title' => "How to Answer 'Tell Me About Yourself' + Top STAR Interview Formulas",
                'slug' => 'tell-me-about-yourself-star-interview-answers',
                'category' => 'Interview Prep',
                'cover_image' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80',
                'excerpt' => 'The first 90 seconds of an interview shape the entire conversation. Master the Present-Past-Future pitch and STAR framework for behavioral rounds.',
                'meta_title' => "How to Answer 'Tell Me About Yourself' + STAR Answers (2026)",
                'meta_description' => 'Ace your next job interview with the 90-second Present-Past-Future intro formula and high-scoring STAR behavioral answer templates.',
                'content' => <<<'HTML'
<p>Once your ATS-optimized resume earns the interview call, your first impression hinges on one deceptively simple prompt: <em>"Walk me through your background"</em> or <em>"Tell me about yourself."</em> Most candidates ramble chronologically for 5 minutes—losing the interviewer's attention before the real questions start.</p>

<h2>The 90-Second Present–Past–Future Script</h2>
<ul>
  <li><strong>Present (30s):</strong> Your current role, core stack/domain, and one headline achievement.</li>
  <li><strong>Past (30s):</strong> How your previous experience or projects built the exact foundation needed for this role.</li>
  <li><strong>Future (30s):</strong> Why <em>this specific company and role</em> is the logical next chapter where you can add immediate value.</li>
</ul>

<h2>Structuring Behavioral Questions With STAR</h2>
<p>For questions like <em>"Tell me about a time you handled a tight deadline or production failure,"</em> keep your ratio tight:</p>
<ul>
  <li><strong>Situation (15%):</strong> Brief context so the interviewer understands the stakes.</li>
  <li><strong>Task (10%):</strong> Your explicit responsibility.</li>
  <li><strong>Action (50%):</strong> Use "I", not "we"—explain the technical or leadership decisions you personally made.</li>
  <li><strong>Result (25%):</strong> End with numbers (hours saved, bugs prevented, revenue retained, or SLA met).</li>
</ul>

<p>Practice out loud and get instant AI scoring + sample improved answers in our free <a href="/interview-prep">AI Interview Simulator</a>.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'created_at' => $now->copy()->subDays(4),
                'updated_at' => $now,
            ],
            [
                'title' => 'Top 10 Resume Keywords to Beat Any ATS in 2026',
                'slug' => 'top-10-resume-keywords-2025',
                'category' => 'ATS Tips',
                'cover_image' => 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=80',
                'excerpt' => 'Discover the highest-impact hard and soft skill keywords Applicant Tracking Systems actively scan for—and how to weave them into experience bullets.',
                'meta_title' => 'Top Resume Keywords 2026 | Beat the ATS with ATSense',
                'meta_description' => 'Learn the top resume keywords recruiters scan for in 2026. Boost your resume score and bypass ATS filters with ATSense.',
                'content' => <<<'HTML'
<h2>Why Keywords Matter for ATS</h2>
<p>Applicant Tracking Systems (ATS) rank resumes by scanning for exact role competencies, tools, and outcome verbs mentioned in the job description. If your resume uses vague wording while competitors match the exact terminology, your score drops in ranking.</p>
<h3>High-Priority Competencies Recruiter Filters Search For</h3>
<ul>
  <li><strong>AI Workflow &amp; Automation:</strong> AI-assisted engineering, prompt engineering, workflow automation, data pipelines.</li>
  <li><strong>Data Literacy &amp; Analytics:</strong> Data interpretation, KPI reporting, SQL, cohort analysis, A/B experimentation.</li>
  <li><strong>Cross-Functional Ownership:</strong> Stakeholder alignment, sprint delivery, technical documentation, mentoring.</li>
  <li><strong>Cloud &amp; Modern Tooling:</strong> CI/CD, Docker, AWS/GCP, REST APIs, performance optimization.</li>
</ul>
<h3>How to Use Keywords Without Stuffing</h3>
<p>Never paste a hidden block of white text—ATS parsers highlight extracted text in plain black for recruiters. Instead, weave keywords naturally inside quantified experience bullets and verify placement with our <a href="/resume-grader">Free ATS Resume Grader</a>.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'updated_at' => $now,
            ],
            [
                'title' => 'The Ultimate Guide to Modern Job Search Strategies',
                'slug' => 'modern-job-search-strategy-guide',
                'category' => 'Job Search',
                'cover_image' => 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1200&q=80',
                'excerpt' => 'Stop sending cold applications into a black hole. Use the 60-30-10 framework to combine referrals, tailored resumes, and recruiter outreach.',
                'meta_title' => 'Modern Job Search Strategy Guide 2026',
                'meta_description' => 'Master the modern job search. Move beyond blind applications and learn how to combine targeted ATS tailoring with referral outreach.',
                'content' => <<<'HTML'
<h2>The Shift in Modern Job Hunting</h2>
<p>Landing top interviews requires more than clicking "Easy Apply" on 40 listings a day. Combining warm outreach with hyper-tailored resumes yields dramatically higher response rates.</p>
<h3>The 60-30-10 Rule</h3>
<ul>
  <li><strong>60% Targeted Tailored Applications:</strong> High-relevance roles matched cleanly using <a href="/job-matcher">AI Job Matcher</a>.</li>
  <li><strong>30% Warm Outreach &amp; Referrals:</strong> Direct short messages to hiring managers, team leads, or alumni at target companies.</li>
  <li><strong>10% Skill &amp; Portfolio Refresh:</strong> Keeping GitHub, LinkedIn headlines, and certifications current.</li>
</ul>
<p>Ensure your <a href="/linkedin-optimizer">LinkedIn profile</a> and resume tell the exact same high-impact story before reaching out.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'updated_at' => $now,
            ],
            [
                'title' => 'Mistakes to Avoid: Why Your Resume Is Being Rejected',
                'slug' => 'resume-rejection-mistakes-to-avoid',
                'category' => 'Resume Writing',
                'cover_image' => 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
                'excerpt' => 'Is your resume disappearing without callbacks? Fix these 5 critical formatting, heading, and keyword mistakes before sending another application.',
                'meta_title' => 'Why Is My Resume Rejected? Common ATS Errors Fixed',
                'meta_description' => 'Identify the top reasons resumes get rejected by ATS filters and fix formatting, layout, and keyword mistakes immediately.',
                'content' => <<<'HTML'
<h2>Common ATS &amp; Recruiter Pitfalls</h2>
<p>Even strong candidates get filtered out by small structural mistakes. Audit your resume against these five traps:</p>
<ol>
  <li><strong>Multi-Column Canva Templates:</strong> Graphics, skill bars, and dual columns scramble reading order in older enterprise parsers.</li>
  <li><strong>Creative Section Titles:</strong> Headings like <em>"My Story"</em> or <em>"Toolbox"</em> fail to map to Work Experience or Skills fields.</li>
  <li><strong>Image-Based PDFs:</strong> Exporting as a flattened image makes your entire resume invisible to text parsers.</li>
  <li><strong>Duty Lists Instead of Metrics:</strong> Writing <em>"Responsible for managing team"</em> instead of quantifiable results.</li>
  <li><strong>Zero Tailoring:</strong> Using one unedited resume for distinctly different job descriptions.</li>
</ol>
<p>Run a quick check in our <a href="/resume-grader">ATS Resume Grader</a> or switch to an ATS-safe layout in the <a href="/builder">Resume Builder</a>.</p>
HTML,
                'is_published' => true,
                'author_id' => $adminId,
                'updated_at' => $now,
            ],
        ];

        foreach ($posts as $post) {
            Post::updateOrCreate(['slug' => $post['slug']], $post);
        }
    }
}
