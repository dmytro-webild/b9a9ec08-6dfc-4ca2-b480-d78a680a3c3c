import HeroProductTurn from "@/components/sections/hero/HeroProductTurn";
import FeaturesModelFlight from "@/components/sections/features/FeaturesModelFlight";
import MissionSection from "@/components/sections/MissionSection";
import FeaturesHighlightRail from "@/components/sections/features/FeaturesHighlightRail";
import FeaturesWornPortrait from "@/components/sections/features/FeaturesWornPortrait";
import FeaturesSoundRing from "@/components/sections/features/FeaturesSoundRing";
import FeaturesTallCards from "@/components/sections/features/FeaturesTallCards";
import PricingProductBuy from "@/components/sections/pricing/PricingProductBuy";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import HeadphoneStage from "@/components/kit/HeadphoneStage";

const MASCOT_MODEL_URL = "https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/models/6fc1d27e-80b5-4f13-b3cc-068eeec4d34a.glb";

const RENDER_APP_PHONE = "https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797533723992-mb0aifxm.png";
const RENDER_STUCK_11PM = "https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797533723993-ib294kzc.png";
const RENDER_ASK_BOOK = "https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797533723990-vxxb6yit.webp";
const RENDER_PRACTISE_FLASHCARDS = "https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797533723992-ttv1q7px.webp";

