import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

interface SuccessStory {
  id: number;
  title: string;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial: string;
  author: string;
  authorTitle: string;
  image: string;
  tags: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

const successStories: SuccessStory[] = [
  {
    id: 1,
    title: "Transforming Local Retail with Digital Presence",
    company: "Nordic Craft Co.",
    industry: "Handmade Crafts & Artisan Goods",
    challenge: "Nordic Craft Co. had beautiful handmade products but struggled to reach customers beyond their local market. Their outdated website wasn't converting visitors into customers.",
    solution: "We created a compelling brand story that highlighted their authentic craftsmanship heritage, designed an e-commerce platform that showcased their products beautifully, and implemented targeted digital marketing campaigns.",
    results: [
      "300% increase in online sales within 6 months",
      "Expanded customer base across Finland and neighboring countries",
      "40% improvement in website conversion rate",
      "Established wholesale partnerships with 15 retail stores"
    ],
    testimonial: "Silt Digital didn't just build us a website - they helped us discover and share our authentic story. Our customers now understand the passion behind every piece we create.",
    author: "Sanna Korhonen",
    authorTitle: "Founder & Artisan",
    image: "/api/placeholder/600/400",
    tags: ["E-commerce", "Brand Story", "Digital Marketing"],
    metrics: [
      { label: "Sales Increase", value: "300%" },
      { label: "Conversion Rate", value: "+40%" },
      { label: "New Markets", value: "5" }
    ]
  },
  {
    id: 2,
    title: "Scaling B2B Services Through Strategic Positioning",
    company: "TechFlow Solutions",
    industry: "IT Consulting & Software Development",
    challenge: "TechFlow was competing on price in a crowded market, struggling to differentiate their services and attract premium clients who valued quality over cost.",
    solution: "We repositioned them as premium technology partners, developed thought leadership content, created case studies showcasing their expertise, and designed a professional digital presence that commanded higher prices.",
    results: [
      "150% increase in average project value",
      "Reduced sales cycle from 6 months to 3 months",
      "Attracted 8 enterprise clients in first quarter",
      "Positioned as industry thought leaders"
    ],
    testimonial: "The strategic repositioning Silt Digital helped us achieve transformed our business. We're no longer competing on price - clients come to us because they trust our expertise.",
    author: "Mikko Virtanen",
    authorTitle: "CEO & Founder",
    image: "/api/placeholder/600/400",
    tags: ["B2B Strategy", "Premium Positioning", "Thought Leadership"],
    metrics: [
      { label: "Project Value", value: "+150%" },
      { label: "Sales Cycle", value: "-50%" },
      { label: "Enterprise Clients", value: "8" }
    ]
  },
  {
    id: 3,
    title: "Connecting Local Restaurant with Food Lovers",
    company: "Aurora Bistro",
    industry: "Restaurant & Hospitality",
    challenge: "Aurora Bistro offered exceptional local cuisine but was invisible online. They relied solely on walk-in traffic and struggled during quieter seasons.",
    solution: "We created an engaging online presence showcasing their farm-to-table philosophy, implemented online reservation system, developed loyalty program, and created seasonal marketing campaigns.",
    results: [
      "250% increase in online reservations",
      "35% growth in repeat customers",
      "Fully booked weekends for 6 months straight",
      "Featured in 3 national food magazines"
    ],
    testimonial: "Silt Digital helped us share our passion for local ingredients and sustainable cooking. Now customers come specifically for our story, not just our food.",
    author: "Elena Hakkarainen",
    authorTitle: "Head Chef & Owner",
    image: "/api/placeholder/600/400",
    tags: ["Local Business", "Online Reservations", "Brand Story"],
    metrics: [
      { label: "Reservations", value: "+250%" },
      { label: "Repeat Customers", value: "+35%" },
      { label: "Booking Rate", value: "100%" }
    ]
  },
  {
    id: 4,
    title: "Digital Transformation for Traditional Manufacturing",
    company: "Heritage Woods Ltd.",
    industry: "Sustainable Furniture Manufacturing",
    challenge: "Heritage Woods had 50 years of craftsmanship experience but no digital presence. Younger customers couldn't find them, and B2B clients questioned their modernity.",
    solution: "We bridged their traditional craftsmanship with modern digital presence, created virtual showroom, implemented B2B portal for trade customers, and developed sustainability-focused content marketing.",
    results: [
      "400% increase in qualified leads",
      "Attracted millennial customer segment (40% of new sales)",
      "Streamlined B2B ordering process",
      "Recognition as sustainable furniture leader"
    ],
    testimonial: "Silt Digital proved that tradition and innovation can work together. We maintained our authentic craftsmanship while reaching customers we never thought possible.",
    author: "Jukka Manner",
    authorTitle: "Managing Director",
    image: "/api/placeholder/600/400",
    tags: ["Digital Transformation", "B2B Portal", "Sustainability"],
    metrics: [
      { label: "Qualified Leads", value: "+400%" },
      { label: "Millennial Customers", value: "40%" },
      { label: "Process Efficiency", value: "+60%" }
    ]
  },
  {
    id: 5,
    title: "Empowering Educational Innovation",
    company: "FutureLearn Academy",
    industry: "Online Education & Training",
    challenge: "FutureLearn had excellent course content but struggled with student engagement and completion rates. Their platform felt impersonal and generic.",
    solution: "We redesigned the learning experience with personalized pathways, created community features, implemented progress gamification, and developed success story sharing platform.",
    results: [
      "85% improvement in course completion rates",
      "300% increase in student engagement metrics",
      "Launched successful corporate training division",
      "95% student satisfaction rating"
    ],
    testimonial: "Silt Digital understood that education is about human connection, not just content delivery. They helped us create a platform that truly supports learning success.",
    author: "Maria Lindqvist",
    authorTitle: "Educational Director",
    image: "/api/placeholder/600/400",
    tags: ["EdTech", "User Experience", "Community Building"],
    metrics: [
      { label: "Completion Rate", value: "+85%" },
      { label: "Engagement", value: "+300%" },
      { label: "Satisfaction", value: "95%" }
    ]
  },
  {
    id: 6,
    title: "Sustainable Fashion Brand Launch",
    company: "Pure Nordic",
    industry: "Sustainable Fashion & Apparel",
    challenge: "Pure Nordic wanted to launch a sustainable fashion brand in a market dominated by fast fashion, needing to educate consumers about sustainable practices while building a loyal community.",
    solution: "We developed a comprehensive brand story around sustainability, created educational content about ethical fashion, built an e-commerce platform with transparency features, and launched influencer partnerships with eco-conscious advocates.",
    results: [
      "Sold out first collection within 3 weeks",
      "Built community of 50,000 engaged followers",
      "Featured in Vogue Scandinavia",
      "Achieved B-Corp certification within first year"
    ],
    testimonial: "Silt Digital helped us launch not just a brand, but a movement. They understood that sustainable fashion is about changing mindsets, not just selling clothes.",
    author: "Lisa Andersson",
    authorTitle: "Brand Founder",
    image: "/api/placeholder/600/400",
    tags: ["Sustainable Fashion", "Community Building", "Brand Launch"],
    metrics: [
      { label: "First Collection", value: "Sold Out" },
      { label: "Community Size", value: "50K" },
      { label: "Certification", value: "B-Corp" }
    ]
  }
];

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    title: 'Success Stories - Real Results from Real Businesses',
    description: 'Discover how businesses like yours have transformed their digital presence and achieved remarkable growth with Silt Digital\'s strategic approach.',
  };
}

