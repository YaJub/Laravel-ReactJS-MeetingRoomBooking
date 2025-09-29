import React, { useEffect, useState } from "react";
import SideBar from "../../../component/sidebar/SideBar";
import FilterBar from "../../../component/filter/FilterBar";
import SearchBar from "../../../component/search/SearchBar";
import UserService from "../../../services/UserService";
import TableView from "../../../component/table/TableView";
import DepartmentService from "../../../services/DepartmentService";
import PositionService from "../../../services/PositionService";
import DetailModal from "../../../component/detail/DetailModal";
import { useLocation, useNavigate } from "react-router";

export default function UserView() {
  const [keyword, setKeyword] = useState("");
  const [filters, setFilters] = useState({});
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [detailUser, setDetailUser] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const columns = [
    { key: "id", label: "ID", sortable: true },
    { key: "username", label: "Username", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "role", label: "Role", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "department_name", label: "Department", sortable: true },
    { key: "position_name", label: "Position", sortable: true },
  ];
  const navigate = useNavigate();
  const location = useLocation();
  const [extraUsers, setExtraUsers] = useState([]);

  const fetchData = async ({
    page,
    size,
    sortBy,
    sortDir,
    filters,
    keyword,
  }) => {
    try {
      const request = {
        ...filters,
        keyword,
        params: { page, size, sortBy, sortDir },
      };

      const response = await UserService.getUserList(request);
      console.log("API response:", response.data);

      return {
        content: response.data.data.content || [],
        totalPages: response.data.data.totalPages || 1,
        totalElements: response.data.data.totalElements || 0,
        size: response.data.data.size || size,
        page: response.data.data.page || page,
        empty: response.data.data.empty || false,
      };
    } catch (error) {
      console.error(error);
      return {
        content: [],
        totalPages: 1,
        totalElements: 0,
        size,
        page,
        empty: true,
      };
    }
  };

  const handleViewDetail = async (id) => {
    try {
      const res = await UserService.getUserDetail(id);
      const user = res.data.data;

      setDetailUser({
        title: "User Detail",
        fields: [
          { label: "ID", value: user.id },
          { label: "Full Name", value: user.full_name },
          { label: "Username", value: user.username },
          { label: "Email", value: user.email },
          { label: "Phone", value: user.phone },
          { label: "Role", value: user.role },
          { label: "Status", value: user.status },
          { label: "Address", value: user.address },
          { label: "Department", value: user.department_name },
          { label: "Position", value: user.position_name },
          { label: "Date of Birth", value: user.date_of_birth },
          { label: "Created At", value: user.created_at },
          { label: "Updated At", value: user.updated_at },
        ],
      });

      setIsDetailOpen(true);
    } catch (err) {
      console.error("Failed to fetch user detail:", err);
    }
  };

  useEffect(() => {
    DepartmentService.getDepartments().then((res) =>
      setDepartments(res.data.data || [])
    );
    PositionService.getPositions().then((res) =>
      setPositions(res.data.data || [])
    );
  }, []);

  const handleSearchFilter = (kw, f) => {
    console.log("Combined search + filter:", { keyword: kw, ...f });
  };

  useEffect(() => {
    if (location.state?.newUser) {
      setExtraUsers([location.state.newUser]);
    } else if (location.state?.updatedUser) {
      setExtraUsers([location.state.updatedUser]);
    }
  }, [location.state]);

  return (
    <div className="flex">
      <div className="flex flex-col gap-4 p-4 w-full">
        {/* Search + Filter */}
        <div className="flex items-center gap-4">
          <FilterBar
            fields={[
              {
                type: "select",
                name: "status",
                options: [
                  { value: "", label: "All Status" },
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                ],
              },
              {
                type: "select",
                name: "department",
                options: [
                  { value: "", label: "All Departments" },
                  ...departments.map((d) => ({
                    value: d.department_name,
                    label: d.department_name,
                  })),
                ],
              },
              {
                type: "select",
                name: "position",
                options: [
                  { value: "", label: "All Positions" },
                  ...positions.map((p) => ({
                    value: p.position_name,
                    label: p.position_name,
                  })),
                ],
              },
            ]}
            onFilter={(f) => setFilters(f)}
          />
          <SearchBar
            placeholder="Search by username..."
            onSearch={(kw) => setKeyword(kw)}
          />
        </div>

        <div className="gap-2 col-span-2 mt=2">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
            onClick={() => navigate("/admin/users/create")}
          >
            Create New User
          </button>
        </div>
        {/* Table */}
        <TableView
          columns={columns}
          fetchData={fetchData}
          keyword={keyword}
          filters={filters}
          title="User Detail"
          initialPageSize={10}
          onRowClick={(row) => handleViewDetail(row.id)}
          extraUsers={extraUsers}
        />

        <DetailModal
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          title={detailUser?.title}
          fields={detailUser?.fields || []}
          id={detailUser?.fields.find((f) => f.label === "ID")?.value}
          editPath="/admin/users/edit"
        />
      </div>
    </div>
  );
}
