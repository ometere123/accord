import RecordedDemo from '@/components/RecordedDemo';
export default function DemoPage(){const monidEnabled=process.env.NODE_ENV!=='production';return <RecordedDemo monidEnabled={monidEnabled}/>}
