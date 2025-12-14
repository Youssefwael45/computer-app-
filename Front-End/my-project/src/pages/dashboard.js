import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../assets/style.css';

function Dashboard() {
  
  // 1. State to hold counts for ALL your tables
  const [stats, setStats] = useState({
    users: 0,
    programs: 0,
    reports: 0,
    organizations: 0,
    contacts: 0,
    socials: 0,
    payments: 0,
    triages: 0,
    bounties: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 2. Fetch data from ALL endpoints in parallel
        const [
          usersRes, 
          programsRes, 
          reportsRes, 
          orgsRes,
          contactsRes,
          socialsRes,
          paymentsRes,
          triagesRes,
          bountiesRes
        ] = await Promise.all([
          axios.get("http://localhost:3000/api/user/?id=%"),
          axios.get("http://localhost:3000/api/program?id=%"),
          axios.get("http://localhost:3000/api/Report?id=%"),
          axios.get("http://localhost:3000/api/organization?id=%"),
          axios.get("http://localhost:3000/api/orgcontact?id=%"),
          axios.get("http://localhost:3000/api/orgSocialMedia?id=%"),
          axios.get("http://localhost:3000/api/payment?id=%"),
          axios.get("http://localhost:3000/api/triage?id=%"),
          axios.get("http://localhost:3000/api/bounty?id=%")
        ]);

        // 3. Update state with the count (length) of each result
        setStats({
          users: Array.isArray(usersRes.data) ? usersRes.data.length : 0,
          programs: Array.isArray(programsRes.data) ? programsRes.data.length : 0,
          reports: Array.isArray(reportsRes.data) ? reportsRes.data.length : 0,
          organizations: Array.isArray(orgsRes.data) ? orgsRes.data.length : 0,
          contacts: Array.isArray(contactsRes.data) ? contactsRes.data.length : 0,
          socials: Array.isArray(socialsRes.data) ? socialsRes.data.length : 0,
          payments: Array.isArray(paymentsRes.data) ? paymentsRes.data.length : 0,
          triages: Array.isArray(triagesRes.data) ? triagesRes.data.length : 0,
          bounties: Array.isArray(bountiesRes.data) ? bountiesRes.data.length : 0,
        });
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Helper component for Cards to keep code clean
  const StatCard = ({ title, count, color, icon }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', padding: '20px' }}>
      <div style={{ background: `${color}20`, padding: '15px', borderRadius: '50%', marginRight: '15px', color: color }}>
        {icon}
      </div>
      <div>
        <h3 style={{ margin: 0, fontSize: '24px' }}>{loading ? '-' : count}</h3>
        <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>{title}</span>
      </div>
    </div>
  );

  return (
    <div className="content-wrapper">
      
      <div className="page-header">
        <div className="header-text">
          <h1>Dashboard</h1>
          <p>System Overview & Statistics</p>
        </div>
        <div className="date-badge">
          {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Grid for all 9 cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        
        <StatCard 
          title="Users" 
          count={stats.users} 
          color="#007bff" // Blue
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx={9} cy={7} r={4}/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
        />

        <StatCard 
          title="Organizations" 
          count={stats.organizations} 
          color="#6f42c1" // Purple
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><rect x={3} y={21} width={18} height={0} /><path d="M5 21V7l8-4 8 4v14" /><path d="M9 10a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" /></svg>}
        />

        <StatCard 
          title="Programs" 
          count={stats.programs} 
          color="#28a745" // Green
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><rect x={2} y={3} width={20} height={14} rx={2} ry={2} /><line x1={8} y1={21} x2={16} y2={21} /><line x1={12} y1={17} x2={12} y2={21} /></svg>}
        />

        <StatCard 
          title="Reports" 
          count={stats.reports} 
          color="#ffc107" // Yellow
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1={12} y1={9} x2={12} y2={13} /><line x1={12} y1={17} x2={12.01} y2={17} /></svg>}
        />

        <StatCard 
          title="Triage Records" 
          count={stats.triages} 
          color="#17a2b8" // Teal
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
        />

        <StatCard 
          title="Bounties" 
          count={stats.bounties} 
          color="#dc3545" // Red
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><line x1={12} y1={1} x2={12} y2={23} /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>}
        />

        <StatCard 
          title="Payments" 
          count={stats.payments} 
          color="#20c997" // Teal-Green
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><rect x={1} y={4} width={22} height={16} rx={2} ry={2} /><line x1={1} y1={10} x2={23} y2={10} /></svg>}
        />

        <StatCard 
          title="Org Contacts" 
          count={stats.contacts} 
          color="#6610f2" // Indigo
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>}
        />

        <StatCard 
          title="Social Media" 
          count={stats.socials} 
          color="#e83e8c" // Pink
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>}
        />

      </div>

    </div>
  );
}

export default Dashboard;