import { CatImage } from "@/types/cat";

const API_URL = "https://api.thecatapi.com/v1/images/search";

export const fetchCats = async (limit: number = 10): Promise<CatImage[]> => {
    const res = await fetch(`${API_URL}?limit=${limit}`, {
        headers: {
            "x-api-key": process.env.NEXT_PUBLIC_CAT_API_KEY || "",
        },
    })

    if(!res.ok){
        throw new Error("Failed to fetch cats");
    }

    return res.json();
}