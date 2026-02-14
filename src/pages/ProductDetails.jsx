import { useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
export default function ProductsDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find((product) => product.id === Number(id));

    if (!product) {
        return (
            <div>
                <h1 className="not">Product not found</h1>
                <p className="not">The product you are looking for does not exist.</p>
                <button onClick={() => navigate('/products')}
                    style={{
                        background: "white",
                        color: "#764ba2",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "0.3s",
                        marginTop: "20px"
                    }}

                >Back to Products</button>
            </div>
        )
    }

    return (
        <div className="details">
            <h1>{product.name}</h1>
            <p>
                <b>Price: ${product.price}</b>
            </p>
            <p>{product.description}</p>

            <div>
                <button onClick={() => navigate(-1)}>Back</button>
            </div>
        </div>
    )
}