import { Monitor, Smartphone, TrendingUp, Code, Globe, Database, Server, Layers, FileText, Settings, Link, Zap, ClipboardList, DollarSign, Search, PenTool, Hammer, Rocket } from "lucide-react";
import { ServiceItem, TechItem, NavItem, Testimonial } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technology" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    title: "Website Designing",
    shortDescription: "Artistic views combined with robust architecture to create stunning, responsive websites that reflect your brand identity.",
    longDescription: "Everyone needs a website which is customised to specific requirements. That’s why we never use preset templates or themes in our web design. All our custom website designs are built from the ground up with your requirements in mind. We take the time to learn about your business, your customers, and specific needs so that your website is not only beautiful but also helpful to grow your business in a meaningful way.",
    icon: Monitor,
    color: "bg-blue-500",
    features: [
      {
        title: "Mobile Friendly",
        description: "All our websites are responsive (mobile friendly). Responsive websites allow a site to adapt to different screen sizes, so you can offer visitors the best possible experience.",
        icon: Smartphone
      },
      {
        title: "Profile Assessments",
        description: "We asses bushiness's working profile to build concepts that is required to design a meaningful website.",
        icon: ClipboardList
      },
      {
        title: "Robust Platform",
        description: "We use robust platform to design your website so that you never compromise on its adaptability and longevity.",
        icon: Layers
      }
    ],
    process: [
      { step: 1, title: "Research", description: "This allows us to understand what you want and we can then research what other similar companies do." },
      { step: 2, title: "Design", description: "We offer unlimited revisions until sign off and it’s important that we do not start the build until you are ready." },
      { step: 3, title: "Build", description: "Once the design is agreed the website will be built. This involves taking the agreed design and coding it so that it works across all different devices and screen sizes." },
      { step: 4, title: "Launch", description: "When the website is ready we will put it live. If you already own your domain name then we will work through the different options to recommend the best domain configuration." }
    ],
    faqs: [
      { question: "How long does it take to build a website?", answer: "This completely depends on what is required. It takes longer to build a 300 page mega site than a smaller 5 page informational website." },
      { question: "Do you redesign existing websites?", answer: "Of course! With the advent of online conference tools such as Teams, appear.in, and of course Skype, just to name a few, it makes working with businesses anywhere in the world straight forward enough." },
      { question: "Can you help me rank high in Google?", answer: "A page one position in the Google search results is like gold dust. Not so long ago it was relatively easy to achieve. These days it’s a lot more challenging, and getting it wrong can affect your reputation. Thankfully we have all the SEO tools and know-how to maximise your chances." }
    ]
  },
  {
    id: 2,
    title: "Mobile Applications",
    shortDescription: "Native and cross-platform mobile solutions developed by skilled Android and iOS engineers for maximum reach.",
    longDescription: "Our web and mobile applications, better known as apps, are designed to intelligently exploit the unique opportunities offered by mobile technology across all platforms and devices. From customer facing apps to increasing e-commerce or a mobile app to help employees easily capture data, all our apps solve a problem and provide an intuitive user experience.",
    icon: Smartphone,
    color: "bg-purple-500",
    features: [
      {
        title: "Get the Right Platform",
        description: "Choosing the right technology to build mobile apps determines its impact in the long run. We thoroughly analyse your business workflow and evaluate your goal when recommending the right platform.",
        icon: Layers
      },
      {
        title: "Cost Effective Solutions",
        description: "Our forward-thinking and innovative app development team can work with you to bring your app ideas to life for clients of all sizes.",
        icon: DollarSign
      },
      {
        title: "Optimized for performance",
        description: "We create optimized apps that follows the coding best practices, providing the best possible experience to users.",
        icon: Zap
      }
    ],
    process: [
      { step: 1, title: "Research", description: "This allows us to understand what you want and we can then research what other similar companies do." },
      { step: 2, title: "Design", description: "We offer unlimited revisions until sign off and it’s important that we do not start the build until you are ready." },
      { step: 3, title: "Build", description: "Once the UI/UX is ready, the app will be built. This involves taking the agreed design and coding it so that it works across all mobile devices and screen sizes." },
      { step: 4, title: "Launch", description: "When the app is ready we will put it live on play or app stores with all the promotional images and banners designed which is required to live the app." }
    ],
    faqs: [
      { question: "On average, how long does it take to develop an app?", answer: "Our normal build cycle is 30 to 90 days, but that’s heavily dependent on the actual feature set and is determined on a per-project basis. Factors that affect app development time include the number of features it needs, the platforms you want it to support and the number of users." },
      { question: "I have a website, can you build an app for the same?", answer: "Yes, we can easily develop an app for your website. We use cloud databases so the data will be synchronized across your website and mobile app as well." },
      { question: "Do you have any experience in developing e-commerce apps?", answer: "Yes, we have years of experience in developing e-commerce apps for a single vendor or multi-vendor concepts. We have also built apps with the latest technologies like AI and AR." }
    ]
  },
  {
    id: 3,
    title: "SEO & Digital Marketing",
    shortDescription: "Data-driven strategies to maximize conversions, improve visibility, and drive organic traffic to your business.",
    longDescription: "What type of traffic converts? Many agencies take a one size fits all approach to online marketing which may give you more traffic on paper. But that traffic is not always relevant to your business. We make sure your money goes behind the traffic that converts and customise our marketing process on a project by project basis. Our SEO, PPC and social media marketing experts have a proven track record of building brands.",
    icon: TrendingUp,
    color: "bg-green-500",
    features: [
      {
        title: "Content / keywords SEO",
        description: "The content on your site is a huge ranking factor. To be ranked in the search engines above competitors, it needs to be both relevant and keyword optimised. But it also must be readable and conversion-focused.",
        icon: FileText
      },
      {
        title: "Technical / on-site SEO",
        description: "Google (and other search engines) look at how well your site has been built. Essentially they want to make sure your site is as user friendly as it can be, and meets all of their requirements in order to rank you highly.",
        icon: Settings
      },
      {
        title: "Backlinks / off-site SEO",
        description: "Google can easily identify these links, and in most cases will just ignore them. In some cases however, you could even be penalised by Google for using these techniques.",
        icon: Link
      }
    ],
    process: [
      { step: 1, title: "Strong SEO focus", description: "Strong SEO focus throughout every web design project." },
      { step: 2, title: "Technical SEO", description: "Technical on-site SEO and on-going search engine optimisation." },
      { step: 3, title: "Keyword Analysis", description: "Keyword SEO analysis and optimisation to target the right audience." },
      { step: 4, title: "Content Strategy", description: "Developing a content strategy that drives engagement and rankings." }
    ],
    faqs: [
      { question: "What is SEO?", answer: "Search Engine Optimization is the practice of ranking a website on the search engines to increase its visibility when users search for relevant keywords and queries." },
      { question: "Does My Business Need SEO?", answer: "Yes, your business should be investing in SEO. Search engine optimization offers a way to increase traffic without paying for each and every click." },
      { question: "How Does SEO Work?", answer: "SEO is the process of optimizing your website to rank higher on the search engines. Google uses over 200 ranking factors, and these allow the search engine's algorithms to rank websites based upon the relevancy and authority of their pages." }
    ]
  },
  {
    id: 4,
    title: "Custom Web Applications",
    shortDescription: "Tailor-made software solutions that set high benchmarks, addressing your specific business requirements and logic.",
    longDescription: "We build robust, scalable, and secure custom web applications tailored to your unique business processes. Whether you need a complex enterprise resource planning (ERP) system, a customer relationship management (CRM) platform, or a specialized workflow automation tool, our team has the expertise to deliver. We focus on performance, scalability, and security to ensure your application can grow with your business.",
    icon: Code,
    color: "bg-orange-500",
    features: [
      {
        title: "Scalable Architecture",
        description: "Built on modern frameworks like React, Node.js, and Laravel to ensure your application can handle growth and high traffic loads.",
        icon: Layers
      },
      {
        title: "Cloud Integration",
        description: "Seamless integration with cloud providers like AWS, Google Cloud, and Azure for reliability and flexibility.",
        icon: Globe
      },
      {
        title: "High Security",
        description: "Implementation of industry-standard security protocols to protect your sensitive business data and user information.",
        icon: Zap
      }
    ],
    process: [
      { step: 1, title: "Discovery", description: "We analyze your business requirements, workflows, and pain points to architect the perfect solution." },
      { step: 2, title: "Prototyping", description: "We create interactive prototypes to visualize the application flow and ensure it meets your expectations before coding begins." },
      { step: 3, title: "Development", description: "Our agile development process ensures transparency and rapid delivery of features." },
      { step: 4, title: "Deployment", description: "We handle the deployment to your production environment and provide ongoing support and maintenance." }
    ],
    faqs: [
      { question: "Why choose custom development over off-the-shelf software?", answer: "Custom software is tailored exactly to your business needs, meaning you don't pay for features you don't use, and you get exactly the functionality you need to optimize your unique workflows." },
      { question: "What technologies do you use?", answer: "We use a variety of modern technologies including React, Node.js, PHP/Laravel, Python, and cloud services, selecting the best stack for your specific project requirements." },
      { question: "Do you provide support after launch?", answer: "Yes, we offer various support and maintenance packages to ensure your application remains secure, up-to-date, and performs optimally." }
    ]
  },
];

