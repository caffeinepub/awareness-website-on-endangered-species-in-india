import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';
import SpeciesDirectoryPage from './pages/SpeciesDirectoryPage';
import SpeciesDetailPage from './pages/SpeciesDetailPage';
import HowToHelpPage from './pages/HowToHelpPage';
import ResourcesPage from './pages/ResourcesPage';

const rootRoute = createRootRoute({
  component: SiteLayout
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage
});

const speciesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/species',
  component: SpeciesDirectoryPage
});

const speciesDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/species/$speciesId',
  component: SpeciesDetailPage
});

const helpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/how-to-help',
  component: HowToHelpPage
});

const resourcesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/resources',
  component: ResourcesPage
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  speciesRoute,
  speciesDetailRoute,
  helpRoute,
  resourcesRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