export default async function SuccessStoriesPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Success Stories</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Success Stories
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              Real businesses, real results. Discover how companies like yours have transformed their digital presence and achieved remarkable growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot`}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                Start Your Success Story
              </Link>
              <Link
                href={`/${language.toLowerCase()}/metodimme`}
                className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div
                key={story.id}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Thumbnail Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={`${story.company} case study`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Story Header */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {story.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {story.title}
                  </h2>
                  
                  <div className="text-gray-600 mb-4">
                    <span className="font-semibold">{story.company}</span> • {story.industry}
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="px-8 pb-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Challenge</h4>
                      <p className="text-gray-700 text-sm">{story.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Our Solution</h4>
                      <p className="text-gray-700 text-sm">{story.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-gray-50 px-8 py-6">
                  <blockquote className="text-gray-700 italic mb-4">
                    "{story.testimonial}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-semibold text-sm">
                        {story.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{story.author}</p>
                      <p className="text-sm text-gray-600">{story.authorTitle}, {story.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Every business has a unique story worth sharing. Let's discover yours and connect you with customers who need what you offer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot`}
              className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Start Your Journey
            </Link>
            <Link
              href={`/${language.toLowerCase()}/metodimme`}
              className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-8 rounded-lg transition-colors border-2 border-blue-400"
            >
              Learn Our Process
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}