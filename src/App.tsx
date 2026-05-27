import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What was the SAR Narrative Quality / Copy-Paste Challenge?",
    answer: `S — Situation
At my previous company, I was working as a SAR filing analyst and later took on an SME role. We were handling a high volume of transaction-monitoring alerts, and while SARs were being filed within SLA, the quality of narratives became a concern. The client flagged that many SAR narratives were technically correct but overly generic, relying on templated language that didn't clearly explain why the activity was suspicious. This posed a regulatory risk, because SAR narratives are written for external regulators who rely on clear, case-specific reasoning.

T — Task
As an SME, my responsibility was not just to file SARs, but to ensure narrative quality and regulatory defensibility, while still keeping throughput stable. I needed to address the copy-paste behavior without slowing down operations and without formal managerial authority.

A — Action
I approached this in three steps:
1. Diagnosed the root cause - I reviewed multiple rejected and flagged narratives and noticed the issue wasn't lack of effort, but uncertainty about how much analysis was expected beyond templates.
2. Standardized thinking, not wording - Instead of asking analysts to "write better," I introduced a simple internal checklist aligned with SAR best practices.
3. Targeted feedback and examples - During peer reviews, I provided side-by-side feedback showing a generic narrative versus a revised version explaining intent and risk.

R — Result
Client feedback on SAR narratives improved, and rejections due to narrative quality dropped noticeably. Analysts became more confident in explaining why activity was suspicious. Rework time reduced, which helped maintain SLA compliance despite higher quality expectations.

What I learned: Quality issues are often clarity issues, not performance issues. By focusing on how to think rather than what to copy, I was able to improve outcomes without adding friction to operations.`
  },
  {
    question: "What is this? (STAR Method – Stripe-Ready)",
    answer: `S — Situation
While working as a SAR filing analyst, I later took on an SME role where I supported investigators across multiple queues. During this time, we noticed inconsistencies in how analysts applied SAR thresholds and documented investigative reasoning, especially in complex or borderline cases. This led to repeated review comments, increased rework, and occasional client pushback on clarity and consistency.

T — Task
My role as an SME was to improve investigation quality and consistency without impacting SLAs, while also acting as a point of contact for analyst queries and client-driven clarifications.

A — Action
I focused on three key initiatives:
1. Created decision-alignment guidance for borderline cases
2. Improved peer-review effectiveness by reviewing the reasoning behind decisions
3. Served as a bridge between analysts and stakeholders

R — Result
Review-related rework decreased over time as decisions became more consistent. Analysts escalated fewer borderline cases unnecessarily. Narrative clarity improved, leading to smoother client acceptance. I became a go-to reviewer for complex cases, particularly those requiring careful threshold judgment.

What I learned: This project reinforced that scaling quality requires enabling people, not policing them. By aligning decision-making and improving clarity, I was able to raise standards without slowing down operations.`
  },
  {
    question: "Tell me about yourself",
    answer: "Hi, my name is Afaf. I work in financial crime and AML focused on transaction monitoring investigations and SAR filing in my previous role. I handled alert reviews and SAR versus no SAR decisions and filings with regulators like FINCEN and NCA and later supported the team as an SME by improving decision quality and narrative clarity outside of work. I enjoy reading, travelling and play chess."
  },
  {
    question: "What was one failure that genuinely improved how I work?",
    answer: "One failure that genuinely improved how I work was an early SAR decision where I escalated too quickly."
  },
  {
    question: "A Project Where I Clearly Stood Out",
    answer: `S — Situation
During my time as a SAR filing analyst, we were receiving a high volume of transaction monitoring alerts, many of which later turned out to be false positives. This created pressure on the team, increased investigation time, and occasionally delayed attention on higher-risk cases.

T — Task
While my core responsibility was investigation and SAR determination, I noticed an opportunity to improve efficiency without compromising risk coverage. My goal was to reduce time spent on repetitive false positives while ensuring that genuinely suspicious activity was still escalated appropriately.

A — Action
I took the initiative to:
1. Identify recurring false-positive patterns
2. Document and share findings with peers and reviewers
3. Apply the learning consistently to ensure each decision was well-reasoned, clearly documented, and easy for reviewers to validate

R — Result
My cases required less back-and-forth during reviews, as decisions were clearer and better supported. Investigation time per case reduced, allowing me to handle more volume without sacrificing quality. Reviewers increasingly trusted my judgment on borderline alerts. This approach indirectly helped the team focus more time on higher-risk, complex cases.

What I learned: Efficiency in financial crime work comes from better judgment, not shortcuts. By understanding alert behavior deeply and documenting decisions clearly, it's possible to improve both speed and quality.`
  },
  {
    question: "Why do you want to leave CNX?",
    answer: `I joined Concentrix expecting a role that would continue to build on my prior financial crime experience — particularly investigations, judgment-based decisions, and broader exposure to AML workflows.

After joining, I realized the role was much more narrowly scoped than what was discussed during interviews. It's heavily focused on a specific ATO workflow, with limited opportunity to apply investigative judgment, narrative reasoning, or grow into broader financial crime responsibilities.

There's nothing wrong with the role itself — it's just not aligned with the direction I want to grow in. I've already had experience handling complex investigations, SAR decisions, and supporting teams, and I'm now looking for a role that allows me to continue building depth rather than narrowing my scope.

That's why I'm looking to move into a role like this one, where judgment, ownership, and learning are central to the work.`
  },
  {
    question: "Walk me through a time you worked cross-functionally and things didn't go particularly well. What went wrong, and what would you do differently?",
    answer: `S — Situation
In my previous role, I worked closely with the Level 1 / preliminary investigation team, while I was part of the Level 2 deep investigations team. Over time, we noticed that a significant number of cases escalated to us were false positives and did not require deep investigation. This created friction because the L2 team felt workload was increasing unnecessarily, while the L1 team felt they were being overly questioned on their judgment.

T — Task
My responsibility was to ensure cases escalated to L2 were appropriate and risk-based, while also maintaining a healthy working relationship with the L1 team. The challenge was resolving the subjectivity gap between preliminary review and deep investigation without creating a blame culture.

A — Action
Initially, what went wrong was that feedback flowed mostly as call-outs, not conversations. To fix this, we shifted approach through collaborative calibration sessions, aligned on escalation reasoning, and shared practical guidance.

R — Result
The volume of false-positive escalations dropped significantly. L1 analysts became more confident in closing low-risk cases. L2 workload became more focused on genuinely complex investigations. Collaboration improved because decisions were now based on shared understanding, not hierarchy.

What I would do differently: If I could do it again, I would initiate alignment earlier, rather than waiting for friction to build.`
  },
  {
    question: "Tell me about a time when you committed to handling something very difficult or demanding. What did you do about it?",
    answer: `S — Situation
There was a sudden surge in alerts, which increased the number of SARs we were expected to file from two to three per day to around six or seven per day. At the same time, a lot of cases escalated to the deep investigation team were false positives, which made the higher targets especially challenging.

T — Task
As an SME, my responsibility was to help the team manage the higher volume without compromising SAR quality or wasting time on cases that didn't require deep investigation.

A — Action
Instead of spending time de-escalating false positives at a later stage, I suggested working more closely with the Level 1 team. Members of the SME team partnered with L1 analysts during preliminary reviews. We helped apply deeper investigation judgment earlier in the process. This made sure that only cases with strong SAR indicators were escalated.

R — Result
False-positive escalations reduced significantly. The deep investigation team focused mainly on genuine SAR cases. Productivity improved despite higher daily targets. Quality remained stable under pressure.

What I learned: During high-pressure periods, the most effective solution is often changing where decisions are made, not just trying to work faster.`
  },
  {
    question: "Imagine you've been given two tasks that are both urgent and important. Walk me through your approach to prioritization.",
    answer: `When I'm faced with two urgent and important tasks, my first step is to understand the risk and consequence of delay for each one.

For example, if I have one case that requires an immediate SAR amendment and another case that needs urgent rework, I would prioritize the SAR amendment first. The reason is that a SAR amendment often has regulatory and time-sensitive implications, and delaying it could create compliance risk. The rework is important, but it's usually internal and can tolerate a short delay without external impact.

Once the amendment is completed or stabilized, I would move to the rework case and handle it efficiently, applying the feedback immediately so it doesn't come back again.

If timelines are extremely tight, I would also communicate early with stakeholders to set expectations, rather than letting either task slip silently.`
  },
  {
    question: "What's your favorite app or website? If you could make 1–3 key changes to improve user experience, what would they be?",
    answer: `One everyday tool I use constantly is email. One change I'd make is a very simple one: after you read an email and don't reply, the app should gently ask why you're not replying yet.

For example, after closing an email, it could ask:
• 'Reply now'
• 'Remind me tomorrow'
• 'Waiting on someone else'
• 'No action needed'

Based on that, the email organizes itself instead of sitting unread or starred forever.

Why this is powerful: Flags, stars, snooze exist — but they require extra thinking. This removes mental load, helps users close loops, and respects how humans actually behave. This is not a feature — it's empathy.`
  },
  {
    question: "How would you explain a complex idea to a client who is already frustrated?",
    answer: `If a client is already frustrated, my first priority is not explaining the idea — it's acknowledging how they're feeling. I'd start by letting them know I understand the frustration and that my goal is to help resolve it, not add more complexity.

Then, I'd simplify the explanation by:
• Removing jargon
• Breaking the idea into one or two key points
• Using a plain, real-world example instead of technical language

I'd pause frequently to check understanding and invite questions, rather than delivering a long explanation all at once.

Finally, I'd summarize the takeaway and clearly explain what happens next, so the client leaves the conversation feeling informed and supported.

Example: If I had to explain why an account action occurred, I'd avoid policy language and say something like: 'What triggered this was an unusual pattern that didn't match normal account behavior. It doesn't mean wrongdoing, but it does mean we had to pause activity to protect the account.'`
  },
  {
    question: "Why do you want to join Stripe?",
    answer: `I want to join Stripe because it’s one of the few companies where operational judgment actually matters at scale.

In my previous roles, I saw how small decisions in investigations, prioritization, and communication can directly impact users, regulators, and trust. Stripe operates at a scale where those decisions don’t stay small — they compound globally.

I’m motivated by work where clarity, precision, and responsibility aren’t just nice to have, but essential to how the product functions. Stripe feels like a place where doing the right thing carefully has real impact, and that’s the kind of environment I want to grow in.`
  },
  {
    question: "What is your Strength?",
    answer: `One of my key strengths is making decisions in ambiguous situations. I’m comfortable working when there isn’t a clear rule or obvious answer, and I focus on being able to clearly explain why a decision was made.

I’m also strong at prioritizing under pressure and collaborating with other teams to reduce inefficiencies instead of just reacting to problems.`
  },
  {
    question: "What is your weakness?",
    answer: ` Earlier in my career, I tended to be overly cautious and escalate borderline issues too quickly. Over time, I learned that good judgment isn’t about escalating everything — it’s about understanding context and intent and making defensible decisions. That experience helped me become more balanced and confident.
.`
  },
  {
    question: "What did you learn?",
    answer: `My last role taught me that good financial crime work is much more about judgment and clarity than just volume or rules.
One of the biggest things | learned was how to make decisions in gray areas - for example, deciding SAR Vs no-SAR, or handling borderline cases where there's no obvious right answer. I learned that being able to clearly explain why a decision was made is just as important as the decision itself.
I also learned the importance of prioritization under pressure. During periods of high case volume, simply working faster wasn't enough. I learned how to structure work, focus on genuinely high-risk cases, and avoid wasting time on false positives — sometimes by collaborating earlier with other teams rather than fixing issues downstream .
Another key learning was around collaboration and leadership without authority. As an SME, I saw that calling out problems doesn't solve them. Sitting with teams, understanding their perspective, and aligning on how decisions are made leads to better outcomes and a healthier working environment.
Finally, I learned to be comfortable being wrong. Early mistakes — like over-escalating borderline cases — helped me develop a more balanced, defensible approach over time. That learning mindset is something I carry forward into every role.`
  }
];

function App() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Interview Q&A
          </h1>
          <p className="text-lg text-slate-600">
            Click on any question to expand and view the answer
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 transition-colors hover:bg-slate-50"
              >
                <span className="font-medium text-slate-900 leading-relaxed pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 w-5 h-5 text-slate-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 py-5 bg-slate-50 border-t border-slate-100">
                  <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
