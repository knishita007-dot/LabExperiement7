import { useParams, Link, Outlet } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();

  return (
    <div className="page">
      <h1>Product Details</h1>
      <p>
        You are viewing details for <strong>Product ID {id}</strong>.
      </p>

      <Link className="sub-link" to="reviews">
        View Reviews
      </Link>

      <Outlet />
    </div>
  );
};

export default ProductDetails;