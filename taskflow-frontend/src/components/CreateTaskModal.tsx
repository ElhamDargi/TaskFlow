import CreateTaskForm from "./CreateTaskForm";
import Modal from "./Modal";

type CreateTaskModalProps = {
  onClose: () => void;
  projectId: string;
};

function CreateTaskModal({ onClose, projectId }: CreateTaskModalProps) {
  return (
    <Modal titleId="create-task-title" onClose={onClose}>
      <div className="mb-6 flex items-center justify-between">
        <h2
          id="create-task-title"
          className="text-xl font-semibold text-gray-900"
        >
          Create New Task
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="text-2xl text-gray-500 hover:text-gray-900"
        >
          &times;
        </button>
      </div>

      <CreateTaskForm projectId={projectId} onClose={onClose} />

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}

export default CreateTaskModal;
