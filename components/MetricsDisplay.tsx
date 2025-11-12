"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { ProcessedData } from '../lib/types'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'

interface MetricsDisplayProps {
  data: ProcessedData | null
}

export function MetricsDisplay({ data }: MetricsDisplayProps) {
  if (!data || data.allData.length === 0) {
    return null
  }

  const { metrics, persons } = data

  return (
    <Card>
      <CardHeader>
        <CardTitle>Running Metrics</CardTitle>
        <CardDescription>
          Summary statistics for your running data
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overall" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="by-person">By Person</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overall" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard
                title="Average Miles"
                value={metrics.overall.average.toFixed(2)}
                unit="miles"
              />
              <MetricCard
                title="Min Miles"
                value={metrics.overall.min.toFixed(2)}
                unit="miles"
              />
              <MetricCard
                title="Max Miles"
                value={metrics.overall.max.toFixed(2)}
                unit="miles"
              />
              <MetricCard
                title="Total Runs"
                value={metrics.overall.count.toString()}
                unit="runs"
              />
            </div>
          </TabsContent>
          
          <TabsContent value="by-person" className="space-y-6 mt-4">
            {persons.map(person => (
              <div key={person} className="border rounded-lg p-4">
                <h3 className="font-semibold text-lg mb-3">{person}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <MetricCard
                    title="Average"
                    value={metrics.byPerson[person].average.toFixed(2)}
                    unit="miles"
                  />
                  <MetricCard
                    title="Min"
                    value={metrics.byPerson[person].min.toFixed(2)}
                    unit="miles"
                  />
                  <MetricCard
                    title="Max"
                    value={metrics.byPerson[person].max.toFixed(2)}
                    unit="miles"
                  />
                  <MetricCard
                    title="Total Runs"
                    value={metrics.byPerson[person].count.toString()}
                    unit="runs"
                  />
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function MetricCard({ title, value, unit }: { title: string; value: string; unit: string }) {
  return (
    <div className="text-center p-4 border rounded-lg bg-white">
      <div className="text-2xl font-bold text-blue-600">{value}</div>
      <div className="text-sm font-medium text-slate-700">{title}</div>
      <div className="text-xs text-slate-500">{unit}</div>
    </div>
  )
}