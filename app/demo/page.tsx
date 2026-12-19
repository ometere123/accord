import RecordedDemo from '@/components/RecordedDemo';
export default function DemoPage(){const monidEnabled=process.env.NODE_ENV!=='production';const liveGenerationEnabled=process.env.ACCORD_DEMO_GENERATION_ENABLED==='true'&&Boolean(process.env.GEMINI_API_KEY);return <RecordedDemo monidEnabled={monidEnabled} liveGenerationEnabled={liveGenerationEnabled}/>}
