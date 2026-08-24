import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

// ✅ Import images (Vite/React friendly)
import healthcareInfraImg from "../assets/insights/healthcare-infra.jpeg";
import collaborationImg from "@/assets/insights/collaboration-planning.jpeg";
import mamaIdaImg from "@/assets/insights/mamaida.jpeg";
import trainingImg from "@/assets/insights/telangana-india.jpeg";
import constructionImg from "@/assets/insights/vihinga-constr.jpeg";
import digitalHealthImg from "@/assets/insights/digital-health.jpeg";

const Insights = () => {
  const insights = [
    {
      title: "The Future of Healthcare Infrastructure and Education in East Africa",
      excerpt: "Exploring trends and opportunities in healthcare facility development across the region, in Kaimosi Friends University Teaching & Referral Hospital.",
      date: "January 25, 2026",
      author: "Velocity Team",
      readTime: "5 min read",
      category: "Healthcare",
      image: healthcareInfraImg,
      imageAlt: "Healthcare infrastructure project",
    },
    {
      title: "Collaboration agreement with AMTZ, PUBLIC SECTOR UNIT, GOVERNMENT OF ANDHRA PRADESH",
      excerpt: "Key considerations for healthcare Collaboration agreement when planning public sector projects.",
      date: "January 18, 2026",
      author: "Velocity Team",
      readTime: "4 min read",
      category: "Healthcare",
      image: collaborationImg,
      imageAlt: "Collaboration planning in healthcare",
    },
    {
      title: "Mama Ida raila odinga palliative care hospital",
      excerpt: "Overview of the Mama Ida raila odinga palliative care hospital project.",
      date: "January 10, 2026",
      author: "Velocity Team",
      readTime: "6 min read",
      category: "Healthcare",
      image: mamaIdaImg,
      imageAlt: "Mama Ida raila odinga palliative care hospital",
    },
    {
      title: "With mister of telangana state in India discussions on training excellence",
      excerpt: "Discussions on training excellence with the state minister of Telangana.",
      date: "January 5, 2026",
      author: "Velocity Team",
      readTime: "3 min read",
      category: "Training",
      image: trainingImg,
      imageAlt: "Training excellence discussion",
    },
    {
      title: "Vihiga level 5 hospital plaza construction project",
      excerpt: "Overview of the Vihiga level 5 hospital plaza construction project.",
      date: "December 28, 2025",
      author: "Velocity Team",
      readTime: "7 min read",
      category: "Infrastructure",
      image: constructionImg,
      imageAlt: "Vihiga level 5 hospital plaza construction project",
    },
    {
      title: "Da Vinci robot demo to vihiga County governor,  H.E. Wilberforce Otichilo",
      excerpt: "Exploring the capabilities of the Da Vinci surgical robot with Vihiga County leadership.",
      date: "December 20, 2025",
      author: "Velocity Team",
      readTime: "5 min read",
      category: "ICT",
      image: digitalHealthImg,
      imageAlt: "Da Vinci robot demonstration",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Insights
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Stay updated with the latest trends, insights, and thought leadership from our team.
          </p>
        </div>
      </section>

      {/* Insights Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <article
                key={index}
                className="bg-card border border-border rounded-xl overflow-hidden card-hover group"
              >
                {/* ✅ Image header */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={insight.image}
                    alt={insight.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                {/* Category pill */}
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    {insight.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                    {insight.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{insight.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {insight.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {insight.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Stay Informed
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Subscribe to receive the latest insights and updates from Velocity Project Management.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Contact Us <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Insights;
