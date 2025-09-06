import React from "react";

type ModalProps = {
  open: boolean;
  title: string;
  form: { name: string; position: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClose: () => void;
  onConfirm: () => void;
  editing: boolean;
};

export default function Modal({
  open,
  title,
  form,
  onChange,
  onClose,
  onConfirm,
  editing,
}: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg min-w-[300px]">
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            onConfirm();
          }}
        >
          <input
            name="name"
            placeholder="Nama"
            value={form.name}
            onChange={onChange}
            className="border px-3 py-2 rounded bg-gray-100"
          />
          <input
            name="position"
            placeholder="Posisi"
            value={form.position}
            onChange={onChange}
            className="border px-3 py-2 rounded bg-gray-100"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="button"
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              onClick={onClose}
            >
              Tutup
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Konfirmasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}