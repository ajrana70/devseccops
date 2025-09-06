import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Cloud, 
  Server, 
  Shield, 
  GitBranch, 
  Monitor, 
  Database,
  Zap,
  Lock
} from "lucide-react";

const services = [
  {
    icon: <Cloud className="w-8 h-8" />,
    title: "Cloud Infrastructure",
    description: "Comprehensive cloud solutions across AWS, Azure, and Google Cloud Platform with automated provisioning and management.",
    features: ["Multi-cloud Strategy", "Auto-scaling", "Cost Optimization", "Migration Services"],
    color: "bg-blue-500"
  },
  {
    icon: <GitBranch className="w-8 h-8" />,
    title: "CI/CD Pipeline",
    description: "Streamlined development workflows with automated testing, deployment, and continuous integration solutions.",
    features: ["Jenkins", "GitLab CI", "GitHub Actions", "Azure DevOps"],
    color: "bg-green-500"
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Site Reliability Engineering",
    description: "Ensure maximum uptime and performance with proactive monitoring, alerting, and incident response.",
    features: ["24/7 Monitoring", "Performance Tuning", "Disaster Recovery", "SLA Management"],
    color: "bg-purple-500"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Security & Compliance",
    description: "Enterprise-grade security solutions with compliance frameworks and vulnerability management.",
    features: ["Security Audits", "Compliance", "Vulnerability Scanning", "Identity Management"],
    color: "bg-red-500"
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: "Infrastructure Management",
    description: "Complete infrastructure lifecycle management with Infrastructure as Code and automation.",
    features: ["Terraform", "Ansible", "Kubernetes", "Docker"],
    color: "bg-orange-500"
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Data & Analytics",
    description: "Modern data platforms with real-time analytics, data lakes, and business intelligence solutions.",
    features: ["Data Pipelines", "Real-time Analytics", "Machine Learning", "Data Governance"],
    color: "bg-indigo-500"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Our Services
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Cloud Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From cloud migration to advanced DevOps practices, we provide end-to-end solutions 
            that scale with your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm">
              <div className={`absolute top-0 left-0 w-1 h-full ${service.color}`}></div>
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`p-2 rounded-lg ${service.color} text-white`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 text-sm">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <Badge key={featureIndex} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cloud Providers */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Certified Partners
          </h3>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded"></div>
              <span className="font-semibold">AWS</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded"></div>
              <span className="font-semibold">Azure</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-500 rounded"></div>
              <span className="font-semibold">GCP</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-400 rounded"></div>
              <span className="font-semibold">Docker</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-600 rounded"></div>
              <span className="font-semibold">Kubernetes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}