"use client";

import { motion } from "motion/react";
import ButtonBounce from "@/components/buttons/ButtonBounce";
import {
  TrendingUp,
  BookOpen,
  Calendar,
  Sparkles,
  Flame,
  UserCheck,
} from "lucide-react";

export default function OurStoryPage() {
  const markHistory = [
    { subject: "Mathematics", start: "38%", t1: "53%", t2: "69%", final: "71%", gain: "+33 pts", trials: "74% in Trials (+36 pts)", highlight: true },
    { subject: "Economics", start: "59%", t1: "77%", t2: "81%", final: "81%", gain: "+22 pts", trials: "Distinction & 81% Trials", highlight: true },
    { subject: "Geography", start: "49%", t1: "67%", t2: "76%", final: "72%", gain: "+23 pts", trials: "Solid B Pass", highlight: false },
    { subject: "Accounting", start: "36%", t1: "38%", t2: "56%", final: "54%", gain: "+18 pts", trials: "Passed", highlight: false },
    { subject: "isiZulu FAL", start: "37%", t1: "67%", t2: "58%", final: "56%", gain: "+19 pts", trials: "Passed", highlight: false },
    { subject: "English HL", start: "66%", t1: "82%", t2: "78%", final: "73%", gain: "+7 pts", trials: "70% in Trials", highlight: false },
    { subject: "Life Orientation", start: "87%", t1: "94%", t2: "99%", final: "96%", gain: "+9 pts", trials: "Near Distinction", highlight: false },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-foreground">
      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center space-y-4 mb-12"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/90 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-primary shadow-md">
          <Sparkles className="size-3.5 text-primary" />
          E A S Y E D · F O U N D E R &apos; S L E T T E R
        </span>

        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-[1.15] text-foreground">
          Why I built Easy Ed, and why no South African learner should ever be told their story is already over.
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-foreground/80 pt-2">
          <span className="font-semibold text-primary">By Daniel Barradas</span>
          <span>•</span>
          <span>Founder of Easy Ed</span>
          <span>•</span>
          <span className="text-foreground/60">Launching 13 January 2027</span>
        </div>
      </motion.div>

      {/* Main Story Container */}
      <div className="space-y-16">
        {/* Rejection Notice Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/40 via-card to-card p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 border border-red-500/30 font-bold text-xl">
              !
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-red-400/90 font-bold">16 September 2026 • University of Pretoria Portal</span>
              <p className="font-mono text-xl sm:text-2xl font-bold text-red-200 tracking-tight">
                &ldquo;Unfortunately, your application is unsuccessful.&rdquo;
              </p>
              <p className="text-sm text-foreground/80 leading-relaxed pt-1">
                That wasn&apos;t a rejection from medicine, actuarial science, or engineering. It was a rejection from a Higher Certificate in Sports Sciences. Every university I had applied to had already said no.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Chapter 1: Rock Bottom & Report Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-base sm:text-lg text-foreground/90 leading-relaxed"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground border-l-4 border-primary pl-4">
            December 2025: Rock Bottom
          </h2>
          <p>
            Halfway through matric, my school counsellor sat across from me and told me plainly that my chances of reconsideration were slim to none. If you had seen my Grade 11 Term 4 report card from late 2025, you would have understood why.
          </p>
          <p>
            At Hilton College, writing the IEB, I had failed Mathematics with 38%, Accounting with 36%, and isiZulu First Additional Language with 37%. Geography sat at 49%, Economics at 59%, and English Home Language at 66%. My APS, excluding Life Orientation, was 18.
          </p>

          <div className="my-8 rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-4">
            <blockquote className="italic text-lg sm:text-xl font-medium text-foreground/95 border-l-2 border-primary/60 pl-4 py-1">
              &ldquo;I know what it feels like to hold a piece of paper like that and feel the air leave the room. I know the quiet way you stop talking about next year because everyone else has plans and you have an 18. I know the private thought that settles in when you close your bedroom door: <span className="text-primary font-bold">Maybe I&apos;m just not smart enough. Maybe this is simply who I am.</span>&rdquo;
            </blockquote>
            <p className="font-bold text-primary text-base sm:text-lg">
              That thought is a lie. And it is quietly stealing futures across South Africa every single day.
            </p>
          </div>

          <p>
            In the December 2025 holidays, right after that report card landed, I hit rock bottom. I didn&apos;t need another speech telling me to &ldquo;try harder next term&rdquo; when I had no idea what trying harder even looked like. Every door looked shut, and I had nothing left to stand on.
          </p>
          <p>
            So I fasted, and I sought God. God saved my life, and He gave me purpose. That December wasn&apos;t a neat turning point in a motivational talk. It was a surrender. I rebuilt my life from the ground up with Christ first, beginning each day in the Word and prayer before a textbook opened or a notification reached me.
          </p>
          <p>
            I built real discipline into my days, and I made one rule that sounded backwards to every matric around me: <strong className="text-foreground">I would never sacrifice my sleep.</strong> No 2:00 AM panic sessions. No running on fumes and calling exhaustion hard work.
          </p>
        </motion.section>

        {/* Chapter 2: Nobody Teaches Us How to Study */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-base sm:text-lg text-foreground/90 leading-relaxed"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground border-l-4 border-primary pl-4">
            Nobody Teaches Us How to Study
          </h2>
          <p>
            Think about what we hand a South African high schooler before exams: a syllabus, thick textbooks, a timetable, and a warning that their future depends on it. Then we leave them alone at a desk with a yellow highlighter.
          </p>
          <p>
            So they highlight whole pages until the paper goes soggy. They reread chapters three times, nodding along because the words look familiar, then walk into the exam hall and go blank. When the marks come back low, or when a top learner burns out chasing an A, nobody blames the method. We blame ourselves.
          </p>
          <p>
            Rereading and cramming had failed me. So I built my own study system from scratch.
          </p>

          {/* 3 Core System Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-8">
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3">
              <div className="size-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">1</div>
              <h3 className="font-heading text-lg font-bold text-foreground">AI-Structured Notes</h3>
              <p className="text-sm text-foreground/80 leading-snug">Dense textbook chapters distilled into clear notes you can actually breathe through.</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3">
              <div className="size-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">2</div>
              <h3 className="font-heading text-lg font-bold text-foreground">Level 1-to-5 Ladder</h3>
              <p className="text-sm text-foreground/80 leading-snug">Clear step-by-step mastery so exam-level questions make sense from day one.</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3">
              <div className="size-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">3</div>
              <h3 className="font-heading text-lg font-bold text-foreground">Whiteboard Blurting</h3>
              <p className="text-sm text-foreground/80 leading-snug">Wiping a whiteboard clean, pulling memory onto ink without peeking: active recall physicalised.</p>
            </div>
          </div>

          <p>
            That is active recall made physical. Pair it with spaced repetition, bringing topics back right before they fade inside a calm day-by-day plan leading to exam day, and the panic leaves the room. Every day, you know what matters today and when you are done.
          </p>
          <p>
            That isn&apos;t just my story. Cognitive science backs it up. In a landmark 2013 review, researcher John Dunlosky and his colleagues rated self-testing and spaced practice as the highest-impact study methods available to students, far above highlighting and rereading. I hadn&apos;t found a shortcut. I had finally started studying the way a human brain is built to remember.
          </p>
        </motion.section>

        {/* Chapter 3: Nine Months Later - The Official Record */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary uppercase tracking-wider">
              <TrendingUp className="size-4" /> Official Hilton College Record Transformation
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground">
              Nine Months Later: From APS 18 to 33
            </h2>
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              I am not sharing my marks to boast. I am sharing them so every learner who has ever been written off can see what happens when you stop calling a broken method a broken child.
            </p>
          </div>

          {/* APS Surge Card Banner */}
          <div className="rounded-3xl border-2 border-primary bg-gradient-to-r from-primary/20 via-card to-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-mono uppercase font-bold text-primary tracking-widest">APS Surge</span>
              <div className="font-heading text-4xl sm:text-6xl font-black text-primary tracking-tight">
                18 &rarr; 29 &rarr; 32 &rarr; 33
              </div>
              <p className="text-sm text-foreground/80">
                A 15-point surge in nine months — within 1 point of UP&apos;s 34 minimum for BCom Accounting Sciences.
              </p>
            </div>
            <div className="shrink-0 bg-primary text-primary-foreground font-bold px-5 py-3 rounded-2xl text-center shadow-md">
              <span className="block text-2xl font-black">+15 Points</span>
              <span className="text-xs tracking-wider uppercase opacity-90">in 9 Months</span>
            </div>
          </div>

          {/* Subject Breakdown Table / Cards */}
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-lg">
            <div className="grid grid-cols-1 divide-y divide-border/60">
              {markHistory.map((item) => (
                <div key={item.subject} className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${item.highlight ? 'bg-primary/5' : ''}`}>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-lg font-bold text-foreground">{item.subject}</span>
                      {item.highlight && <span className="text-[10px] font-mono font-bold uppercase bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Target Met</span>}
                    </div>
                    <span className="text-xs text-foreground/70 block">{item.trials}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-mono text-foreground/60 line-through">{item.start}</span>
                    <span className="text-foreground/40">&rarr;</span>
                    <span className="font-mono text-xs text-foreground/80">{item.t1}</span>
                    <span className="text-foreground/40">&rarr;</span>
                    <span className="font-mono text-xs text-foreground/80">{item.t2}</span>
                    <span className="text-foreground/40">&rarr;</span>
                    <span className="font-mono font-bold text-primary text-base sm:text-lg">{item.final}</span>
                    <span className="font-mono font-black bg-primary/20 text-primary text-xs px-2.5 py-1 rounded-full">{item.gain}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-foreground/80 italic leading-relaxed pt-2">
            Then my sister needed to prepare for her university actuarial science exams, MA2401 and MA2403. I built the same kind of system for her too. Watching it hold up under actuarial science was the moment I knew this was never meant to stop with me.
          </p>
        </motion.section>

        {/* Chapter 4: The Kitchen Tables We Can't Stop Thinking About */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-base sm:text-lg text-foreground/90 leading-relaxed"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground border-l-4 border-primary pl-4">
            The Kitchen Tables I Can&apos;t Stop Thinking About
          </h2>
          <p>
            Tonight, across South Africa, learners of every kind are carrying the same silent weight. The Grade 11 sitting over a Maths paper, quietly deciding university isn&apos;t for people like them. The middle-of-the-class student who knows they have more inside them if someone would just show them the path. The top achiever who hasn&apos;t slept properly in weeks because they think exhaustion is the price of excellence. The adult learner rewriting matric, determined to open a door that stayed closed the first time.
          </p>
          <p>
            Down the hall, a parent who has worked a long shift is searching for a private tutor, seeing rates that average R330 an hour (often R300 to R500 an hour for one subject), and doing the quiet arithmetic every South African family knows too well.
          </p>
          
          <div className="my-6 p-6 rounded-2xl bg-card border border-primary/40 font-bold text-xl text-primary text-center">
            A young person&apos;s future in this country should never come down to whether their family can afford thousands of rand a month in extra lessons.
          </div>

          <p>
            In February 2027, I head into BCom (Accounting Sciences). Right before campus starts, on <strong className="text-primary font-bold">13 January 2027</strong>, the day South African public schools open, we are launching Easy Ed for high school learners across South Africa.
          </p>

          {/* Launch Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2 text-center">
              <Calendar className="size-6 text-primary mx-auto" />
              <div className="font-bold text-foreground text-sm">13 Jan 2027</div>
              <p className="text-xs text-foreground/70">Public school launch day</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2 text-center">
              <BookOpen className="size-6 text-primary mx-auto" />
              <div className="font-bold text-foreground text-sm">17 Subjects</div>
              <p className="text-xs text-foreground/70">Grade 12 DBE &amp; IEB ready</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2 text-center">
              <UserCheck className="size-6 text-primary mx-auto" />
              <div className="font-bold text-foreground text-sm">Parent View</div>
              <p className="text-xs text-foreground/70">Real study rhythm without pressure</p>
            </div>
            <div className="rounded-2xl border border-primary/50 bg-primary/10 p-5 space-y-2 text-center">
              <Flame className="size-6 text-primary mx-auto" />
              <div className="font-bold text-primary text-sm">R99.99 / mo</div>
              <p className="text-xs text-foreground/80">Every subject included</p>
            </div>
          </div>
        </motion.section>

        {/* Chapter 5: Conclusion & The Tilting Bounce CTA Button */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border-2 border-primary bg-card p-8 sm:p-12 text-center space-y-8 relative overflow-hidden shadow-2xl"
        >
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
              There is a seat here for you.
            </h2>
            <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
              If that&apos;s you — whether you&apos;re fighting to pass, chasing a distinction, coming back for a second chance at matric, or loving a child who is carrying that weight tonight — you don&apos;t have to walk into another exam feeling like that ever again.
            </p>
            <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
              Because once you have the right system in your hands, the night before an exam stops feeling like a wall and starts sounding like this:
            </p>
          </div>

          {/* Slogan Banner */}
          <div className="py-6 px-4 bg-primary text-primary-foreground rounded-2xl shadow-lg transform -rotate-1 max-w-xl mx-auto">
            <p className="font-heading text-2xl sm:text-4xl font-black tracking-tight">
              &ldquo;Learning? Come on man, that&apos;s too easy!&rdquo;
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-base font-semibold text-foreground/90">
              You belong here. Tap <span className="text-primary font-bold">Join the club</span> below, save your spot on the waitlist, and let&apos;s walk into 13 January 2027 together.
            </p>
            <p className="text-sm font-bold text-primary">
              Daniel Barradas — Founder, Easy Ed
            </p>
          </div>

          {/* End-of-page Tilting Bounce Button (as requested by user) */}
          <div className="pt-6 flex flex-col items-center justify-center gap-3">
            <ButtonBounce
              text="Join the club"
              href="/#waitlist"
              className="h-14 px-10 text-lg font-bold bg-primary text-primary-foreground rounded-full shadow-[0_0_30px_rgba(255,210,31,0.4)] hover:shadow-[0_0_45px_rgba(255,210,31,0.7)] transition-all"
            />
            <span className="text-xs font-mono text-foreground/60">Free waitlist sign up • Launches 13 Jan 2027</span>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
