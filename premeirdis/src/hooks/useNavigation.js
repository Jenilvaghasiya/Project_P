import { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787';

export const useNavigation = () => {
  const [navigationItems, setNavigationItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNavigation = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/navigation`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch navigation: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Navigation API response:', data); // Debug log
        
        // The custom API returns { navigation: [...] }
        const items = data.navigation || [];
        
        // Map the API response to match our expected format
        // The backend uses 'title' instead of 'label'
        const mappedItems = items
          .filter(item => item.isActive) // Filter active items
          .map(item => {
            // Map button types - backend uses 'button', frontend expects 'button-primary'
            let mappedType = item.type || 'link';
            if (mappedType === 'button') {
              mappedType = 'button-primary';
            }
            
            return {
              label: item.title, // Backend uses 'title'
              url: item.url,
              type: mappedType,
              order: item.order || 0,
              openInNewTab: item.openInNewTab || false,
              isActive: item.isActive,
              mobileOnly: item.mobileOnly || false,
              desktopOnly: item.desktopOnly || false
            };
          })
          .sort((a, b) => a.order - b.order); // Sort by order
        
        setNavigationItems(mappedItems);
      } catch (err) {
        console.error('Error fetching navigation:', err);
        setError(err.message);
        // Fallback to default navigation if API fails
        setNavigationItems([
          { label: 'Home', url: '/', type: 'link', order: 1 },
          { label: 'What We DO', url: '/what-we-do', type: 'link', order: 2 },
          { label: 'Contact Us', url: '/contact-us', type: 'link', order: 3 },
          { label: 'Login', url: '/login', type: 'link', order: 4 },
          { label: 'Free Trial', url: '/free-trial', type: 'button-primary', order: 5 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNavigation();
  }, []);

  return { navigationItems, loading, error };
};