const fastify = require('fastify')({ logger: true });
const crypto = require('crypto');

const validClients = {
  'test-client-id': 'test-client-secret',
  'app-client-123': 'super-secret-key',
  'dev-client': 'dev-secret-2024'
};

function generateAccessToken() {
  return crypto.randomBytes(32).toString('hex');
}

fastify.post('/oauth/token', async (request, reply) => {
  const { grant_type, client_id, client_secret } = request.body;

  if (grant_type !== 'client_credentials') {
    return reply.status(400).send({
      error: 'unsupported_grant_type',
      error_description: 'Only client_credentials grant type is supported'
    });
  }

  if (!client_id || !client_secret) {
    return reply.status(400).send({
      error: 'invalid_request',
      error_description: 'client_id and client_secret are required'
    });
  }

  if (!validClients[client_id] || validClients[client_id] !== client_secret) {
    return reply.status(401).send({
      error: 'invalid_client',
      error_description: 'Invalid client credentials'
    });
  }

  const accessToken = generateAccessToken();
  
  return {
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: 3600,
    scope: 'read write'
  };
});

fastify.get('/health', async (request, reply) => {
  return { status: 'ok', message: 'OAuth2 Mock Server is running' };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log('OAuth2 Mock Server running on http://localhost:3000');
    console.log('Token endpoint: POST http://localhost:3000/oauth/token');
    console.log('Health check: GET http://localhost:3000/health');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();