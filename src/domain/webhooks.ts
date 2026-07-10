import { WebhookEndpoint, WebhookEventType } from '../types';

export function getWebhookHealth(endpoint: WebhookEndpoint) {
  if (!endpoint.enabled) return 'disabled';
  if (!endpoint.secretConfigured) return 'missing-secret';
  if (endpoint.failureCount >= 3) return 'failing';
  if (endpoint.failureCount > 0) return 'degraded';
  return 'healthy';
}

export function supportsWebhookEvent(endpoint: WebhookEndpoint, event: WebhookEventType) {
  return endpoint.enabled && endpoint.events.includes(event);
}

export function getEndpointsForEvent(endpoints: WebhookEndpoint[], event: WebhookEventType) {
  return endpoints.filter((endpoint) => supportsWebhookEvent(endpoint, event));
}

export function summarizeWebhookDelivery(endpoint: WebhookEndpoint) {
  const health = getWebhookHealth(endpoint);
  if (health === 'healthy') return 'Deliveries healthy';
  if (health === 'degraded') return 'Recent retry needed';
  if (health === 'failing') return 'Repeated delivery failures';
  if (health === 'missing-secret') return 'Secret is not configured';
  return 'Endpoint disabled';
}
