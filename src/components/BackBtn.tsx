import { faArrowLeft } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"

const BackBtn = () => {
    return (
        <Link className="flex w-fit" to={"/"}>
            <button className="bg-primary-blue text-white px-4 py-2 rounded-lg w-fit font-bold flex gap-x-1 items-center justify-center text-sm">
                <FontAwesomeIcon className="text-white" icon={faArrowLeft} />
                Back
            </button>
        </Link>
    )
}

export default BackBtn