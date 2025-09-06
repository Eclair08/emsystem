"use client";
import { useState } from "react";
import { handleDelete } from "./employee-delete";
import Modal from "./modal";

type Employee = {
  id: number;
  name: string;
  position: string;
};

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, name: "Budi", position: "Manager" },
    { id: 2, name: "Siti", position: "Staff" },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState({ name: "", position: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const openAddModal = () => {
    setEditing(null);
    setForm({ name: "", position: "" });
    setModalOpen(true);
  };

  const openEditModal = (emp: Employee) => {
    setEditing(emp);
    setForm({ name: emp.name, position: emp.position });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setForm({ name: "", position: "" });
    setEditing(null);
  };

  const handleConfirm = () => {
    if (form.name.trim() === "" || form.position.trim() === "") {
      alert("Nama dan posisi harus diisi!");
      return;
    }
    if (editing) {
      // Edit karyawan
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editing.id ? { ...emp, ...form } : emp
        )
      );
    } else {
      // Tambah karyawan
      setEmployees((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: form.name,
          position: form.position,
        },
      ]);
    }
    closeModal();
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Employee Management
      </h1>
      <div className="flex justify-end mb-4">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={openAddModal}
        >
          + Tambah Karyawan
        </button>
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Nama</th>
            <th className="border px-4 py-2">Posisi</th>
            <th className="border px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td className="border px-4 py-2">{emp.name}</td>
              <td className="border px-4 py-2">{emp.position}</td>
              <td className="border px-4 py-2 flex gap-2">
                <button
                  className="px-2 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                  onClick={() => openEditModal(emp)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => handleDelete(emp.id, employees, setEmployees)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
          {employees.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center py-4">
                Tidak ada karyawan.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      <Modal
        open={modalOpen}
        title={editing ? "Edit Karyawan" : "Tambah Karyawan"}
        form={form}
        onChange={handleChange}
        onClose={closeModal}
        onConfirm={handleConfirm}
        editing={!!editing}
      />
    </div>
  );
}
