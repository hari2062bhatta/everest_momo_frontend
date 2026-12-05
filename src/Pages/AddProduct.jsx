import { useState } from "react";
import Swal from "sweetalert2";
import Api from "../config/Api";

const initialData = {
  name: "",
  price: "",
  rating: "",
  category: "",
  description: "",
};

const AddProduct = () => {
  const [data, setData] = useState(initialData);
  const [image, setImage] = useState(null);
  const [fileKey, setFileKey] = useState(0); // used to clear the file input

  const getData = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (
      !data.name.trim() ||
      !data.price ||
      !data.rating ||
      !data.category ||
      !data.description.trim() ||
      !image
    ) {
      Swal.fire({
        title: "Product creation failed",
        text: "All fields are required",
        icon: "error",
      });
      return;
    }

    const formData = new FormData();
    formData.append("p_name", data.name);
    formData.append("p_price", data.price);
    formData.append("p_description", data.description);
    formData.append("p_rating", data.rating);
    formData.append("p_category", data.category);
    formData.append("image", image);

    try {
      const response = await Api.post("/api/product/create", formData);

      if (response.data.success) {
        Swal.fire({
          title: "Created",
          text: "Product added successfully",
          icon: "success",
        });
        setData(initialData); // clear text fields
        setImage(null); // clear selected image
        setFileKey((k) => k + 1); // clear the file input
      } else {
        Swal.fire({
          title: "Failed",
          text: "Failed to add product",
          icon: "error",
        });
      }
    } catch (err) {
      console.log(err.response);
      Swal.fire({
        title: "Failed",
        text: err.response?.data?.message || "Something went wrong",
        icon: "error",
      });
    }
  };

  return (
    <div className="p-3 sm:p-5">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
        Add Product
      </h1>

      <div className="flex justify-center">
        <form
          onSubmit={addProduct}
          className="w-full max-w-[420px] border rounded-lg bg-white shadow-md p-4 sm:p-6"
        >
          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              value={data.name}
              onChange={getData}
              className="border rounded-md p-2 outline-none focus:border-green-500"
              type="text"
              placeholder="Chicken Momo"
            />

            <label className="font-medium text-gray-700 mt-2">
              Product Price <span className="text-red-500">*</span>
            </label>
            <input
              name="price"
              value={data.price}
              onChange={getData}
              className="border rounded-md p-2 outline-none focus:border-green-500"
              type="number"
              placeholder="150"
            />

            <label className="font-medium text-gray-700 mt-2">
              Product Rating <span className="text-red-500">*</span>
            </label>
            <input
              name="rating"
              value={data.rating}
              onChange={getData}
              className="border rounded-md p-2 outline-none focus:border-green-500"
              type="number"
              step="0.1"
              placeholder="7.8"
            />

            <label className="font-medium text-gray-700 mt-2">
              Product Category <span className="text-red-500">*</span>
            </label>
            <input
              name="category"
              value={data.category}
              onChange={getData}
              className="border rounded-md p-2 outline-none focus:border-green-500"
              type="text"
              placeholder="veg / buff / chicken"
            />

            <label className="font-medium text-gray-700 mt-2">
              Product Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={data.description}
              onChange={getData}
              className="h-24 border rounded-md p-2 outline-none focus:border-green-500 resize-none"
              placeholder="Enter product description"
            />

            <label className="font-medium text-gray-700 mt-2">
              Product Image <span className="text-red-500">*</span>
            </label>
            <input
              key={fileKey}
              name="image"
              onChange={(e) => setImage(e.target.files[0])}
              className="border rounded-md p-2 text-sm w-full"
              type="file"
              accept="image/png, image/jpeg, image/webp"
            />

            <input
              className="bg-green-500 hover:bg-green-600 text-white font-medium rounded-md p-2 mt-4 cursor-pointer"
              type="submit"
              value="Add Product"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;