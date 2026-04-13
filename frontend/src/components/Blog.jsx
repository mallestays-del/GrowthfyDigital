import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Calendar, ArrowRight, User, ChevronUp } from 'lucide-react';

export const Blog = () => {
  const [expandedPosts, setExpandedPosts] = useState([]);
  const [showAllArticles, setShowAllArticles] = useState(false);

  const allBlogPosts = [
    {
      id: 1,
      title: '10 SEO Tips to Boost Your Local Business Visibility in 2026',
      excerpt: 'Discover the latest SEO strategies that help local businesses rank higher on Google and attract more customers in their area.',
      fullContent: `In today's digital landscape, local SEO is more important than ever. Here are 10 proven strategies to boost your visibility:

1. **Optimize Google My Business**: Claim and fully optimize your Google My Business profile with accurate information, photos, and regular updates.

2. **Local Keywords**: Research and target location-specific keywords that your customers are searching for.

3. **Mobile Optimization**: Ensure your website is fully responsive and loads quickly on mobile devices.

4. **Local Content**: Create blog posts and pages that address local topics and include your city/region names.

5. **Online Reviews**: Actively collect and respond to customer reviews on Google, Facebook, and industry platforms.

6. **Local Backlinks**: Build relationships with local businesses, chambers of commerce, and local media for quality backlinks.

7. **NAP Consistency**: Keep your Name, Address, and Phone number consistent across all online directories.

8. **Schema Markup**: Implement local business schema to help search engines understand your business better.

9. **Voice Search Optimization**: Optimize for conversational queries as voice search continues to grow.

10. **Track and Analyze**: Use Google Analytics and Search Console to monitor your local SEO performance and adjust strategies.

Implementing these strategies consistently will significantly improve your local search visibility and drive more qualified traffic to your business.`,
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
      fullContent: `Creating content that converts requires a strategic approach. Here's how to build a winning content marketing strategy:

**1. Define Your Audience**
Create detailed buyer personas. Understand their pain points, goals, and preferred content formats.

**2. Set Clear Goals**
- Brand awareness
- Lead generation
- Customer retention
- Sales conversion

**3. Content Types That Convert**
- Educational blog posts
- How-to guides and tutorials
- Case studies and success stories
- Video demonstrations
- Infographics and visual content

**4. SEO Integration**
Research keywords your audience is searching for and create content around those topics naturally.

**5. Content Calendar**
Plan your content 2-3 months in advance. Maintain consistency in publishing schedule.

**6. Distribution Strategy**
- Email marketing
- Social media channels
- Guest posting
- Content partnerships

**7. Measure and Optimize**
Track metrics like:
- Traffic sources
- Engagement rates
- Conversion rates
- Time on page

Remember: Quality over quantity. One well-researched, valuable piece of content will outperform ten mediocre posts.`,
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
      fullContent: `The web design landscape is constantly evolving. Here are the top trends shaping 2026:

**1. Minimalist Interfaces**
Clean, uncluttered designs with plenty of whitespace. Focus on essential elements only.

**2. Dark Mode Options**
Provide users with dark mode alternatives to reduce eye strain and save battery life.

**3. Micro-Interactions**
Small animations that provide feedback and enhance user engagement.

**4. AI-Powered Personalization**
Dynamic content that adapts to user behavior and preferences.

**5. Sustainable Design**
Optimized code, compressed images, and efficient loading for reduced carbon footprint.

**6. 3D Elements**
Strategic use of 3D graphics and illustrations to create depth and interest.

**7. Voice User Interface**
Integration of voice commands and voice search capabilities.

**8. Accessibility First**
WCAG compliant designs ensuring everyone can access your content.

**9. Mobile-First Approach**
Designing for mobile devices first, then scaling up to desktop.

**10. Performance Optimization**
Core Web Vitals are critical. Fast loading speeds are non-negotiable.

Stay ahead by implementing these trends while maintaining your brand identity and user experience principles.`,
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
      fullContent: `Social media is more than just posting content—it's about building relationships. Here's how to create a brand presence that matters:

**Platform Strategy**
- Instagram: Visual storytelling and behind-the-scenes content
- LinkedIn: Professional insights and industry thought leadership
- Facebook: Community building and customer service
- Twitter: Real-time engagement and news

**Content Pillars**
Create consistent content around 3-4 core themes:
1. Educational content
2. Entertaining content
3. Promotional content
4. User-generated content

**Engagement Tactics**
- Respond to comments within 2 hours
- Ask questions to spark conversations
- Run polls and surveys
- Share user testimonials
- Host live Q&A sessions

**Consistency is Key**
Post regularly based on your audience's active hours. Quality beats quantity, but consistency builds trust.

**Measure Success**
Track: Engagement rate, reach, follower growth, click-through rate, and conversions.

Remember: Social media is a long-term game. Focus on providing value and building genuine relationships with your audience.`,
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
      fullContent: `Developing a mobile app is a significant investment. Here's how to determine if your business is ready:

**Signs You Need a Mobile App:**

1. **High Mobile Traffic**
If 60%+ of your website traffic comes from mobile devices, an app makes sense.

2. **Repeat Customers**
Apps excel at building loyalty with customers who interact with your brand regularly.

3. **Need for Offline Functionality**
If your service requires offline access, an app is essential.

4. **Push Notifications**
Want to send timely updates directly to customers? Apps enable this.

5. **Location-Based Services**
For businesses that need GPS functionality and location tracking.

**Development Considerations:**

**Native vs. Cross-Platform**
- Native (iOS/Android): Better performance, higher cost
- Cross-Platform (React Native, Flutter): Faster development, single codebase

**Budget Planning**
- Simple app: $15,000 - $50,000
- Medium complexity: $50,000 - $150,000
- Complex app: $150,000+

**Ongoing Costs**
- Maintenance: 15-20% of development cost annually
- Updates and new features
- Server costs
- App store fees

**Alternative: Progressive Web App (PWA)**
If budget is limited, consider a PWA—it offers app-like experience through the web browser.

Make the decision based on your business goals, budget, and customer needs.`,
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
      fullContent: `Marketing automation transforms how you connect with customers. Here's your complete guide:

**What is Marketing Automation?**
Using software to automate repetitive marketing tasks like emails, social media posting, and lead nurturing.

**Key Benefits:**
- Save 6+ hours per week on repetitive tasks
- Nurture leads automatically
- Personalize customer experiences at scale
- Improve ROI by 14.5% on average

**Essential Automation Workflows:**

**1. Welcome Series**
Automatically send new subscribers a series of emails introducing your brand.

**2. Lead Nurturing**
Drip campaigns that educate prospects based on their behavior and interests.

**3. Abandoned Cart Recovery**
Follow up with customers who didn't complete their purchase.

**4. Re-engagement Campaigns**
Win back inactive customers with special offers.

**5. Post-Purchase Follow-up**
Request reviews, offer support, and suggest complementary products.

**Top Tools:**
- HubSpot: All-in-one platform
- Mailchimp: Email automation
- ActiveCampaign: Advanced segmentation
- Zapier: Connect different tools

**Getting Started:**
1. Map your customer journey
2. Identify repetitive tasks
3. Start with one simple workflow
4. Test, measure, and optimize
5. Gradually expand automation

Remember: Automation should enhance, not replace, the human touch. Use it to free up time for high-value activities like strategy and relationship building.`,
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
      author: 'Priyank Singh',
      date: 'June 18, 2024',
      category: 'Automation',
      readTime: '6 min read'
    },
    // Additional blog posts
    {
      id: 7,
      title: 'Email Marketing Best Practices for 2025',
      excerpt: 'Master email marketing with proven strategies that boost open rates, click-through rates, and conversions.',
      fullContent: `Email marketing remains one of the highest ROI channels. Here's how to excel:

**Subject Line Mastery:**
- Keep it under 50 characters
- Create urgency without being spammy
- Personalize when possible
- A/B test different approaches

**Content Best Practices:**
- Mobile-first design (60% open on mobile)
- Clear, single call-to-action
- Personalized content
- Engaging visuals

**List Segmentation:**
Divide your list by:
- Demographics
- Purchase history
- Engagement level
- Interests and preferences

**Optimal Send Times:**
- Tuesday-Thursday, 10 AM - 2 PM performs best
- Test for your specific audience
- Consider time zones

**Key Metrics:**
- Open rate: 15-25% is average
- Click-through rate: 2-5% is good
- Conversion rate: 1-3% is typical

Consistency and value are key. Always ask: "Would I want to receive this email?"`,
      image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa',
      author: 'Priyank Singh',
      date: 'May 12, 2025',
      category: 'Email Marketing',
      readTime: '5 min read'
    },
    {
      id: 8,
      title: 'E-commerce Optimization: Increase Your Online Sales',
      excerpt: 'Practical strategies to optimize your e-commerce store and boost conversions without increasing ad spend.',
      fullContent: `Turn more visitors into customers with these e-commerce optimization tactics:

**Product Pages:**
- High-quality images (5-7 photos minimum)
- Detailed descriptions with benefits
- Customer reviews and ratings
- Size guides and specifications
- Related products

**Checkout Optimization:**
- Guest checkout option
- Progress indicators
- Multiple payment options
- Security badges
- Save cart for later

**Trust Signals:**
- SSL certificate
- Customer testimonials
- Money-back guarantee
- Clear return policy
- Live chat support

**Pricing Psychology:**
- Show savings clearly
- Limited-time offers
- Free shipping thresholds
- Bundle deals

**Abandoned Cart Recovery:**
Send 3 emails:
1. 1 hour: Reminder
2. 24 hours: Add incentive
3. 72 hours: Last chance

**Mobile Commerce:**
- Fast loading (under 3 seconds)
- Easy navigation
- Thumb-friendly buttons
- Simple forms

Track your conversion funnel and identify where visitors drop off. Small improvements compound into significant revenue growth.`,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      author: 'Priyank Singh',
      date: 'March 20, 2025',
      category: 'E-commerce',
      readTime: '7 min read'
    },
    {
      id: 9,
      title: 'Video Marketing: Engage Your Audience Effectively',
      excerpt: 'Learn how to create compelling video content that captures attention and drives action in 2025.',
      fullContent: `Video is the most engaging content format. Here's how to leverage it:

**Types of Marketing Videos:**

**1. Explainer Videos**
2-3 minutes explaining your product/service. Perfect for landing pages.

**2. Product Demos**
Show your product in action. Reduce customer questions and boost confidence.

**3. Customer Testimonials**
Real customers sharing their success stories. Powerful social proof.

**4. Behind-the-Scenes**
Humanize your brand by showing your team and processes.

**5. Educational Content**
Tutorials, how-tos, and tips that provide value to your audience.

**Video Creation Tips:**

**Equipment:**
- Start with smartphone camera (they're excellent now)
- Invest in good lighting
- Use external microphone
- Simple editing software (iMovie, Capcut)

**Best Practices:**
- Hook viewers in first 3 seconds
- Add captions (80% watch without sound)
- Keep it concise (under 2 minutes ideal)
- Include clear CTA

**Distribution:**
- YouTube for evergreen content
- Instagram/TikTok for short-form
- LinkedIn for B2B content
- Email marketing for personalization

**Measure Success:**
- View count
- Watch time
- Engagement rate
- Click-through rate
- Conversions

Pro tip: Repurpose one long video into multiple short clips for social media. Maximize your content ROI!`,
      image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb',
      author: 'Priyank Singh',
      date: 'February 8, 2025',
      category: 'Video Marketing',
      readTime: '6 min read'
    },
    {
      id: 10,
      title: 'Conversion Rate Optimization: Turn Visitors into Customers',
      excerpt: 'Data-driven strategies to improve your website conversion rate and maximize your marketing ROI.',
      fullContent: `Increase conversions without increasing traffic. Here's how:

**Understanding CRO:**
Conversion Rate Optimization is the systematic process of increasing the percentage of visitors who take desired actions.

**Key Principles:**

**1. Clear Value Proposition**
Visitors should understand your offer within 5 seconds of landing.

**2. Reduce Friction**
- Fewer form fields
- Faster page load
- Clear navigation
- Mobile-friendly

**3. Build Trust**
- Security badges
- Customer reviews
- Case studies
- Money-back guarantee

**4. Create Urgency**
- Limited-time offers
- Stock indicators
- Countdown timers

**A/B Testing Framework:**

**What to Test:**
- Headlines
- CTA button color/text
- Images
- Form length
- Page layout

**Testing Tools:**
- Google Optimize (free)
- VWO
- Optimizely

**Conversion Optimization Checklist:**

✓ Fast loading speed (under 3 seconds)
✓ Mobile responsive
✓ Clear headline
✓ Benefit-focused copy
✓ High-quality images
✓ Single, prominent CTA
✓ Social proof
✓ Security indicators
✓ Easy navigation
✓ Chat support option

**Analyze Your Data:**
- Google Analytics
- Heatmaps (Hotjar)
- Session recordings
- User surveys

Remember: Small improvements (even 0.5% increase) compound significantly over time. Test continuously and always be optimizing!`,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      author: 'Priyank Singh',
      date: 'January 15, 2025',
      category: 'CRO',
      readTime: '8 min read'
    }
  ];

  const displayedPosts = showAllArticles ? allBlogPosts : allBlogPosts.slice(0, 6);

  const toggleExpand = (postId) => {
    setExpandedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleViewAllArticles = () => {
    setShowAllArticles(true);
    // Smooth scroll to show new articles
    setTimeout(() => {
      const blogSection = document.getElementById('blog');
      if (blogSection) {
        blogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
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
          {displayedPosts.map((post) => {
            const isExpanded = expandedPosts.includes(post.id);
            
            return (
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
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {isExpanded ? (
                      <span className="whitespace-pre-line">{post.fullContent}</span>
                    ) : (
                      <span className="line-clamp-3">{post.excerpt}</span>
                    )}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                    <Button
                      variant="ghost"
                      onClick={() => toggleExpand(post.id)}
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 group/btn p-2"
                    >
                      {isExpanded ? (
                        <>
                          Show Less
                          <ChevronUp className="ml-2 w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Read More
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {!showAllArticles && (
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              onClick={handleViewAllArticles}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8"
            >
              View All Articles ({allBlogPosts.length - 6} more)
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
