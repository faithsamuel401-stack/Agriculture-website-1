'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Calculator, Leaf, TrendingUp, Droplet } from 'lucide-react';

const tools = [
  {
    icon: Calculator,
    title: 'Yield Calculator',
    description: 'Estimate your crop yield based on farm size, soil quality, and weather data.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Leaf,
    title: 'Crop Advisor',
    description: 'Get AI-powered recommendations for the best crops to plant this season.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Droplet,
    title: 'Water Calculator',
    description: 'Optimize irrigation schedules based on rainfall and soil moisture levels.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: TrendingUp,
    title: 'Price Analyzer',
    description: 'Track market trends and get alerts when prices reach your target levels.',
    color: 'from-orange-500 to-orange-600',
  },
];

export function AgToolsSection() {
  const [activeTab, setActiveTab] = useState('yield');

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Agricultural Tools
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Powerful calculators and planning tools designed specifically for modern farmers. Make data-driven decisions with confidence.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  className={`h-full cursor-pointer transition-all hover:shadow-lg ${
                    activeTab === tool.title.toLowerCase().replace(' ', '-')
                      ? 'border-primary'
                      : ''
                  }`}
                  onClick={() =>
                    setActiveTab(tool.title.toLowerCase().replace(' ', '-'))
                  }
                >
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tool Detail */}
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Left - Input Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">Yield Calculator</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Farm Size (acres)
                  </label>
                  <input
                    type="number"
                    placeholder="Enter acres"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Crop Type
                  </label>
                  <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Corn</option>
                    <option>Wheat</option>
                    <option>Soybean</option>
                    <option>Rice</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Soil Quality
                  </label>
                  <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                    <option>Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Expected Rainfall (inches)
                  </label>
                  <input
                    type="number"
                    placeholder="Enter inches"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="40"
                  />
                </div>
                <Button className="w-full mt-6">Calculate Yield</Button>
              </div>
            </motion.div>

            {/* Right - Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
                <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                  Estimated Yield
                </h4>
                <div className="mb-6">
                  <p className="text-5xl font-bold text-primary mb-2">185 bu/ac</p>
                  <p className="text-lg text-muted-foreground">
                    ~9,250 bushels total
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-sm text-foreground">Potential Income</span>
                    <span className="font-semibold text-primary">$48,125</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-sm text-foreground">Input Costs Est.</span>
                    <span className="font-semibold">$12,500</span>
                  </div>
                  <div className="flex justify-between items-center pt-3">
                    <span className="text-sm font-semibold text-foreground">Gross Profit</span>
                    <span className="text-xl font-bold text-accent">$35,625</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-6">
                  Based on current market prices and typical input costs. Actual results may vary.
                </p>
              </div>
            </motion.div>
          </div>
        </Card>
      </div>
    </section>
  );
}
