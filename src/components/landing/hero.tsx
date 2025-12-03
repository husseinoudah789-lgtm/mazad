import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section id="home" className="relative bg-background w-full">
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground py-24 md:py-32">
        <div className="container">
          <h2 className="text-4xl font-bold leading-tight md:text-6xl text-primary">
            منصّة المزادات العربية الأكثر تطورًا
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            شارك في المزادات، اعرض منتجاتك، واحصل على أفضل الأسعار بسهولة وأمان.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold text-lg py-7 px-10 rounded-full">
            <Link href="/valuation">ابدأ الآن مع أداة التسعير</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
