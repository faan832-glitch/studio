'use server';

/**
 * @fileOverview Optimizes shipping routes using AI based on real-time traffic, weather, and delivery schedules.
 *
 * - optimizeShippingRoute - A function that takes in origin, destination, traffic conditions, weather, and delivery schedule and outputs an optimized route.
 * - OptimizeShippingRouteInput - The input type for the optimizeShippingRoute function.
 * - OptimizeShippingRouteOutput - The return type for the optimizeShippingRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeShippingRouteInputSchema = z.object({
  origin: z.string().describe('The starting location for the shipping route.'),
  destination: z.string().describe('The destination for the shipping route.'),
  trafficConditions: z.string().describe('Real-time traffic conditions along the potential routes.'),
  weather: z.string().describe('Weather conditions along the potential routes.'),
  deliverySchedule: z.string().describe('The delivery schedule, including time windows and deadlines.'),
});
export type OptimizeShippingRouteInput = z.infer<typeof OptimizeShippingRouteInputSchema>;

const OptimizeShippingRouteOutputSchema = z.object({
  optimizedRoute: z.string().describe('The optimized shipping route, including specific waypoints and estimated travel time.'),
  estimatedTravelTime: z.string().describe('The estimated travel time for the optimized route.'),
  recommendations: z.string().describe('Additional recommendations for the dispatcher, such as alternative routes or adjustments to the delivery schedule.'),
});
export type OptimizeShippingRouteOutput = z.infer<typeof OptimizeShippingRouteOutputSchema>;

export async function optimizeShippingRoute(input: OptimizeShippingRouteInput): Promise<OptimizeShippingRouteOutput> {
  return optimizeShippingRouteFlow(input);
}

const optimizeShippingRoutePrompt = ai.definePrompt({
  name: 'optimizeShippingRoutePrompt',
  input: {schema: OptimizeShippingRouteInputSchema},
  output: {schema: OptimizeShippingRouteOutputSchema},
  prompt: `You are an expert logistics optimizer. Given the origin, destination, traffic conditions, weather, and delivery schedule, provide the most optimized shipping route.

Origin: {{{origin}}}
Destination: {{{destination}}}
Traffic Conditions: {{{trafficConditions}}}
Weather: {{{weather}}}
Delivery Schedule: {{{deliverySchedule}}}

Consider all factors to minimize delays and improve delivery efficiency. Provide specific waypoints, estimated travel time, and any additional recommendations.`,
});

const optimizeShippingRouteFlow = ai.defineFlow(
  {
    name: 'optimizeShippingRouteFlow',
    inputSchema: OptimizeShippingRouteInputSchema,
    outputSchema: OptimizeShippingRouteOutputSchema,
  },
  async input => {
    const {output} = await optimizeShippingRoutePrompt(input);
    return output!;
  }
);

