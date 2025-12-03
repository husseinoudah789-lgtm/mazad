import { Button } from '@/components/ui/button';
import { Apple, ShoppingBag } from 'lucide-react';

export default function Download() {
  return (
    <section id="download" className="py-16 md:py-24 bg-background">
      <div className="container text-center">
        <h2 className="text-3xl font-bold md:text-4xl">حمّل التطبيق الآن</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          متاح قريبًا على جميع المتاجر
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" disabled className="w-full sm:w-auto">
            <ShoppingBag className="ml-2 h-5 w-5" />
            Google Play
          </Button>
          <Button size="lg" disabled className="w-full sm:w-auto">
            <Apple className="ml-2 h-5 w-5" />
            App Store
          </Button>
        </div>
      </div>
    </section>
  );
}
