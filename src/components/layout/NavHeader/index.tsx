import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function NavHeader() {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between w-full mb-7.5 text-2xl">
      <div
        onClick={() => navigate(-1)}
        className="flex items-center cursor-pointer hover:text-text-muted"
      >
        <IoIosArrowBack />
      </div>
    </nav>
  );
}
