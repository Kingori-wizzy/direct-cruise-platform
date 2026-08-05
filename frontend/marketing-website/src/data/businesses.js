export const companies = [
  {
    id: 'nairobi-construction',
    name: 'Nairobi Construction Ltd',
    industry: 'Construction',
    country: 'Kenya',
    city: 'Nairobi',
    region: 'East Africa',
    verified: true,
    complianceScore: 98,
    founded: 2005,
    employees: '250+',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&h=800&fit=crop',
    description:
      'Commercial and residential construction across East Africa. Suitable for investors and contractors seeking vetted local partners.',
    services: ['Commercial building', 'Infrastructure', 'Project management'],
    concierge: ['Site visits', 'Verified transport', 'Meeting coordination'],
  },
  {
    id: 'techsolutions-africa',
    name: 'TechSolutions Africa',
    industry: 'Technology',
    country: 'Kenya',
    city: 'Nairobi',
    region: 'East Africa',
    verified: true,
    complianceScore: 95,
    founded: 2010,
    employees: '80+',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=800&fit=crop',
    description:
      'Enterprise software and cloud consulting for Africa–Europe digital partnerships.',
    services: ['Custom software', 'Cloud solutions', 'IT consulting'],
    concierge: ['Office visits', 'Airport transfers', 'Short-stay lodging'],
  },
  {
    id: 'mediterranean-logistics',
    name: 'Mediterranean Logistics',
    industry: 'Logistics',
    country: 'Italy',
    city: 'Genoa',
    region: 'Europe',
    verified: true,
    complianceScore: 100,
    founded: 2000,
    employees: '150+',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=800&fit=crop',
    description:
      'Freight forwarding and customs across Europe and Africa — a trusted bridge for cross-border trade scouting.',
    services: ['Freight', 'Customs clearance', 'Warehousing'],
    concierge: ['Port tours', 'Corporate transfers', 'Hotel partners'],
  },
  {
    id: 'horizon-hotels',
    name: 'Horizon Hotels Group',
    industry: 'Hospitality',
    country: 'Spain',
    city: 'Barcelona',
    region: 'Europe',
    verified: true,
    complianceScore: 92,
    founded: 1995,
    employees: '500+',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop',
    description:
      'Mediterranean hospitality network for business travellers needing temporary secure accommodation.',
    services: ['Corporate rates', 'Meeting spaces', 'Extended stay'],
    concierge: ['Airport pickup', 'City briefings', 'Safe passage'],
  },
  {
    id: 'eastland-agro',
    name: 'Eastland Agro Exports',
    industry: 'Agriculture',
    country: 'Kenya',
    city: 'Nakuru',
    region: 'East Africa',
    verified: true,
    complianceScore: 90,
    founded: 2012,
    employees: '120+',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop',
    description:
      'Export-oriented agribusiness for European buyers exploring East African supply chains.',
    services: ['Export logistics', 'Quality assurance', 'Buyer hosting'],
    concierge: ['Farm visits', 'Verified drivers', 'Interpreter on request'],
  },
  {
    id: 'alpine-engineering',
    name: 'Alpine Engineering Partners',
    industry: 'Engineering',
    country: 'Germany',
    city: 'Munich',
    region: 'Europe',
    verified: false,
    complianceScore: 84,
    founded: 2008,
    employees: '60+',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=800&fit=crop',
    description:
      'Engineering consultancy open to Africa–Europe joint ventures. Verification in progress.',
    services: ['Structural design', 'Project advisory', 'Compliance consulting'],
    concierge: ['Office meetings', 'Hotel partners'],
  },
];

export function getCompanyById(id) {
  return companies.find((c) => c.id === id);
}

export function filterCompanies(filters = {}) {
  return companies.filter((c) => {
    if (filters.industry && filters.industry !== 'all' && c.industry !== filters.industry) return false;
    if (filters.country && filters.country !== 'all' && c.country !== filters.country) return false;
    if (filters.region && filters.region !== 'all' && c.region !== filters.region) return false;
    if (filters.verified === 'verified' && !c.verified) return false;
    if (filters.q) {
      const q = String(filters.q).toLowerCase();
      const hay = `${c.name} ${c.description} ${c.industry} ${c.city}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
