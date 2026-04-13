import QuestionScreen from '../../../components/QuestionScreen';

export default async function PlayStepPage({ params }) {
  const resolvedParams = await params;
  const step = Number.parseInt(resolvedParams.step, 10);

  return <QuestionScreen step={Number.isNaN(step) ? 0 : step} />;
}
