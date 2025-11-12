"use client"

import React, { useState } from 'react'
import { FileUpload } from '../components/FileUpload'
import { MetricsDisplay } from '../components/MetricsDisplay'
import { Charts } from '../components/Charts'
import { ErrorDisplay } from '../components/ErrorDisplay'
import { DataTable } from '../components/DataTable'
import { RunData, ValidationError, ProcessedData } from '../lib/types'
import { calculateMetrics } from '../lib/calculations'

export default function HomePage() {
  const [processedData, setProcessedData] = useState<ProcessedData | null>(null)
  const [errors, setErrors] = useState<ValidationError[]>([])

  const handleDataProcessed = (data: RunData[], newErrors: ValidationError[]) => {
    setErrors(newErrors)
    
    if (data.length > 0 && newErrors.length === 0) {
      const processed = calculateMetrics(data)
      setProcessedData(processed)
    } else {
      setProcessedData(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              CSV Runner Dashboard
            </h1>
            <p className="text-slate-600">
              Upload and analyze your running data with beautiful visualizations
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Upload Section */}
          <div className="mb-8">
            <FileUpload onDataProcessed={handleDataProcessed} />
          </div>

          {/* Error Display */}
          {errors.length > 0 && (
            <div className="mb-8">
              <ErrorDisplay errors={errors} />
            </div>
          )}

          {/* Data Visualizations */}
          {processedData && processedData.allData.length > 0 ? (
            <div className="space-y-8">
              <MetricsDisplay data={processedData} />
              <Charts data={processedData} />
              <DataTable data={processedData.allData} />
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Ready to Analyze Your Data
                </h3>
                <p className="text-slate-600 mb-6">
                  Upload a CSV file with your running data to see detailed metrics and visualizations.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-left">
                  <p className="font-medium text-blue-900 mb-2">Expected CSV format:</p>
                  <code className="text-blue-700 bg-blue-100 px-2 py-1 rounded text-xs">
                    date,person,miles run
                  </code>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}