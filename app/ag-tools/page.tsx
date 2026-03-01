'use client';

import { useState } from 'react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function AgToolsPage() {
  const [formData, setFormData] = useState({
    acreage: '50',
    cropType: 'Corn',
    soilQuality: 'Good',
    rainfall: '40',
  });
  const [results, setResults] = useState<any>(null);

  const handleCalculate = () => {
    const baseYield: Record<string, number> = {
      Corn: 150,
      Wheat: 45,
      Soybean: 50,
      Rice: 80,
    };

    const soilMultiplier: Record<string, number> = {
      Excellent: 1.2,
      Good: 1.0,
      Fair: 0.8,
      Poor: 0.6,
    };

    const rainfallOptimal = 40;
    const rainfallDiff = Math.abs(parseFloat(formData.rainfall) - rainfallOptimal);
    const rainfallMultiplier = Math.max(0.6, 1.0 - rainfallDiff * 0.01);

    const baseYieldValue = baseYield[formData.cropType] || 150;
    const estimatedYield =
      baseYieldValue * soilMultiplier[formData.soilQuality] * rainfallMultiplier;

    const acreage = parseFloat(formData.acreage);
    const totalYield = estimatedYield * acreage;
    const pricePerUnit: Record<string, number> = {
      Corn: 5.5,
      Wheat: 7.2,
      Soybean: 12.5,
      Rice: 8.8,
    };

    const income = totalYield * (pricePerUnit[formData.cropType] || 5.5);
    const costs = acreage * 250;
    const profit = income - costs;

    setResults({
      yield: estimatedYield.toFixed(1),
      total: totalYield.toFixed(0),
      income: income.toFixed(0),
      costs: costs.toFixed(0),
      profit: profit.toFixed(0),
    });
  };

  const tools = [
    { name: 'Yield Calculator', desc: 'Estimate crop yield' },
    { name: 'Crop Advisor', desc: 'Get crop recommendations' },
    { name: 'Water Calculator', desc: 'Optimize irrigation' },
    { name: 'Price Analyzer', desc: 'Track market prices' },
  ];

  return (
    <LayoutWrapper>
      <div className="bg-gradient-to-b from-secondary to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Agricultural Tools</h1>
          <p className="text-muted-foreground">
            Powerful calculators and planning tools for modern farming
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {tools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="cursor-pointer hover:border-primary transition-colors">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-foreground mb-1">{tool.name}</h3>
                  <p className="text-sm text-muted-foreground">{tool.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Calculator Section */}
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Yield Calculator</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Farm Size (acres)
                  </label>
                  <input
                    type="number"
                    value={formData.acreage}
                    onChange={(e) =>
                      setFormData({ ...formData, acreage: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Crop Type
                  </label>
                  <select
                    value={formData.cropType}
                    onChange={(e) =>
                      setFormData({ ...formData, cropType: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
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
                  <select
                    value={formData.soilQuality}
                    onChange={(e) =>
                      setFormData({ ...formData, soilQuality: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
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
                    value={formData.rainfall}
                    onChange={(e) =>
                      setFormData({ ...formData, rainfall: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button onClick={handleCalculate} className="w-full mt-6">
                  Calculate Yield
                </Button>
              </div>
            </motion.div>

            {/* Results */}
            {results && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-center"
              >
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                    Estimated Yield
                  </h3>
                  <p className="text-5xl font-bold text-primary mb-2">
                    {results.yield} bu/ac
                  </p>
                  <p className="text-lg text-muted-foreground mb-6">
                    ~{results.total} bushels total
                  </p>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-foreground">Potential Income</span>
                      <span className="font-semibold text-primary">${results.income}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-foreground">Input Costs Est.</span>
                      <span className="font-semibold">${results.costs}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3">
                      <span className="text-sm font-semibold text-foreground">Gross Profit</span>
                      <span className="text-xl font-bold text-accent">${results.profit}</span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mt-6">
                    Based on current market prices and typical input costs.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </Card>
      </div>
    </LayoutWrapper>
  );
}
