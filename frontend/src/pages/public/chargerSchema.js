const origin = 'https://evchargerrepair.in';
export function chargerSchema(name, path, label = name) {
  const business = origin + '/#rushx';
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LocalBusiness', '@id': business, name: 'RushX', url: origin + '/', telephone: '+918528077908',
      description: 'Independent EV charger assessment and repair service in Delhi NCR. No manufacturer authorisation claimed.',
      address: { '@type': 'PostalAddress', streetAddress: 'C-29/184, behind Zakir Nagar Post Office', addressLocality: 'New Delhi', addressRegion: 'Delhi', postalCode: '110025', addressCountry: 'IN' },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '22:00' }],
      areaServed: ['Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Gurugram', 'Faridabad'].map(name => ({ '@type': 'City', name })) },
    { '@type': 'Service', '@id': origin + path + '#service', name: name + ' compatible charger assessment and repair', serviceType: 'EV charger fault diagnosis and repair assessment', url: origin + path, provider: { '@id': business }, areaServed: { '@type': 'AdministrativeArea', name: 'Delhi NCR' }, description: 'Assessment of compatible portable and home chargers; repair depends on diagnosis, parts availability and safe testing. Customer approval before paid repair.' },
    { '@type': 'BreadcrumbList', itemListElement: [ ['Home', '/'], ['Services', '/services'], [label + ' charger repair', path] ].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: origin + path })) },
  ] };
}