export default function HomePage() {
  return (
    <>
      <NameWipeLoader name="easy ed" subtitle="worth the wait" />

      <HeadphoneStage
        src={MASCOT_MODEL_URL}
        colorways={[
          {
            name: "Easy Yellow",
            swatch: "#FFD21F",
            shell: "#FFD21F",
            cushion: "#14102B",
            band: "#FFD21F"
          }
        ]}
      />

      <div id="hero" data-webild-section="HeroProductTurn" data-webild-section-id="HeroProductTurn-1" data-section="hero">
        <HeroProductTurn
          pill="The official app drop. Coming soon"
          title="Easy Ed"
          tagline="Learning? Come on man, that's too easy!"
          primaryButton={{
            text: "Join the waitlist",
            href: "#waitlist"
          }}
          notes={[
            "Free to join. Grades 8 to 12 first."
          ]}
          model={{
            ry: -20,
            rx: 5,
            light: 0.9,
            color: "Easy Yellow"
          }}
        />
      </div>

      <div id="how-it-works" data-webild-section="FeaturesModelFlight" data-webild-section-id="FeaturesModelFlight-1" data-section="features">
        <FeaturesModelFlight
          ariaLabel="How it works"
          items={[
            {
              title: "Ask anything.",
              description: "Any question, explained at your level, step by step.",
              model: {
                ry: -48,
                rx: 8,
                rz: -10,
                color: "Easy Yellow"
              }
            },
            {
              title: "It plans your revision.",
              description: "Add exam dates, get a short plan for every day.",
              side: "right",
              model: {
                ry: -140,
                rx: 4,
                rz: 10,
                color: "Easy Yellow"
              }
            },
            {
              title: "It tests you like the exam.",
              description: "Questions for your subject and exam board, marked instantly.",
              model: {
                ry: -210,
                rx: 22,
                rz: -6,
                color: "Easy Yellow"
              }
            }
          ]}
        />
      </div>

      <div id="mission" data-webild-section="MissionSection" data-webild-section-id="MissionSection-1" data-section="features">
        <MissionSection />
      </div>

      <div id="changes" data-webild-section="FeaturesHighlightRail" data-webild-section-id="FeaturesHighlightRail-1" data-section="features">
        <FeaturesHighlightRail
          title="See what changes."
          items={[
            {
              title: "11pm. Test tomorrow. Still lost? Not anymore.",
              imageSrc: RENDER_STUCK_11PM,
              imageAlt: "Stack of study books with alarm clock at 11pm",
              side: "left"
            },
            {
              title: "Stuck? Ask. It explains it your way.",
              imageSrc: RENDER_ASK_BOOK,
              imageAlt: "Open book with floating 3D maths and science symbols",
              side: "right"
            },
            {
              title: "It remembers what you're about to forget.",
              imageSrc: RENDER_PRACTISE_FLASHCARDS,
              imageAlt: "Stack of smart flashcards with pencil and timer"
            },
            {
              title: "Walk into the exam already knowing.",
              model: {
                ry: 35,
                rx: 10,
                scale: 1.8,
                color: "Easy Yellow"
              },
              side: "left"
            },
            {
              title: "Too easy. Coming to your phone.",
              imageSrc: RENDER_APP_PHONE,
              imageAlt: "Easy Ed mobile app preview on phone"
            }
          ]}
        />
      </div>

      <div id="portrait" data-webild-section="FeaturesWornPortrait" data-webild-section-id="FeaturesWornPortrait-1" data-section="features">
        <FeaturesWornPortrait
          title="Learning with room to breathe."
          description="Three tools that turn stuck into sorted."
          imageSrc={RENDER_APP_PHONE}
          imageAlt="Easy Ed mobile app interface"
          items={[
            {
              icon: "Sparkles",
              title: "Hint ladder",
              description: "A nudge, then a bigger hint, then the full solution, so you learn it, not copy it."
            },
            {
              icon: "RefreshCw",
              title: "No mistake twice",
              description: "Every lost mark comes back after 1, 3 and 7 days until it sticks."
            },
            {
              icon: "Target",
              title: "Know what you know",
              description: "Rate your confidence, watch each topic go red to gold."
            }
          ]}
        />
      </div>

      <div id="calm" data-webild-section="FeaturesSoundRing" data-webild-section-id="FeaturesSoundRing-1" data-section="features">
        <FeaturesSoundRing
          tag="Mindset & Calm"
          typewriterWords={[
            "saving your time",
            "saving your money",
            "saving your education",
            "saving your future"
          ]}
          lead="A 2-minute pre-exam calm routine,"
          description="break reminders and wind-down prompts to keep your mind sharp and steady."
          stats={[
            {
              label: "Pre-exam routine",
              value: "2 min",
              description: "Quick calm routine before entering the test room"
            },
            {
              label: "Smart pacing",
              value: "Built in",
              description: "Built-in break reminders and wind-down prompts"
            }
          ]}
        />
      </div>

      <div id="proof" data-webild-section="FeaturesTallCards" data-webild-section-id="FeaturesTallCards-1" data-section="features">
        <FeaturesTallCards
          title="Already proven on one of the hardest degrees there is."
          intro="Before school, we built Easy Ed for university actuarial science students, and they loved it. Inside:"
          closeNote="If it makes actuarial science easy, imagine Grade 10 maths."
          items={[
            {
              stat: "131",
              title: "131 lessons",
              description: "in small steps"
            },
            {
              stat: "686",
              title: "686 practice questions",
              description: "new numbers every time"
            },
            {
              stat: "434",
              title: "434 smart flashcards",
              description: "spaced so they stick"
            },
            {
              stat: "8",
              title: "8 full mock exams",
              description: "timed, with mark schemes"
            }
          ]}
        />
      </div>

      <div id="waitlist" data-webild-section="PricingProductBuy" data-webild-section-id="PricingProductBuy-1" data-section="pricing">
        <PricingProductBuy
          title="Be first when it drops."
          name="Easy Ed Waitlist"
          price="Free to join"
          description="Get early access, release updates and exclusive drops for your grade."
          chips={["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "Parent", "Teacher"]}
          primaryButton={{
            text: "Join the waitlist"
          }}
          note="Early spots get in first. No spam, ever."
          model={{
            ry: -24,
            rx: 5,
            scale: 1.2,
            color: "Easy Yellow"
          }}
          items={[
            {
              icon: "BookOpen",
              title: "Every subject",
              description: "CAPS, IEB, Cambridge and more"
            },
            {
              icon: "Sparkles",
              title: "Built to be affordable",
              description: "High quality study tools for every student"
            },
            {
              icon: "Smartphone",
              title: "Made for your phone",
              description: "Study anywhere, anytime on iOS and Android"
            }
          ]}
        />
      </div>
    </>
  );
}