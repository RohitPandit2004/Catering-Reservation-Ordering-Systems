"use server";

import { menuRecommendation, type MenuRecommendationInput } from "@/ai/flows/menu-recommendation";

export async function getMenuRecommendations(input: MenuRecommendationInput) {
    const { menuRecommendations } = await menuRecommendation(input);
    return menuRecommendations;
}
