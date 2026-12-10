export type GeofenceStatus = 'Active' | 'Inactive';

export interface Geofence {
  id: number;
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  address: string;
  status: GeofenceStatus;
}

export interface EmployeeGeofenceMapping {
  id: number;
  employeeId: number;
  geofenceId: number;
  effectiveFrom: string;
  effectiveTo: string;
  shiftName: string;
  status: GeofenceStatus;
}

export type GeofencePayload = Omit<Geofence, 'id'>;
export type EmployeeGeofencePayload = Omit<EmployeeGeofenceMapping, 'id'>;
