import { Route, Routes } from 'react-router-dom';

import DashboardLayout from 'layouts/DashboardLayout';
import FeatureFlags from 'pages/FeatureFlags';
import Login from 'pages/Login';
import Members from 'pages/Members';
import NotFound from 'pages/NotFound';
import Overview from 'pages/Overview';

import RequireAuth from './RequireAuth';
import routes from './routes';

function AppRouter() {
  return (
    <Routes>
      <Route path={routes.login.path} element={<Login />} />
      <Route
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }>
        <Route path={routes.overview.path} element={<Overview />} />
        <Route path={routes.members.path} element={<Members />} />
        <Route path={routes.featureFlags.path} element={<FeatureFlags />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
