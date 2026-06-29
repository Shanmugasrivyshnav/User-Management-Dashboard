import UserRow from "./UserRow";

function UserTable({
  users,
  sortField,
  sortOrder,
  setSortField,
  setSortOrder,
  onEdit,
  onDelete,
}) {
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const arrow = (field) => {
    if (sortField !== field) return "";
    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>

          <th onClick={() => handleSort("firstName")}>
            First Name{arrow("firstName")}
          </th>

          <th onClick={() => handleSort("lastName")}>
            Last Name{arrow("lastName")}
          </th>

          <th onClick={() => handleSort("email")}>Email{arrow("email")}</th>

          <th onClick={() => handleSort("department")}>
            Department{arrow("department")}
          </th>

          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
