import { Link } from "react-router-dom";
import { ArrowRight, Building2, Pickaxe, HeartPulse, Users, Target, Award } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-healthcare.jpg";

const Index = () => {
  const features = [
    {
      icon: Building2,
      title: "Infrastructure",
      description: "Comprehensive infrastructure planning and development for healthcare facilities.",
    },
    {
      icon: HeartPulse,
      title: "Healthcare Solutions",
      description: "End-to-end healthcare resource planning and equipment management.",
    },
    {
      icon: Pickaxe,
      title: "Minerals Sector",
      description: "Expert consultancy services for the minerals and mining industry.",
    },
    {
      icon: Users,
      title: "Training",
      description: "Professional training programs for healthcare and management professionals.",
    },
  ];

  const stats = [
    { value: "12+", label: "Years of Experience" },
    { value: "200+", label: "Projects Delivered" },
    { value: "50+", label: "Expert Consultants" },
    { value: "10+", label: "Countries Served" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-2xl text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 animate-fade-in">
              Healthcare Resource Planning Excellence
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              From conception to operations, we are your knowledge partners in project management,
              consulting services, and training across East and Central Africa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
                <Link to="/services">
                  Our Services <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-red-500 hover:bg-primary-foreground hover:text-foreground">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-primary-foreground">
                <p className="text-4xl md:text-5xl font-heading font-bold mb-2">{stat.value}</p>
                <p className="text-sm md:text-base opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Knowledge Partners for Your Success
              </h2>
              <p className="text-muted-foreground mb-4">
                Velocity Project Management started operations in 2012 as a training institute and later
                expanded our services to the Healthcare sector. We now have delivered projects in ICT,
                Management, Training, Project Consultancy, and Business Development.
              </p>
              <p className="text-muted-foreground mb-6">
                Our key strengths are in guiding our clients starting from CONCEPTION TO OPERATIONS.
                We hold the client in 360° of business development, engaging the most relevant consultants
                to provide and share hands-on knowledge.
              </p>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <Target className="w-10 h-10 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Our Mission</p>
                    <p className="text-sm text-muted-foreground">Knowledge Partners</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-10 h-10 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Our Vision</p>
                    <p className="text-sm text-muted-foreground">Leading Institution</p>
                  </div>
                </div>
              </div>
              <Button asChild className="mt-8 bg-primary hover:bg-velocity-red-dark">
                <Link to="/about">
                  Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl md:text-8xl font-heading font-bold text-primary mb-4">360°</p>
                  <p className="text-xl font-heading text-foreground">Business Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Our Core Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive project management and consulting services tailored to healthcare
              and minerals sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-background rounded-xl p-6 card-hover border border-border"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Partner with us for comprehensive project management solutions that deliver results.
            From planning to execution, we're with you every step of the way.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
