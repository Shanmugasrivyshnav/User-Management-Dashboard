import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import ConfirmDelete from "./components/ConfirmDelete";
import FilterPopup from "./components/FilterPopup";
import useUsers from "./hooks/useUsers";

import {
  createUser,
  updateUser,
  deleteUser as deleteUserApi,
} from "./api/userService";

function App() {
  const { users, setUsers, loading, error } = useUsers();

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);

  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    department: "",
    firstName: "",
    lastName: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

  // Search + Filter
  const filteredUsers = users
    .filter((user) => {
      const query = searchQuery.toLowerCase();

      return (
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    })
    .filter((user) => {
      return (
        (filters.department === "" || user.department === filters.department) &&
        user.firstName
          .toLowerCase()
          .includes(filters.firstName.toLowerCase()) &&
        user.lastName.toLowerCase().includes(filters.lastName.toLowerCase())
      );
    });

  // Sort
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const valueA = String(a[sortField]).toLowerCase();
    const valueB = String(b[sortField]).toLowerCase();

    return sortOrder === "asc"
      ? valueA.localeCompare(valueB)
      : valueB.localeCompare(valueA);
  });

  // Pagination
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  const currentUsers = sortedUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage,
  );

  // Add / Update User
  const handleSaveUser = async (user) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, user);

        setUsers(
          users.map((u) =>
            u.id === editingUser.id ? { ...user, id: editingUser.id } : u,
          ),
        );
      } else {
        const response = await createUser(user);

        setUsers([
          {
            ...response.data,
            id: Date.now(),
          },
          ...users,
        ]);
      }

      setEditingUser(null);
      setShowForm(false);
    } catch (error) {
      console.error("Error saving user:", error);
    }
  };

  // Delete User
  const confirmDelete = async () => {
    try {
      await deleteUserApi(deleteUser.id);

      setUsers(users.filter((u) => u.id !== deleteUser.id));

      setDeleteUser(null);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <Header />
      </div>

      <div className="toolbar">
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        >
          + Add User
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => setShowFilter(true)}
        >
          Filter
        </button>
      </div>

      {loading && <p>Loading users...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <UserTable
            users={currentUsers}
            sortField={sortField}
            sortOrder={sortOrder}
            setSortField={setSortField}
            setSortOrder={setSortOrder}
            onEdit={(user) => {
              setEditingUser(user);
              setShowForm(true);
            }}
            onDelete={setDeleteUser}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}

      {showForm && (
        <UserForm
          editingUser={editingUser}
          onSave={handleSaveUser}
          onClose={() => {
            setEditingUser(null);
            setShowForm(false);
          }}
        />
      )}

      {deleteUser && (
        <ConfirmDelete
          onConfirm={confirmDelete}
          onCancel={() => setDeleteUser(null)}
        />
      )}

      {showFilter && (
        <FilterPopup
          onApply={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  );
}

export default App;
