import { CatImage } from "@/types/cat";

interface CatCardProps{
    cat: CatImage;
}

export default function CatCard({ cat }: CatCardProps){

    return(
        <div className="rounded-xl shadow-md overflow-hidden bg-white">
            <img src={cat.url} alt="Cat" className="w-full h-64 object-cover" />
        </div>
    );
}