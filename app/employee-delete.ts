export function handleDelete(
  id: number,
  employees: { id: number }[],
  setEmployees: (fn: (prev: any[]) => any[]) => void
) {
  if (confirm("Yakin ingin menghapus karyawan ini?")) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  }
}