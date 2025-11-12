"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { ProcessedData } from '../lib/types'

interface ChartsProps {
  data: ProcessedData | null
}

export function Charts({ data }: ProcessedData | null) {
  if (!data || data.allData.length === 0) {
    return null
  }

  // Simple bar chart data
  const personAverages = data.persons.map(person => ({
    name: person,
    average: data.metrics.byPerson[person].average
  }))

  const maxAverage = Math.max(...personAverages.map(p => p.average))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Running Analytics</CardTitle>
        <CardDescription>
          Average miles per person and weekly progress
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Person Averages Chart */}
        <div>
          <h3 className="font-semibold mb-4">Average Miles per Runner</h3>
          <div className="space-y-3">
            {personAverages.map((person, index) => (
              <div key={person.name} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium text-slate-700">
                  {person.name}
                </div>
                <div className="flex-1">
                  <div
                    className="bg-blue-500 h-6 rounded transition-all duration-300"
                    style={{ width: `${(person.average / maxAverage) * 100}%` }}
                  ></div>
                </div>
                <div className="w-16 text-sm font-medium text-slate-900">
                  {person.average.toFixed(1)} mi
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Person Comparison */}
        <div>
          <h3 className="font-semibold mb-4">Runner Comparison</h3>
          <div className="space-y-3">
            {data.persons.map(person => {
              const personData = data.metrics.byPerson[person]
              return (
                <div key={person} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{person}</span>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">
                      Avg: {personData.average.toFixed(2)} mi
                    </div>
                    <div className="text-xs text-slate-500">
                      Total: {personData.total.toFixed(1)} mi
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}