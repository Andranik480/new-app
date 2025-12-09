import { useState } from "react";
import ExcelUpload from "./ExcelUpload";
import "./ProductTable.css";

function ProductTable() {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState("");

    const handleData = (data) => {
        const filtered = data.filter((item) => item._normalized.length > 1);

        const sorted = filtered.sort(
            (a, b) => b._normalized.length - a._normalized.length
        );

        setProducts(sorted);
    };

    // ---- FILTER LOGIC ----
    const parseFilter = (text) => {
        if (!text || text.trim() === "") return []; // ⛔ դատարկ → վերադարձնել none (show all)

        let results = [];
        const parts = text.split(",");

        parts.forEach((part) => {
            part = part.trim();
            if (!part) return;

            // Range (e.g. 4-7)
            if (part.includes("-")) {
                const [start, end] = part.split("-").map((n) => Number(n.trim()));

                if (!isNaN(start) && !isNaN(end) && start <= end) {
                    for (let i = start; i <= end; i++) {
                        results.push(i);
                    }
                }
            } else {
                // Single number
                const num = Number(part);
                if (!isNaN(num)) {
                    results.push(num);
                }
            }
        });

        return results;
    };

    const filterValues = parseFilter(filter);

    // ✔ If no valid numbers are present → show ALL products
    const filteredProducts =
        filterValues.length === 0
            ? products
            : products.filter((p) =>
                  filterValues.includes(p._normalized.length)
              );

    return (
        <div>
            <ExcelUpload onData={handleData} />

            {/* Filter input */}
            <div className="filter-box">
                <input
                    type="text"
                    placeholder="Examples: 4 | 4,6 | 3-6"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
            </div>

            <div className="table">
                {filteredProducts.map((product, i) => (
                    <div key={i} className="product-card">
                        <h3>{product["product name"] || "Products"}</h3>

                        <div className="count">
                            {product._normalized.length} locations
                        </div>

                        <div className="locations">
                            {product._normalized.map((row, idx) => (
                                <div key={idx} className="location-row">
                                    <span className="location">{row.location}</span>
                                    <span className="parcel">{row.parcel}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductTable;
