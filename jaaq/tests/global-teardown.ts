import { finalizeAccessibilityReports } from '../ui/utils/accessibility/accessibility-service';

export default async function globalTeardown() {
  console.log('Running global teardown...');
  await finalizeAccessibilityReports();
}
