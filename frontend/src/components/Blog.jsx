import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Calendar, ArrowRight, User } from 'lucide-react';
import { toast } from 'sonner';

export const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: '10 SEO Tips to Boost Your Local Business Visibility in 2026',
      excerpt: 'Discover the latest SEO strategies that help local businesses rank higher on Google and attract more customers in their area.',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg',
      author: 'Priyank Singh',
      date: 'April 10, 2026',
      category: 'SEO',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Content Marketing Strategy: How to Create Content That Converts',
      excerpt: 'Learn how to develop a content marketing strategy that engages your audience and drives real business results.',
      image: 'https://images.pexels.com/photos/15635240/pexels-photo-15635240.jpeg',
      author: 'Priyank Singh',
      date: 'April 8, 2026',
      category: 'Content Marketing',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Website Design Trends 2026: What Your Business Needs to Know',
      excerpt: 'Stay ahead of the curve with the latest web design trends that improve user experience and increase conversions.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      author: 'Priyank Singh',
      date: 'December 15, 2025',
      category: 'Web Design',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Social Media Marketing: Building Brand Presence That Matters',
      excerpt: 'Master social media platforms to build meaningful connections with your audience and grow your brand organically.',
      image: 'https://images.unsplash.com/photo-1557838923-2985c318be48',
      author: 'Priyank Singh',
      date: 'October 22, 2025',
      category: 'Social Media',
      readTime: '5 min read'
    },
    {
      id: 5,
      title: 'Mobile App Development: Is Your Business Ready for an App?',
      excerpt: 'Explore the benefits of mobile apps for businesses and learn when it is the right time to invest in app development.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8',
      author: 'Priyank Singh',
      date: 'August 5, 2024',
      category: 'App Development',
      readTime: '8 min read'
    },
    {
      id: 6,
      title: 'Marketing Automation: Save Time and Scale Your Business',
      excerpt: 'Discover how marketing automation can streamline your workflows, nurture leads, and boost ROI without adding more work.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
      author: 'Priyank Singh',
      date: 'June 18, 2024',
      category: 'Automation',
      readTime: '6 min read'
    }
  ];

  const handleReadMore = (post) => {
    // Show toast message since we don't have individual blog pages yet
    toast.info(`Coming Soon: "${post.title}" - Full article will be available soon!`, {
      description: 'Meanwhile, feel free to contact us to learn more about this topic.',
      duration: 4000
    });
  };

  const handleViewAllArticles = () => {
    toast.info('Blog Archive Coming Soon!', {
      description: 'We are working on our complete blog archive. Stay tuned for more articles!',
      duration: 3000
    });
  };

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest <span className="text-blue-600">Insights</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert tips, strategies, and insights to help you grow your business online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 hover:border-blue-200"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                  <Button
                    variant="ghost"
                    onClick={() => handleReadMore(post)}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 group/btn p-2"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            onClick={handleViewAllArticles}
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8"
          >
            View All Articles
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
