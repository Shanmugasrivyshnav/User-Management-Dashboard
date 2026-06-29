function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td>{user.email}</td>
      <td>{user.department}</td>

      <td>
        <button className="btn btn-primary" onClick={() => onEdit(user)}>
          Edit
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(user)}
          style={{ marginLeft: "8px" }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default UserRow;
