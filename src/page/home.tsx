import { useEffect, useState } from "react";
import RecipesCard from "../components/recipesCard";
import axios from "axios";
import Modal from "../components/modal";
import Pagination from "@mui/material/Pagination";
import TextField from "@mui/material/TextField";
const Home = () => {
  const [recipeList, setRecipeList] = useState<any>(null);
  const [modalStatus, setModalStatus] = useState<boolean>(false);
  const [currentSelectedRecipe, setCurrentSelectedRecipe] = useState<any>(null);
  useEffect(() => {
    getData(0);
  }, []);

  const getData = async (page: number) => {
    try {
      const response = await axios.get(
        `https://dummyjson.com/recipes?limit=12&skip=${page * 12}`,
      );
      setRecipeList(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getDataSearch = async (keyword: string) => {
    try {
      const response = await axios.get(
        `https://dummyjson.com/recipes/search?q=${keyword}`,
      );
      setRecipeList(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="p-4">
      <Modal
        modalStatus={modalStatus}
        modalActionCancel={() => setModalStatus(false)}
        modalActionApprove={() => {
          alert("approve");
          setModalStatus(false);
        }}
        modalData={currentSelectedRecipe}
      />
      <section>
        <div className="p-4">
          <h2 className="font-bold text-gray-800">Welcome to Recipes Bank</h2>
          <div>
            <TextField
              id="outlined-basic"
              label="Search Recipe"
              variant="filled"
              className="bg-white border-white rounded-md w-full"
              onChange={(e) => {
                console.log(e.target.value);
                if (e.target.value.length > 3) {
                  console.log("masuk sini", e.target.value.length);
                  getDataSearch(e.target.value);
                } else {
                  getData(0);
                }
              }}
            />
          </div>
          <div className="grid grid-cols-6 pt-7 space-x-4 space-y-4">
            {recipeList?.recipes.length > 0 ? (
              recipeList?.recipes.map((item: any) => {
                return (
                  <RecipesCard
                    item={item}
                    key={item.id}
                    modalAction={() => {
                      setModalStatus(!modalStatus);
                      setCurrentSelectedRecipe(item);
                    }}
                  />
                );
              })
            ) : (
              <div className="col-span-6 text-center text-gray-500">
                No data found
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end pr-4">
          <Pagination
            count={5}
            color="secondary"
            className=" bg-gray-200 p-4 rounded-md"
            style={{ color: "white" }}
            onChange={(e: any) => {
              if (e.target.textContent === 1) {
                getData(0);
              } else {
                getData(e.target.textContent - 1);
              }
            }}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
