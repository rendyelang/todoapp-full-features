import { useNavigate } from "react-router-dom"
import BackBtn from "../components/BackBtn"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons"
import Swal from "sweetalert2"
import { useState } from "react"
import todos from "../data/todos"

const CreateTodo = () => {
    const [forms, setForms] = useState({
        todo: '',
        description: ''
    })

    const emptyTodo = () => {
        Swal.fire({
            text: 'Please fill in all fields.',
            icon: 'warning',
            confirmButtonText: 'OK',
            confirmButtonColor: '#EF4444',
            timer: 5000
        })
    }

    const success = () => {
        Swal.fire({
            title: "Data berhasil disimpan!",
            icon: "success",
            showCancelButton: false,
            confirmButtonColor: "#6633FF",
            confirmButtonText: "OK",
            timer: 5000,
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target
        setForms({
            ...forms,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        if (forms.todo === '' || forms.description === '') {
            e.preventDefault()
            emptyTodo()
        } else {
            e.preventDefault()
            todos.push({
                id: todos.length + 1,
                title: forms.todo,
                description: forms.description,
                status: 'Pending'
            })
            success()
            nav('/')
        }
    }

    const nav = useNavigate()

    return(
        <div className="container mt-10">
            <BackBtn />
            <p className="font-bold text-2xl my-5">Create New Todo</p>
            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <div className="flex flex-col mb-4">
                        <label className="mb-2">ToDo:</label>
                        <input className="border-2 py-2 px-3 rounded-md" type="text" name={"todo"} onChange={handleChange} />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-2">Description:</label>
                        <input className="border-2 py-2 px-3 rounded-md" type="text" name={"description"} onChange={handleChange} />
                    </div>
                </div>
                <button type="submit" className="bg-blue-600 text-white text-sm hover:bg-blue-800 rounded-md py-2 px-3 mb-3">
                    <FontAwesomeIcon icon={faPaperPlane} /> Save
                </button>
            </form>
        </div>
    )
}

export default CreateTodo