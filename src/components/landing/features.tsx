import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gavel, Globe, ShieldCheck, Smile } from 'lucide-react';

const features = [
  {
    icon: <Gavel className="h-12 w-12 text-primary" />,
    title: 'مزايدات مباشرة',
    description: 'نظام سريع يُظهر جميع المزايدات في الوقت الحقيقي.',
  },
  {
    icon: <Smile className="h-12 w-12 text-primary" />,
    title: 'واجهة سهلة',
    description: 'تصميم سلس يمكن لأي مستخدم التعامل معه بدون خبرة.',
  },
  {
    icon: <ShieldCheck className="h-12 w-12 text-primary" />,
    title: 'أمان عالي',
    description: 'نظام حماية يمنع التلاعب ويوفر تجارب موثوقة.',
  },
  {
    icon: <Globe className="h-12 w-12 text-primary" />,
    title: 'متاح عربيًا',
    description: 'يعمل في جميع الدول العربية بدون أي قيود.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">مميزات تطبيق مزاد الذكاء</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            اكتشف المزايا التي تجعل تجربتك في المزاد فريدة من نوعها.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="items-center">
                {feature.icon}
                <CardTitle className="pt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
