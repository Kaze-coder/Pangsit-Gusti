import { ref } from 'vue';
import localBranchesData from '../data/branches.json';

export const API_ENDPOINTS = {
  GET_BRANCH_LOCATIONS: '/api/getDataLoc',
  STORE_LOG: '/api/storeLog',
  GET_IP: 'https://api.ipify.org?format=json',
  SEARCH_OPS: '/api/searchOps',
};

export const ESB_URLS = {
  ESB_APP: 'https://stg-eso.esb.co.id/APP/1106',
  ESB_ORDER_BASE: 'https://stg-eso.esb.co.id/APP',
  ESB_ORDER_BASE_PROD: 'https://order.miegacoan.id/APP',
};

export const GeoUtils = {
  calculateDistance(lat1, lon1, lat2, lon2) {
    const rLat1 = (lat1 * Math.PI) / 180;
    const rLat2 = (lat2 * Math.PI) / 180;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rLat1) * Math.cos(rLat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371e3 * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  },

  async getIpCoords() {
    try {
      const res = await fetch('https://get.geojs.io/v1/ip/geo.json');
      const data = await res.json();
      if (data && data.latitude && data.longitude) {
        const loc = {
          lat: parseFloat(data.latitude),
          lng: parseFloat(data.longitude),
          city: data.city || null,
          timestamp: new Date().getTime(),
          isIpFallback: true,
        };
        localStorage.setItem('user_location', JSON.stringify(loc));
        return loc;
      }
    } catch (e) {
      console.warn('[IP Geolocation fallback failed]', e);
    }
    const defaultLoc = {
      lat: -6.2088,
      lng: 106.8456,
      city: 'Jakarta',
      timestamp: new Date().getTime(),
      isDefaultFallback: true,
    };
    localStorage.setItem('user_location', JSON.stringify(defaultLoc));
    return defaultLoc;
  },

  async getCoords() {
    const cached = localStorage.getItem('user_location');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (new Date().getTime() - parsed.timestamp < 36e5) {
          return parsed;
        }
      } catch {}
    }

    if (!navigator.geolocation) {
      return await GeoUtils.getIpCoords();
    }

    return new Promise((resolve) => {
      let resolved = false;

      const fallbackTimer = setTimeout(async () => {
        if (!resolved) {
          resolved = true;
          console.warn('[Geolocation] Browser GPS timed out after 5s, falling back to IP...');
          const ipLoc = await GeoUtils.getIpCoords();
          resolve(ipLoc);
        }
      }, 5000);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!resolved) {
            resolved = true;
            clearTimeout(fallbackTimer);
            const loc = {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              timestamp: new Date().getTime(),
            };
            localStorage.setItem('user_location', JSON.stringify(loc));
            resolve(loc);
          }
        },
        async (err) => {
          if (!resolved) {
            resolved = true;
            clearTimeout(fallbackTimer);
            console.warn('[Geolocation Error - falling back to IP]:', err?.code, err?.message);
            const ipLoc = await GeoUtils.getIpCoords();
            resolve(ipLoc);
          }
        },
        { timeout: 5000, enableHighAccuracy: false, maximumAge: 300000 }
      );
    });
  },
};

export function useGacoan() {
  const kota = ref('');
  const tableNumber = ref('');

  const fetchData = () => {
    const params = new URLSearchParams(window.location.search);
    kota.value = params.get('kota') || '';
    tableNumber.value = params.get('tableNumber') || '';
  };

  const getIp = async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    try {
      const res = await fetch(API_ENDPOINTS.GET_IP, { signal: controller.signal });
      const data = await res.json();
      return data.ip;
    } catch {
      return '-';
    } finally {
      clearTimeout(timeout);
    }
  };

  const storeLog = async (action, location = null, latitude = null, longitude = null, kode_resto = null, customKota = null) => {
    try {
      const ip = await getIp();
      const payload = {
        location: location || `Kota: ${kota.value || 'None'}, Table: ${tableNumber.value || 'None'}`,
        latitude,
        longitude,
        kode_resto,
        kota: customKota || kota.value || null,
        action,
        ip_address: ip,
      };

      await fetch(API_ENDPOINTS.STORE_LOG, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-API-TOKEN': 'G@coan!Ku167@',
        },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error('[storeLog Error]', e);
    }
  };

  const findNearestBranch = async (coords) => {
    try {
      let branchData = null;
      try {
        const res = await fetch(API_ENDPOINTS.GET_BRANCH_LOCATIONS, {
          headers: { 'X-API-TOKEN': 'G@coan!Ku167@' },
        });
        branchData = await res.json();
      } catch (err) {
        // Fallback to local 348 branches if offline/local dev
        branchData = localBranchesData;
      }

      if (!branchData || !branchData.data) {
        branchData = localBranchesData;
      }

      let nearest = null;
      let minDistance = Infinity;

      if (coords && coords.lat && coords.lng && branchData && branchData.data) {
        branchData.data.forEach((branch) => {
          if (!branch['latitude-longitude']) return;
          const [bLatStr, bLngStr] = branch['latitude-longitude'].split(',').map(s => parseFloat(s.trim()));
          if (isNaN(bLatStr) || isNaN(bLngStr)) return;

          const dist = GeoUtils.calculateDistance(coords.lat, coords.lng, bLatStr, bLngStr);
          if (dist < minDistance) {
            minDistance = dist;
            nearest = branch;
          }
        });
      }

      return { branch: nearest, distance: minDistance };
    } catch (e) {
      console.error('[findNearestBranch Error]', e);
      return { branch: null, distance: Infinity };
    }
  };

  return {
    kota,
    tableNumber,
    fetchData,
    storeLog,
    findNearestBranch,
  };
}
