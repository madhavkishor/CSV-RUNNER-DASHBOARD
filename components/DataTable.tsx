"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { RunData } from '../lib/types'
import { Table } from 'lucide-react'

interface DataTableProps {
  data: RunData[]
}

export function DataTable({ data }: DataTableProps) {
  if (data.length === 0) {
    return null
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader className="bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Table className="h-5 w-5" />
          Raw Data
        </CardTitle>
        <CardDescription className="text-gray-200">
          Uploaded running data in table format
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-700">Date</th>
                <th className="text-left p-4 font-semibold text-gray-700">Runner</th>
                <th className="text-left p-4 font-semibold text-gray-700">Miles</th>
                <th className="text-left p-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr 
                  key={index} 
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 text-gray-900 font-medium">{row.date}</td>
                  <td className="p-4">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm font-medium">
                      {row.person}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-lg font-bold text-gray-900">
                      {row.miles.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">miles</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.miles >= 5 
                        ? 'bg-green-100 text-green-800' 
                        : row.miles >= 3 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {row.miles >= 5 ? 'Long Run' : row.miles >= 3 ? 'Medium Run' : 'Short Run'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing {data.length} running records
          </p>
        </div>
      </CardContent>
    </Card>
  )
}