export const TECH_TABS: TechItem[] = [
  {
    id: "html",
    title: "HTML 5 & CSS 3",
    description: "Single batch of code can be used across platforms, devices and markets, resulting in lower development costs. HTML5 is the latest evolution of the standard that defines HTML.",
    image: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "php",
    title: "PHP & Laravel",
    description: "Flexibility makes PHP ready to effectively combine with many other programming languages for robust backends. Laravel is a web application framework with expressive, elegant syntax.",
    image: "https://images.unsplash.com/photo-1599507593499-a3f7d7d97663?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "node",
    title: "Node JS",
    description: "An open-source, cross-platform runtime environment that builds scalable network applications through JavaScript. Perfect for real-time applications and microservices.",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "react",
    title: "React Native",
    description: "Used to develop cross-platform applications with native platform capabilities using a single codebase. It allows developers to build mobile apps using only JavaScript.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    name: "Dave Mitchell",
    role: "CEO, TechFlow",
    content: "They have developed business software for us and I must say not it is working good but helping me out in making my business easy. The team is incredibly responsive and skilled.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Marketing Director",
    content: "Indus Network transformed our online presence. Their SEO strategies increased our organic traffic by 200% in just six months. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Founder, StartUp Inc",
    content: "The mobile app they built for us is flawless. The cross-platform approach saved us time and money without compromising on quality.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
];