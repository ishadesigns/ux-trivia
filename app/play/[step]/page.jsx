import QuestionScreen from '../../../components/QuestionScreen';
import { RUN_SIZE } from '../../../lib/game-state';

export function generateStaticParams() {
  return Array.from({ length: RUN_SIZE }, (_, i) => ({ step: String(i) }));
}

export default async function PlayStepPage({ params }) {
  const { step } = await params;
  return <QuestionScreen key={step} step={/^\d+$/.test(step) ? Number(step) : 0} />;
}
