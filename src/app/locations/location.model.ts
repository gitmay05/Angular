export interface Country {
  id: number;
  name: string;
  code: string;
  status: 'Active' | 'Inactive';
}

export interface State {
  id: number;
  name: string;
  countryId: number;
  gstCode: string;
  status: 'Active' | 'Inactive';
}

export interface City {
  id: number;
  name: string;
  stateId: number;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  status: 'Active' | 'Inactive';
}
