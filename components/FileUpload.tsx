"use client"

import React, { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Upload, FileText, X, Download } from 'lucide-react'
import { parseCSV } from '../lib/csvParser'
import { RunData, ValidationError } from '../lib/types'

interface FileUploadProps {
  onDataProcessed: (data: RunData[], errors: ValidationError[]) => void
}

export function FileUpload({ onDataProcessed }: FileUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [fileName, setFileName] = useState<string>('')

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    setIsProcessing(true)

    try {
      const text = await file.text()
      const { data, errors } = parseCSV(text)
      onDataProcessed(data, errors)
    } catch (error) {
      onDataProcessed([], [{ message: 'Failed to read file' }])
    } finally {
      setIsProcessing(false)
    }
  }

  const clearFile = () => {
    setFileName('')
    onDataProcessed([], [])
  }

  const downloadSample = () => {
    const sampleData = `date,person,miles run
2024-01-01,John,5.2
2024-01-02,Jane,3.8
2024-01-03,John,4.1
2024-01-04,Jane,6.2
2024-01-05,John,3.5
2024-01-06,Jane,4.8
2024-01-07,John,5.9`
    
    const blob = new Blob([sampleData], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sample-running-data.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Running Data
        </CardTitle>
        <CardDescription>
          Upload a CSV file with columns: date, person, miles run
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!fileName ? (
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors">
            <Upload className="mx-auto h-8 w-8 text-slate-400 mb-3" />
            <p className="font-medium text-slate-900 mb-2">Drag & drop your CSV file here</p>
            <p className="text-slate-500 text-sm mb-4">or</p>
            <label className="cursor-pointer inline-block">
              <Button type="button" disabled={isProcessing}>
                Browse Files
              </Button>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <div className="flex items-center justify-between p-4 border border-green-200 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-green-600" />
              <div>
                <p className="font-medium text-slate-900">{fileName}</p>
                <p className="text-sm text-green-600">
                  {isProcessing ? 'Processing your data...' : 'File uploaded successfully'}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={clearFile}
              disabled={isProcessing}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        <div className="bg-slate-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-slate-900">Need a sample file?</span>
            <Button
              variant="outline"
              size="sm"
              onClick={downloadSample}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download Sample
            </Button>
          </div>
          <p className="text-sm text-slate-600">
            Download a sample CSV file to see the expected format
          </p>
        </div>
      </CardContent>
    </Card>
  )
}