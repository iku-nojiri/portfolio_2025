import { isLocal } from './isLocal';

export function getHostForRest(): string {
  return isLocal() ? 'http://localhost:8000' : 'http://nojiri.tech/wp';
}
