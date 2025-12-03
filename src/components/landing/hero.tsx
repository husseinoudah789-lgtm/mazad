import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20"></div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container">
          <h2 className="text-4xl font-bold leading-tight md:text-6xl">
            منصّة المزادات العربية الأكثر تطورًا
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80 md:text-xl">
            شارك في المزادات، اعرض منتجاتك، واحصل على أفضل الأسعار بسهولة وأمان.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold text-lg py-7 px-10">
            <Link href="/valuation">ابدأ الآن مع أداة التسعير</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
