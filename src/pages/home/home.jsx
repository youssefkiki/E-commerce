
import axios from "axios";
import HomeSlider from "../../components/HomeSlider/HomeSlider";
import CategorySlider from "../../components/CategorySlider/CategorySlider";
import Card from "../../components/card/card";
import Loading from "../../components/Loading/Loading";
import { useQuery } from "@tanstack/react-query";



export default function Home() {

 
  async function getAllProduct() {
   const options ={
    url:'https://ecommerce.routemisr.com/api/v1/products',
    method:'get'
   }
   return await axios.request(options)
  }
  const {data,isError,isLoading }= useQuery({
    queryKey:['products'],
    queryFn:getAllProduct,
    refetchInterval:6000 
  
  })
  if(isLoading){
    return  <Loading />
  }
  if(isError){
    return  <h2>errorrr</h2>
  }
  return (
    <div className="py-4 space-y-8">

          {/* <h2 className="text-lg text-center my-5">{online ? 'online' :'offline' } </h2> */}
      <div className="max-w-7xl mx-auto px-4">
        <HomeSlider/>
      </div>

     <div className="w-screen overflow-hidden">
        <CategorySlider/>
      </div>

      <div className="max-w-7xl mx-auto px-4 my-5">
     
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 gap-3 my-5">
            {data.data.data.map((product) => (
              <Card {...product} key={product._id} /> 
            ))}
          </div>
      </div>

    </div>
  );
}
