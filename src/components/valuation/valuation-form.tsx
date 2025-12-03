'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getValuation } from '@/app/valuation/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: null,
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? (
        <>
          <LoaderCircle className="ml-2 h-4 w-4 animate-spin" />
          جاري التحليل...
        </>
      ) : (
        <>
          <Wand2 className="ml-2 h-4 w-4" />
          احصل على السعر المقترح
        </>
      )}
    </Button>
  );
}

export default function ValuationForm() {
  const [state, formAction] = useActionState(getValuation, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        title: "خطأ في الإدخال",
        description: state.message,
        variant: "destructive",
      })
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card>
        <form action={formAction}>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="itemDetails" className="text-base">تفاصيل المنتج</Label>
              <Textarea
                id="itemDetails"
                name="itemDetails"
                placeholder="مثال: ساعة رولكس دايت جست، موديل 2021، بحالة ممتازة مع الصندوق والأوراق الأصلية..."
                rows={5}
                required
                className="text-base"
              />
               {state.errors?.itemDetails && <p className="text-sm font-medium text-destructive">{state.errors.itemDetails[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="comparableAuctionData" className="text-base">بيانات مزادات مشابهة (إن وجدت)</Label>
              <Textarea
                id="comparableAuctionData"
                name="comparableAuctionData"
                placeholder="مثال: بيعت ساعة مشابهة في مزاد الشهر الماضي بسعر 10,000 دولار. ساعة أخرى بحالة أقل بيعت بسعر 8,500 دولار..."
                rows={5}
                required
                className="text-base"
              />
              {state.errors?.comparableAuctionData && <p className="text-sm font-medium text-destructive">{state.errors.comparableAuctionData[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {state.data && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              التقييم المقترح من الذكاء الاصطناعي
            </CardTitle>
            <CardDescription>هذا هو السعر المبدئي الموصى به لبدء المزاد.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center bg-card p-6 rounded-lg shadow-inner">
                <p className="text-muted-foreground text-sm">السعر المبدئي المقترح</p>
                <p className="text-5xl font-bold text-primary">
                    ${state.data.suggestedStartingBid.toLocaleString()}
                </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">الأساس المنطقي</h4>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{state.data.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
