import { Star } from "lucide-react";

const RecipesCard = (props: any) => {
  const { item, modalAction } = props;
  return (
    <div
      onClick={() => {
        modalAction();
      }}
      className="hover:border hover:border-green-100 flex flex-col rounded-md  shadow-2xl py-2 animation transition cursor-pointer hover:opacity-90 hover:scale-105 transform-gpu justify-between"
    >
      <div className="p-4">
        <img
          src={item.image}
          alt={item.title}
          className="w-full object-cover rounded-md"
        />
        <div className="font-bold text-lg mt-2">{item.name}</div>
        <div className="text-sm text-gray-500">
          <span>
            <Star size={12} color="yellow" className="inline" />
          </span>{" "}
          <span>
            {item.rating} - {item.cuisine}
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {item.tags.map((itemTags: any) => {
              return (
                <span className="bg-green-300 rounded-xl border text-[12px] px-2 py-1 text-black">
                  {itemTags}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default RecipesCard;
