import {z} from 'zod';

export const City =z.object({
            id:z.number(),
            name: z.string().min(3),
            latitude: z.number(),
            longitude: z.number(),
            elevation: z.number(),
            feature_code: z.string(),
            country_code: z.string().min(2),
            admin1_id: z.number(),
            admin2_id: z.number(),
            timezone: z.string(),
            population: z.number(),
            postcodes: z.array(z.number()),
            country_id: z.number(),
            country: z.literal('United States'),
            admin1: z.string(),
            admin2: z.string(),
})

export type CityType = z.infer<typeof City>;


