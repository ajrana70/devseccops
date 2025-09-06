import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  CheckCircle, 
  Clock, 
  Users, 
  Smartphone,
  Globe,
  TrendingUp,
  Layers,
  Headphones
} from "lucide-react";

const features = [
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "99.9% Uptime Guarantee",
    description: "Enterprise-grade reliability with comprehensive SLA coverage"
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "24/7 Expert Support",
    description: "Round-the-clock technical support from certified cloud engineers"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Infrastructure",
    description: "Worldwide presence across multiple regions and availability zones"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Auto-scaling Solutions",
    description: "Dynamic resource allocation based on real-time demand"
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Multi-cloud Strategy",
    description: "Avoid vendor lock-in with flexible multi-cloud architectures"
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "Managed Services",
    description: "Fully managed cloud operations with proactive maintenance"
  }
];

const stats = [
  { number: "500+", label: "Enterprise Clients" },
  { number: "1M+", label: "Applications Deployed" },
  { number: "50+", label: "Cloud Experts" },
  { number: "15+", label: "Years Experience" }
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Why Choose Us
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Built for Enterprise Scale
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with proven methodologies 
            to deliver scalable, secure, and reliable cloud solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651955784685-f969100bfc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXRhJTIwY2VudGVyJTIwc2VydmVyc3xlbnwxfHx8fDE3NTcxMTU0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern Data Center"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
            </div>
            
            {/* Overlay Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl p-6 shadow-lg border">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">&lt; 10ms</div>
                  <div className="text-sm text-gray-600">Latency</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Feature */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Enterprise-Grade Security
              </h3>
              <p className="text-gray-600 mb-6">
                Our security-first approach ensures your data and applications are protected 
                with industry-leading encryption, compliance certifications, and continuous monitoring.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">SOC 2 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">GDPR Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">ISO 27001</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">HIPAA Ready</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1654588831193-0285dab84d5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMHByb3RlY3Rpb258ZW58MXx8fHwxNzU3MDExNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cybersecurity"
                className="w-full h-[300px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}