import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function ValuationCta() {
  return (
    <section id="valuation-cta" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-6 w-6" />
                <h3 className="font-semibold tracking-wider uppercase">مدعوم بالذكاء الاصطناعي</h3>
              </div>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                احصل على تسعيرة دقيقة لمنتجك
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                لست متأكدًا من السعر المبدئي؟ استخدم أداتنا الذكية لتحليل بيانات السوق وتقديم اقتراح سعر يساعدك على بدء المزاد بقوة.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/valuation">جرب أداة التسعير الآن</Link>
                </Button>
              </div>
            </div>
            <div className="bg-primary/10 hidden md:flex items-center justify-center p-8">
              <Sparkles className="h-32 w-32 text-primary/40" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
