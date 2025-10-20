module.exports = {
  apps: [
    {
      name: 'yb-api',
      script: 'node',
      args: 'node_modules/tsx/dist/cli.js apps/api/src/index.ts',
      env: { PORT: 4000 }
    },
    {
      name: 'yb-web',
      script: 'node',
      args: 'node_modules/next/dist/bin/next dev apps/web -p 3000',
      env: { NEXT_PUBLIC_API_URL: 'http://localhost:4000' }
    }
  ]
};
