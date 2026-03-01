'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, FileText, Award } from 'lucide-react';

const certifications = [
  {
    icon: Award,
    title: 'USDA Certified',
    description: 'Meets all USDA standards for agricultural marketplace operations.',
  },
  {
    icon: Shield,
    title: 'Organic Certified',
    description: 'Supports organic certification tracking and compliance.',
  },
  {
    icon: FileText,
    title: 'GAP Certified',
    description: 'Good Agricultural Practices for food safety and traceability.',
  },
  {
    icon: CheckCircle2,
    title: 'Fair Trade',
    description: 'Supports Fair Trade principles for ethical practices.',
  },
];

const features = [
  {
    title: 'Traceability System',
    items: [
      'Complete farm-to-table tracking',
      'Batch and lot numbering',
      'Supplier verification',
      'Document storage and audit trails',
    ],
  },
  {
    title: 'Quality Assurance',
    items: [
      'Product testing records',
      'Pesticide residue tracking',
      'Harvest documentation',
      'Temperature monitoring',
    ],
  },
  {
    title: 'Compliance Reporting',
    items: [
      'Automated certification reports',
      'Regulatory dashboards',
      'Export documentation',
      'Inspection-ready records',
    ],
  },
  {
    title: 'Data Security',
    items: [
      'HIPAA-level encryption',
      'Role-based access control',
      'Automated backups',
      'GDPR compliant',
    ],
  },
];

export default function CompliancePage() {
  return (
    <LayoutWrapper>
      <div className="bg-gradient-to-b from-secondary to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Compliance & Certifications</h1>
          <p className="text-muted-foreground">
            Built with compliance in mind to meet all major agricultural standards
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="h-full text-center">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust & Security */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Trust & Security Standards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                <p className="text-sm text-muted-foreground">Uptime SLA with redundant systems</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">256-bit</div>
                <p className="text-sm text-muted-foreground">Military-grade encryption</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">Daily</div>
                <p className="text-sm text-muted-foreground">Automated backups and audits</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </LayoutWrapper>
  );
}
