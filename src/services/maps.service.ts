import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MapsService {
  private apiKey = process.env.GOOGLE_MAPS_API_KEY;

  async searchPlaces(query: string, location?: string) {
    try {
      const params: any = {
        query,
        key: this.apiKey,
      };
      if (location) {
        params.location = location;
        params.radius = 5000; // 5 km
      }

      const res = await axios.get('https://maps.googleapis.com/maps/api/place/textsearch/json', { params });
      const results = res.data.results || [];

      return results.slice(0, 5).map((place: any) => {
        const lat = place.geometry.location.lat;
        const lng = place.geometry.location.lng;
        return {
          name: place.name,
          address: place.formatted_address,
          maps_link: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
        };
      });
    } catch (err) {
      throw new HttpException('Google Maps API error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
