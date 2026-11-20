import express from 'express';

import authRouter from './routes/auth.js';
import featureFlagsRouter from './routes/feature-flags.js';
import healthRouter from './routes/health.js';
import membersRouter from './routes/members.js';
import { ApiHelper } from './utils/api-helper.js';
import { config } from './utils/config.js';
import Logging from './utils/logging.js';
import { registerWebStatic } from './utils/web-static.js';

const app = express();

app.disable('x-powered-by');
if (config.isProduction) {
  app.set('trust proxy', 1);
}

app.use(express.json());
app.use(Logging.requestLogger);

///// Routes
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/members', membersRouter);
app.use('/api/feature-flags', featureFlagsRouter);

///// Web app, 404 and errors
registerWebStatic(app);
app.use(ApiHelper.notFoundHandler);
app.use(ApiHelper.errorHandler);

///// Start server
app.listen(config.port, config.host, () => {
  Logging.info(`Server is running at http://${config.host}:${config.port}`);
});
