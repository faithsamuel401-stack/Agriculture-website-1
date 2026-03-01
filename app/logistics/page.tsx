'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Package, MapPin, Phone, Mail } from 'lucide-react';

const shipments = [
  {
    id: 'SHP-001',
    from: 'Green Valley Farm',
    to: 'Metro Supermarket',
    status: 'In Transit',
    progress: 65,
    eta: '2024-02-21 14:00',
  },
  {
    id: 'SHP-002',
    from: 'Sunny Hills Farm',
    to: 'Fresh Market',
    status: 'Delivered',
    progress: 100,
    eta: '2024-02-20 10:30',
  },
  {
    id: 'SHP-003',
    from: 'Organic Fields',
    to: 'Farmers Market',
    status: 'Processing',
    progress: 20,
    eta: '2024-02-22 08:00',
  },
];

export default function LogisticsPage() {
  return (
    <LayoutWrapper>
      <div className="bg-gradient-to-b from-secondary to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Logistics Tracking</h1>
          <p className="text-muted-foreground">
            Real-time tracking and management of agricultural shipments
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Active Shipments', value: '127' },
            { label: 'Delivered Today', value: '42' },
            { label: 'On-Time Rate', value: '98.5%' },
            { label: 'Total Distance', value: '2,450 km' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Shipments List */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Recent Shipments</h2>
          <div className="space-y-4">
            {shipments.map((shipment, idx) => (
              <motion.div
                key={shipment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Package className="w-5 h-5" />
                          {shipment.id}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {shipment.from} → {shipment.to}
                            </span>
                          </div>
                        </CardDescription>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          shipment.status === 'Delivered'
                            ? 'bg-green-100 text-green-700'
                            : shipment.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {shipment.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-foreground">Progress</span>
                          <span className="text-sm text-muted-foreground">
                            {shipment.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-border rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${shipment.progress}%` }}
                            transition={{ duration: 1.5 }}
                            className="h-full bg-gradient-to-r from-primary to-accent"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">
                          ETA: {shipment.eta}
                        </span>
                        <Button size="sm" variant="outline">
                          Track Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Support Section */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Need Help?</CardTitle>
            <CardDescription>Contact our logistics team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                  <a href="tel:+1234567890" className="text-accent hover:underline">
                    +1 (234) 567-8900
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <a href="mailto:logistics@agribridge.com" className="text-accent hover:underline">
                    logistics@agribridge.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Head Office</h4>
                  <p className="text-foreground">123 Farm Road, Rural County, USA</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </LayoutWrapper>
  );
}
