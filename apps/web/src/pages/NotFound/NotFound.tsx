import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';

import routes from 'router/routes';

function NotFound() {
  return (
    <Result
      status="404"
      title="404"
      subTitle="This page does not exist."
      extra={
        <Link to={routes.overview.path}>
          <Button type="primary">Back to overview</Button>
        </Link>
      }
    />
  );
}

export default NotFound;
