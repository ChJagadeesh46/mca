import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Details = () => {
  const { pid } = useParams();
  const [pInfo, setPInfo] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${pid}`)
      .then((response) => setPInfo(response.data))
      .catch((err) => console.log(err));
  }, [pid]);

  if (!pInfo) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{pInfo.title}</h1>

      <img
        src={pInfo.thumbnail}
        alt={pInfo.title}
        className="w-64 mb-4"
      />

      <p className="text-gray-600 mb-2">{pInfo.description}</p>

      <p className="font-bold text-lg">₹ {pInfo.price}</p>

      <p className="text-yellow-600">⭐ {pInfo.rating}</p>
    </div>
  );
};

export default Details;