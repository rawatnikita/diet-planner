import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { BottomNavigation } from './BottomNavigation';
import { NavTabs } from '@types';

const routeToTab = {
  '/': NavTabs.JOURNAL,
  '/explore': NavTabs.EXPLORE,
  '/stats': NavTabs.STATS,
  '/profile': NavTabs.PROFILE,
};

const tabToRoute = {
  [NavTabs.JOURNAL]: '/',
  [NavTabs.EXPLORE]: '/explore',
  [NavTabs.STATS]: '/stats',
  [NavTabs.PROFILE]: '/profile',
};

/**
 * App Shell with bottom navigation
 * Wraps all pages and provides consistent layout
 */
export function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine active tab from current route
  const activeTab = routeToTab[location.pathname] || NavTabs.JOURNAL;
  
  const handleTabChange = (tabId) => {
    const route = tabToRoute[tabId];
    if (route && route !== location.pathname) {
      navigate(route);
    }
  };
  
  return (
    <div className="relative min-h-screen bg-surface">
      <Outlet />
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
