import { Link } from "react-router-dom";

export const ShowSingleProduct = ({ data }) => {
  return (
    <div className="flex flex-wrap gap-2">

      {data && data.map((product) => (

        <Link to={"/product/"+product?._id}
          key={product?._id}
          className="min-w-[220px] bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 cursor-pointer"
        >
          {/* Product Image */}
          <div className="flex justify-center items-center h-40 mb-3">
            <img
              src={product?.productImage?.[0]}
              alt={product?.productName}
              className="h-full object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Product Name */}
          <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
            {product?.productName}
          </h2>

          {/* Price (if available) */}
          <p className="text-lg font-bold text-blue-600 mt-2">
            ₹{product?.sellingPrice}
          </p>

          {/* Button */}
          <button className="mt-3 w-full bg-blue-600 text-white py-1.5 rounded-lg hover:bg-blue-700 transition">
            Add to Cart
          </button>

        </Link>

      ))}

    </div>
  );
};