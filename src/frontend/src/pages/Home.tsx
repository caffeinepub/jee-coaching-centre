import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/use-inquiries";
import type { CourseInterest, InquiryInput, StudentClass } from "@/types";
import {
  BookOpen,
  CheckCircle2,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATS = [
  { value: "2,400+", label: "Students Trained" },
  { value: "300+", label: "IIT Selections" },
  { value: "96%", label: "Success Rate" },
  { value: "15+", label: "Years of Excellence" },
];

const COURSES = [
  {
    id: "online",
    icon: Monitor,
    title: "Online Classroom",
    badge: "Flexible",
    features: [
      "Live Interactive Classes",
      "Recorded Lecture Access",
      "Doubt Clearing Sessions",
      "Weekly Mock Tests",
      "Digital Study Material",
      "Performance Analytics",
    ],
    price: "₹ 42,000/year",
    description:
      "World-class JEE coaching from the comfort of your home. HD live sessions with real-time doubt resolution.",
  },
  {
    id: "offline",
    icon: MapPin,
    title: "Offline Coaching",
    badge: "Most Popular",
    features: [
      "Small Batch Sizes (≤25)",
      "Face-to-Face Mentoring",
      "Daily Doubt Sessions",
      "Printed Study Material",
      "Weekly Tests & Analysis",
      "Parent-Teacher Meetings",
    ],
    price: "₹ 58,000/year",
    description:
      "Traditional classroom experience with personalised attention. Structured batches designed for JEE Mains & Advanced.",
  },
];

const FACULTY = [
  {
    name: "Dr. Rajesh Sharma",
    subject: "Physics",
    qualification: "IIT Bombay Alumnus · Ph.D. Physics",
    experience: "18 Years Experience",
    image: "/assets/generated/faculty-rajesh-sharma.dim_400x400.jpg",
    description:
      "Former BARC researcher specialising in electrodynamics, optics, and modern physics. Known for building deep conceptual clarity.",
  },
  {
    name: "Prof. Priya Singh",
    subject: "Chemistry",
    qualification: "IIT Delhi Alumna · M.Sc. Chemistry",
    experience: "14 Years Experience",
    image: "/assets/generated/faculty-priya-singh.dim_400x400.jpg",
    description:
      "Expert in Physical and Organic Chemistry with a signature visual-learning approach. Over 400 students placed in IITs.",
  },
  {
    name: "Prof. Anil Kumar",
    subject: "Mathematics",
    qualification: "IIT Madras Alumnus · M.Tech",
    experience: "12 Years Experience",
    image: "/assets/generated/faculty-anil-kumar.dim_400x400.jpg",
    description:
      "Master of Calculus, Algebra, and Coordinate Geometry. Builds exam-ready problem-solving speed and accuracy.",
  },
];

const TESTIMONIALS = [
  {
    name: "Arjun Mehta",
    rank: "AIR 47 – JEE Advanced",
    year: "2024",
    quote:
      "Apex Academy transformed my understanding of Physics completely. Dr. Sharma's approach makes even the toughest problems feel approachable.",
    course: "Offline Coaching",
  },
  {
    name: "Sneha Iyer",
    rank: "AIR 123 – JEE Advanced",
    year: "2024",
    quote:
      "The small batch size meant I got personal attention. Prof. Priya Singh's Chemistry sessions were the best part of my two years here.",
    course: "Offline Coaching",
  },
  {
    name: "Rohit Gupta",
    rank: "AIR 284 – JEE Advanced",
    year: "2023",
    quote:
      "Being from Pune, the online batch was perfect. Live classes, quick doubt resolution, and the mock tests were exactly like the real exam.",
    course: "Online Classroom",
  },
];

const SUBJECT_COLORS: Record<string, string> = {
  Physics: "bg-primary/10 text-primary border-primary/20",
  Chemistry: "bg-accent/10 text-accent border-accent/20",
  Mathematics: "bg-secondary text-secondary-foreground border-border",
};

export function HomePage() {
  const { mutate: submitInquiry, isPending } = useSubmitInquiry();
  const [form, setForm] = useState<InquiryInput>({
    fullName: "",
    email: "",
    phone: "",
    class_: "class11",
    courseInterest: "jeeMain",
    message: "",
  });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry(form, {
      onSuccess: () => {
        toast.success("Inquiry submitted! We'll call you within 24 hours.");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          class_: "class11",
          courseInterest: "jeeMain",
          message: "",
        });
      },
      onError: () => toast.error("Something went wrong. Please try again."),
    });
  };

  return (
    <>
      {/* ── HERO ── */}
      <section
        id="about"
        className="relative min-h-[88vh] flex items-center overflow-hidden bg-primary"
        data-ocid="hero-section"
      >
        {/* Hero background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/jee-hero-students.dim_1400x700.jpg"
            alt="Students studying at Apex JEE Academy"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/40" />
        </div>

        {/* Decorative math symbols */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-10 font-mono text-primary-foreground">
          {[
            { sym: "∫", top: "10%", left: "5%", rot: "-10deg" },
            { sym: "∑", top: "19%", left: "18%", rot: "7deg" },
            { sym: "√", top: "28%", left: "31%", rot: "-6deg" },
            { sym: "Δ", top: "37%", left: "44%", rot: "14deg" },
            { sym: "λ", top: "46%", left: "57%", rot: "-3deg" },
            { sym: "π", top: "55%", left: "70%", rot: "11deg" },
            { sym: "∞", top: "64%", left: "83%", rot: "-8deg" },
            { sym: "θ", top: "73%", left: "9%", rot: "17deg" },
            { sym: "∂", top: "82%", left: "22%", rot: "-14deg" },
            { sym: "∇", top: "18%", left: "78%", rot: "5deg" },
          ].map(({ sym, top, left, rot }) => (
            <span
              key={sym}
              className="absolute text-5xl md:text-7xl font-bold"
              style={{ top, left, transform: `rotate(${rot})` }}
            >
              {sym}
            </span>
          ))}
        </div>

        <div className="relative container mx-auto px-4 max-w-7xl py-24">
          <div className="max-w-3xl">
            <Badge className="mb-5 bg-accent/20 text-accent-foreground border-accent/30 font-semibold text-xs tracking-widest uppercase px-3 py-1">
              🏆 India's Top JEE Coaching Centre
            </Badge>
            <h1 className="text-hero text-primary-foreground mb-5 leading-tight">
              Master JEE Mains &amp; Advanced{" "}
              <span className="text-accent">with Apex.</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-4 font-medium">
              Class 11 &amp; 12 Programs for Aspiring Engineers
            </p>
            <p className="text-base text-primary-foreground/60 mb-10 max-w-xl leading-relaxed">
              Proven results. Expert faculty from IIT Bombay, IIT Delhi &amp;
              IIT Madras. Comprehensive study material developed over 15+ years.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="font-bold text-base px-8 shadow-elevated"
                onClick={() => scrollTo("#courses")}
                data-ocid="hero-cta-courses"
              >
                Explore Courses
              </Button>
              <Button
                size="lg"
                className="font-bold text-base px-8 bg-accent hover:bg-accent/90 text-accent-foreground shadow-elevated"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero-cta-demo"
              >
                Book a Free Demo
              </Button>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-primary-foreground/10 border border-primary-foreground/15 rounded-xl px-4 py-4 backdrop-blur-sm"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-accent">
                  {stat.value}
                </div>
                <div className="text-xs text-primary-foreground/70 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section
        id="courses"
        className="py-20 bg-background"
        data-ocid="courses-section"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-label text-accent mb-3">Choose Your Path</p>
            <h2 className="text-section-heading text-foreground mb-4">
              Explore Our Courses
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Whether you prefer learning from home or in a classroom, we have
              the perfect JEE preparation programme for you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {COURSES.map((course) => {
              const Icon = course.icon;
              return (
                <Card
                  key={course.id}
                  className="border-2 hover:border-primary/40 transition-smooth shadow-subtle hover:shadow-elevated group"
                  data-ocid={`course-card-${course.id}`}
                >
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-smooth">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs font-semibold"
                      >
                        {course.badge}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                      {course.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-y-2.5 gap-x-3 mb-6">
                      {course.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-5 border-t border-border">
                      <div>
                        <span className="text-label text-muted-foreground">
                          Starting at
                        </span>
                        <p className="text-2xl font-display font-bold text-foreground">
                          {course.price}
                        </p>
                      </div>
                      <Button
                        onClick={() => scrollTo("#contact")}
                        data-ocid={`course-enroll-${course.id}`}
                      >
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FACULTY ── */}
      <section
        id="faculty"
        className="py-20 bg-muted/20"
        data-ocid="faculty-section"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-label text-accent mb-3">Learn from the Best</p>
            <h2 className="text-section-heading text-foreground mb-4">
              Meet Our Expert Faculty
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              IIT alumni with decades of JEE teaching experience. Our faculty
              understand what it takes to crack the exam.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FACULTY.map((member) => (
              <Card
                key={member.name}
                className="overflow-hidden border hover:border-primary/30 transition-smooth hover:shadow-elevated group"
                data-ocid="faculty-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge
                    className={`text-xs font-semibold mb-3 border ${SUBJECT_COLORS[member.subject]}`}
                  >
                    {member.subject}
                  </Badge>
                  <h3 className="text-lg font-display font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-xs text-accent font-semibold mt-1 mb-1">
                    {member.qualification}
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">
                    {member.experience}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS / TESTIMONIALS ── */}
      <section
        id="results"
        className="py-20 bg-background"
        data-ocid="results-section"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-label text-accent mb-3">Proof of Excellence</p>
            <h2 className="text-section-heading text-foreground mb-4">
              Outstanding Results
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Our students consistently rank among India's top JEE performers.
              These aren't just numbers — they're futures changed.
            </p>
          </div>

          {/* Achievement highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
            {[
              {
                icon: Trophy,
                label: "Top 100 AIR",
                value: "47 Students",
                sub: "in JEE Advanced 2024",
              },
              {
                icon: TrendingUp,
                label: "Success Rate",
                value: "96%",
                sub: "Year on Year",
              },
              {
                icon: Users,
                label: "Total Selections",
                value: "300+",
                sub: "IIT Admissions",
              },
              {
                icon: BookOpen,
                label: "Study Hours",
                value: "1,200+",
                sub: "Per Batch Annually",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="text-center p-6 rounded-2xl bg-card border border-border shadow-subtle"
                  data-ocid="stat-card"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-display font-bold text-foreground">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-accent uppercase tracking-wide mt-1">
                    {item.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {item.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <Card
                key={t.name}
                className="border hover:border-primary/30 transition-smooth hover:shadow-elevated"
                data-ocid="testimonial-card"
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {["s1", "s2", "s3", "s4", "s5"].map((key) => (
                      <Star
                        key={key}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
                    "{t.quote}"
                  </p>
                  <div className="border-t border-border pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-accent font-semibold">
                        {t.rank}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.course} · {t.year}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs shrink-0">
                      IIT Selection
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── INQUIRY FORM ── */}
      <section
        id="contact"
        className="py-20 bg-muted/20"
        data-ocid="contact-section"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Left: Info */}
            <div>
              <p className="text-label text-accent mb-3">Get Started Today</p>
              <h2 className="text-section-heading text-foreground mb-5">
                Enroll at
                <br />
                Apex JEE Academy
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Fill in the form and our academic counsellor will contact you
                within 24 hours to guide you through the admission process and
                course selection.
              </p>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-subtle">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-label text-muted-foreground mb-0.5">
                      Phone
                    </p>
                    <a
                      href="tel:+912807762359"
                      className="text-sm font-semibold text-foreground hover:text-primary transition-smooth"
                    >
                      +91 2807 762 359
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-subtle">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-label text-muted-foreground mb-0.5">
                      Email
                    </p>
                    <a
                      href="mailto:apex@apexjeeacademy.com"
                      className="text-sm font-semibold text-foreground hover:text-primary transition-smooth"
                    >
                      apex@apexjeeacademy.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-subtle">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-label text-muted-foreground mb-0.5">
                      Academy Address
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      207 Homi Bhabha Road, Colaba
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Mumbai, Maharashtra 400005
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <Card
              className="border shadow-elevated"
              data-ocid="inquiry-form-card"
            >
              <CardContent className="p-8">
                <h3 className="font-display font-bold text-foreground text-xl mb-1">
                  Send an Inquiry
                </h3>
                <p className="text-sm text-muted-foreground mb-7">
                  We'll get back to you within 24 hours.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        placeholder="Arjun Sharma"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        required
                        data-ocid="input-full-name"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        required
                        data-ocid="input-phone"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="arjun@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                      data-ocid="input-email"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label>Current Class</Label>
                      <Select
                        value={form.class_}
                        onValueChange={(v) =>
                          setForm({ ...form, class_: v as StudentClass })
                        }
                        data-ocid="select-class"
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="class11">Class 11</SelectItem>
                          <SelectItem value="class12">Class 12</SelectItem>
                          <SelectItem value="dropper">
                            Dropper (Repeater)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label>Course Interest</Label>
                      <Select
                        value={form.courseInterest}
                        onValueChange={(v) =>
                          setForm({
                            ...form,
                            courseInterest: v as CourseInterest,
                          })
                        }
                        data-ocid="select-course"
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="jeeMain">JEE Main</SelectItem>
                          <SelectItem value="jeeAdvanced">
                            JEE Advanced
                          </SelectItem>
                          <SelectItem value="jeeFoundation">
                            JEE Foundation
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your preparation level or any specific questions..."
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      data-ocid="input-message"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full font-bold text-base mt-1"
                    disabled={isPending}
                    data-ocid="submit-inquiry-btn"
                  >
                    {isPending ? "Submitting..." : "Submit Inquiry"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    By submitting, you agree to be contacted by our academic
                    counsellors.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
