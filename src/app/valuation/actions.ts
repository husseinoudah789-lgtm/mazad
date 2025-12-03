'use server';

import { generateStartingBid, GenerateStartingBidInput, GenerateStartingBidOutput } from "@/ai/flows/ai-powered-valuation-tool";
import { z } from 'zod';

const GenerateStartingBidInputSchema = z.object({
    itemDetails: z.string().min(20, 'يرجى تقديم وصف مفصل لا يقل عن 20 حرفًا.'),
    comparableAuctionData: z.string().min(20, 'يرجى تقديم بيانات مقارنة لا تقل عن 20 حرفًا.'),
});

type State = {
    message?: string | null;
    errors?: {
        itemDetails?: string[];
        comparableAuctionData?: string[];
    } | null;
    data?: GenerateStartingBidOutput | null;
}

export async function getValuation(
    prevState: State,
    formData: FormData
): Promise<State> {
    const validatedFields = GenerateStartingBidInputSchema.safeParse({
        itemDetails: formData.get('itemDetails'),
        comparableAuctionData: formData.get('comparableAuctionData'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'فشلت عملية التحقق. يرجى مراجعة الحقول.',
        };
    }
    
    const input: GenerateStartingBidInput = validatedFields.data;

    try {
        const result = await generateStartingBid(input);
        return {
            message: 'تم إنشاء التقييم بنجاح!',
            data: result,
        };
    } catch (error) {
        console.error(error);
        return {
            message: 'حدث خطأ غير متوقع أثناء الاتصال بالذكاء الاصطناعي. الرجاء المحاولة مرة أخرى.',
            data: null,
        };
    }
}
