import { Link } from "react-router-dom";
import { ArrowRight, Gem, Search, Compass, TrendingUp, Shield, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-minerals.jpg";

const Minerals = () => {
  const services = [
    {
      icon: Search,
      title: "Mineral Exploration",
      description: "Comprehensive exploration services including geological surveys and resource assessment.",
    },
    {
      icon: Compass,
      title: "Project Feasibility",
      description: "Detailed feasibility studies for mining projects including technical and financial analysis.",
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description: "Strategic advisory services for investors looking to enter the minerals sector.",
    },
    {
      icon: Shield,
      title: "Regulatory Compliance",
      description: "Guidance on mining regulations and environmental compliance requirements.",
    },
    {
      icon: Users,
      title: "Stakeholder Management",
      description: "Community engagement and stakeholder relationship management services.",
    },
    {
      icon: Gem,
      title: "Resource Valuation",
      description: "Professional valuation services for mineral resources and mining assets.",
    },
  ];

  const minerals = [
    "Gold",
    "Copper",
    "Iron Ore",
    "Rare Earth Elements",
    "Lithium",
    "Cobalt",
    "Manganese",
    "Coal",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-2xl text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 animate-fade-in">
              Minerals Sector
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Expert consultancy services for the mining and minerals industry across East and Central Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Mining Excellence in Africa
            </h2>
            <p className="text-muted-foreground text-lg">
              Velocity Project Management provides comprehensive consultancy services for the minerals
              and mining sector. Our expertise spans exploration, project development, and operations
              management, helping clients navigate the complexities of the African mining landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Minerals We Cover */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">
            Minerals We Cover
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {minerals.map((mineral, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-background rounded-full border border-border font-medium text-foreground hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {mineral}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Our Mining Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border card-hover"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Explore Opportunities
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Partner with us to unlock the potential of your mining projects.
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

export default Minerals;
