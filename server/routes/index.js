import homeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/users/users.routes.js';

const domainRoutes = [
  { basePath: '/', router: homeRouter },
  { basePath: '/users', router: usersRouter },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

export function validateRouteConfig(config, index) {
  const { basePath, router, enabled } = config;

  if (typeof basePath !== 'string' || basePath.trim() === '') {
    throw new TypeError(`domainRoutes[${index}]: basePath debe ser un string no vacío`);
  }
  if (typeof router !== 'function') {
    throw new TypeError(`domainRoutes[${index}]: router debe ser una función o Express Router`);
  }
  if (enabled !== undefined && typeof enabled !== 'boolean') {
    throw new TypeError(`domainRoutes[${index}]: enabled debe ser booleano si está definido`);
  }
}

export function addRoutes(app) {
  domainRoutes.forEach((route, index) => {
    validateRouteConfig(route, index);
    const { basePath, router, enabled = true } = route;
    if (enabled) {
      app.use(basePath, router);
    }
  });
}
