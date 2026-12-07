import { GrundfosReconstruction } from '@/components/grundfos/reconstruction';
import './prototype.css';

export const metadata = { title: 'Grundfos · Interactive reconstruction', robots: { index: false, follow: false } };

export default function Page() {
  return <GrundfosReconstruction/>;
}
