import { Route, Routes } from 'react-router-dom';

import DashboardLayout from 'layouts/DashboardLayout';
import Login from 'pages/Login';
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
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
