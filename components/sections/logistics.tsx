'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Truck, MapPin, Clock, CheckCircle2 } from 'lucide-react';

const trackingExample = {
  orderId: 'ORD-2024-001234',
  status: 'In Transit',
  sender: 'Green Valley Farm, Iowa',
  recipient: 'Fresh Market Distribution, Chicago',
  progress: 75,
  stops: [
    { title: 'Order Placed', time: '2024-02-20 08:00 AM', completed: true },
    { title: 'Packed & Ready', time: '2024-02-20 10:30 AM', completed: true },
    { title: 'In Transit', time: '2024-02-20 02:15 PM', completed: true },
    { title: 'Out for Delivery', time: 'Expected 2024-02-21 09:00 AM', completed: false },
    { title: 'Delivered', time: 'Pending', completed: false },
  ],
};

const features = [
  {
    icon: Truck,
    title: 'Real-Time Tracking',
    description: 'Track your shipments live from farm to market with GPS updates every 5 minutes.',
  },
  {
    icon: MapPin,
    title: 'Smart Routing',
    description: 'Optimized delivery routes reduce costs and ensure fresher products reach customers.',
  },
  {
    icon: Clock,
    title: 'Predictive ETA',
    description: 'AI-powered arrival predictions help plan inventory and staffing efficiently.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assurance',
    description: 'Temperature and humidity monitoring ensures produce quality throughout transit.',
  },
];

export function LogisticsSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Smart Logistics
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Streamline your supply chain with real-time tracking, optimized routing, and quality assurance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tracking Example */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Left - Info */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Live Tracking Example</h3>
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="text-lg font-semibold text-foreground">{trackingExample.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                    <span className="font-semibold text-foreground">{trackingExample.status}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">From</p>
                  <p className="font-medium text-foreground">{trackingExample.sender}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">To</p>
                  <p className="font-medium text-foreground">{trackingExample.recipient}</p>
                </div>
              </div>

              <Button className="w-full">Track in Detail</Button>
            </div>

            {/* Right - Timeline */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Delivery Progress</h4>
              
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${trackingExample.progress}%` }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-2">{trackingExample.progress}% Complete</p>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                {trackingExample.stops.map((stop, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                          stop.completed
                            ? 'bg-accent text-white'
                            : 'bg-border text-muted-foreground'
                        }`}
                      >
                        {stop.completed ? '✓' : idx + 1}
                      </div>
                      {idx < trackingExample.stops.length - 1 && (
                        <div
                          className={`w-0.5 h-12 mt-2 ${
                            stop.completed ? 'bg-accent' : 'bg-border'
                          }`}
                        />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className={`font-medium ${stop.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {stop.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{stop.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
