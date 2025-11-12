"use client"

import React from 'react'
import { Alert, AlertDescription } from './ui/alert'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { ValidationError } from '../lib/types'
import { AlertTriangle, XCircle, Info } from 'lucide-react'

interface ErrorDisplayProps {
  errors: ValidationError[]
}

export function ErrorDisplay({ errors }: ErrorDisplayProps) {
  if (errors.length === 0) {
    return null
  }

  const getIcon = (error: ValidationError) => {
    if (error.field === 'date') return <XCircle className="h-4 w-4" />
    if (error.field === 'miles run') return <AlertTriangle className="h-4 w-4" />
    return <Info className="h-4 w-4" />
  }

  return (
    <Card className="border-red-200 bg-red-50 shadow-lg">
      <CardHeader className="bg-red-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Validation Issues Found
        </CardTitle>
        <CardDescription className="text-red-100">
          Please fix the following issues in your CSV file
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-3">
          {errors.map((error, index) => (
            <Alert key={index} className="bg-white border-red-200 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="text-red-500 mt-0.5">
                  {getIcon(error)}
                </div>
                <AlertDescription className="text-gray-900">
                  <div className="flex flex-wrap items-center gap-2">
                    {error.row && (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">
                        Row {error.row}
                      </span>
                    )}
                    {error.field && (
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-sm font-medium">
                        {error.field}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-medium">{error.message}</p>
                </AlertDescription>
              </div>
            </Alert>
          ))}
        </div>
        
        <div className="mt-4 p-4 bg-white border border-red-200 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Quick Fix Tips:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Ensure columns are named: <code className="bg-gray-100 px-1 rounded">date, person, miles run</code></li>
            <li>• Dates should be in YYYY-MM-DD format</li>
            <li>• Miles should be positive numbers only</li>
            <li>• No empty rows between data</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}