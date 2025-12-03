import ValuationForm from '@/components/valuation/valuation-form';
import { Sparkles } from 'lucide-react';

export default function ValuationPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            <span>تسعير ذكي</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">أداة تسعير المزاد</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            أدخل تفاصيل منتجك وبيانات المقارنة لتحصل على سعر ابتدائي مقترح من خبيرنا الرقمي.
          </p>
        </div>
        
        <ValuationForm />

      </div>
    </div>
  );
}
