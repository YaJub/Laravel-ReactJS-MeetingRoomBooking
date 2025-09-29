import React, { useState } from "react";

export default function FilterBar({ fields = [], onFilter }) {
    const initialValues = fields.reduce((acc, f) => {
        acc[f.name] = "";
        return acc;
    }, {});

    const [filters, setFilters] = useState(initialValues);

    const handleChange = (name, value) => {
        setFilters((prev) => {
            const newFilters = { ...prev, [name]: value };
            onFilter && onFilter(newFilters);
            return newFilters;
        });
    };

    return (
        <div className="flex flex-wrap items-center gap-3 bg-gray-100 p-3 rounded-lg shadow">
            {fields.map((field) => (
                <select
                    key={field.name}
                    value={filters[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="border rounded px-2 py-1 h-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            ))}
        </div>
    );
}