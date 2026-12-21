
import { useEffect, useState } from "react";
import { api } from "../services/api";
import "../styles/Products.css";

const initialForm = {
    Name: "",
    Description: "",
    Price: "",
    Category: "",
    Quantity: ""
};

const Products = () => {

    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editId, setEditId] = useState(null);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // GET ALL PRODUCTS
    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/");

            setProducts(response.data.products || []);
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch products"
            );
        }
        finally {
            setLoading(false);
        }
    };


    // HANDLE INPUT CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };


    // ADD OR UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");
            setError("");

            if (editId) {

                await api.put(`/${editId}`, {
                    ...form,
                    Price: Number(form.Price),
                    Quantity: Number(form.Quantity)
                });

                setMessage("Product updated successfully");
            }
            else {

                await api.post("/", {
                    ...form,
                    Price: Number(form.Price),
                    Quantity: Number(form.Quantity)
                });

                setMessage("Product added successfully");
            }

            setForm(initialForm);
            setEditId(null);

            await fetchProducts();
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to save product"
            );
        }
        finally {
            setSaving(false);
        }
    };


    // EDIT PRODUCT
    const handleEdit = (product) => {

        setForm({
            Name: product.Name,
            Description: product.Description,
            Price: String(product.Price),
            Category: product.Category,
            Quantity: String(product.Quantity)
        });

        setEditId(product._id);

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };


    // CANCEL EDIT
    const handleCancel = () => {
        setForm(initialForm);
        setEditId(null);
        setMessage("");
        setError("");
    };


    // DELETE PRODUCT
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setMessage("");

            await api.delete(`/${id}`);

            setMessage("Product deleted successfully");

            if (editId === id) {
                handleCancel();
            }

            await fetchProducts();
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete product"
            );
        }
    };


    // SEARCH PRODUCTS
    const filteredProducts = products.filter((product) => {

        const searchText = search.toLowerCase();

        return (
            product.Name.toLowerCase().includes(searchText) ||
            product.Category.toLowerCase().includes(searchText)
        );
    });


    // LOAD PRODUCTS WHEN COMPONENT MOUNTS
    useEffect(() => {
        fetchProducts();
    }, []);


    return (
        <div className="dashboard">

            {/* HEADER */}
            <header className="dashboard-header">
                <div className="brand">
                    <div className="brand-icon">P</div>
                    <span>ProductHub</span>
                </div>

                <span className="header-label">
                    Inventory Dashboard
                </span>
            </header>


            <main className="dashboard-content">

                {/* PAGE TITLE */}
                <div className="page-heading">
                    <div>
                        <h1>Product Management</h1>
                        <p>
                            Manage your products and inventory
                            in one place.
                        </p>
                    </div>
                </div>


                {/* SUMMARY CARDS */}
                <div className="stats-container">

                    <div className="stat-card">
                        <div className="stat-icon blue">P</div>
                        <div>
                            <p>Total Products</p>
                            <h2>{products.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">C</div>
                        <div>
                            <p>Categories</p>
                            <h2>
                                {new Set(
                                    products.map(p => p.Category)
                                ).size}
                            </h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">Q</div>
                        <div>
                            <p>Total Stock</p>
                            <h2>
                                {products.reduce(
                                    (total, p) =>
                                        total + Number(p.Quantity),
                                    0
                                )}
                            </h2>
                        </div>
                    </div>

                </div>


                {/* ADD / UPDATE FORM */}
                <section className="form-card">

                    <div className="section-heading">
                        <div>
                            <h2>
                                {editId
                                    ? "Update Product"
                                    : "Add New Product"}
                            </h2>

                            <p>
                                Enter the product information below.
                            </p>
                        </div>

                        {editId && (
                            <span className="editing-badge">
                                Editing
                            </span>
                        )}
                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="form-grid">

                            <div className="form-group">
                                <label>Product Name</label>

                                <input
                                    type="text"
                                    name="Name"
                                    placeholder="Enter product name"
                                    value={form.Name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>


                            <div className="form-group">
                                <label>Category</label>

                                <input
                                    type="text"
                                    name="Category"
                                    placeholder="Enter category"
                                    value={form.Category}
                                    onChange={handleChange}
                                    required
                                />
                            </div>


                            <div className="form-group full-width">
                                <label>Description</label>

                                <textarea
                                    name="Description"
                                    placeholder="Enter product description"
                                    value={form.Description}
                                    onChange={handleChange}
                                    required
                                    rows="3"
                                />
                            </div>


                            <div className="form-group">
                                <label>Price (₹)</label>

                                <input
                                    type="number"
                                    name="Price"
                                    placeholder="Enter price"
                                    value={form.Price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>


                            <div className="form-group">
                                <label>Quantity</label>

                                <input
                                    type="number"
                                    name="Quantity"
                                    placeholder="Enter quantity"
                                    value={form.Quantity}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                />
                            </div>

                        </div>


                        {message && (
                            <div className="success-message">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}


                        <div className="form-actions">

                            <button
                                type="submit"
                                className="primary-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? "Please wait..."
                                    : editId
                                        ? "Update Product"
                                        : "Add Product"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                </section>


                {/* PRODUCT TABLE */}
                <section className="products-card">

                    <div className="products-heading">
                        <div>
                            <h2>Product Inventory</h2>
                            <p>
                                View and manage your products.
                            </p>
                        </div>

                        <input
                            type="search"
                            className="search-input"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />
                    </div>


                    <div className="table-wrapper">

                        <table>

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>


                            <tbody>

                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="empty-state">
                                            Loading products...
                                        </td>
                                    </tr>
                                ) : filteredProducts.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="empty-state">
                                            No products found.
                                        </td>
                                    </tr>
                                ) : (

                                    filteredProducts.map((product) => (

                                        <tr key={product._id}>

                                            <td>
                                                <div className="product-name">
                                                    {product.Name}
                                                </div>

                                                <div className="product-description">
                                                    {product.Description}
                                                </div>
                                            </td>

                                            <td>
                                                <span className="category-badge">
                                                    {product.Category}
                                                </span>
                                            </td>

                                            <td className="price">
                                                {Number(product.Price).toLocaleString(
                                                    "en-IN",
                                                    {
                                                        style: "currency",
                                                        currency: "INR"
                                                    }
                                                )}
                                            </td>

                                            <td>
                                                <span className="quantity-badge">
                                                    {product.Quantity}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="action-buttons">

                                                    <button
                                                        type="button"
                                                        className="edit-btn"
                                                        onClick={() =>
                                                            handleEdit(product)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            handleDelete(product._id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    );
};

export default Products;
