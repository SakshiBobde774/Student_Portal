import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

// Sample data - You can expand this list
const hackathonsData = [
  { id: 1, title: 'CodeCrafters 2025', tagline: 'The ultimate 48-hour coding marathon for web and cloud.', date: '15-17 Oct 2025', tags: ['Web Dev', 'Cloud', 'API', 'Online'], status: 'Upcoming' },
  { id: 2, title: 'AI Innovate Challenge', tagline: 'Build the future with Artificial Intelligence and Machine Learning.', date: '05-07 Nov 2025', tags: ['AI/ML', 'Python', 'Data Science'], status: 'Upcoming' },
  { id: 3, title: 'Design & Build Sprint', tagline: 'A 24-hour marathon for UI/UX designers and frontend developers.', date: '20-21 Sep 2025', tags: ['UI/UX', 'Figma', 'React', 'Beginner'], status: 'Upcoming' },
  { id: 4, title: 'Cyber Security Capture The Flag', tagline: 'A real-world cyber security challenge organized by the IT department.', date: '12-13 Aug 2025', tags: ['Security', 'Networking'], status: 'Ongoing' }
];

// The Hackathon Card component remains the same as it's well-designed
const HackathonCard = ({ hackathon }) => (
  <div className="card hackathon-card">
    <div className="card-header">
      <h3>{hackathon.title}</h3>
      <span className={`status-badge status-${hackathon.status.toLowerCase()}`}>{hackathon.status}</span>
    </div>
    <p className="card-tagline">{hackathon.tagline}</p>
    <p className="card-date"><strong>Date:</strong> {hackathon.date}</p>
    <div className="card-tags">
      {hackathon.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
    </div>
    <button className="card-button">View Details</button>
  </div>
);


const HackathonsPage = () => {
  // State to manage the active filter
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter logic
  const filteredHackathons = hackathonsData.filter(hackathon => {
    if (activeFilter === 'All') return true;
    return hackathon.status === activeFilter;
  });

  return (
    <div className="page-container">
      {/* 1. New Thematic Banner (Consistent with other pages) */}
      <div className="featured-banner hackathon-banner">
        <h1>Official College Hackathons</h1>
        <p>Participate in official hackathons, solve real-world problems, and showcase your skills.</p>
      </div>

      {/* 2. New Controls Section (Search + Filters) */}
      <div className="resource-controls card">
        <div className="search-bar">
          <FaSearch />
          <input type="text" placeholder="Search for hackathons..." />
        </div>
        <div className="filters">
          <button onClick={() => setActiveFilter('All')} className={activeFilter === 'All' ? 'active' : ''}>All</button>
          <button onClick={() => setActiveFilter('Upcoming')} className={activeFilter === 'Upcoming' ? 'active' : ''}>Upcoming</button>
          <button onClick={() => setActiveFilter('Ongoing')} className={activeFilter === 'Ongoing' ? 'active' : ''}>Ongoing</button>
        </div>
      </div>
      
      {/* 3. The Card Grid (No changes here) */}
      <div className="card-grid">
        {filteredHackathons.map(hackathon => (
          <HackathonCard key={hackathon.id} hackathon={hackathon} />
        ))}
      </div>
    </div>
  );
};

export default HackathonsPage;