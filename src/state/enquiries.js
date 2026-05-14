const enquiryData = [
  { name: 'Rajesh Sharma', email: 'rajesh@example.com', property: 'Skyline Penthouse', date: 'May 10, 2026', msg: 'Interested in a private viewing this weekend.' },
  { name: 'Priya Patel', email: 'priya@example.com', property: 'Villa Azure', date: 'May 8, 2026', msg: 'Please share floor plans and pricing details.' },
  { name: 'James Miller', email: 'james@example.com', property: 'The Pinnacle', date: 'May 5, 2026', msg: 'Is this property available for international buyers?' }
];

export function getEnquiries() {
  return enquiryData;
}

export function addEnquiry(enquiry) {
  enquiryData.unshift(enquiry);
}

export function getEnquiryByIdx(idx) {
  return enquiryData[idx];
}
