import { Button, Layout, Menu, Typography } from 'antd';
import { DashboardOutlined, FlagOutlined, LogoutOutlined, TeamOutlined } from '@ant-design/icons';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import routes from 'router/routes';

import { useDashboardLayout } from './DashboardLayout.hooks';

const MENU_ITEMS = [
  { key: routes.overview.path, icon: <DashboardOutlined />, label: routes.overview.title },
  { key: routes.members.path, icon: <TeamOutlined />, label: routes.members.title },
  { key: routes.featureFlags.path, icon: <FlagOutlined />, label: routes.featureFlags.title },
];

const SIDER_STYLE = { minHeight: '100vh' };
const LOGO_STYLE = { height: 64, display: 'flex', alignItems: 'center', padding: '0 24px' };
const HEADER_STYLE = {
  background: '#fff',
  padding: '0 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 16,
};
const CONTENT_STYLE = { margin: 24 };

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { email, handleLogout } = useDashboardLayout();

  function handleMenuClick({ key }: { key: string }) {
    navigate(key);
  }

  return (
    <Layout>
      <Layout.Sider width={220} style={SIDER_STYLE}>
        <div style={LOGO_STYLE}>
          <Typography.Text strong style={{ color: '#fff', fontSize: 18 }}>
            WispNote Admin
          </Typography.Text>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={MENU_ITEMS}
          selectedKeys={[location.pathname]}
          onClick={handleMenuClick}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Header style={HEADER_STYLE}>
          <Typography.Text type="secondary">{email}</Typography.Text>
          <Button icon={<LogoutOutlined />} onClick={handleLogout}>
            Sign out
          </Button>
        </Layout.Header>
        <Layout.Content style={CONTENT_STYLE}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}

export default DashboardLayout;
