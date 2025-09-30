import { faCheck, faPlus, faSearch, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import todosData from "../data/todos";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const Home = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState("All");
    // State untuk search
    const [searchTerm, setSearchTerm] = useState("");
    // Pindahkan todos ke state agar bisa diupdate
    const [todos, setTodos] = useState(todosData);

    const options = ["All", "Pending", "Completed"];

    // Fungsi untuk mengubah status todo menjadi Complete
    const handleCompleteTask = (todoId: number) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === todoId 
                    ? { ...todo, status: "Completed" }
                    : todo
            )
        );
    };

  const handleDelete = (id: number) => {
        // console.log(id);
        Swal.fire({
            title: "Apakah kamu yakin?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#4F46E5",
            confirmButtonText: "Ya, hapus saja!",
        }).then((result) => {
                if (result.isConfirmed) {
                    const newData = todos.filter((item) => item.id !== id);
                    // console.log(todos);
                    setTodos(newData);
                    Swal.fire({
                        title: "Data berhasil dihapus!",
                        icon: "success",
                        showCancelButton: false,
                        confirmButtonColor: "#6633FF",
                        confirmButtonText: "OK",
                        timer: 5000,
                    });
                }
            });
  };

  // Filter berdasarkan status yang dipilih
  const statusFilteredTodos = selected === "All" ? todos : todos.filter(todo => todo.status === selected);
  
  // Filter berdasarkan search term
  const filteredTodos = statusFilteredTodos.filter(todo =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    todo.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fungsi untuk handle search input
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Fungsi untuk clear search
  const clearSearch = () => {
    setSearchTerm("");
  };

    return (
        <div className="container pt-5 pb-10">
            <div className="mt-10 border rounded-lg px-9 py-12 border-primary-yellow bg-white w-full">
                <div className="flex justify-between items-center mb-10">
                    <div className="bg-[#F5F5F5] px-6 py-3 rounded-full border border-primary-yellow flex items-center gap-x-3 w-1/3">
                        <FontAwesomeIcon icon={faSearch} className="text-gray-500" />
                        <input 
                            className="focus:outline-none bg-transparent w-full" 
                            type="text" 
                            placeholder="Search todos..." 
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                        {searchTerm && (
                            <button 
                                onClick={clearSearch}
                                className="text-gray-500 hover:text-gray-700 ml-2"
                                title="Clear search"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    <div className="flex justify-between items-center gap-x-7">
                        <div className="relative">
                            <button onClick={() => setOpen(!open)} className="flex items-center gap-x-2 px-3 py-1 border rounded-full border-primary-yellow">
                                {selected}
                                <svg
                                    className="w-4 h-4 ml-2 text-gray-500"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            
                            {/* Menu dropdown */}
                            {open && (
                                <div className="absolute top-full left-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg">
                                    {options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                        setSelected(option);
                                        setOpen(false);
                                        }}
                                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-yellow-100"
                                    >
                                        {option}
                                    </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <Link to="/create-todo">
                            <button className="bg-primary-blue rounded-lg text-white flex items-center px-3 py-2 gap-x-3">
                                <FontAwesomeIcon className="text-primary-blue bg-white p-1 rounded-full" icon={faPlus} />
                                Add
                            </button>
                        </Link>
                    </div>
                </div>
                
                {/* Tampilkan pesan jika tidak ada hasil */}
                {filteredTodos.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500 text-lg">
                            {searchTerm ? `No todos found for "${searchTerm}"` : "No todos available"}
                        </p>
                        {searchTerm && (
                            <button 
                                onClick={clearSearch}
                                className="mt-3 text-blue-500 hover:text-blue-700 underline"
                            >
                                Clear search and show all todos
                            </button>
                        )}
                    </div>
                ) : (
                    <table className="w-[70%] mx-auto text-center">
                        <thead className="border-b-2 border-black mb-5">
                            <tr>
                                <th className="py-3">Todo</th>
                                <th className="py-3">Description</th>
                                <th className="py-3">Status</th>
                                <th className="py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTodos.map((todo) => (
                                <tr className="border-b-2 border-black" key={todo.id}>
                                    <td className="py-3">{todo.title}</td>
                                    <td className="py-3">{todo.description}</td>
                                    <td className="py-3">
                                        <span className={`px-3 py-1 rounded-md text-sm font-medium ${
                                            todo.status === "Completed" 
                                                ? "bg-green-100 text-green-800" 
                                                : "bg-yellow-100 text-yellow-800"
                                        }`}>
                                        <span className={`rounded w-2 h-2 inline-block mr-1 ${
                                            todo.status === "Completed"
                                                ? "bg-green-500"
                                                : "bg-[#FEB571]"
                                        }`}></span>
                                            {todo.status}
                                        </span>
                                    </td>
                                    <td className="py-3 flex justify-center items-center gap-x-3">
                                        <button 
                                            onClick={() => handleCompleteTask(todo.id)}
                                            disabled={todo.status === "Completed"}
                                            className={`rounded-md px-2 py-1 transition-colors ${
                                                todo.status === "Completed"
                                                    ? "bg-gray-300 cursor-not-allowed"
                                                    : "bg-blue-300 hover:bg-blue-500"
                                            }`}
                                        >
                                            <FontAwesomeIcon 
                                                icon={faCheck} 
                                                className={todo.status === "Completed" ? "text-gray-500" : "text-white"}
                                            />
                                        </button>
                                        <button onClick={() =>handleDelete(todo.id)} className="bg-soft-red hover:bg-red-500 rounded-md px-2 py-1">
                                            <FontAwesomeIcon icon={faTrashAlt} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Home