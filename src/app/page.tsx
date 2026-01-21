import CatCard from "@/components/catcard";
import { fetchCats } from "@/services/catApi";

export default async function HomePage(){
  const cats = await fetchCats(10);

  return <main className="p-6">
    <h1 className="text-3xl font-bold mb-6">Cat Gallery</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cats.map((cat)=>(
        <CatCard key={cat.id} cat={cat}/>
      ))}
    </div>  {/*responsive layout*/}
  </main>
}