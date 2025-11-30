import React from 'react'
import Layout from '../layout/layout'

export default function Dashboard() {
  return (
   <Layout>
      <h1 className='text-3xl font-bold mb-4'>
         Dashboard Overview
      </h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow">Total Employees: 20</div>
        <div className="p-6 bg-white rounded-lg shadow">Active Employees: 19</div>
        <div className="p-6 bg-white rounded-lg shadow">Inactive Employees: 1</div>
      </div>
    </Layout>
  )
}
