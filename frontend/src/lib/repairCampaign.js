import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const keys = ['gclid', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'utm_source_platform'];
export function repairCampaignDestination(search = '') {
  const input = new URLSearchParams(search), output = new URLSearchParams();
  for (const key of keys) {
    const value = input.get(key);
    if (value && value.length <= 1024) output.set(key, value);
  }
  const query = output.toString();
  return '/repairs/new' + (query ? '?' + query : '');
}
// Keep server markup and first hydration render identical. No storage or beacon.
export function useRepairCampaignDestination(enabled = true) {
  const { search } = useLocation();
  const [destination, setDestination] = useState('/repairs/new');
  useEffect(() => setDestination(enabled ? repairCampaignDestination(search) : '/repairs/new'), [enabled, search]);
  return destination;
}
