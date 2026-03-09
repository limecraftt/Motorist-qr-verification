// FILE: src/utils/demoDataGenerator.js
// ========================================
// Utility functions to generate demo data for testing
// Can be called from browser console or used in development

import { addScan, addRating, addReport } from '../services/statsService';

/**
 * Generate random scans for a user
 */
export const generateScans = (userId, count = 20) => {
  const locations = [
    'Nairobi CBD',
    'Westlands',
    'Kilimani',
    'Karen',
    'Kileleshwa',
    'Upper Hill',
    'Parklands',
    'Ngong Road'
  ];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90); // Last 3 months
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    addScan(userId, {
      location: locations[Math.floor(Math.random() * locations.length)],
      timestamp: date.toISOString()
    });
  }
  
  console.log(`✅ Generated ${count} scans for user ${userId}`);
};

/**
 * Generate random ratings for a user
 */
export const generateRatings = (userId, count = 15) => {
  const locations = [
    'Nairobi CBD',
    'Westlands',
    'Kilimani',
    'Karen',
    'Kileleshwa'
  ];
  
  const comments = [
    'Excellent service, very professional!',
    'Great driver, highly recommend!',
    'Clean car and punctual',
    'Very polite and respectful',
    'Smooth ride, will use again',
    'Good driver but car needs maintenance',
    'Average experience',
    'Very friendly driver',
    'Safe driver, felt secure',
    'Best ride I\'ve had!',
    'Professional service',
    'On time and courteous',
    'Would definitely recommend',
    'Pleasant journey',
    'Reliable and trustworthy'
  ];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    // Weight towards higher ratings (more 4s and 5s)
    const stars = Math.random() > 0.3 ? 5 : (Math.random() > 0.5 ? 4 : 3);
    
    addRating(userId, {
      stars,
      comment: comments[Math.floor(Math.random() * comments.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      timestamp: date.toISOString()
    });
  }
  
  console.log(`✅ Generated ${count} ratings for user ${userId}`);
};

/**
 * Generate random reports for a user
 */
export const generateReports = (userId, count = 3) => {
  const issues = [
    'Late arrival',
    'Rude behavior',
    'Speeding',
    'Wrong route taken',
    'Vehicle cleanliness',
    'Overcharging',
    'Safety concerns'
  ];
  
  const locations = [
    'Nairobi CBD',
    'Westlands',
    'Kilimani',
    'Karen',
    'Kileleshwa'
  ];
  
  const notes = [
    'Driver arrived 20 minutes late without notice',
    'Driver was impolite during the trip',
    'Driver was speeding and ignoring traffic rules',
    'Driver took a longer route than necessary',
    'The vehicle was not clean',
    'Driver charged more than the agreed fare',
    'Driver was using phone while driving'
  ];
  
  const responses = [
    'Apologized and explained traffic situation',
    'Committed to improving customer service',
    'Will be more careful in the future',
    'Refunded excess amount charged',
    'Vehicle has been cleaned and serviced'
  ];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 60);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    const issueIndex = Math.floor(Math.random() * issues.length);
    const isResolved = Math.random() > 0.4; // 60% resolved
    
    addReport(userId, {
      issue: issues[issueIndex],
      status: isResolved ? 'resolved' : 'pending',
      customerNote: notes[issueIndex],
      response: isResolved ? responses[Math.floor(Math.random() * responses.length)] : null,
      location: locations[Math.floor(Math.random() * locations.length)],
      timestamp: date.toISOString()
    });
  }
  
  console.log(`✅ Generated ${count} reports for user ${userId}`);
};

/**
 * Generate complete demo dataset
 */
export const generateCompleteDemo = (userId) => {
  console.log('🚀 Generating complete demo data...');
  generateScans(userId, 25);
  generateRatings(userId, 18);
  generateReports(userId, 4);
  console.log('✨ Demo data generation complete!');
  console.log('💡 Refresh the page to see the changes');
};

/**
 * Clear all data for a user
 */
export const clearUserData = (userId) => {
  const key = `motorist_data_${userId}`;
  localStorage.removeItem(key);
  console.log(`🗑️ Cleared all data for user ${userId}`);
  console.log('💡 Refresh the page to see the changes');
};

/**
 * Add data for current month (to test trends)
 */
export const addCurrentMonthData = (userId) => {
  console.log('📅 Adding current month data...');
  
  // Add 5 scans this month
  for (let i = 0; i < 5; i++) {
    const daysAgo = Math.floor(Math.random() * 15);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    addScan(userId, {
      location: 'Nairobi CBD',
      timestamp: date.toISOString()
    });
  }
  
  // Add 3 ratings this month
  for (let i = 0; i < 3; i++) {
    const daysAgo = Math.floor(Math.random() * 15);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    addRating(userId, {
      stars: 5,
      comment: 'Great service this month!',
      location: 'Westlands',
      timestamp: date.toISOString()
    });
  }
  
  console.log('✅ Added current month data');
  console.log('💡 Refresh the page to see the trend changes');
};

// Make functions available globally in development
if (process.env.NODE_ENV === 'development') {
  window.demoData = {
    generateScans,
    generateRatings,
    generateReports,
    generateCompleteDemo,
    clearUserData,
    addCurrentMonthData
  };
  
  console.log('🔧 Demo data utilities available:');
  console.log('  window.demoData.generateCompleteDemo(userId)');
  console.log('  window.demoData.generateScans(userId, count)');
  console.log('  window.demoData.generateRatings(userId, count)');
  console.log('  window.demoData.generateReports(userId, count)');
  console.log('  window.demoData.addCurrentMonthData(userId)');
  console.log('  window.demoData.clearUserData(userId)');
}