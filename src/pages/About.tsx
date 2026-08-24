import { Link } from "react-router-dom";
import { ArrowRight, Target, Award, Users, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import GallerySlider from "@/components/gallerySlider";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpeg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Knowledge Partnership",
      description: "We work as knowledge partners to our clients, providing and sharing hands-on experience.",
    },
    {
      icon: Users,
      title: "Expert Consultants",
      description: "Our company engages the most relevant consultants for every project.",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "Commitment to delivering high-quality services from conception to operations.",
    },
    {
      icon: Clock,
      title: "12+ Years Experience",
      description: "Over a decade of experience in project management and consulting services.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            About Us
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Your trusted partner for project management consulting services in East and Central Africa.
          </p>
        </div>
      </section>

      {/* Leadership Section (CEO + Directors) */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block mb-4 px-4 py-2 text-sm font-medium rounded-full bg-background text-primary border border-border">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Executive Leadership
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our leadership team combines technical excellence, strategic execution, and strong governance
              to deliver successful projects from conception to operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* CEO */}
            <div className="bg-background border border-border rounded-2xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/team/managing-director.png"
                  alt="Managing Director & Chief Executive Officer, Velocity Project Management Limited"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Mr. Hari Murthy
                </h3>
                <p className="text-primary font-semibold mb-3">Managing Director & Chief Executive Officer (CEO)</p>
                <p className="text-muted-foreground text-sm">
                  The Managing Director of Velocity Project Management Limited brings over a decade of
                  experience in project management consulting, healthcare resource planning, and
                  strategic advisory services across East and Central Africa.
                </p>
                <p className="text-muted-foreground text-sm">
                  His leadership philosophy is centered on knowledge partnership, hands-on engagement,
                  and guiding clients from project conception through to successful operations.
                </p>
              </div>
            </div>

            {/* Technical Director */}
            <div className="bg-background border border-border rounded-2xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/team/Technical-director.jpeg"
                  alt="ENG Joseph Wananda, Technical Director"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  ENG. Joseph Wananda
                </h3>

                <p className="text-primary font-semibold">
                  Technical Director
                </p>

                <p className="text-muted-foreground text-sm">
                  The Technical Director is a results-oriented professional with expertise in driving Healthcare technical  growth, 
                  forging strategic partnerships, and managing key projects. Proven track record of successful collaboration and stakeholder engagement. 
                  Skilled in medical equipment resource planning, installations of medical gases  and business development.
                </p>
                <p className="text-muted-foreground text-sm">
                  Specializing in mechanical parts of medical equipment opportunities and fostering partnerships to drive mutual healthcare  success.
                </p>
              </div>
            </div>

            {/* Director for financial consulting */}
            <div className="bg-background border border-border rounded-2xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/team/Financial-director.jpeg"
                  alt="Financial Director, Velocity Project Management Limited"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Mr. Jacob B. Muoga
                </h3>
                <p className="text-primary font-semibold mb-3">Lead Funding Consulting</p>
                <p className="text-muted-foreground text-sm">
                  Mr. Jacob B. Muoga is a seasoned funding and business development professional with over 19 years of experience in capital fundraising, financial advisory, and strategic governance. 
                  He has successfully mobilized more than KES 200 million in funding for education, infrastructure, and community development projects, while providing leadership in budgeting, risk assessment, and stakeholder alignment. 
                  With a strong background in financial services, investor engagement, and project viability analysis, he supports organizations in structuring sustainable funding solutions and driving long-term growth through sound governance and strategic partnerships.
                </p>
              </div>
            </div>

            {/* Biomedical Engineer */}
            <div className="bg-background border border-border rounded-2xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/team/biomedical-engineer.png"
                  alt="Elizabeth Kamusa, Biomedical Engineer"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Elizabeth Kamusa
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  <p className="text-primary font-semibold mb-3">
                    Biomedical Engineer
                  </p>
                </div>

                <p className="text-muted-foreground text-sm">
                  Elizabeth Kamusa is a Biomedical Engineer Consultant with expertise in medical equipment management,
                  maintenance planning, and healthcare technology systems. She supports healthcare facilities
                  in optimizing equipment performance, improving reliability, and ensuring compliance with
                  safety and regulatory standards, while training healthcare staff on proper equipment usage and management to promote safe, efficient, and
                  sustainable use of medical technologies.
                </p>
              </div>
            </div>

            {/* Marketing Director */}
            <div className="bg-background border border-border rounded-2xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/team/marketing-director.jpeg"
                  alt="Symon Mbakah, Marketing Director"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Symon Mbakah
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  <p className="text-primary font-semibold mb-3">
                    Marketing Director
                  </p>
                </div>

                <p className="text-muted-foreground text-sm">
                  Symon Mbakah serves as the Marketing Director at Velocity Project Management Limited, 
                  bringing extensive experience in strategic marketing, business positioning, and stakeholder engagement. 
                  He leads the development and execution of marketing strategies that strengthen brand visibility, support business growth, and align the company’s services with client and market needs. 
                  Symon plays a key role in driving market expansion, partnership development, and effective communication across healthcare, infrastructure, and consulting projects.
                </p>
              </div>
            </div>


          </div>
        </div>
      </section>



      {/* Our Journey Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-primary rounded-2xl p-8 flex flex-col items-center justify-center">
              <img src={logo} alt="Velocity Project Management Limited" className="w-48 h-auto mb-6 bg-background rounded" />
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground text-center mb-2">
                VELOCITY PROJECT<br />MANAGEMENT LIMITED
              </h2>
              <p className="text-primary-foreground/90 text-center mb-4">Healthcare Resource Planning</p>
              <div className="text-primary-foreground/80 text-sm text-center space-y-1">
                <p>www.velocityprojectmanagement.com</p>
                <p>info@velocityprojectmanagement.com</p>
                <p>Tel: +254 720 604 003</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Our Journey
              </h2>
              <p className="text-muted-foreground mb-4">
                Velocity Project Management started Operations in 2012, as a training institute and later
                we have expanded our services to Healthcare sector. We now have delivered projects in ICT,
                MANAGEMENT, TRAINING, PROJECT CONSULTANCY, BUSINESS DEVELOPMENT.
              </p>
              <p className="text-muted-foreground mb-4">
                Our Key strengths are in guiding our clients starting from CONCEPTION TO OPERATIONS.
                We hold the client in 360°'s of business development. Our company engages most relevant
                consultants. Our manor Policy is to provide and share hands-on knowledge.
              </p>
              <p className="text-foreground font-semibold">
                We work as Knowledge Partners to our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background rounded-xl p-8 border border-border">
              <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                Mission Statement
              </h3>
              <p className="text-muted-foreground">
                The Mission of Velocity Project Management Limited, to be knowledge Partners by providing
                Project Management Consulting Services along with Training Services.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border">
              <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                Vision Statement
              </h3>
              <p className="text-muted-foreground">
                Our Vision is to be the leading Institution for Projects Management, management consulting
                services in East and Central Africa with in Healthcare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border card-hover text-center"
              >
                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Our Gallery
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A glimpse into our work, training sessions, projects, and team activities.
            </p>
          </div>

          <GallerySlider />
        </div>
      </section>


      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Partner With Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Join hands with the leading project management consulting firm in East and Central Africa.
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

export default About;
