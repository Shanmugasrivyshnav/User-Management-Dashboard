function ConfirmDelete({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Delete User</h2>

        <p>Are you sure you want to delete this user?</p>

        <button className="btn btn-danger" onClick={onConfirm}>
          Delete
        </button>

        <button
          className="btn btn-secondary"
          onClick={onCancel}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
