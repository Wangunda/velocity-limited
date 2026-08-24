import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, BookOpen, Monitor, Users, Award, Lightbulb } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const Training = () => {
  const trainingPrograms = [
    {
      icon: BookOpen,
      title: "H.I.M.S & S.O.P.S",
      description: "Hospital Information Management Systems and Standard Operating Procedures training.",
    },
    {
      icon: Monitor,
      title: "Electronic Medical Records",
      description: "Comprehensive training on EMR systems and digital health records management.",
    },
    {
      icon: Users,
      title: "Management Trainings",
      description: "Leadership and management skills development for healthcare professionals.",
    },
    {
      icon: Award,
      title: "Quality of Services",
      description: "Training on maintaining and improving healthcare service quality standards.",
    },
    {
      icon: Lightbulb,
      title: "Emerging Technologies",
      description: "AI, 3D Printing, CAD & CAM, Data Mining, and Data Security training.",
    },
    {
      icon: GraduationCap,
      title: "Biomedical Training",
      description: "Technical training for biomedical equipment operation and maintenance.",
    },
  ];

  const trainingTopics = [
    "H.I.M.S",
    "S.O.P.S",
    "Electronic Medical Records",
    "Management Trainings",
    "Biomedical Training",
    "Quality Of Services",
    "Standard Operating Procedures",
    "Facility Management Trainings",
    "Emerging Technologies",
    "ICT Trainings",
    "Artificial Intelligence",
    "Cad & Cam",
    "3d Printing",
    "Data Mining",
    "Data security",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Training
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Professional development programs for healthcare and management excellence.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Empowering Healthcare Professionals
            </h2>
            <p className="text-muted-foreground text-lg">
              Velocity Project Management started as a training institute in 2012. Our training
              programs are designed to equip healthcare professionals with the knowledge and skills
              needed to excel in modern healthcare environments.
            </p>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Training Programs
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-background rounded-xl p-6 border border-border card-hover"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <program.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Training Topics */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">
            All Training Topics
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {trainingTopics.map((topic, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Learn?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Contact us to learn more about our training programs and how we can help develop your team.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Inquire About Training <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Training;
